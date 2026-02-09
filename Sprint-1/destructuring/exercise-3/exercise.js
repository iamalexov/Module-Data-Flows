let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

 // loop through the order
 // print each item
 // calculate the total price
 // print the final total



console.log("QTY     ITEM                TOTAL");

let grandTotal = 0;

for (let i = 0; i < order.length; i++) {
  const item = order[i];

  const itemTotal = item.quantity * item.unitPricePence;
  grandTotal += itemTotal;

  const qty = String(item.quantity).padEnd(8);
  const name = item.itemName.padEnd(20);
  const total = (itemTotal / 100).toFixed(2);

  console.log(qty + name + total);
}

console.log("Total: " + (grandTotal / 100).toFixed(2));

