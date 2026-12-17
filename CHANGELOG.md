# Changelog — Intelligent Admission Enquiry System (HITS)

All notable upgrades and architectural improvements implemented on top of the existing **HITS AI Admission Assistant** platform are documented here.

---

## [2.0.0] — Master IEEE Research & Production Upgrade

### Preserved Core Modules
- **AI Chat Assistant**: Preserved conversational UI, quick prompts, speech synthesis, and HITS admission persona (`src/components/ChatWindow.tsx`).
- **Admission Journey Simulator**: Preserved and enhanced editable inputs for Tuition (`T`), Hostel (`H`), and Budget (`B`) enforcing `Cost = T + H` and `Gap = T + H − B` (`src/services/admissionJourneyService.ts`, `src/components/AdmissionJourneySimulator.tsx`).
- **Certificate Error Detector**: Preserved temporary-memory processing, Purge Uploads, DOB checks, aggregate marks verification, and Normalised Levenshtein comparison (`src/components/SmartCertificateDetector.tsx`, `src/services/certificateDetectorService.ts`).
- **Knowledge & Services Directory**: Preserved all 20 official HITS directory categories (`src/data/knowledgeBase.ts`).
- **Admission Dates & Official Auto-Sync**: Preserved `Asia/Kolkata` IST automatic expiry filtering, Live Sync status bar, Admin Knowledge Quality Monitor, and Search AI.

### Upgrade 1 — Centralized Verified Gemini Model Configuration (`src/config/ai-models.ts`)
- Replaced legacy `gemini-2.5-flash` / `text-embedding-004` usage with centralized configuration (`AI_MODELS`) and environment variable overrides.
- Implemented deterministic query complexity routing (`routeModelForQuery`) between `gemini-4-hydrogen` (fast) and `gemini-4-neon` (complex reasoning), automatic free-tier fallback handling, and API token/latency metadata tracking (`src/services/gemini/geminiClient.ts`).
- **Explicit Model Verification Documentation**:
  - `gemini-transcribe-live-1` is unavailable in the official `@google/genai` API catalog; documented explicit mapping to `gemini-3.5-transcribe` (unary `v1beta`) and `gemini-3.5-transcribe-live` (Live API `v1beta`).
  - `gemini-live-1` is unavailable in the official `@google/genai` API catalog; documented explicit mapping to `gemini-4-live` (Live API `v1beta`).

### Upgrade 2 — Hybrid RAG Architecture & pgvector Persistence
- Built hierarchical section chunking with rich metadata (`chunkId`, `category`, `pageTitle`, `sourceUrl`, `lastSyncedAt`) in `src/services/rag/chunker.ts`.
- Implemented dense embeddings via `gemini-embedding-2` (`outputDimensionality: 768`) in `src/services/embeddings/embeddingService.ts`.
- Added PostgreSQL `pgvector` schema & migrations (`src/database/migrations/001_init_pgvector.sql`, `002_seed_notes.sql`) and `PgVectorStore` (`src/vector-store/pgvectorStore.ts`) with automatic graceful fallback to `LocalVectorStore` (`src/vector-store/localVectorStore.ts`) when `DATABASE_URL` is absent.
- Implemented Okapi BM25 lexical retriever (`src/services/rag/bm25Retriever.ts`), Hybrid Top-8 candidate union, and multi-signal reranker selecting Top-4 grounded chunks (`src/services/reranking/reranker.ts`, `src/services/rag/hybridRagPipeline.ts`).

### Upgrade 3 — Tappable Mobile-Visible Source Citations
- Added `[Category | Page Title | Last synced]` citation badges in `src/components/citations/SourceCitations.tsx` wired into `src/components/ChatMessage.tsx` linking directly to verified official `hindustanuniv.ac.in` / `apply.hindustanuniv.ac.in` URLs.

### Upgrade 4 — Agentic Function Calling
- Implemented Gemini function-calling tools in `src/services/tools/`: `get_fee`, `check_eligibility`, `compare_courses`, and `get_dates` (connected live to the `Asia/Kolkata` IST admission date manager via `registerAdmissionDatesProvider`).
- Tool calls execute via `toolRegistry.ts` with PII-redacted telemetry logging.

### Upgrade 5 — Ephemeral Session Memory
- Implemented server-side in-memory TTL store (`src/memory/session-memory.ts`, default 30-min expiration, max 6 recent turns + PII-redacted running summary) with explicit session reset (`POST /api/chat/session/reset`).

### Upgrade 6 — Multimodal Document AI + Normalised Levenshtein
- Added structured JSON extraction (`name`, `dob`, `marks`, `seal_present`, `signature_present`, `blur_ok`) via `gemini-4-hydrogen` supporting both images and PDFs (`type: 'document'`).
- Integrated pure TypeScript Normalised Levenshtein similarity scoring (`src/services/document-processing/levenshtein.ts`) and clear non-authenticity disclaimer in `SmartCertificateDetector`.

### Upgrade 7 — Voice Transcription, Live Voice WebSocket & Tamil/English Support
- Added `VoiceInteractionPanel` (`src/components/voice/VoiceInteractionPanel.tsx`) with explicit microphone permission consent, `en` / `ta` language toggle, editable pre-submission transcript via `POST /api/voice/transcribe` (`gemini-3.5-transcribe`), and real-time bidirectional Gemini Live voice via `/ws/live-voice` (`gemini-4-live` on `v1beta`).

### Upgrade 8 — Security & AI Safety Guardrails
- Added PII regex redaction (`src/security/pii-redaction.ts`), MIME + magic-byte + size validation (`src/security/upload-validation.ts`), HITS domain scope enforcement and prompt-injection/out-of-scope guardrails (`src/security/guardrails.ts`), and IP rate limiting in `server.ts`.

### Upgrade 9 — IEEE Research Evaluation & Reproducible Ablation Suite
- Created 120-question benchmark dataset (`evaluation/datasets/admissions_qa_dataset.json`: 100 across all 20 HITS categories + 20 out-of-scope) and 30 synthetic certificate validation cases (`evaluation/datasets/certificates/synthetic_certificates.json`).
- Implemented `evaluation/scripts/metrics.ts`, `run_certificate_eval.ts`, and `run_ablation.ts` executing real Experiments A (`keyword_only`), B (`vector_only`), and C (`hybrid_rerank`) with JSON/CSV exports.

### Upgrade 10 — Installable PWA & Local Deadline Reminders
- Replaced SVG icon references with generated PNG icons (`icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png`).
- Updated `/public/sw.js` and `/public/offline.html` so stale cached admission dates/fees are never presented as active offline.
- Added `usePWAInstall`, `PWAInstallBanner`, `deadlineReminderService`, and `DeadlineRemindersCard` on the Admissions page.
