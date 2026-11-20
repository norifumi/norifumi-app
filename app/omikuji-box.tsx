"use client";

import { useState } from "react";
import {
  drawFortune,
  pick,
  LUCKY_COLORS,
  LUCKY_ITEMS,
  type Fortune,
} from "./omikuji";

type Result = {
  fortune: Fortune;
  luckyItem: string;
  luckyColor: string;
  number: number;
};

export default function OmikujiBox() {
  const [result, setResult] = useState<Result | null>(null);
  const [shaking, setShaking] = useState(false);

  function draw() {
    if (shaking) return;
    setResult(null);
    setShaking(true);
    setTimeout(() => {
      setResult({
        fortune: drawFortune(),
        luckyItem: pick(LUCKY_ITEMS),
        luckyColor: pick(LUCKY_COLORS),
        number: Math.floor(Math.random() * 100) + 1,
      });
      setShaking(false);
    }, 1200);
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <button
        type="button"
        onClick={draw}
        disabled={shaking}
        aria-label="おみくじを引く"
        className={`flex h-48 w-28 flex-col items-center justify-center rounded-lg border-4 border-red-900 bg-red-700 text-white shadow-lg transition-transform hover:scale-105 disabled:cursor-wait ${
          shaking ? "animate-shake" : ""
        }`}
      >
        <span className="text-3xl font-bold [writing-mode:vertical-rl]">
          御神籤
        </span>
      </button>

      <button
        type="button"
        onClick={draw}
        disabled={shaking}
        className="rounded-full bg-red-700 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-red-800 disabled:opacity-60"
      >
        {shaking ? "振っています…" : result ? "もう一度引く" : "おみくじを引く"}
      </button>

      <div aria-live="polite" className="w-full">
        {result && (
          <article className="animate-reveal mx-auto w-full max-w-sm rounded-md border-2 border-red-800 bg-[#fffaf0] p-6 text-zinc-900 shadow-md">
            <p className="text-center text-sm text-zinc-500">
              第{result.number}番
            </p>
            <h2
              className={`my-2 text-center text-6xl font-bold ${result.fortune.color}`}
            >
              {result.fortune.name}
            </h2>
            <p className="mb-5 text-center leading-7">
              {result.fortune.message}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-red-800/30 pt-4">
              {result.fortune.details.map((d) => (
                <div key={d.label} className="contents">
                  <dt className="font-semibold text-red-800">{d.label}</dt>
                  <dd>{d.text}</dd>
                </div>
              ))}
              <dt className="font-semibold text-red-800">ラッキーアイテム</dt>
              <dd>{result.luckyItem}</dd>
              <dt className="font-semibold text-red-800">ラッキーカラー</dt>
              <dd>{result.luckyColor}</dd>
            </dl>
          </article>
        )}
      </div>
    </div>
  );
}
