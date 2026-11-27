import type { Metadata } from "next";
import OmikujiBox from "./omikuji-box";

export const metadata: Metadata = {
  title: "おみくじ",
  description: "ボタンひとつで今日の運勢を占えるおみくじアプリ",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center bg-amber-50 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-xl flex-1 flex-col items-center gap-10 px-4 py-16">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-widest text-red-800 dark:text-red-400">
            おみくじ
          </h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            心を静めて、ボタンを押してください。
          </p>
        </header>
        <OmikujiBox />
      </main>
    </div>
  );
}
