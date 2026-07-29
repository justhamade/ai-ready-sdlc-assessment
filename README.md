# AI-Ready SDLC Maturity Assessment

A practical 20-question self-assessment for CTOs, CEOs, and technical leaders.
It scores the engineering capabilities that determine how much AI agent
autonomy an organization can safely support.

## What it measures

- Intent and requirements
- Requirements and work-item quality
- Architecture
- Engineering knowledge
- Testing and verification
- Automation and delivery
- Observability and feedback
- Security and governance
- Work design and flow
- Measurement and improvement

The assessment produces a score from 0–40, maps it to one of five maturity
levels, shows a capability-by-capability profile, and identifies the weakest
capability constraining safe autonomy.

## Live assessment

[Take the AI-Ready SDLC Maturity Assessment](https://justhamade.github.io/ai-ready-sdlc-assessment/)

## Framework

The assessment accompanies Justin Hamade's article,
[Your AI Agents Are Only as Mature as Your SDLC](https://medium.com/@justhamade/your-ai-agents-are-only-as-mature-as-your-sdlc-fc4f729cfc21).

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Build the static GitHub Pages version:

```bash
npm run build:pages
```
