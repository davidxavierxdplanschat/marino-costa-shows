// As imagens vivem no repositório como texto base64 (assets-src/*.b64.txt)
// porque o envio inicial foi feito por uma ferramenta que só aceita arquivos
// de texto. Antes de cada build, este script restaura os arquivos binários
// reais em public/images/, que são servidos normalmente pelo site.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const srcDir = join(process.cwd(), "assets-src");
const outDir = join(process.cwd(), "public", "images");
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(srcDir)) {
  if (!name.endsWith(".b64.txt")) continue;
  const outName = name.slice(0, -".b64.txt".length);
  const data = Buffer.from(readFileSync(join(srcDir, name), "utf8"), "base64");
  writeFileSync(join(outDir, outName), data);
  console.log(`imagem restaurada: public/images/${outName} (${data.length} bytes)`);
}
