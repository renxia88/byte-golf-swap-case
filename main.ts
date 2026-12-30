import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const byte = data[i] | 32;
  if (data[i] > 64 && byte >= 97 && byte <= 122) data[i] ^= 32;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
