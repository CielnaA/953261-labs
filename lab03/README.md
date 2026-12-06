# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Sirimongkolkim Wannasrithanakul|
| **Nickname** | Chae |
| **Student ID** | 692115040 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

w while it waits, and when it fails?__Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page sho
The first await waits for the response, another waits for JSON data.While waiting, the page shows "Loading menu..." If the request fails, the page shows the error message
## AI-use statement

ChatGPT help me with coding part and help me when I stuck in GIT part.