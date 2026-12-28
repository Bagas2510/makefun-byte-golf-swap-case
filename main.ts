const fs = require("fs");
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir)[0];
const bytes = fs.readFileSync(inDir + "/" + name);
for (let i = 0; i < bytes.length; i++) {
  const c = bytes[i] | 32;
  if (c > 96 && c < 123) bytes[i] ^= 32;
}
fs.writeFileSync(outDir + "/" + name.replace(/\.in$/, ".out"), bytes);
