# Fraud Fighters (Digital Safety Quiz)

A client-side quiz. No backend, no accounts, no data leaves the phone. Progress and the timer are kept in the browser's `localStorage`.

## Behaviour
- 15 questions, English and Telugu (toggle in the top bar, any time).
- After each answer the team moves on, right or wrong.
- Wrong answers go to the back of the queue and come back until answered correctly. The explanation is shown only when the answer is right, so a wrong answer does not give away the solution.
- The timer is always visible at the top. It is based on the saved start time, so refreshing or reopening the page never resets it. It stops when the last question is answered correctly.
- The completion screen shows the total time, attempts, and the 5 golden rules plus the 1930 helpline.
- No scores, rooms or leaderboard. Teams can show the completion screen to the trainer.

## Files
| File | What it is |
|---|---|
| `index.html` | Page shell with the sticky timer bar |
| `app.js` | Game logic (queue, timer, question types, storage) |
| `questions.js` | **All questions, answers, explanations and UI text in English and Telugu. Edit wording here.** |
| `styles.css` | Mobile-first styling (also supports dark mode) |
| `images/` | The 6 pictures, each in English and Telugu |

## Run locally
```bash
python3 -m http.server 8765 --directory app
```
Then open http://localhost:8765

## Deploy on Render (static site)
1. Put this folder in a Git repository and push it.
2. In Render: **New → Static Site**, connect the repo.
3. **Root Directory:** the folder that contains `index.html` (for example `digital-safety-training/app`).
4. **Build Command:** leave empty (or `echo ok`). **Publish Directory:** `.`
5. Deploy, then share the URL.

## Notes
- The Telugu font (Noto Sans Telugu) loads from Google Fonts. Without internet it falls back to the phone's own Telugu font.
- To reset a team's progress: tap the small ⟲ at the bottom of the page and confirm, or clear site data.
- If browser storage is blocked (private mode), the quiz still works, but a refresh will start over.
- Telugu text needs review by a native speaker before the session.
