# Don's Idea Lab

A growing showcase of understandable business ideas and working prototypes.

## First idea: MarginMate

**Customer:** freelancers and solo studios. **Problem:** underpricing projects by forgetting costs and profit. **Solution:** transparent project pricing from hours, hourly compensation, expenses, contingency and target margin.

Working features: three sample projects, live calculation, USD/KRW/EUR/GBP formatting (not conversion), local-browser saves (latest 10), load/delete, text export, print-to-PDF, responsive gallery and a clear business-model explanation. Proposed monetization: free calculator, optional $9/month proposal toolkit. No payments or paid service is implemented.

## Run

Requires Node.js 22+. No third-party dependencies, accounts, API keys or installation step.

    npm start

Open http://127.0.0.1:4318/.

    npm test

## Layout

- public/index.html: idea gallery
- public/ideas/2026-12-12-marginmate/: first MVP
- public/style.css: shared design system
- server.mjs: loopback-only static server; exposes only public/
- tests/: calculation regression tests

Add a new dated folder under public/ideas/ and a card to the gallery for each new idea. There is no daily generation schedule yet.

## Hosting

This checkout runs on the owner's Mac via the user LaunchAgent com.donkim.idealab, starting at login and restarting on unexpected exit. The Mac must remain awake and connected; the agent is not a pre-login system daemon.

Public showcase: https://donkimc.github.io/donkim-newbusinessideas-go/

GitHub Pages publishes only public/ after tests pass on main, using .github/workflows/pages.yml. It does not depend on the Mac being online.

Local service: http://127.0.0.1:4318/. Optional Mac-hosted public access through Tailscale Funnel remains blocked until the tailnet owner enables Funnel. No public Funnel route is active.

After the owner enables Funnel, inspect existing configuration, then run:

    tailscale funnel --bg 4318
    tailscale funnel status

Expose only this static server. Never expose the repository root, .openclaw, credentials or the OpenClaw Gateway. GitHub Pages publishes only public/; all paths are relative.

## Privacy and scope

Calculator data stays in the browser. Saved quotes use localStorage and do not synchronize. Hosting providers may retain connection metadata. There are no third-party fonts, analytics or runtime dependencies. The calculator does not include taxes or payment fees, and is not financial advice. Proposed premium features are explicitly marked as unbuilt.

## Verification

Seven Node tests cover sample pricing, zero margin, margin versus markup, KRW-scale numbers, rounding, invalid values, and margins 0–80%. Browser checks cover presets, validation, local save/load/delete, currency formatting, text download and print invocation. Mobile overflow checked at 390px. See tests and source for the exact formulas.

## License

Public visibility does not mean public-domain licensing. No license grant has been selected by the owner.
