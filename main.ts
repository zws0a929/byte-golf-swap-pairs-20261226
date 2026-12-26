import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped, { mode: 0o644 });
