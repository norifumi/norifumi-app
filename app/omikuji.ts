export type Fortune = {
  name: string;
  weight: number;
  color: string;
  message: string;
  details: {
    label: string;
    text: string;
  }[];
};

export const FORTUNES: Fortune[] = [
  {
    name: "大吉",
    weight: 10,
    color: "text-red-600",
    message: "何事も思いのままに進む最高の運勢。迷わず一歩を踏み出しましょう。",
    details: [
      { label: "願望", text: "思いのほか早く叶う" },
      { label: "仕事", text: "大きな成果あり" },
      { label: "恋愛", text: "良縁に恵まれる" },
      { label: "健康", text: "心身ともに充実" },
    ],
  },
  {
    name: "中吉",
    weight: 15,
    color: "text-rose-600",
    message: "努力が実を結ぶとき。周りへの感謝を忘れずに。",
    details: [
      { label: "願望", text: "焦らず待てば叶う" },
      { label: "仕事", text: "協力者が現れる" },
      { label: "恋愛", text: "誠実さが鍵" },
      { label: "健康", text: "規則正しい生活を" },
    ],
  },
  {
    name: "小吉",
    weight: 20,
    color: "text-orange-600",
    message: "小さな幸せが積み重なる日。身近なところに喜びあり。",
    details: [
      { label: "願望", text: "少しずつ近づく" },
      { label: "仕事", text: "地道な作業が吉" },
      { label: "恋愛", text: "会話を大切に" },
      { label: "健康", text: "よく眠ること" },
    ],
  },
  {
    name: "吉",
    weight: 25,
    color: "text-amber-600",
    message: "穏やかで安定した運勢。いつも通りを心がけて。",
    details: [
      { label: "願望", text: "人の助けで叶う" },
      { label: "仕事", text: "現状維持が最善" },
      { label: "恋愛", text: "自然体が魅力に" },
      { label: "健康", text: "散歩が良し" },
    ],
  },
  {
    name: "末吉",
    weight: 15,
    color: "text-lime-700",
    message: "今は種まきの時期。後になるほど運気が開けます。",
    details: [
      { label: "願望", text: "時間はかかるが叶う" },
      { label: "仕事", text: "準備を怠らずに" },
      { label: "恋愛", text: "焦りは禁物" },
      { label: "健康", text: "無理をしないこと" },
    ],
  },
  {
    name: "凶",
    weight: 10,
    color: "text-slate-600",
    message: "慎重に行動すれば災いは避けられます。ここからは上がるだけ。",
    details: [
      { label: "願望", text: "今は見送るが吉" },
      { label: "仕事", text: "確認を念入りに" },
      { label: "恋愛", text: "言葉選びに注意" },
      { label: "健康", text: "早めの休養を" },
    ],
  },
  {
    name: "大凶",
    weight: 5,
    color: "text-zinc-800 dark:text-zinc-300",
    message: "めったに出ない珍しいくじ。境内に結んで厄を落としましょう。",
    details: [
      { label: "願望", text: "仕切り直しの時" },
      { label: "仕事", text: "基本に立ち返る" },
      { label: "恋愛", text: "自分を大切に" },
      { label: "健康", text: "養生第一" },
    ],
  },
];

export const LUCKY_ITEMS = [
  "お守り",
  "ハンカチ",
  "緑茶",
  "手帳",
  "鈴",
  "折り紙",
  "おにぎり",
  "万年筆",
  "傘",
  "招き猫",
];

export const LUCKY_COLORS = ["赤", "白", "金", "紺", "若草色", "桜色", "紫"];

export function drawFortune(): Fortune {
  const total = FORTUNES.reduce((sum, f) => sum + f.weight, 0);
  let r = Math.random() * total;
  for (const f of FORTUNES) {
    r -= f.weight;
    if (r < 0) return f;
  }
  return FORTUNES[FORTUNES.length - 1];
}

export function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
