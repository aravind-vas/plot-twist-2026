# Plot Twist 2026

Open index.html directly in a browser. No install, sign-in or network required. Tap either side, drag across the road or use the arrow keys. The highlighted lane is locked in as the gate reaches the car. Sound is optional.

## Official run

8 math choices and 8 news questions. Allow 1.6 seconds per math gate and 3.6 per news gate, plus feedback. Total active time is 52.6 seconds. The game pauses in background tabs. Every run starts at $100M and rounds to the nearest million with a $1M floor. Regular news gives 30% upside or a 26% loss. Each prior consecutive news win adds five percentage points to gains, capped at twenty. Gold starts at 85% upside and a miss preserves valuation and streak.

Edit deck.json and engine.js, then run `node build.cjs` with Node 22. Commit the resulting index.html with the source. The eight remaining stories are reserves. Change the storage key for a different track. Serve the repository root on GitHub Pages from main. Only index.html is needed for gameplay.

## Measurement

The score list, gate accuracy, quarter entries, completions, copies and replays are local to this browser. Open High scores → Local analytics. Estimated drop-offs are successive entry counts minus the next step. Copy counts attempts. Clearing storage resets the device leaderboard. No remote data collection. Percentile estimates compare against an equal mix of four simulated profiles, 10,000 each, with independent math/news accuracy assumptions.

| Profile | Math / news | Median |
|---|---|---|
| Random | 50% / 50% | $1.21B |
| Casual | 68% / 62% | $2.13B |
| Optimizer | 97% / 62% | $2.57B |
| Insider | 87% / 92% | $14.57B |

For a shared competition, use a separate backend that accepts versioned lane histories and recomputes results. Client scores can be edited. Keep editions separate and collect only events needed for the funnel.

## Launch

The 15-second vertical clip deliberately chooses the smaller gain, Tesla and the M chip. Suggested caption — “I gave Tesla a space company’s deal and put the wrong chip in a Mac. You have 53 seconds and $100M. What’s your December valuation?”

Before promotion, recruit 10–15 readers across mobile browsers, including LinkedIn, WhatsApp and X. Ask them to play without instructions. Check readability at impact, accidental lane changes, sound, copying and replay. Invite 5–10 testers to post their actual grids after launch. Share the link in relevant founder groups where permitted. Compare first-run accuracy with replay accuracy before replacing stories. No outreach is automated.
