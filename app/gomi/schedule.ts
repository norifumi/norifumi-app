// 那須塩原市 令和8年度版ごみ出しカレンダー（A地区・B地区）をもとにしたデータ。
// 出典: https://www.city.nasushiobara.tochigi.jp/kurashi_tetsuzuki/gomi_recycle/kateigomi/1/index.html
// 収集日は曜日固定ではなく市が日付ごとに定めているため、月別カレンダーを日付単位で転記している。

export type Area = "A" | "B";

export type CategoryId =
  | "kanen"
  | "funen"
  | "shinbun"
  | "danbo"
  | "kamipa"
  | "pet"
  | "kan"
  | "chabin"
  | "sonotabin"
  | "tray"
  | "shoden"
  | "denchi"
  | "hakka";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
  howTo?: string;
  /** カレンダーの配色に合わせた Tailwind クラス */
  badge: string;
};

export const CATEGORIES: Record<CategoryId, Category> = {
  kanen: {
    id: "kanen",
    name: "可燃ごみ",
    short: "可燃",
    description: "燃やせるごみ",
    howTo: "指定ごみ袋（可燃用）に入れ、はみ出さないよう口をしばって出す",
    badge: "bg-red-600 text-white",
  },
  funen: {
    id: "funen",
    name: "不燃ごみ",
    short: "不燃",
    description: "燃やせないごみ（飲料以外の缶もこちら）",
    howTo: "指定ごみ袋（不燃用）に入れ、口をしばって出す",
    badge: "bg-sky-300 text-zinc-900",
  },
  shinbun: {
    id: "shinbun",
    name: "新聞",
    short: "新聞",
    description: "新聞紙",
    howTo: "ひもで十字にしばって出す",
    badge: "bg-yellow-300 text-zinc-900",
  },
  danbo: {
    id: "danbo",
    name: "段ボール",
    short: "段ボ",
    description: "断面が波形の段ボール",
    howTo: "ひもで十字にしばって出す",
    badge: "bg-amber-300 text-zinc-900",
  },
  kamipa: {
    id: "kamipa",
    name: "紙パック・雑誌",
    short: "紙パ・雑誌",
    description: "紙パック、雑誌・その他の紙",
    howTo: "ひもで十字にしばって出す",
    badge: "bg-purple-300 text-zinc-900",
  },
  pet: {
    id: "pet",
    name: "ペットボトル",
    short: "ペット",
    description: "透明なペットボトル（キャップは拠点回収へ）",
    howTo: "透明な袋（45ℓまで）に入れ、口をしばって出す",
    badge: "bg-blue-600 text-white",
  },
  kan: {
    id: "kan",
    name: "缶",
    short: "缶",
    description: "飲料の缶（1辺25cmまで）",
    howTo: "透明な袋（45ℓまで）に入れ、口をしばって出す",
    badge: "bg-zinc-300 text-zinc-900",
  },
  chabin: {
    id: "chabin",
    name: "茶色のびん",
    short: "茶びん",
    description: "茶色のびん",
    badge: "bg-amber-800 text-white",
  },
  sonotabin: {
    id: "sonotabin",
    name: "その他のびん",
    short: "その他びん",
    description: "茶色以外のびん",
    badge: "bg-green-300 text-zinc-900",
  },
  tray: {
    id: "tray",
    name: "白色トレイ・発泡スチロール",
    short: "トレイ",
    description: "白色トレイ・白色発泡スチロール",
    badge: "bg-orange-400 text-zinc-900",
  },
  shoden: {
    id: "shoden",
    name: "小型家電",
    short: "小電",
    description: "小型家電（個人情報を含まないもの）",
    howTo: "電池・発火性危険ごみとは別の袋に入れて出す",
    badge: "bg-pink-300 text-zinc-900",
  },
  denchi: {
    id: "denchi",
    name: "電池",
    short: "電池",
    description: "乾電池・ボタン電池・小型充電式電池（モバイルバッテリー含む）",
    howTo: "充電式電池は電極にテープを貼り、別の袋に入れて出す",
    badge: "bg-yellow-700 text-white",
  },
  hakka: {
    id: "hakka",
    name: "発火性危険ごみ",
    short: "発火",
    description: "スプレー缶・ガスボンベなど",
    howTo: "中身を使い切り、穴は空けずに別の袋に入れて出す",
    badge: "bg-purple-700 text-white",
  },
};

/** カレンダー表記 → 分別区分 */
const LABELS: Record<string, CategoryId[]> = {
  可燃: ["kanen"],
  不燃: ["funen"],
  新聞: ["shinbun"],
  段ボ: ["danbo"],
  紙パ: ["kamipa"],
  ペット: ["pet"],
  缶: ["kan"],
  茶びん: ["chabin"],
  その他びん: ["sonotabin"],
  トレイ: ["tray"],
  小電: ["shoden", "denchi", "hakka"],
};

// 「日付+カレンダー表記」をスペース区切りで並べたもの。記載のない日は収集なし。
const RAW: Record<Area, Record<string, string>> = {
  A: {
    "2026-11":
      "2可燃 3不燃 4トレイ 5可燃 6缶 9可燃 10茶びん 11新聞 12可燃 13ペット 16可燃 17小電 18紙パ 19可燃 20缶 23可燃 24その他びん 25段ボ 26可燃 27ペット 30可燃",
    "2026-12":
      "1不燃 2トレイ 3可燃 4缶 7可燃 8茶びん 9新聞 10可燃 11ペット 14可燃 15小電 16紙パ 17可燃 18缶 21可燃 22その他びん 23段ボ 24可燃 25ペット 28可燃 29不燃 30トレイ 31可燃",
    "2027-01":
      "4可燃 5茶びん 6新聞 7可燃 8ペット 11可燃 12小電 13紙パ 14可燃 15缶 18可燃 19その他びん 20段ボ 21可燃 22ペット 25可燃 26不燃 27トレイ 28可燃 29缶",
    "2027-02":
      "1可燃 2茶びん 3新聞 4可燃 5ペット 8可燃 9小電 10紙パ 11可燃 12缶 15可燃 16その他びん 17段ボ 18可燃 19ペット 22可燃 23不燃 24トレイ 25可燃 26缶",
    "2027-03":
      "1可燃 2茶びん 3新聞 4可燃 5ペット 8可燃 9小電 10紙パ 11可燃 12缶 15可燃 16その他びん 17段ボ 18可燃 19ペット 22可燃 23不燃 24トレイ 25可燃 26缶 29可燃 30茶びん 31新聞",
  },
  B: {
    "2026-11":
      "2缶 3可燃 4トレイ 5不燃 6可燃 9ペット 10可燃 11新聞 12茶びん 13可燃 16缶 17可燃 18紙パ 19小電 20可燃 23ペット 24可燃 25段ボ 26その他びん 27可燃 30缶",
    "2026-12":
      "1可燃 2トレイ 3不燃 4可燃 7ペット 8可燃 9新聞 10茶びん 11可燃 14缶 15可燃 16紙パ 17小電 18可燃 21ペット 22可燃 23段ボ 24その他びん 25可燃 28缶 29可燃 30トレイ 31不燃",
    "2027-01":
      "4ペット 5可燃 6新聞 7茶びん 8可燃 11缶 12可燃 13紙パ 14小電 15可燃 18ペット 19可燃 20段ボ 21その他びん 22可燃 25缶 26可燃 27トレイ 28不燃 29可燃",
    "2027-02":
      "1ペット 2可燃 3新聞 4茶びん 5可燃 8缶 9可燃 10紙パ 11小電 12可燃 15ペット 16可燃 17段ボ 18その他びん 19可燃 22缶 23可燃 24トレイ 25不燃 26可燃",
    "2027-03":
      "1ペット 2可燃 3新聞 4茶びん 5可燃 8缶 9可燃 10紙パ 11小電 12可燃 15ペット 16可燃 17段ボ 18その他びん 19可燃 22缶 23可燃 24トレイ 25不燃 26可燃 29ペット 30可燃 31新聞",
  },
};

function parse(raw: Record<string, string>): Map<string, CategoryId[]> {
  const map = new Map<string, CategoryId[]>();
  for (const [month, entries] of Object.entries(raw)) {
    for (const entry of entries.split(/\s+/)) {
      const m = entry.match(/^(\d{1,2})(.+)$/);
      const ids = m && LABELS[m[2]];
      if (!m || !ids) throw new Error(`カレンダーデータが不正です: ${month} ${entry}`);
      map.set(`${month}-${m[1].padStart(2, "0")}`, ids);
    }
  }
  return map;
}

const SCHEDULE: Record<Area, Map<string, CategoryId[]>> = {
  A: parse(RAW.A),
  B: parse(RAW.B),
};

const COVERED_MONTHS = new Set(Object.keys(RAW.A));
const LAST_MONTH = [...COVERED_MONTHS].sort().at(-1)!;

export type DaySchedule =
  | { status: "collect"; categories: Category[] }
  | { status: "none" }
  | { status: "unknown" };

/** dateKey は "YYYY-MM-DD"（日本時間） */
export function getSchedule(area: Area, dateKey: string): DaySchedule {
  if (!COVERED_MONTHS.has(dateKey.slice(0, 7))) return { status: "unknown" };
  const ids = SCHEDULE[area].get(dateKey);
  if (!ids) return { status: "none" };
  return { status: "collect", categories: ids.map((id) => CATEGORIES[id]) };
}

/** 登録済みの全収集日（日付順） */
export function allCollectionDays(area: Area): { date: string; categories: Category[] }[] {
  return [...SCHEDULE[area].entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, ids]) => ({ date, categories: ids.map((id) => CATEGORIES[id]) }));
}

/** from 以降（from を含む）で category を収集する日を最大 count 件返す。登録済みの範囲だけを探す */
export function nextCollectionDates(
  area: Area,
  category: CategoryId,
  from: string,
  count: number,
): string[] {
  const result: string[] = [];
  for (let d = from; result.length < count; d = addDays(d, 1)) {
    const s = getSchedule(area, d);
    if (s.status === "unknown") {
      // 登録範囲より前なら先へ進み、後ろなら打ち切る
      if (d.slice(0, 7) > LAST_MONTH) break;
      continue;
    }
    if (s.status === "collect" && s.categories.some((c) => c.id === category)) result.push(d);
  }
  return result;
}

export const DEADLINE = { hour: 8, minute: 30 };

/** 日本時間の現在日時を "YYYY-MM-DD" と経過分で返す */
export function nowInTokyo(date = new Date()): { dateKey: string; minutes: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return {
    dateKey: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export function formatDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const wd = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}月${d}日（${wd}）`;
}

export const AREA_TOWNS: Record<Area, { district: string; towns: string }[]> = {
  A: [
    {
      district: "黒磯地区",
      towns:
        "青木、阿波町、安藤町、板室、春日町、鹿野崎（東北自動車道北側）、上郷屋、亀山、北栄町、清住町、木綿畑、黒磯（旧国道4号北側）、越堀、小結、材木町、埼玉（東北自動車道北側）、埼玉（東北自動車道南側のうち埼玉街道・埼玉外周道路東側）、桜町、塩野崎（東北自動車道北側）、鴫内、新町、新緑町、末広町、大黒町、高砂町、高林、中央町、寺子、洞島、戸田、豊浦（旧国道4号北側のうち埼玉街道東側）、豊浦（JR南側）、豊浦北町、豊住町、鳥野目、中内（東北自動車道北側）、鍋掛、並木町、西岩崎、西新町、野間、橋本町、原町、東豊浦、東原、東大和町、細竹、松浦町、箕輪、美原町、無栗屋（東北自動車道北側）、百村、箭坪、弥生町、油井、湯宮、豊町、若草町、若葉町、渡辺",
    },
    {
      district: "西那須野・箒根地区",
      towns:
        "井口（国道4号北側）、一区町、折戸、上赤田（国道400号東側）、上横林、北赤田、北二つ室、下永田1～8丁目、太夫塚1～6丁目、二区町、西遅沢（国道4号北側）、西富山（国道4号北側）、西三島1～7丁目、接骨木、東赤田、東遅沢（国道4号北側）、東三島1～6丁目、二つ室、三島1～5丁目、緑1～2丁目、南赤田（旧国道400号東側）、横林",
    },
  ],
  B: [
    {
      district: "黒磯地区",
      towns:
        "大原間、大原間西1～2丁目、鹿野崎（東北自動車道南側）、上厚崎、上大塚新田、上中野、唐杉、木曽畑中、北弥六、北和田、共墾社、共墾社1丁目、沓掛、沓掛1～3丁目、黒磯（旧国道4号南側）、黒磯幸町、埼玉（東北自動車道南側のうち埼玉街道・埼玉外周道路西側）、笹沼、佐野、三本木、塩野崎（東北自動車道南側）、塩野崎新田、島方、下厚崎、下中野、新朝日、住吉町、東栄1～2丁目、豊浦（旧国道4号北側のうち埼玉街道西側）、豊浦町、豊浦中町、豊浦南町、中内（東北自動車道南側）、錦町、沼野田和、波立、東小屋、方京1～3丁目、本郷町、本町、前弥六、前弥六南町、宮町、無栗屋（東北自動車道南側）、山中新田",
    },
    {
      district: "西那須野・箒根地区",
      towns:
        "東町、あたご町、井口（国道4号南側）、石林、宇都野、扇町、遅野沢、金沢、上赤田（国道400号西側）、上大貫、五軒町、三区町、下大貫、下田野、新南、関根、関谷、千本松、高阿津、高柳、槻沢、永田町、西赤田、西朝日町、西遅沢（国道4号南側）、西幸町、西栄町、西富山（国道4号南側）、西原町、西大和、東遅沢（国道4号南側）、東関根、蟇沼、南赤田（旧国道400号西側）、南郷屋1～5丁目、南町、睦、四区町",
    },
    { district: "塩原地区", towns: "上塩原、塩原、中塩原、湯本塩原" },
  ],
};
