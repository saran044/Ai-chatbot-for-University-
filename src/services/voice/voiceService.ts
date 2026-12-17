/**
 * Voice Transcription & Real-Time Gemini Live API Service (Upgrade 7)
 *
 * Uses verified official Gemini models on v1beta:
 * - Unary Audio Transcription: `AI_MODELS.transcription` (`gemini-3.5-transcribe`, documented replacement for unavailable `gemini-transcribe-live-1`)
 * - Real-time Streaming Live Voice: `AI_MODELS.live` (`gemini-4-live`, documented replacement for unavailable `gemini-live-1`)
 * - Live Transcription mode: `AI_MODELS.transcriptionLive` (`gemini-3.5-transcribe-live`)
 */

import { Server as HttpServer } from 'http';
import { Modality } from '@google/genai';
import { WebSocketServer, WebSocket } from 'ws';
import { AI_MODELS } from '../../config/ai-models';
import { extractRawBase64AndMime, validateAudioUpload } from '../../security/upload-validation';
import {
  extractTextFromInteraction,
  formatFriendlyGeminiError,
  getAudioAndLiveAiClient,
  isGeminiConfigured,
  isModelInCooldown,
  isRateLimitOrQuotaError,
  markModelCooldown,
  recordTokenUsage,
} from '../gemini/geminiClient';

export interface TranscriptionResult {
  transcript: string;
  language: 'en' | 'ta';
  modelUsed: string;
  requestedModelNote: string;
}

export async function transcribeRecordedAudio(params: {
  base64Audio: string;
  mimeType?: string;
  fileName?: string;
  language?: 'en' | 'ta';
}): Promise<TranscriptionResult> {
  const language: 'en' | 'ta' = params.language === 'ta' ? 'ta' : 'en';
  const validation = validateAudioUpload(params.base64Audio, params.mimeType, params.fileName);
  if (!validation.valid) {
    throw new Error(validation.error || 'Invalid audio payload.');
  }

  const audioAi = getAudioAndLiveAiClient();
  if (!audioAi || !isGeminiConfigured()) {
    throw new Error('GEMINI_API_KEY is required on the server to transcribe speech.');
  }

  if (isModelInCooldown(AI_MODELS.transcription)) {
    throw new Error(
      'Voice transcription quota limit reached (429). Please use Browser Dictation or edit your question in text below.'
    );
  }

  const { rawBase64 } = extractRawBase64AndMime(params.base64Audio, validation.detectedMimeType);
  const langPrompt =
    language === 'ta'
      ? 'Transcribe this spoken Tamil / English university admission enquiry accurately into text. Return ONLY the verbatim transcript without extra commentary.'
      : 'Transcribe this spoken English (Indian English) university admission enquiry accurately into text. Return ONLY the verbatim transcript without extra commentary.';

  try {
    const interaction = await audioAi.interactions.create(
      {
        model: AI_MODELS.transcription,
        input: [
          { type: 'text', text: langPrompt },
          {
            type: 'audio',
            data: rawBase64,
            mime_type: validation.detectedMimeType,
          },
        ],
        store: false,
      } as any,
      { maxRetries: 0, timeout: 12000 } as any
    );

    recordTokenUsage(AI_MODELS.transcription, interaction.usage);
    const transcript = extractTextFromInteraction(interaction);

    return {
      transcript,
      language,
      modelUsed: AI_MODELS.transcription,
      requestedModelNote:
        'Using verified v1beta model gemini-3.5-transcribe (official replacement for unavailable gemini-transcribe-live-1).',
    };
  } catch (err: any) {
    if (isRateLimitOrQuotaError(err)) {
      markModelCooldown(AI_MODELS.transcription, err);
    }
    throw new Error(
      formatFriendlyGeminiError(err, 'Speech transcription failed on the server. Please use text input or browser dictation.')
    );
  }
}

/**
 * Attaches WebSocket bridge `/ws/live-voice` onto the HTTP server so browser clients
 * stream 16kHz PCM audio without ever exposing `GEMINI_API_KEY`.
 */
export function attachLiveVoiceWebSocket(httpServer: HttpServer): WebSocketServer {
  const wss = new WebSocketServer({ noServer: true });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const urlPath = (request.url || '').split('?')[0];
      if (urlPath !== '/ws/live-voice') {
        return; // Allow Vite HMR or other upgrade listeners to handle non-live routes
      }
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    const queryString = (req.url || '').split('?')[1] || '';
    const params = new URLSearchParams(queryString);
    const language: 'en' | 'ta' = params.get('lang') === 'ta' ? 'ta' : 'en';
    const mode = params.get('mode') === 'transcribe' ? 'transcribe' : 'live';

    const liveAi = getAudioAndLiveAiClient();
    if (!liveAi || !isGeminiConfigured()) {
      clientWs.send(
        JSON.stringify({
          type: 'error',
          message: 'GEMINI_API_KEY is not configured on the server for Live Voice.',
        })
      );
      clientWs.close();
      return;
    }

    const targetModel = mode === 'transcribe' ? AI_MODELS.transcriptionLive : AI_MODELS.live;
    const systemPrompt =
      language === 'ta'
        ? 'You are the HITS Official Admission Voice Assistant (Hindustan Institute of Technology and Science, Chennai). Speak politely in Tamil (தமிழ்) and answer only verified HITS admission, course, eligibility, fee, and scholarship details. For unverified facts advise calling +91-44-2747 4262.'
        : 'You are the HITS Official Admission Voice Assistant (Hindustan Institute of Technology and Science, Chennai). Speak clearly and concisely in English, answering only verified HITS admission, course, eligibility, fee, and scholarship details. For unverified facts advise calling +91-44-2747 4262.';

    let geminiSession: any = null;

    try {
      geminiSession = await liveAi.live.connect({
        model: targetModel,
        config: {
          responseModalities: mode === 'transcribe' ? [Modality.TEXT] : [Modality.AUDIO],
          ...(mode === 'live'
            ? {
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Aoede' },
                  },
                },
                outputAudioTranscription: {},
              }
            : {}),
          inputAudioTranscription: {},
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
        } as any,
        callbacks: {
          onopen: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  type: 'ready',
                  model: targetModel,
                  language,
                  note:
                    mode === 'transcribe'
                      ? 'Connected to gemini-3.5-transcribe-live (v1beta)'
                      : 'Connected to gemini-4-live (v1beta, documented replacement for unavailable gemini-live-1)',
                })
              );
            }
          },
          onmessage: (msg: any) => {
            if (clientWs.readyState !== WebSocket.OPEN) return;

            const serverContent = msg?.serverContent;
            if (serverContent?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({
                  type: 'input_transcript',
                  text: serverContent.inputTranscription.text,
                })
              );
            }
            if (serverContent?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({
                  type: 'output_transcript',
                  text: serverContent.outputTranscription.text,
                })
              );
            }
            if (serverContent?.interrupted) {
              clientWs.send(JSON.stringify({ type: 'interrupted' }));
            }

            const parts = serverContent?.modelTurn?.parts || [];
            for (const part of parts) {
              if (part?.text) {
                clientWs.send(JSON.stringify({ type: 'text', text: part.text }));
              }
              if (part?.inlineData?.data) {
                clientWs.send(
                  JSON.stringify({
                    type: 'audio',
                    mimeType: part.inlineData.mimeType || 'audio/pcm;rate=24000',
                    data: part.inlineData.data,
                  })
                );
              }
            }
          },
          onerror: (err: any) => {
            if (isRateLimitOrQuotaError(err)) {
              markModelCooldown(targetModel, err);
            }
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  type: 'error',
                  message: formatFriendlyGeminiError(err, 'Gemini Live Voice session encountered an error.'),
                })
              );
            }
          },
          onclose: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ type: 'closed' }));
              clientWs.close();
            }
          },
        },
      });
    } catch (err: any) {
      if (isRateLimitOrQuotaError(err)) {
        markModelCooldown(targetModel, err);
      }
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            type: 'error',
            message: formatFriendlyGeminiError(err, 'Could not establish Gemini Live WebSocket session.'),
          })
        );
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (!geminiSession) return;
      try {
        const msg = JSON.parse(raw.toString());
        if (msg.type === 'audio' && typeof msg.data === 'string') {
          geminiSession.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } else if (msg.type === 'text' && typeof msg.text === 'string') {
          geminiSession.sendClientContent({
            turns: [{ role: 'user', parts: [{ text: msg.text }] }],
            turnComplete: true,
          });
        } else if (msg.type === 'audioStreamEnd') {
          geminiSession.sendRealtimeInput({ audioStreamEnd: true });
        }
      } catch {
        // ignore malformed frames
      }
    });

    clientWs.on('close', () => {
      try {
        geminiSession?.close();
      } catch {
        // ignore close errors
      }
    });
  });

  return wss;
}
