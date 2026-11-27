"use client";

import { useSyncExternalStore } from "react";
import {
  addDays,
  AREA_TOWNS,
  DEADLINE,
  formatDate,
  getSchedule,
  nowInTokyo,
  type Area,
  type DaySchedule,
} from "./schedule";

const AREA_KEY = "gomi:area";
const AREA_EVENT = "gomi:area-change";

function subscribeArea(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AREA_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AREA_EVENT, callback);
  };
}

function readArea(): Area | null {
  try {
    const v = localStorage.getItem(AREA_KEY);
    return v === "A" || v === "B" ? v : null;
  } catch {
    return null;
  }
}

function saveArea(area: Area | null) {
  try {
    if (area) localStorage.setItem(AREA_KEY, area);
    else localStorage.removeItem(AREA_KEY);
  } catch {
    // 保存できない環境でも表示は続ける
  }
  window.dispatchEvent(new Event(AREA_EVENT));
}

function subscribeClock(callback: () => void) {
  const id = setInterval(callback, 30_000);
  document.addEventListener("visibilitychange", callback);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", callback);
  };
}

// 文字列で返して、日付か締切状態が変わったときだけ再描画させる
function readClock(): string {
  const { dateKey, minutes } = nowInTokyo();
  const passed = minutes >= DEADLINE.hour * 60 + DEADLINE.minute;
  return `${dateKey}|${passed ? 1 : 0}`;
}

export default function GomiToday() {
  const area = useSyncExternalStore(subscribeArea, readArea, () => null);
  const clock = useSyncExternalStore(subscribeClock, readClock, () => null);

  if (clock === null) {
    return <p className="text-zinc-500">読み込み中…</p>;
  }

  if (area === null) {
    return <AreaPicker />;
  }

  const [today, passed] = clock.split("|");
  const tomorrow = addDays(today, 1);
  const upcoming = Array.from({ length: 6 }, (_, i) => addDays(today, i + 2));

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          <span className="rounded bg-emerald-700 px-2 py-0.5 font-bold text-white">
            {area}地区
          </span>{" "}
          のカレンダーを表示中
        </span>
        <button
          type="button"
          onClick={() => saveArea(null)}
          className="underline underline-offset-2 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          地区を変更
        </button>
      </div>

      <section
        aria-labelledby="today-heading"
        className="rounded-2xl border-2 border-emerald-700 bg-white p-6 shadow-sm dark:bg-zinc-900"
      >
        <h2 id="today-heading" className="text-sm font-semibold text-emerald-800 dark:text-emerald-400">
          今日 {formatDate(today)}
        </h2>
        <TodayBody schedule={getSchedule(area, today)} passed={passed === "1"} />
      </section>

      <section
        aria-labelledby="tomorrow-heading"
        className="rounded-2xl border border-zinc-300 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900"
      >
        <h2 id="tomorrow-heading" className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
          明日 {formatDate(tomorrow)}
        </h2>
        <div className="mt-2">
          <Badges schedule={getSchedule(area, tomorrow)} />
        </div>
      </section>

      <section aria-labelledby="week-heading">
        <h2 id="week-heading" className="mb-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
          この先の予定
        </h2>
        <ul className="divide-y divide-zinc-200 rounded-2xl border border-zinc-300 bg-white dark:divide-zinc-800 dark:border-zinc-700 dark:bg-zinc-900">
          {upcoming.map((d) => (
            <li key={d} className="flex items-center gap-3 px-4 py-2.5">
              <span className="w-28 shrink-0 text-sm text-zinc-600 dark:text-zinc-400">
                {formatDate(d)}
              </span>
              <Badges schedule={getSchedule(area, d)} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function TodayBody({ schedule, passed }: { schedule: DaySchedule; passed: boolean }) {
  if (schedule.status === "unknown") {
    return (
      <p className="mt-3 leading-7">
        この日のカレンダーはまだ登録されていません。市の最新のごみ出しカレンダーを確認してください。
      </p>
    );
  }
  if (schedule.status === "none") {
    return <p className="mt-3 text-2xl font-bold">今日は収集がありません</p>;
  }
  return (
    <>
      <p className="mt-3 text-lg font-semibold">今日出せるごみ</p>
      <ul className="mt-3 flex flex-col gap-3">
        {schedule.categories.map((c) => (
          <li key={c.id} className="flex flex-col gap-1">
            <span className={`w-fit rounded-lg px-3 py-1.5 text-2xl font-bold ${c.badge}`}>
              {c.name}
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              {c.description}
              {c.howTo && <>／{c.howTo}</>}
            </span>
          </li>
        ))}
      </ul>
      <p
        className={`mt-5 rounded-lg px-3 py-2 text-sm font-semibold ${
          passed
            ? "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            : "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"
        }`}
      >
        {passed
          ? "今日の出し時間（午前8時30分まで）は過ぎました"
          : "午前8時30分までにごみステーションへ出しましょう"}
      </p>
    </>
  );
}

function Badges({ schedule }: { schedule: DaySchedule }) {
  if (schedule.status === "unknown") {
    return <span className="text-sm text-zinc-500">未登録</span>;
  }
  if (schedule.status === "none") {
    return <span className="text-sm text-zinc-500">収集なし</span>;
  }
  return (
    <span className="flex flex-wrap gap-1.5">
      {schedule.categories.map((c) => (
        <span key={c.id} className={`rounded px-2 py-0.5 text-sm font-bold ${c.badge}`}>
          {c.short}
        </span>
      ))}
    </span>
  );
}

function AreaPicker() {
  return (
    <section className="flex w-full flex-col gap-5 rounded-2xl border border-zinc-300 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
      <div>
        <h2 className="text-xl font-bold">お住まいの地区を選んでください</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          那須塩原市のごみ出しカレンダーは A地区・B地区 の2種類です。地区は住所ではなく、
          利用するごみステーションの位置で決まります。迷ったらステーションの表示を確認してください。
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {(["A", "B"] as const).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => saveArea(a)}
            className="rounded-xl bg-emerald-700 py-4 text-2xl font-bold text-white transition-colors hover:bg-emerald-800"
          >
            {a}地区
          </button>
        ))}
      </div>
      {(["A", "B"] as const).map((a) => (
        <details key={a} className="text-sm">
          <summary className="cursor-pointer font-semibold">{a}地区の町名一覧</summary>
          <dl className="mt-2 flex flex-col gap-2 leading-6 text-zinc-700 dark:text-zinc-300">
            {AREA_TOWNS[a].map((t) => (
              <div key={t.district}>
                <dt className="font-semibold">{t.district}</dt>
                <dd>{t.towns}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </section>
  );
}
