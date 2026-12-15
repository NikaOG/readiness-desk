# Readiness Desk

An open agentic website that helps a founder see which basics of an investor file are in place: problem, market, business model, traction and documents. Built for the Open Agentic Web Challenge.

## Run it locally

Needs Node.js 22 or newer. From this folder, with the agentic-web repository next to it (the server script comes from its `agentify-website` skill):

```shell
node ../cognizant-agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8080
```

Open http://127.0.0.1:8080/. The checklist works without a key. For the assistant, open **AI model settings** under the chat and add your own key. On `localhost` and `127.0.0.1` the runtime also saves keys in a cookie any local site can read, so use a key with a low spending limit, then select **Delete setup** and close the tab.

## Test it

```shell
node ../cognizant-agentic-web/skills/agentify-website/scripts/build_network.mjs readiness_desk.hocon --manifest agent-manifest.json --check
node --test "tests/*.test.mjs"
```

## Files

- `index.html`, `styles.css`, `script.js`: the page and its page object (answers, counts, reset).
- `rubric.js`: the 26 questions, written by us.
- `site-actions.js`: the four actions the agents can call: `get_review_state`, `get_section_guide`, `set_answers`, `reset_review`.
- `site.js`: mounts the assistant and the confirmation dialog.
- `readiness_desk.hocon`: source of the network. `readiness_desk.network.json`, `agent-mcp.json` and `.well-known/` are generated: do not edit them by hand.
- `agent-manifest.json`, `links.json`: the public manifest.
- `bridge/`: the page other agent sites load. `bridge-actions.js` shares one read, the public checklist guide.
- `runtime/`: the browser runtime, copied unchanged from the challenge repository.
- `tests/`: Node tests with a DOM stand-in and a scripted model.
- `_headers`: headers for Netlify-style hosts (see Hosting).
- `DEVPOST.md`, `VIDEO.md`, `CAPTURES.md`: the entry text, the video script and the screenshot list.

## Network URL

The folder that holds `agent-manifest.json`, then `readiness_desk`: `https://nikaog.github.io/readiness-desk/readiness_desk`. Other agent sites that call it get no page actions except the shared read: their assistant points to this site's page for the review itself.

## Privacy

The assistant sends the visitor's messages, and the page data it reads (the checklist and their answers), to the LLM provider the visitor chooses. Nothing else leaves the page. The visitor's key stays in their browser. Answers are kept in the tab only.

## Hosting

Hosted on GitHub Pages (https://nikaog.github.io/readiness-desk/), which already sends the CORS header on every file, but cannot send `_headers` (so no Content-Security-Policy on `runtime/sandbox-worker.js`). `.nojekyll` makes it serve `.well-known/`. Any static host works over HTTPS. Serve with the headers in `_headers` (Netlify-style; on other hosts set the same headers). Do not add `X-Frame-Options` or `frame-ancestors` for `bridge/`.

## Limits

Static hosting only, with a patched copy of nsdeploy's runtime. `write` actions (recording answers) run without a dialog, as in this runtime; only the reset asks first. A visitor's provider must allow browser (CORS) calls. The network file, including its instructions, is public. Tested here with a scripted model and in a real browser without a key; a live check with a real model key is still to do.
