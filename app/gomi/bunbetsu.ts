// 那須塩原市「ごみ分別一覧」の検索。データは scripts/import-bunbetsu.mjs で生成する。
import type { CategoryId } from "./schedule";

export type BunbetsuData = { edition: string; items: string[][] };

export type Item = {
  name: string;
  yomi: string;
  /** 分別一覧に書かれている分別区分 */
  category: string;
  note: string;
};

export type Classification = {
  /** ごみステーションで収集される区分（収集日を引くのに使う）。空なら収集なし */
  ids: CategoryId[];
  /** ステーション以外の出し方などの案内 */
  guidance?: string;
};

const BY_CATEGORY: Record<string, Classification> = {
  可燃ごみ: { ids: ["kanen"] },
  不燃ごみ: { ids: ["funen"] },
  新聞: { ids: ["shinbun"] },
  段ボール: { ids: ["danbo"] },
  "紙パック・雑誌・その他の紙": { ids: ["kamipa"] },
  ペットボトル: { ids: ["pet"] },
  缶類: { ids: ["kan"] },
  "茶色のびん（茶びん）": { ids: ["chabin"] },
  電池: { ids: ["denchi"] },
  発火性危険ごみ: { ids: ["hakka"] },
  小型家電: { ids: ["shoden"] },
  粗大ごみ: {
    ids: [],
    guidance:
      "ごみステーションには出せません。那須塩原クリーンセンターへ持ち込む（10kgあたり150円）、粗大ごみ収集運搬許可業者に依頼する、市の戸別収集（要予約）を利用する、のいずれかです。",
  },
  拠点回収: {
    ids: [],
    guidance:
      "ごみステーションには出せません。市役所・市立公民館などの拠点回収ボックスに入れてください（品目によって置き場所が異なります）。",
  },
  市で処理できないもの: {
    ids: [],
    guidance: "市では収集・処理できません。販売店や専門の業者に相談してください。",
  },
  特定家電製品: {
    ids: [],
    guidance: "家電リサイクル法の対象です。販売店または指定業者に引き取りを依頼してください。",
  },
  動物の死体: {
    ids: [],
    guidance: "ごみステーションには出せません。市のサーキュラーエコノミー課（0287-62-7301）にお問い合わせください。",
  },
};

const TRAY: Classification = {
  ids: ["tray"],
  guidance:
    "拠点回収ボックスにも出せます。色や柄がついているもの、汚れが落ちないもの・においがあるものは可燃ごみです。",
};

/** 分別一覧の区分だけでは収集日が決まらない品目の補正 */
const BY_NAME: Record<string, Classification> = {
  // 一覧では区分が「茶びん」だが、備考どおり色で2つに分かれる
  びん: { ids: ["chabin", "sonotabin"], guidance: "茶色のびんは「茶びん」、茶色以外は「その他びん」の日です。" },
  // 一覧では拠点回収だが、ごみ出しカレンダーに「トレイ」の収集日がある
  白色トレイ: TRAY,
  発泡スチロール: TRAY,
  食品トレイ: TRAY,
};

export function classify(item: Item): Classification {
  return BY_NAME[item.name] ?? BY_CATEGORY[item.category] ?? { ids: [] };
}

export function toItems(data: BunbetsuData): Item[] {
  return data.items.map(([name, yomi, category, note]) => ({ name, yomi, category, note }));
}

/** 全角/半角・カタカナ/ひらがな・大文字/小文字・空白の違いを吸収する */
export function normalize(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/\s+/g, "");
}

export function search(items: Item[], query: string, limit = 30): Item[] {
  const q = normalize(query);
  if (!q) return [];
  const scored: { item: Item; score: number }[] = [];
  for (const item of items) {
    const name = normalize(item.name);
    const yomi = normalize(item.yomi);
    let score: number;
    if (name === q || yomi === q) score = 0;
    else if (name.startsWith(q) || yomi.startsWith(q)) score = 1;
    else if (name.includes(q) || yomi.includes(q)) score = 2;
    else continue;
    scored.push({ item, score });
  }
  scored.sort((a, b) => a.score - b.score || a.item.name.length - b.item.name.length);
  return scored.slice(0, limit).map((s) => s.item);
}
