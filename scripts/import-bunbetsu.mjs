// 那須塩原市「ごみ分別一覧（Excel）」を app/gomi/bunbetsu.json に変換する。
//
// 使い方:
//   1. https://www.city.nasushiobara.tochigi.jp/kurashi_tetsuzuki/gomi_recycle/kateigomi/7011.html
//      から最新版の Excel（bunbetsuYYYYMMDD.xlsx）をダウンロード
//   2. 展開する:  tar -xf bunbetsu20260115.xlsx -C <展開先ディレクトリ>
//   3. node scripts/import-bunbetsu.mjs <展開先ディレクトリ> <版の表記（例: R8.1.15）>

import fs from "node:fs";
import path from "node:path";

const [dir, edition] = process.argv.slice(2);
if (!dir || !edition) {
  console.error("usage: node scripts/import-bunbetsu.mjs <xlsx展開先> <版の表記>");
  process.exit(1);
}

const decode = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");

// 共有文字列（ふりがな <rPh> は除く）
const sharedXml = fs.readFileSync(path.join(dir, "xl/sharedStrings.xml"), "utf8");
const strings = [...sharedXml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
  decode(
    [...m[1].replace(/<rPh[\s\S]*?<\/rPh>/g, "").matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)]
      .map((t) => t[1])
      .join(""),
  ),
);

const sheetXml = fs.readFileSync(path.join(dir, "xl/worksheets/sheet1.xml"), "utf8");
const clean = (s) =>
  (s ?? "")
    .replace(/_x000D_/g, "")
    .replace(/[ 　]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();

const items = [];
for (const r of sheetXml.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
  const row = {};
  for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const v = c[3]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
    if (v === undefined) continue;
    row[c[1]] = /t="s"/.test(c[2]) ? strings[Number(v)] : decode(v);
  }
  // A: No. / B: 品名 / C: 品名読み / D: 分別区分 / E: 備考
  if (!/^\d+$/.test(row.A ?? "")) continue;
  items.push([clean(row.B), clean(row.C).replace(/\n/g, " "), clean(row.D), clean(row.E)]);
}

if (items.length === 0) throw new Error("品目が読み取れませんでした");

const out = path.join(import.meta.dirname, "../app/gomi/bunbetsu.json");
fs.writeFileSync(out, JSON.stringify({ edition, items }) + "\n");
console.log(`${items.length} 品目を ${path.relative(process.cwd(), out)} に書き出しました`);
