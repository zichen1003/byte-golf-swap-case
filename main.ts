import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let index = 0; index < data.length; index++) {
  if (data[index] >= 65 && data[index] <= 90) data[index] += 32;
  else if (data[index] >= 97 && data[index] <= 122) data[index] -= 32;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
