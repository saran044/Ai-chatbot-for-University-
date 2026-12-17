/**
 * Voice & Multilingual Interaction Panel (Upgrade 7)
 * - Supports English (en) & Tamil (ta)
 * - Requests explicit microphone permission before capturing
 * - Transcribes recorded audio via `/api/voice/transcribe` (gemini-3.5-transcribe)
 *   and displays transcript in an editable box BEFORE submitting
 * - Supports Real-Time Voice Conversation via `/ws/live-voice` (gemini-4-live)
 * - Always keeps text input fallback accessible
 */

import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Radio, Languages, Send, Loader2, Volume2, X, AlertCircle } from 'lucide-react';

interface VoiceInteractionPanelProps {
  language: 'en' | 'ta';
  onLanguageChange: (lang: 'en' | 'ta') => void;
  onSubmitTranscript: (text: string) => void;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function floatTo16BitPcmBase64(float32: Float32Array): string {
  const pcm16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return arrayBufferToBase64(pcm16.buffer);
}

export const VoiceInteractionPanel: React.FC<VoiceInteractionPanelProps> = ({
  language,
  onLanguageChange,
  onSubmitTranscript,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [draftTranscript, setDraftTranscript] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Live Gemini Voice state
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveTranscriptLog, setLiveTranscriptLog] = useState<string[]>([]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const liveWsRef = useRef<WebSocket | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      stopRecordingCleanup();
      stopLiveSession();
    };
  }, []);

  const stopRecordingCleanup = () => {
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
  };

  const requestMicAndStartRecording = async () => {
    setErrorMessage(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMessage('Microphone capture is not supported in this browser. Please use the text input box below.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/ogg';
      const recorder = new MediaRecorder(stream, { mimeType });

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stopRecordingCleanup();
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size < 256) {
          setErrorMessage('Recording was too short. Please speak clearly or type your question.');
          return;
        }
        await sendAudioForTranscription(blob, mimeType);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setStatusMessage(
        language === 'ta'
          ? 'பதிவு நடக்கிறது... முடிந்ததும் நிறுத்து பொத்தானை அழுத்தவும்.'
          : 'Recording audio... Click Stop to transcribe and review before sending.'
      );
    } catch {
      setErrorMessage(
        'Microphone permission was denied or unavailable. You can always type your question in the text box below.'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const startBrowserDictationFallback = () => {
    setErrorMessage(null);
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setErrorMessage('Browser speech recognition is unavailable in this browser. Please type your query below.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setStatusMessage(
        language === 'ta'
          ? 'உலாவி குரல் உள்ளீடு கேட்கிறது... பேசுங்கள்.'
          : 'Listening via Chrome Speech Recognition... Speak your question.'
      );
      recognition.onresult = (event: any) => {
        const text = event.results?.[0]?.[0]?.transcript || '';
        if (text) {
          setDraftTranscript(text);
          setStatusMessage('Transcript captured via browser speech — review or edit below:');
        }
      };
      recognition.onerror = () => {
        setErrorMessage('Browser speech dictation could not capture audio. Please type your query below.');
        setStatusMessage(null);
      };
      recognition.start();
    } catch {
      setErrorMessage('Could not start browser speech recognition. Please type your query below.');
    }
  };

  const sendAudioForTranscription = async (blob: Blob, mimeType: string) => {
    setIsTranscribing(true);
    setStatusMessage('Transcribing speech with Gemini 3.5 Transcribe...');
    try {
      const arrayBuffer = await blob.arrayBuffer();
      const base64Audio = `data:${mimeType};base64,${arrayBufferToBase64(arrayBuffer)}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const res = await fetch('/api/voice/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          base64Audio,
          mimeType,
          fileName: 'hits-voice-query.webm',
          language,
        }),
      }).finally(() => clearTimeout(timeoutId));

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.transcript) {
        throw new Error(data.error || `Speech transcription failed (HTTP ${res.status}).`);
      }

      setDraftTranscript(data.transcript);
      setStatusMessage(
        language === 'ta'
          ? 'உரையாக்கம் தயார் — அனுப்புவதற்கு முன் சரிபார்க்கவும்:'
          : 'Transcript ready — review or edit below before submitting:'
      );
    } catch (err: any) {
      const isAbort = err?.name === 'AbortError';
      setErrorMessage(
        isAbort
          ? 'Speech transcription request timed out. Try Browser Dictation or type your query below.'
          : err?.message || 'Speech transcription failed. Try Browser Dictation or type your query below.'
      );
      setStatusMessage(null);
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleConfirmTranscript = () => {
    const cleaned = draftTranscript.trim();
    if (!cleaned) return;
    onSubmitTranscript(cleaned);
    setDraftTranscript('');
    setStatusMessage(null);
  };

  const playPcm24kChunk = async (base64Data: string) => {
    try {
      if (!playbackCtxRef.current) {
        playbackCtxRef.current = new AudioContext({ sampleRate: 24000 });
      }
      const ctx = playbackCtxRef.current;
      if (ctx.state === 'suspended') await ctx.resume();

      const binary = atob(base64Data);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

      const int16 = new Int16Array(bytes.buffer);
      const float32 = new Float32Array(int16.length);
      for (let i = 0; i < int16.length; i++) float32[i] = int16[i] / 32768;

      const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
      audioBuffer.copyToChannel(float32, 0);

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);

      const startAt = Math.max(ctx.currentTime, nextPlayTimeRef.current);
      source.start(startAt);
      nextPlayTimeRef.current = startAt + audioBuffer.duration;
    } catch {
      // Ignore playback errors cleanly
    }
  };

  const startLiveSession = async () => {
    setErrorMessage(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage('Live Voice requires microphone support in your browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { sampleRate: 16000, channelCount: 1, echoCancellation: true },
      });
      mediaStreamRef.current = stream;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/ws/live-voice?lang=${language}&mode=live`);
      liveWsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'ready') {
            setStatusMessage(`Live Voice Connected (${msg.model} | ${language === 'ta' ? 'தமிழ்' : 'English'})`);
          } else if (msg.type === 'audio' && msg.data) {
            playPcm24kChunk(msg.data);
          } else if (msg.type === 'input_transcript' && msg.text) {
            setLiveTranscriptLog((prev) => [...prev.slice(-3), `You: ${msg.text}`]);
          } else if (msg.type === 'output_transcript' && msg.text) {
            setLiveTranscriptLog((prev) => [...prev.slice(-3), `HITS AI: ${msg.text}`]);
          } else if (msg.type === 'error') {
            setErrorMessage(msg.message || 'Live voice session encountered an error.');
          }
        } catch {
          // ignore
        }
      };

      ws.onopen = () => {
        setIsLiveActive(true);
        const ctx = new AudioContext({ sampleRate: 16000 });
        captureCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const processor = ctx.createScriptProcessor(4096, 1, 1);

        processor.onaudioprocess = (e) => {
          if (ws.readyState !== WebSocket.OPEN) return;
          const samples = e.inputBuffer.getChannelData(0);
          ws.send(
            JSON.stringify({
              type: 'audio',
              data: floatTo16BitPcmBase64(samples),
            })
          );
        };

        source.connect(processor);
        processor.connect(ctx.destination);
      };

      ws.onerror = () => {
        setErrorMessage(
          'Live Voice WebSocket connection failed or was blocked by network/quota limits. Use text chat or Browser Dictation instead.'
        );
        stopLiveSession();
      };

      ws.onclose = () => {
        stopLiveSession();
      };
    } catch {
      setErrorMessage('Microphone permission denied for Live Voice. Please use text chat below.');
      stopLiveSession();
    }
  };

  const stopLiveSession = () => {
    try {
      liveWsRef.current?.close();
    } catch {
      // ignore
    }
    liveWsRef.current = null;
    try {
      captureCtxRef.current?.close();
    } catch {
      // ignore
    }
    captureCtxRef.current = null;
    stopRecordingCleanup();
    setIsLiveActive(false);
    nextPlayTimeRef.current = 0;
  };

  return (
    <div className="bg-slate-50 border-t border-slate-200 px-3 sm:px-4 py-2 space-y-2 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Language Toggle */}
        <div className="flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-semibold text-slate-700 text-[11px]">Language:</span>
          <div className="inline-flex rounded-md border border-slate-300 bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-0.5 text-[11px] font-bold transition-colors ${
                language === 'en' ? 'bg-[#002147] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              className={`px-2 py-0.5 text-[11px] font-bold transition-colors ${
                language === 'ta' ? 'bg-[#002147] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Voice Controls */}
        <div className="flex items-center gap-2">
          {!isRecording ? (
            <button
              type="button"
              onClick={requestMicAndStartRecording}
              disabled={isTranscribing || isLiveActive}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-[11px] disabled:opacity-50"
              title="Record voice & review transcript before sending"
            >
              {isTranscribing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mic className="w-3.5 h-3.5 text-[#002147]" />}
              <span>{language === 'ta' ? 'குரல் பதிவு' : 'Voice Input'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold text-[11px] animate-pulse"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Stop & Transcribe</span>
            </button>
          )}

          {!isLiveActive ? (
            <button
              type="button"
              onClick={startLiveSession}
              disabled={isRecording || isTranscribing}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#002147] text-white hover:bg-[#003166] font-semibold text-[11px] disabled:opacity-50"
              title="Real-time voice conversation with Gemini Live API"
            >
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ta' ? 'நேரலை குரல்' : 'Live Voice'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopLiveSession}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-600 text-white font-bold text-[11px]"
            >
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              <span>End Live Voice</span>
            </button>
          )}
        </div>
      </div>

      {/* Pre-submission Transcript Review */}
      {draftTranscript && (
        <div className="p-2.5 rounded-xl bg-white border border-blue-200 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#002147]">
            <span>Review Transcript Before Submitting:</span>
            <button
              type="button"
              onClick={() => setDraftTranscript('')}
              className="text-slate-400 hover:text-slate-600"
              aria-label="Discard transcript"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={draftTranscript}
              onChange={(e) => setDraftTranscript(e.target.value)}
              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900"
            />
            <button
              type="button"
              onClick={handleConfirmTranscript}
              className="px-3 py-1.5 rounded-lg bg-[#002147] text-white font-bold text-[11px] inline-flex items-center gap-1"
            >
              <Send className="w-3 h-3" />
              <span>Send</span>
            </button>
          </div>
        </div>
      )}

      {/* Live Voice Transcript Stream */}
      {isLiveActive && liveTranscriptLog.length > 0 && (
        <div className="p-2 rounded-lg bg-slate-900 text-slate-100 text-[11px] space-y-0.5 font-mono">
          {liveTranscriptLog.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      )}

      {statusMessage && !errorMessage && (
        <p className="text-[11px] text-slate-600">{statusMessage}</p>
      )}

      {errorMessage && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          {typeof window !== 'undefined' &&
            ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) && (
              <button
                type="button"
                onClick={startBrowserDictationFallback}
                className="px-2 py-0.5 rounded bg-white border border-red-300 text-red-800 hover:bg-red-100 font-bold text-[10px] shrink-0"
              >
                Use Browser Dictation
              </button>
            )}
        </div>
      )}
    </div>
  );
};
