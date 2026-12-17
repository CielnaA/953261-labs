# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Sirimonngkolkim Wannasrithanakul |
| **Nickname** | Chae |
| **Student ID** | 692115040 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/shop` | 200, the shop |
| _add one row for each of your routes_ | |
GET /api/hello

200, welcome message

GET /api/shop

200, shop information

GET /api/menu

200, all menu items

GET /api/menu?category=drink

200, menu items filtered by category

GET /api/menu/:id

200, one menu item; 404 if not found

POST /api/orders

201, create a new order; 400 if the input is invalid

GET /api/orders

200, all orders

DELETE /api/orders/:id

204, delete an order; 404 if not found

Other /api routes

404, route not found

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](screenshot.png)

## What I learned today

I learn how to use node.js nad express 5 to create api routes.I also learn about JSON request and response.

## AI-use statement

Using AI for app.js and explain some line i dont understand.