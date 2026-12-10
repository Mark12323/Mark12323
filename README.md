<div align="center">

# Hey, I'm Mark

<a href="https://github.com/Mark12323">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=18&pause=1200&color=58A6FF&center=true&vCenter=true&width=640&lines=AI+surveillance+that+runs+on+the+edge;Language+AI+for+Igbo%2C+Hausa+%26+Yor%C3%B9b%C3%A1;A+chef+marketplace+for+Port+Harcourt;Building+things+to+understand+them" alt="Typing intro" />
</a>

AI engineer & Java developer · Port Harcourt, Nigeria · Founder of **Spavecraft**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/odike-mark-chinedu-51a0bb23a)
[![X](https://img.shields.io/badge/@mark__odike-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/mark_odike)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@em_demiurge4868)
![Open to roles](https://img.shields.io/badge/open%20to-AI%20%2F%20backend%20roles-2ea44f?style=flat-square)

</div>

---

I build AI products for the places I live and work in: surveillance that runs on an institution's own hardware, language models for the languages people around me actually speak, and marketplaces for how Port Harcourt really buys food.

I also like knowing how things work underneath. When something feels like magic (tensors, memory allocation), I usually end up writing my own version just to understand it.

## Building now

### 🎥 AISurv · CraftView &nbsp;<sub>Spavecraft · private</sub>

A local-first AI surveillance platform for schools, hospitals, offices, estates and campuses. A Java edge service owns the cameras: RTSP capture, motion gating and YOLOv8 person detection on the GPU, with incidents, evidence and audit kept in PostgreSQL. **CraftView**, an Electron + React command centre, sits on top.

- **Done:** milestones M0–M3: camera management, a durable event core, and secure incidents and evidence (hashed clips, retention, legal holds)
- **Now:** phone notifications through a relay for Android and iOS, a face registry, and Gemma 4 integration
- **Stack:** Java 21 · Spring Boot · JavaCV/FFmpeg · OpenCV · ONNX Runtime · PostgreSQL · Electron · React
- **Public UI prototypes:** [FXDASH](https://github.com/Mark12323/FXDASH) (JavaFX) · [electronui](https://github.com/Mark12323/electronui) (Electron)

### 🍲 OyaChop &nbsp;<sub>private</sub>

A customer-to-chef food marketplace for Port Harcourt. Customers post a food need and a budget, nearby chefs send offers, and the customer compares them, chats, pays, tracks the order and leaves a tip. It also covers event catering, a chef cooking at your home, a merit system for chefs and in-app voice calls.

- **Now:** moving to a VPS with GitHub Actions CI/CD, ahead of launch
- **Stack:** Spring Boot 3.5 · Java 21 · React 19 · Vite · Tailwind · PostgreSQL · WebRTC

### 🗣️ Lingua AI &nbsp;<sub>InSpace · private</sub>

Translation, writing and native-voice speech for Igbo, Hausa and Yorùbá, plus [**Kalabari AI**](https://kalabari-ai.vercel.app) for translation and language detection. A Next.js frontend talks to a Spring Boot AI gateway that serves Gemma models fine-tuned with the pipeline below.

### 🧠 GemmaLingua

**[GemmaLingua](https://github.com/Mark12323/GemmaLingua)** teaches Google's Gemma 4 to read and write Igbo. Training is Python (PyTorch, Hugging Face, QLoRA on a single GPU); the pipeline around it is a Java orchestrator I wrote.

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

First training run (top-1 next-token accuracy):

| Stage | Token accuracy | Avg. train loss |
|---|---|---|
| Language modelling | 0.599 | 2.11 |
| EN → IG translation | 0.771 | 1.42 |
| Span infilling | 0.760 | 1.49 |

**Next:** the evaluation harness, comparing the fine-tuned model against base Gemma 4 on unseen Igbo text so the improvement is measured, not claimed.

### 🎟️ DUNESDAY Ticketing

**[DUNESDAY-TICKETING](https://github.com/Mark12323/DUNESDAY-TICKETING)** sells tickets for the Dune + Doom opening-day screening in Port Harcourt (18 Dec 2026). Two seat pools of 206 are enforced in PostgreSQL with `SKIP LOCKED` seat claims, single-transaction baskets and commit-time constraint triggers, so no seat can be sold twice. Paystack or Flutterwave, emailed QR tickets, and phone-camera check-in at the door.

## Shipped

| Product | What it does |
|---|---|
| [**QuietInflame**](https://quietinflame.com) · [![Live](https://img.shields.io/badge/live-quietinflame.com-2ea44f?style=flat-square)](https://quietinflame.com) | Healthcare navigation platform for people living with chronic inflammation. A provider directory built on official US registries (NPPES & CMS), plain-language condition guides, a personal care organizer and a retrieval-grounded AI Navigator. Next.js + Spring Boot, with Stripe and Paystack subscriptions. |
| [**Crucible**](https://crucible.inspace.ng) | System for running and tracking Crucible competitions at InSpace |

## Also in progress

| Project | What it is |
|---|---|
| **Render farm** <sub>InSpace · private</sub> | Render-farm SaaS: a Rust backend with Directus, Postgres and Redis, and dedicated render workers |
| **GroupAlert** <sub>Spavecraft · private</sub> | Android app (Java + a Rust core) that sounds a loud alert when someone posts in chosen Facebook groups |
| **spaceo** <sub>InSpace</sub> | Embedded IoT programming in C++ |

## Built to understand

| Project | What it is | What I learned |
|---|---|---|
| [**JTensor**](https://github.com/Mark12323/JTensor) | Dependency-free tensor library in plain Java | Strides, views, and why a reshape doesn't have to copy |
| [**Java-Arena**](https://github.com/Mark12323/Java-Arena) | Bump-pointer memory arena | Detecting use-after-reset, the hardest part to get right |
| [**PipelineRunner**](https://github.com/Mark12323/PipelineRunner) | Data pipeline for corpus generation | Turning messy text sources into clean training data |

## Other work

| Project | Description |
|---|---|
| [debug.io](https://github.com/Mark12323/debug.io) | Debugging assistant built on Gemini |
| [Sent_analysis](https://github.com/Mark12323/Sent_analysis) | Sentiment analysis in Java |
| [ent_manager](https://github.com/Mark12323/ent_manager) | Enterprise management software |

<sub>Much of my work at Spavecraft and InSpace is private and doesn't show up in the activity graph.</sub>

## Toolbox

<p>
  <img src="https://skillicons.dev/icons?i=java,spring,py,pytorch,ts,react,nextjs,rust,cpp,postgres,docker,electron,androidstudio,linux,git&theme=dark" alt="Java, Spring, Python, PyTorch, TypeScript, React, Next.js, Rust, C++, PostgreSQL, Docker, Electron, Android Studio, Linux, Git" />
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
