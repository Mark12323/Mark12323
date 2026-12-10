<div align="center">

# Hey, I'm Mark

<a href="https://github.com/Mark12323">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=18&pause=1200&color=58A6FF&center=true&vCenter=true&width=640&lines=AI+surveillance+that+runs+on+the+edge;Language+AI+for+Igbo%2C+Hausa+%26+Yor%C3%B9b%C3%A1;A+chef+marketplace+for+Port+Harcourt;Java%2C+Rust+%26+ML+systems+end+to+end" alt="Typing intro" />
</a>

AI engineer & Java developer · Port Harcourt, Nigeria · Founder of **Spavecraft**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/odike-mark-chinedu-51a0bb23a)
[![X](https://img.shields.io/badge/@mark__odike-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/mark_odike)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@em_demiurge4868)
![Open to roles](https://img.shields.io/badge/open%20to-AI%20%2F%20backend%20roles-2ea44f?style=flat-square)

</div>

---

I build AI products for the places I live and work in: surveillance that runs on an institution's own hardware, language models for the languages people around me actually speak, and marketplaces for how Port Harcourt really buys food.

I work across the whole stack, from GPU inference and fine-tuning pipelines down to the data structures underneath them, such as strided tensors and arena allocators written in plain Java.

## Projects

### AISurv · CraftView &nbsp;<sub>Spavecraft · private</sub>

Local-first AI surveillance platform for schools, hospitals, offices, estates and campuses.

- **Edge/desktop split:** a Spring Boot edge service, bound to loopback by default, owns every camera and all analysis. The CraftView desktop (Electron + React) holds no video or ML dependencies and talks to the edge only through a versioned REST API plus a server-sent-events stream for camera and incident updates.
- **Video pipeline:** per-camera RTSP workers (JavaCV/FFmpeg) feed bounded frame queues. OpenCV motion gating decides which frames reach YOLOv8 person detection on ONNX Runtime with CUDA, and multi-camera load is scheduled by priority.
- **Durable event core:** detections become typed events in an edge-managed PostgreSQL cluster (Flyway migrations), where zones, schedules, rules and suppression turn them into incidents.
- **Evidence and security:** snapshots and clips carry integrity hashes, with retention, legal holds and verified deletion. Camera credentials are encrypted under a sealed master key (DPAPI on Windows, systemd-creds/TPM2 on Linux), and every security, camera and evidence action is written to an audit log.
- **Mobile alerts:** a relay service pushes incident notifications to Android and iOS apps.
- **Stack:** Java 21 · Spring Boot · multi-module Maven · JavaCV/FFmpeg · OpenCV · ONNX Runtime · PostgreSQL · Electron · React
- **Public UI prototypes:** [FXDASH](https://github.com/Mark12323/FXDASH) (JavaFX) · [electronui](https://github.com/Mark12323/electronui) (Electron)

### OyaChop &nbsp;<sub>private</sub>

Customer-to-chef food marketplace for Port Harcourt, built on a reverse-auction model: a customer posts a food need with a budget window, nearby chefs bid, and the customer picks an offer.

- **Explicit state machines:** request, offer and order lifecycles are defined in one transitions table. Any move it doesn't list, such as an order going backwards, is rejected.
- **Realtime:** order, chat and notification updates are pushed over server-sent events with one-time stream tickets, with polling as a fallback. In-app voice calls use WebRTC.
- **Money:** a single fee service calculates every charge, and fees are snapshotted onto each order at payment. Card payments, tips and top-ups all post to a wallet ledger.
- **Trust and safety:** chat filters block phone and bank numbers, uploads are checked by file signature, private documents are never served statically, and sign-in and posting are rate-limited.
- **Modular rollout:** feature flags gate each module (chef merit ranks, quality-check inspections, event catering, chef-at-home), and distances come from a pluggable geocoder interface.
- **Delivery:** a single deployable jar with the React build bundled, shipped as a Docker image to a VPS through GitHub Actions.
- **Stack:** Spring Boot 3.5 · Java 21 · Spring Security + JWT · JPA · Flyway · PostgreSQL · React 19 · Vite · Tailwind · TanStack Query

### Lingua AI · Kalabari AI &nbsp;<sub>InSpace · private</sub>

Translation, generation and native-voice speech for Nigerian languages (Igbo, Hausa, Yorùbá and [**Kalabari**](https://kalabari-ai.vercel.app)).

- **Three tiers:** a Next.js app with a thin backend-for-frontend layer, a stateless Spring Boot AI gateway (`/translate`, `/detect`, `/generate`), and an OpenAI-compatible model server running fine-tuned Gemma.
- **Boundaries:** the browser only calls same-origin route handlers. The gateway URL stays server-side, Supabase owns authentication and translation history, and the gateway caches translations.
- **Stack:** Next.js 16 · React 19 · Spring Boot · Supabase · Gemma

### GemmaLingua

**[GemmaLingua](https://github.com/Mark12323/GemmaLingua)** adapts Google's Gemma 4 to read and write Igbo. A Java orchestrator drives Python training stages (PyTorch, Hugging Face, QLoRA on a single GPU). Each stage trains a LoRA adapter on top of the previous one, and the target language is configuration rather than code.

```mermaid
flowchart LR
    cfg[/"Language config<br/>(Igbo → Yoruba / Hausa<br/>is a 4-line change)"/] --> val

    subgraph orch["Java orchestrator"]
        direction LR
        val["Validate data"] --> s1["Stage 1<br/>Continued pretraining<br/>~66M Igbo tokens"]
        s1 --> s2["Stage 2<br/>EN → IG translation"]
        s2 --> s3["Stage 3<br/>Masked-word infilling"]
        s3 --> exp["Export model"]
    end

    exp --> eval{{"Eval vs base Gemma 4<br/>on held-out Igbo"}}
```

### DUNESDAY Ticketing

**[DUNESDAY-TICKETING](https://github.com/Mark12323/DUNESDAY-TICKETING)** sells seats for a two-film cinema event in which one pass can hold a seat in each film. Its correctness guarantees live in PostgreSQL rather than in application code:

- **Fixed inventory:** every seat row exists up front, so a sale only changes a row's status and never inserts one.
- **No double-selling:** seats are claimed with `SELECT … FOR UPDATE SKIP LOCKED`, and a whole basket is claimed in one transaction with locks always taken in the same order, so buyers neither queue behind each other nor deadlock.
- **Commit-time checks:** deferred constraint triggers verify at commit that every pass has exactly the seats it needs, and that a seat is only sold if its order is paid.
- **Payments:** Paystack or Flutterwave webhooks are signature-checked, then always confirmed against the provider's verify API. Ticket emails go through a transactional outbox, check-in is a single conditional update, and checkouts carry idempotency keys so retries are safe.
- **Stack:** Next.js 16 · TypeScript · PostgreSQL · Zod · Vitest

### QuietInflame &nbsp;[![Live](https://img.shields.io/badge/live-quietinflame.com-2ea44f?style=flat-square)](https://quietinflame.com)

**[QuietInflame](https://quietinflame.com)** is a healthcare navigation platform for people living with chronic inflammation.

- **Split architecture:** a Next.js frontend handles Supabase authentication. A Spring Boot REST API with PostgreSQL validates Supabase JWTs and serves both the public catalogue and each user's private workspace.
- **Provider directory:** US hospital (CMS) and physician (NPPES) registries pass through a staged snapshot pipeline with checksums and provenance, then feed search and server-side clustered maps.
- **AI Navigator:** retrieval-augmented answers drawn only from cited excerpts of allowlisted official pages, with crisis and emergency screening before any model call.
- **Billing and operations:** Stripe or Paystack subscriptions, and an outbox scheduler for support email. Runs as GHCR images on Docker Compose behind Caddy TLS, with Grafana Cloud telemetry and encrypted offsite backups.

### GroupAlert &nbsp;<sub>Spavecraft · private</sub>

Android app that raises a loud, separate alert when someone posts in chosen Facebook groups, without logging in to Facebook.

- A `NotificationListenerService` receives the phone's Facebook notifications and passes their text over JNI to a Rust core. The core extracts the group name, applies group and keyword filters, and removes duplicates before the Java side raises its own alert.
- **Stack:** Java · Android SDK · Rust · JNI · Gradle-driven cargo builds for each Android ABI

## Libraries and tools

| Project | What it is |
|---|---|
| [**JTensor**](https://github.com/Mark12323/JTensor) | Dependency-free N-dimensional tensor in Java: row-major strided storage, zero-copy reshape and transpose views, and immutable elementwise operations |
| [**Java-Arena**](https://github.com/Mark12323/Java-Arena) | Bump-pointer arena allocator over a single `byte[]`: aligned allocations, typed slices, and a generation counter that detects any slice used after `reset()` |
| [**PipelineRunner**](https://github.com/Mark12323/PipelineRunner) | Corpus-building pipeline for Igbo training data: Igbo diacritic normalisation, cleaning, merging and validation stages, with JUnit coverage |
| [**debug.io**](https://github.com/Mark12323/debug.io) | Multi-module Spring Boot app on Gemini, with separate modules for code review, named-entity recognition, RAG and an MCP bridge, sharing one core and one set of models |
| [**Sent_analysis**](https://github.com/Mark12323/Sent_analysis) | SST-2 sentiment classifier served from Java: a Hugging Face tokenizer and ONNX Runtime inference through DJL, in a Spring Boot project |

<sub>Much of my work at Spavecraft and InSpace is private and doesn't show up in the activity graph.</sub>

## Toolbox

<p>
  <img src="https://skillicons.dev/icons?i=java,spring,py,pytorch,ts,react,nextjs,rust,postgres,docker,electron,androidstudio,linux,git&theme=dark" alt="Java, Spring, Python, PyTorch, TypeScript, React, Next.js, Rust, PostgreSQL, Docker, Electron, Android Studio, Linux, Git" />
</p>

![Hugging Face](https://img.shields.io/badge/Transformers%20·%20PEFT%20·%20TRL-FFD21E?style=flat-square&logo=huggingface&logoColor=black)
![ONNX](https://img.shields.io/badge/ONNX%20Runtime%20·%20OpenCV-005CED?style=flat-square&logo=onnx&logoColor=white)
![QLoRA](https://img.shields.io/badge/QLoRA-single--GPU%20fine--tuning-6f42c1?style=flat-square)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![JUnit](https://img.shields.io/badge/JUnit-25A162?style=flat-square&logo=junit5&logoColor=white)

## Activity

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=Mark12323&show_icons=true&hide_border=true&bg_color=0d1117&title_color=58a6ff&icon_color=58a6ff&text_color=c9d1d9" />
    <img height="165" src="https://github-readme-stats.vercel.app/api?username=Mark12323&show_icons=true&hide_border=true" alt="GitHub stats" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api/top-langs/?username=Mark12323&layout=compact&hide_border=true&bg_color=0d1117&title_color=58a6ff&text_color=c9d1d9" />
    <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Mark12323&layout=compact&hide_border=true" alt="Top languages" />
  </picture>

  <br/><br/>

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Mark12323/Mark12323/output/github-snake-dark.svg" />
    <img src="https://raw.githubusercontent.com/Mark12323/Mark12323/output/github-snake.svg" alt="Contribution snake" />
  </picture>
</div>

---

<div align="center">
  <b>Working on African-language AI or edge computer vision?</b> I'd love to hear from you. Reach out on
  <a href="https://www.linkedin.com/in/odike-mark-chinedu-51a0bb23a">LinkedIn</a> or
  <a href="https://x.com/mark_odike">X</a>.
</div>
