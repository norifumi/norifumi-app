"use client";

import { useState } from "react";
import type { Area } from "./schedule";

// クライアントでマウント後にだけ描画される前提（window を参照する）
export default function CalendarSubscribe({ area }: { area: Area }) {
  const [copied, setCopied] = useState(false);
  const httpsUrl = `${window.location.origin}/calendar/${area}.ics`;
  const webcalUrl = httpsUrl.replace(/^https?:/, "webcal:");
  const googleUrl = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(httpsUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では URL 欄から手でコピーしてもらう
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-300 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="font-bold">前日20時に通知を受け取る</h2>
      <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {area}地区の収集日をスマホのカレンダーに登録すると、前日の20時に「明日は○○の日です」と通知されます。
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <a
          href={webcalUrl}
          className="rounded-xl bg-emerald-700 py-3 text-center font-bold text-white transition-colors hover:bg-emerald-800"
        >
          iPhone のカレンダーに登録
        </a>
        <a
          href={googleUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-emerald-700 py-3 text-center font-bold text-white transition-colors hover:bg-emerald-800"
        >
          Google カレンダーに登録
        </a>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold">通知が来ないときは</summary>
        <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 leading-6 text-zinc-700 dark:text-zinc-300">
          <li>
            <span className="font-semibold">iPhone：</span>
            登録画面で「通知を削除」がオンだと通知が来ません。設定 → カレンダー → アカウント →
            照会するカレンダー から、このカレンダーの「通知を削除」をオフにしてください。
          </li>
          <li>
            <span className="font-semibold">Google カレンダー：</span>
            購読したカレンダーには通知が引き継がれません。パソコン版の設定 → 「那須塩原市ごみ出し（{area}
            地区）」→「終日の予定の通知」で「1日前 20:00」を追加してください。Android
            では「Google カレンダー」アプリの通知をオンにしておきます。
          </li>
          <li>地区を変更したときは、新しい地区のカレンダーを登録し直してください。</li>
        </ul>
      </details>

      <div className="mt-3 flex items-center gap-2">
        <input
          readOnly
          value={httpsUrl}
          aria-label="カレンダーの URL"
          onFocus={(e) => e.target.select()}
          className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-zinc-50 px-2 py-1.5 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400"
        />
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold dark:border-zinc-700"
        >
          {copied ? "コピーしました" : "URL をコピー"}
        </button>
      </div>
    </section>
  );
}
