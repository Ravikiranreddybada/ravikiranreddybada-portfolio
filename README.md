<div align="center">

<a href="https://ravikiranreddy.online">
  <img src="public/profile-sm.jpg" width="116" alt="Bada Ravi Kiran Reddy" />
</a>

# Bada Ravi Kiran Reddy

### Agentic AI and ML workflows built for grounded decisions.

LLM agents. Tool calling. Retrieval. Evaluation. Decision-focused machine learning.

[![Portfolio](https://img.shields.io/badge/Portfolio-ravikiranreddy.online-1457D9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://ravikiranreddy.online)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/badaravikiranreddy)
[![Email](https://img.shields.io/badge/Email-Start_a_conversation-121820?style=for-the-badge&logo=gmail&logoColor=white)](mailto:badaravikiranreddy@gmail.com)

</div>

## GitHub contributions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake-dark.svg">
  <img alt="Animated snake eating Ravi Kiran Reddy's GitHub contributions over the past year" src="https://raw.githubusercontent.com/Ravikiranreddybada/ravikiranreddybada-portfolio/output/snake.svg">
</picture>

The [contribution snake workflow](.github/workflows/contribution-snake.yml) refreshes these images daily. Run it once manually in GitHub Actions to create the `output` branch before the images appear on this page or the website.

---

I am an **AI/ML Engineering Intern at BLP Industry.AI**, building agentic AI, ML pipelines and production data systems. My work starts with models and data, but it does not stop there. I build the APIs, event pipelines, evaluation gates, deployment path and operator-facing experience around them.

My engineering rule is simple: if a system makes a claim, it should be able to show the evidence.

## Agentic AI and ML workflows

### Kairos: decisions under uncertainty

A production-grade supply-chain platform that moves from demand segmentation to probabilistic forecasts, inventory policy and a grounded planning copilot.

- Champion LightGBM: **WAPE 0.324 / MASE 0.726**, with **82.8% coverage** on 80% conformal intervals (synthetic benchmark)
- Champion/challenger promotion with identical folds, a Diebold-Mariano test and one-command rollback
- Monte Carlo supply twin, two-echelon pooling and a four-eyes approval ledger
- LangGraph copilot with 13 typed tools, hybrid RAG, guarded text-to-SQL and a 36-case eval gate

[Live demo](https://kairos-web-mu.vercel.app) / [Source](https://github.com/Ravikiranreddybada/kairos)

### Sahay: safety before fluency

A healthcare assistant designed to serve **1 lakh daily users**, with safety and authorization enforced in the runtime rather than left to the model.

- 11-node LangGraph state machine with human confirmation before every write
- 22 tools across 5 authenticated MCP servers with per-user idempotency and IDOR prevention
- Zero-LLM emergency triage in English, Hinglish and Devanagari
- 78 golden and 24 held-out cases, 141 counterfactual runs and 123 tests
- Exactly-once vaccine reminders and a measured cost of **₹2.3 per conversation**

[Live demo](https://sahay-web-nu.vercel.app) / [Source](https://github.com/Ravikiranreddybada/sahay)

## Production experience

At BLP Industry.AI, I built an Airtel fleet monitoring platform spanning camera and GPS ingest, Gemini-assisted driver monitoring, deterministic alert episodes, role-scoped APIs and operator views. I also engineered a streaming video analytics pipeline for Bengaluru International Airport with deterministic replay for regression checks.

`Python` `FastAPI` `Kafka` `PostgreSQL` `Gemini API` `MediaMTX` `Next.js` `Docker`

## How the portfolio is built

```text
verified S-Prep facts
        |
        v
src/data/profile.js  ->  React sections  ->  accessible motion  ->  static Vite build
        |                                         |
        +-- one content source                    +-- reduced-motion fallback
```

The site uses **React 19**, **Vite 8**, **Tailwind CSS 4**, **Motion**, **Phosphor Icons** and self-hosted **Geist** fonts. It supports system-aware light and dark themes, keyboard navigation, reduced motion and responsive layouts.

Content is deliberately centralized in [`src/data/profile.js`](src/data/profile.js). Project claims and numbers are sourced from the canonical S-Prep resume knowledge base. No decorative metrics and no unverified project claims.

## Run locally

```bash
git clone https://github.com/Ravikiranreddybada/ravikiranreddybada-portfolio.git
cd ravikiranreddybada-portfolio
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm run preview
```

## Repository map

```text
src/
  components/       portfolio sections and shared UI
  data/profile.js   canonical public content
  App.jsx           page composition
  index.css         tokens, themes and motion rules
public/
  profile-sm.jpg    optimized portrait
```

## Current stack

| Layer | Tools |
|---|---|
| AI agents | LangGraph, LangChain, MCP, Claude, Gemini, tool calling, hybrid RAG |
| ML and data | LightGBM, scikit-learn, PyTorch, SHAP, statsmodels, MLflow |
| Backend | Python, FastAPI, Kafka, PostgreSQL, TimescaleDB, MongoDB, Redis, DuckDB |
| Frontend and 3D | TypeScript, React, Next.js, Three.js, React Three Fiber, Tailwind CSS |
| MLOps and cloud | Docker, Kubernetes, MLflow, GitHub Actions, Terraform, OpenTelemetry, GCP, AWS |

---

<div align="center">

**The polished interface is the visible layer. The real work is making every result traceable.**

[Open the portfolio](https://ravikiranreddy.online) | [Read the code](src) | [Get in touch](mailto:badaravikiranreddy@gmail.com)

</div>
