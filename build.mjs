// 네온 코트 빌드: src + assets -> 파일 하나로 된 게임
//   node build.mjs            index.html        (GitHub Pages용, 계정 없이 접속)
//   node build.mjs artifact   dist/artifact.html (클로드 아티팩트용)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const artifact = process.argv[2] === "artifact";
const js = readdirSync(new URL("src/", import.meta.url))
  .filter((f) => /^\d\d.*\.js$/.test(f))
  .sort()
  .map((f) => read("src/" + f))
  .join("")
  .replace(/"@@asset:([\w.-]+)@@"/g, (_, f) => '"' + readFileSync(new URL("assets/" + f, import.meta.url)).toString("base64") + '"');
if (/<\/script/i.test(js)) throw new Error("코드 안에 </script> 가 있어요");
const tag = (s) => "<script>\n" + s + "</script>\n";
const scripts = (artifact ? "" : tag(read("src/peerjs.min.js") + "\n")) + tag(js);
const html = read("src/page.html").replace("<!--SCRIPTS-->", () => scripts) + "</body></html>\n";
mkdirSync(new URL("dist/", import.meta.url), { recursive: true });
const out = artifact ? "dist/artifact.html" : "index.html";
writeFileSync(new URL(out, import.meta.url), html);
console.log(out, (html.length / 1e6).toFixed(2) + " MB");
