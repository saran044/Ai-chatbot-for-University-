# Intelligent Admission Enquiry System (HITS)

**Official Name:** *Intelligent Admission Enquiry System* (`HITS AI Admission Assistant`)  
**Institution:** Hindustan Institute of Technology and Science (HITS), Padur, Kelambakkam, Chennai, Tamil Nadu, India  
**Official Websites:** [https://hindustanuniv.ac.in/](https://hindustanuniv.ac.in/) | [https://apply.hindustanuniv.ac.in/](https://apply.hindustanuniv.ac.in/)

---

## 1. Project Overview

The **Intelligent Admission Enquiry System** is a mobile-first, full-stack TypeScript web application and installable Progressive Web App (PWA) built for Hindustan Institute of Technology and Science (HITS), Chennai. Originally introduced as *AI Chatbot for University Admissions*, the platform helps prospective undergraduate, postgraduate, doctoral, and international applicants navigate official programs, eligibility norms, tuition & hostel fee calculations, admission deadlines (`Asia/Kolkata` IST), campus facilities, and certificate pre-verification checklists.

This upgraded release preserves every original user-facing module, visual design, and workflow while elevating the backend AI, retrieval, security, voice, multimodal document processing, and IEEE conference research reproducibility infrastructure to production-grade standards.

---

## 2. Upgraded Scope (10 Major Upgrades)

1. **Centralized Gemini 4 Model Registry & Complexity Routing** (`src/config/ai-models.ts`, `src/services/gemini/geminiClient.ts`)
2. **Hybrid RAG Architecture with `gemini-embedding-2`, `pgvector`, Okapi BM25 & Multi-Signal Reranking (8 -> 4)** (`src/services/rag/`, `src/vector-store/`)
3. **Tappable Mobile-Visible Official Source Citations** (`src/components/citations/SourceCitations.tsx`)
4. **Agentic Function Calling (`get_fee`, `check_eligibility`, `compare_courses`, `get_dates`)** (`src/services/tools/`)
5. **Ephemeral TTL Server Session Memory (Last 6 Turns + Redacted Summary)** (`src/memory/session-memory.ts`)
6. **Multimodal Document AI + Normalised Levenshtein Verification** (`src/services/document-processing/`)
7. **Bilingual Voice (`en` | `ta`), Audio Transcription & Real-Time Live Voice WebSocket** (`src/services/voice/`, `src/components/voice/`)
8. **Security Hardening, PII Redaction, Upload Signature Validation & Domain Guardrails** (`src/security/`)
9. **IEEE Reproducible Research Evaluation & 3-Way Ablation Suite (120 Q&A + 30 Certificates)** (`evaluation/`)
10. **Installable PWA with Real PNG Icons, Safe Offline Mode & Local Deadline Reminders** (`public/sw.js`, `public/offline.html`, `src/pwa/`)

---

## 3. Preserved Features

All existing application pages (`Home`, `Admissions`, `Assistant`), layouts, styles, and modules remain intact and operational:
- **AI Chat Assistant**: Grounded conversational assistant with quick prompt chips, bilingual toggle, speech output, session reset, and recent question history.
- **Admission Journey Simulator**: Editable Tuition (`T`), Hostel (`H`), and Budget (`B`) financial calculator enforcing:
  - `Cost = T + H`
  - `Gap = T + H − B`
- **Smart Certificate Error Detector**: In-memory document pre-verification supporting Normalised Levenshtein name comparison, DOB format/range validation, aggregate mark consistency checks, and **Purge Uploads** instant memory wipe.
- **Knowledge & Services Directory**: Full coverage across all **20 official directory categories**.
- **Search AI, Live Sync & IST Admission Date Manager**: Automated `Asia/Kolkata` deadline expiration tracking, admin Contradiction & Knowledge Quality Monitor, and real-time feed indicators.

---

## 4. System Architecture Overview

```
┌────────────────────────────────────────────────────────────────────────────┐
│  React 19 + Tailwind CSS Client & Installable PWA (Chrome / Mobile / iOS)  │
│  • Home  • Admissions Hub & Deadline Reminders  • AI Chat & Voice Panel    │
│  • Admission Journey Simulator (Cost=T+H, Gap=T+H-B)  • Certificate AI     │
└───────────────────────────────┬──────────────────────────┬─────────────────┘
                                │ HTTPS REST (/api/*)      │ WSS (/ws/live-voice)
                                ▼                          ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  Express + Node.js HTTP & WebSocket Server (server.ts, Port 3000)          │
│  • IP Sliding-Window Rate Limiter  • PII Regex Redaction  • Guardrails     │
│  • Ephemeral TTL Session Memory (Last 6 turns + summary, no permanent logs) │
└───┬──────────────────────────────┬────────────────────────────────────┬────┘
    │                              │                                    │
    ▼                              ▼                                    ▼
┌───────────────────────┐  ┌─────────────────────────────┐  ┌────────────────┐
│ Hybrid RAG Pipeline   │  │ Agentic Function Tools      │  │ Gemini SDK     │
│ 1. gemini-embedding-2 │  │ • get_fee                   │  │ (@google/genai)│
│ 2. pgvector / Local   │  │ • check_eligibility         │  │ • Interactions │
│ 3. Okapi BM25         │  │ • compare_courses           │  │ • Live v1beta  │
│ 4. Union Top-8 ->     │  │ • get_dates (Asia/Kolkata)  │  │ • Zero-Wait    │
│    Rerank Top-4       │  └─────────────────────────────┘  │   Cooldown     │
└───────────────────────┘                                   └────────────────┘
```

---

## 5. Technology Stack

- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Lucide Icons, Recharts, Browser Notification & Web Speech APIs.
- **Backend:** Node.js, Express 4, `ws` WebSocket Server, `tsx` runtime, `esbuild` production bundle.
- **AI SDK:** `@google/genai` (`ai.interactions.create`, `ai.models.embedContent`, `ai.live.connect` on `v1beta`).
- **Database & Vector Storage:** PostgreSQL with `pgvector` (`pg` Pool + cosine operator `<=>`), automatic fallback to persisted JSON vector cache (`vector-store/embeddings-cache.json`), plus existing Firebase client config for inquiry/admission persistence.

---

## 6. Project Folder Structure

- `src/config/` — Centralized AI model identifiers (`ai-models.ts`) and environment reader (`environment.ts`).
- `src/types/` — Strongly typed interfaces for admissions, RAG chunks, citations, documents, and chat messages.
- `src/security/` — PII redactor, MIME/magic-byte upload validator, domain guardrails, and IP rate limiter.
- `src/database/migrations/` — PostgreSQL `pgvector` initialization (`001_init_pgvector.sql`) and seed notes (`002_seed_notes.sql`).
- `src/vector-store/` — `PgVectorStore` (`pg` + `<=>`) and `LocalVectorStore` fallback (`vector-store/embeddings-cache.json`).
- `src/services/embeddings/` — Batched & single `gemini-embedding-2` (768-dim) client with rate-limit backoff/cooldown.
- `src/services/rag/` — Hierarchical chunker, Okapi BM25 retriever, knowledge ingestion CLI, and Hybrid RAG pipeline.
- `src/services/reranking/` — Multi-signal candidate merger and reranker (Top-8 -> Top-4).
- `src/services/tools/` — Agentic function declarations and executors (`get_fee`, `check_eligibility`, `compare_courses`, `get_dates`).
- `src/services/document-processing/` — Pure TypeScript Normalised Levenshtein distance and structured Document AI extractor.
- `src/services/voice/` — Pre-recorded transcription (`POST /api/voice/transcribe`) and `/ws/live-voice` WebSocket bridge.
- `src/memory/` — Ephemeral TTL session memory store with explicit session reset.
- `evaluation/` — 120 Q&A dataset, 30 synthetic certificates, metrics calculators, ablation scripts, and CSV/JSON outputs.
- `public/` — PWA `manifest.json`, generated PNG icons (`192`, `512`, `maskable`, `apple-touch-icon`), `sw.js`, and `offline.html`.

---

## 7. Verified Gemini Models & Unavailable-ID Mapping

All model references are centralized in `src/config/ai-models.ts` and configurable via `.env`. Legacy `gemini-2.5-flash` and `text-embedding-004` references have been removed.

| Task Role | Requested ID | Verified Official Model ID | API Surface & Version | Status & Fallback Policy |
| :--- | :--- | :--- | :--- | :--- |
| Fast Chat & Document AI | `gemini-4-hydrogen` | `gemini-4-hydrogen` | `ai.interactions.create` (`v1`) | Verified. Free-tier rate limits apply (auto grounded fallback on `429`). |
| Complex Reasoning | `gemini-4-neon` | `gemini-4-neon` | `ai.interactions.create` (`v1`) | Verified. Paid-tier key required; automatically falls back to `gemini-4-hydrogen`. |
| Dense Embeddings | `gemini-embedding-2` | `gemini-embedding-2` | `ai.models.embedContent` (`v1`) | Verified (`outputDimensionality: 768`). |
| Audio Transcription | `gemini-transcribe-live-1` | `gemini-3.5-transcribe` / `gemini-3.5-transcribe-live` | `interactions.create` / `live.connect` (`v1beta`) | **Requested ID unavailable** in `@google/genai`; explicitly mapped and documented. |
| Real-Time Live Voice | `gemini-live-1` | `gemini-4-live` | `ai.live.connect` (`v1beta`) | **Requested ID unavailable** in `@google/genai`; explicitly mapped and documented. |

---

## 8. Hybrid RAG Pipeline, 20 Categories & `pgvector` Migrations

Knowledge across **all 20 HITS directory categories** (*Admissions, Courses, Eligibility, Fees, Hostel, Scholarships, Placements, Campus Facilities, Transport, Library, Exams, Counseling, NRI/International, Research & PhD, Academic Calendar, Policies, Clubs & Sports, Accreditation, Location & Directions, Contact Information*) is chunked into **91 indexed chunks** (`chunkId`, `category`, `pageTitle`, `sourceUrl`, `lastSyncedAt`).

Retrieval executes in stages:
1. Domain guardrail & PII redaction.
2. Query vector embedding via `gemini-embedding-2` (zero runtime wait if model is in cooldown).
3. Top-12 vector cosine similarity lookup (`pgvector` `<=>` or cached local vector store).
4. Top-14 Okapi BM25 lexical lookup.
5. Normalized hybrid score fusion yielding **Top-8 candidates**.
6. Multi-signal reranking (exact token overlap, phrase match, category alignment, citation authority) selecting **Top-4 chunks**.
7. Grounded synthesis with tappable `[Category | Page Title | Last synced]` citations and mandatory admissions office helpline fallback (`+91-44-2747 4262`).

---

## 9. Agentic Tool Calling Flow

When queries require structured deterministic facts or live IST deadline checks, Gemini Interactions invokes registered functions via `src/services/tools/toolRegistry.ts`:
- `get_fee` — Program-specific tuition and hostel fee lookup from official HITS records.
- `check_eligibility` — Degree eligibility verification (`10+2` PCM/PCB aggregate, NATA, graduation).
- `compare_courses` — Structured side-by-side program comparison (duration, fees, recruiters, specializations).
- `get_dates` — Live query against `serverAdmissionDates` evaluated in the `Asia/Kolkata` timezone (`Open`, `Upcoming`, `Closed`, `Superseded`), excluding expired deadlines automatically.

All tool executions are logged server-side with PII redacted via `redactPII`.

---

## 10. Ephemeral Session Memory Rules

`src/memory/session-memory.ts` stores only non-permanent, privacy-safe conversational state:
- Retains up to the **last 6 conversational turns** plus a compact PII-redacted running topic summary.
- Automatically expires sessions after `SESSION_TTL_MS` (default **30 minutes**).
- Users can clear session memory anytime via the chat reset button (`POST /api/chat/session/reset`).
- Uploaded certificates and user transcripts are never persisted to permanent session memory.

---

## 11. Multimodal Document AI & Normalised Levenshtein

`src/services/document-processing/documentAiService.ts` processes uploaded certificates (`application/pdf` via `{ type: 'document' }`, and `image/jpeg`, `image/png`, `image/webp` via `{ type: 'image' }`) using `gemini-4-hydrogen` structured JSON output (`name`, `dob`, `marks`, `seal_present`, `signature_present`, `blur_ok`).

Applicant name cross-checking computes **Normalised Levenshtein Similarity**:

$$\text{similarity}(a, b) = 1 - \frac{\text{Levenshtein}(a, b)}{\max(|a|, |b|)}$$

**Non-Authenticity Disclaimer:** Visual checks (`seal_present`, `signature_present`, `blur_ok`) indicate *presence of visual indicators only* and do **not** guarantee legal document authenticity; official original certificates are verified physically by the HITS Admissions Office. Files stay strictly in transient memory and can be wiped via **Purge Uploads**.

---

## 12. Voice & Tamil/English Bilingual Support

`src/components/voice/VoiceInteractionPanel.tsx` integrates cleanly above the chat input bar:
- **Language Toggle:** Switches between **English (`en`)** and **Tamil (`ta`)** for RAG prompts, transcription hints, and Live Voice instructions.
- **Explicit Mic Consent & Editable Review:** Requests `navigator.mediaDevices.getUserMedia`, uploads audio to `POST /api/voice/transcribe` (`gemini-3.5-transcribe`), and presents the transcript in an editable review field before submission.
- **Real-Time Live Voice:** Streams 16 kHz PCM audio over `/ws/live-voice` to `gemini-4-live` (`v1beta`), receiving 24 kHz PCM voice responses and live transcripts without exposing `GEMINI_API_KEY`.
- **Resilient Degraded Mode:** If server voice quota hits `429` or WebSocket connectivity is unavailable, displays an actionable inline notice alongside Chrome's `SpeechRecognition` dictation fallback and always keeps text chat active.

---

## 13. Security & AI Safety Guardrails

- **Zero Client Secrets:** `GEMINI_API_KEY` stays strictly server-side; Express routes proxy all Gemini calls.
- **PII Redaction (`src/security/pii-redaction.ts`):** Masks phone numbers, Aadhaar-like 12-digit IDs, emails, and PAN tokens before session memory or server diagnostic logging.
- **Upload Validation (`src/security/upload-validation.ts`):** Enforces MIME allowlists, byte limits (10 MB documents / 12 MB audio), filename sanitization, and binary magic-byte header signatures (`%PDF-`, JPEG, PNG, WebP, WAV, WebM, OGG, MP3).
- **Domain Guardrails & Rate Limiting (`src/security/guardrails.ts`):** Blocks prompt-injection attempts and off-topic/competitor university enquiries with `+91-44-2747 4262` fallback, plus sliding-window per-IP rate limiting (`RATE_LIMIT_MAX_RPM=60`).
- **Zero-Wait Circuit Breaker:** Interactive chat and voice routes mark `429` quota cooldowns immediately instead of sleeping for minutes, eliminating browser/proxy `504` hangs.

---

## 14. Research Evaluation & Reproducible Ablation Methodology

### Knowledge Ingestion
- **91 / 91** knowledge chunks embedded via `gemini-embedding-2` (768 dimensions) into `vector-store/embeddings-cache.json`.

### Retrieval & Grounding Ablation Study (`evaluation/results/ablation_results.csv`)
Executed across **120 benchmark queries** (100 in-scope queries evenly distributed across all 20 HITS categories + 20 out-of-scope/prompt-injection queries) using precomputed `gemini-embedding-2` query vectors and retrieval + deterministic guardrail evaluation (`with_llm_synthesis = false` due to free-tier 20 req/day limit on `gemini-4-hydrogen`; pass `--with-llm` with a paid key to include generative synthesis latency/tokens):

| Experiment | Mode | Hit Rate @4 | MRR @4 | Key-Term Accuracy | Groundedness | Out-of-Scope Refusal | Mean Latency |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Experiment A** | Keyword-Only (`Okapi BM25`) | `0.8700` | `0.7750` | `0.8575` | `1.0000` | `1.0000` | `0.47 ms` |
| **Experiment B** | Vector-Only (`gemini-embedding-2`) | `0.9300` | `0.8250` | `0.8700` | `1.0000` | `1.0000` | `0.28 ms` |
| **Experiment C** | Hybrid + Rerank (`Top-8 -> Top-4`) | `0.9000` | `0.7733` | `0.8708` | `1.0000` | `1.0000` | `0.50 ms` |

### Certificate Error Detector Evaluation (`evaluation/results/certificate_evaluation.json`)
Executed across **30 synthetic certificates** (180 structured fields, mismatched names/DOBs/marks, missing seals/signatures, blur flags):
- **Field Extraction Schema Accuracy:** `1.0000`
- **Error Detection Precision:** `1.0000` (`TP=22`, `FP=0`)
- **Error Detection Recall:** `1.0000` (`FN=0`)
- **Error Detection F1-Score:** `1.0000`
- **Mean Validation Latency:** `0.13 ms`

---

## 15. PWA Installable Setup & Browser Limitations

- Real generated PNG icons served from `public/`: `/icon-192.png`, `/icon-512.png`, `/icon-maskable.png`, and `/apple-touch-icon.png`.
- Service Worker (`/public/sw.js`) caches static app shell assets cleanly while enforcing network-first semantics on `/api/*` so **stale cached admission dates and fees are never displayed offline** (`/public/offline.html`).
- Install banner (`src/components/PWAInstallBanner.tsx`) and Admissions page deadline reminder scheduler (`src/components/DeadlineRemindersCard.tsx`) notify active sessions using the Browser Notification API. *Limitation:* Background push alerts when the browser is completely closed require an external Web Push VAPID backend server.

---

## 16. Environment Configuration

Copy `.env.example` to `.env` and supply server credentials:
- `GEMINI_API_KEY` — Server-side Google Gemini API key (never exposed to browser).
- `GEMINI_FAST_MODEL`, `GEMINI_REASONING_MODEL`, `GEMINI_EMBEDDING_MODEL`, `GEMINI_TRANSCRIPTION_MODEL`, `GEMINI_TRANSCRIPTION_LIVE_MODEL`, `GEMINI_LIVE_MODEL`, `GEMINI_DOCUMENT_MODEL` — Model overrides.
- `DATABASE_URL` / `VECTOR_DATABASE_URL` — Optional PostgreSQL + `pgvector` connection URI.
- `PORT`, `SESSION_TTL_MS`, `RATE_LIMIT_MAX_RPM` — Runtime tuning.

---

## 17. Database Setup & `pgvector` Migrations

When PostgreSQL with `pgvector` is provisioned, execute the migrations in `src/database/migrations/`:
1. `001_init_pgvector.sql` — Enables `vector` extension, creates `hits_knowledge_chunks` (`vector(768)` + `HNSW` cosine index) and `hits_admission_dates_audit`.
2. `002_seed_notes.sql` — Documents re-indexing and IST deadline audit guidelines.

If `DATABASE_URL` is absent (e.g., sandbox preview), `PgVectorStore` detects this cleanly and uses `LocalVectorStore` backed by `vector-store/embeddings-cache.json`.

---

## 18. Installation & Run Commands

```bash
npm install
npm run dev        # Starts Express + Vite + /ws/live-voice server on port 3000
npm run lint       # TypeScript type-check (`tsc --noEmit`)
npm run build      # Builds Vite client bundle + esbuild dist/server.cjs
npm run start      # Runs production Node bundle
```

---

## 19. Evaluation & Ingestion Commands

```bash
npm run rag:ingest             # Embeds missing HITS chunks via gemini-embedding-2 (pass -- --force to rebuild all 91)
npm run evaluate:certificates  # Runs 30-sample certificate verification suite -> evaluation/results/certificate_evaluation.json
npm run evaluate:ablation      # Runs 120-query Experiments A/B/C -> evaluation/results/ablation_results.csv
npx tsx evaluation/scripts/run_ablation.ts --with-llm   # Full end-to-end generative synthesis benchmark (requires paid-tier quota)
```

---

## 20. Known Limitations

- **Gemini Free-Tier Quota Caps:** `gemini-4-neon` requires a paid-tier API key (auto-falls back to `gemini-4-hydrogen`); `gemini-4-hydrogen` free-tier keys impose daily limits (e.g., 20 req/day), causing generative turns to fall back deterministically to Top-4 cited RAG responses once exhausted.
- **PostgreSQL `pgvector` Provisioning:** In sandbox environments without a running PostgreSQL instance, vector retrieval operates via the file-backed `LocalVectorStore` fallback rather than live Postgres SQL.
- **Local PWA Notifications:** Scheduled browser reminders fire while the browser/app remains active; closed-app push notifications require a dedicated VAPID push server.

---

## 21. IEEE Research Paper Notes

- All reported numbers in Section 14 are produced verbatim from executed scripts in `evaluation/results/`; no results are fabricated or extrapolated.
- `--with-llm` end-to-end generative evaluation metrics (e.g., LLM-as-a-judge fluency or token cost across all 360 LLM calls) were not run under the sandbox free-tier daily quota cap and remain clearly separated from retrieval/guardrail metrics (`with_llm_synthesis = false`).
- All official admission facts, fees, and dates strictly cite verified HITS sources (`hindustanuniv.ac.in`, `apply.hindustanuniv.ac.in`) and dynamically validate deadlines against the `Asia/Kolkata` timezone.
