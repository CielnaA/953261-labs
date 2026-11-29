// 953261 Lab 2 — Kad Café daily report
// Run:  npm start
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { menuLine, orderTotal, averageOrder, cheapDrinks } from "./src/cafe.js";

console.log("=== Kad Café menu ===");
menu.forEach((item) => console.log(menuLine(item)));

console.log("\n=== Today's orders ===");
// TODO (Part D): print one line per order, e.g.  "A001 Mint — 160 THB"
orders.forEach((order) => {
  console.log(
    `${order.id} ${order.customer} — ${orderTotal(order, menu)} THB`
  );
});
console.log("\n=== Summary ===");
// TODO (Part D): print the number of orders, the total sales and the average order.
console.log(`Orders: ${orders.length}`);

const totalSales = orders.reduce(
  (total, order) => total + orderTotal(order, menu),
  0
);

console.log(`Total sales: ${totalSales} THB`);
console.log(`Average order: ${averageOrder(orders, menu)} THB`);
// TODO (Part D): print the result of your own function (see the lab sheet).
console.log("\n=== Cheap Drinks (50 THB or less) ===");
console.log(cheapDrinks(menu, 50).join("\n"));