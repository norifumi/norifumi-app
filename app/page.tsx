import type { Metadata } from "next";
import GomiToday from "./gomi/gomi-today";

export const metadata: Metadata = {
  title: "今日のゴミ出し｜那須塩原市",
  description: "那須塩原市のごみ出しカレンダーから、今日出せるごみを表示します",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-emerald-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="flex w-full max-w-xl flex-1 flex-col items-center gap-8 px-4 py-12">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-emerald-800 dark:text-emerald-400">
            今日のゴミ出し
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            那須塩原市 令和8年度版ごみ出しカレンダー対応
          </p>
        </header>
        <GomiToday />
        <footer className="text-center text-xs leading-5 text-zinc-500">
          収集日当日の早朝から午前8時30分までに出してください。1月1日〜3日は収集なし。
          <br />
          正確な情報は
          <a
            href="https://www.city.nasushiobara.tochigi.jp/kurashi_tetsuzuki/gomi_recycle/kateigomi/1/index.html"
            className="underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            那須塩原市のごみ出しカレンダー
          </a>
          でご確認ください。
        </footer>
      </main>
    </div>
  );
}
