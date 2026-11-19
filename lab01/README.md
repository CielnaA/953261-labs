# 953261 Lab 1 — First Node.js Server

| | |
|---|---|
| **Name** | _your full name_ |
| **Nickname** | _your nickname_ |
| **Student ID** | _6xxxxxxxx_ |
| **Section** | 701 |

## How to run

```bash
cd lab01
npm start
```

Then open <http://localhost:3000> and <http://localhost:3000/api/me>.

## What I learned today

When I type a URL in the browser, it sends an HTTP request to the Node.js server running on port 3000. The server checks the request method and path (req.method and req.url) and sends back a matching HTTP status code, headers, and body—such as HTML for /, JSON for /api/me, or a 404 HTML page for unknown paths. The browser then receives that response and renders it on screen.

## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what (e.g., "ChatGPT to explain a Git error message"). If no, write "No AI tools used."_

ChatGPT to explain the api code