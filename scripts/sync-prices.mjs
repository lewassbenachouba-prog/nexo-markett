import fs from "node:fs/promises";

const OUTPUT_PATH = new URL("../prices.json", import.meta.url);
const ITEMS = {
  "1": { lego: { url: "https://www.lego.com/fr-fr/product/60414", price: 79.99, inStock: true } },
  "2": { lego: { url: "https://www.lego.com/fr-fr/product/42226", price: 179.99, inStock: true } },
  "3": {},
  "4": {},
  "5": {},
  "6": {},
  "7": {},
  "8": {}
};

const payload = {
  updatedAt: new Date().toISOString(),
  currency: "EUR",
  items: ITEMS
};

await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log("prices.json mis à jour.");
