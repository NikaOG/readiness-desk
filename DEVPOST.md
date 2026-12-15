# Devpost text: Readiness Desk (Open Agentic Web Challenge)

Paste the sections below into the Devpost form. Everything is written in English, as the form expects. Replace `https://nikaog.github.io/readiness-desk/` and `<YOUTUBE URL>` once they exist.

## Project name
Readiness Desk

## Tagline (one line)
See what an investor will ask for before they ask: a checklist and an agent network that run in your browser.

## Elevator pitch
Readiness Desk is an open agentic website for founders preparing an investor file. A written checklist covers the five basics investors check first (problem, market, business model, traction and documents). Agents walk the founder through it, explain why each question matters, read a paragraph the founder pastes against the checklist, and record answers only when the founder gives them. It never invents a figure and never gives personal financial advice.

## The problem it solves
Many founders reach their first investor conversations with gaps they did not know about: a market size with no method behind it, traction figures that change definition between documents, or no clear list of what to have ready. They learn about the gaps from an investor's silence. Generic chatbots make this worse, because they answer fluently and can supply invented numbers.

Readiness Desk takes the opposite approach. The questions are written by us and stored in the site. Agents read them, they do not make them up. The only figures the tool shows are the ones the founder typed, and counts of the founder's own answers.

## Who it is for
First-time founders and small teams who are about to prepare an investor file and want a clear, honest list of what is in place and what is missing. It is also useful to anyone who helps founders, such as a mentor or a program manager, as a shared checklist with explanations.

## What it does
- **A written rubric of 26 questions** in five sections: problem, market, business model, traction, documents. Each question has a "why investors ask it" line and a "have this ready" line.
- **A self-review page.** The founder answers yes, partly, not yet or not sure, and can add a note about where the evidence lives. The page shows coverage per section and the open points, clearest gaps first.
- **A chat assistant** built from an agent network:
  - a guide agent that reads the review, walks through sections, and records answers when the founder states them;
  - a section reviewer agent that compares a pasted paragraph with one section's questions, flags unsupported claims and figures with no source, and lists what evidence is still needed. It cannot see the chat and cannot change anything.
- **Actions on the page itself.** The agents act through the site's own functions, the same ones the page's controls use: read the review, read a section guide, record answers (reversible, visible on the page), and clear everything (irreversible, so the browser asks the founder to confirm first, with a stale-version check).
- **Honest limits, built in.** It does not value a company, rate an investment, choose investors, verify claims, or give personal financial, legal or tax advice. When asked, it says so plainly.
- **Callable by other agent sites.** The network is public, and the site shares one read-only action with other sites: the public checklist guide, with no one's answers.

## How it follows the Open Agentic Web specification
- **A public JSON network file** (`readiness_desk.network.json`) built from a readable source file, with an agent manifest, a links file and discovery files.
- **A runtime that runs in the browser.** No server of ours is involved. The site is static.
- **A chat interface** with structured replies (tables, choices, forms) that the agents render in the page.
- **Bring your own key.** The visitor picks a provider and enters a key in the settings panel. The key stays in the visitor's own browser. We pay for no model calls, and we hold no keys.
- **A closed peer policy.** The network contacts no other site. Other sites can call it, and only for the public checklist guide.
- **A confirmation step** for the one action that cannot be undone.
- **Tests.** Node tests run the real runtime and the real page code against a scripted model: network validity, grounding rules, each action's behavior and refusals, the confirmation dialog, and the size of each model call.

## Why we think it is useful, and what we are honest about
It is a small tool with a narrow job. It helps a founder see gaps in the basics. It does not tell anyone whether their company is good. "Coverage" means only the share of checklist questions the founder answered yes, with "partly" counting half, and the page says so. The answers stay in the browser tab and disappear when it is closed.

We have not tested it with real founders yet, and we do not claim any users, customers or results. The rubric reflects commonly asked investor topics, written by us. It is not a substitute for advice from a professional.

## Built with
HTML, CSS and JavaScript (ES modules), the Open Agentic Web browser runtime from the challenge repository (the agentify-website skill's runtime, unchanged), Neuro SAN agent network format (HOCON source, JSON output), Node.js for the build and the tests.

## Try it
- Site: https://nikaog.github.io/readiness-desk/
- Video: <YOUTUBE URL>
- To use the assistant, open the "AI model settings" panel under the chat and add your own key for a provider that allows browser calls. The checklist itself works without a key.
- A good first try: ask "Which sections of the checklist should I start with?", then paste a short problem statement and ask whether it answers the problem questions, then ask it to record your answers.

## Mozilla Otari (fill in only if used)
Only if the entry uses Otari credits: add the email of the Otari account here, plus two sentences about a problem met while using it. Leave empty otherwise.

## Challenge notes for the form
- Voice in the video is the presenter's own.
- The manifest's default router is hosted Otari with the model named in the network file. A visitor can pick another provider.
