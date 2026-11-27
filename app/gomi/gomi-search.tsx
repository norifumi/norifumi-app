"use client";

import { useId, useState } from "react";
import { classify, search, toItems, type Item } from "./bunbetsu";
import { CATEGORIES, formatDate, nextCollectionDates, type Area } from "./schedule";

type Dictionary = { edition: string; items: Item[] };

export default function GomiSearch({ area, today }: { area: Area; today: string }) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [dict, setDict] = useState<Dictionary | null>(null);
  const [loadError, setLoadError] = useState(false);

  // 分別一覧（約900品目）は最初に検索するときだけ読み込む
  function ensureLoaded() {
    if (dict || loadError) return;
    import("./bunbetsu.json")
      .then((m) => setDict({ edition: m.default.edition, items: toItems(m.default) }))
      .catch(() => setLoadError(true));
  }

  const results = dict ? search(dict.items, query) : [];

  return (
    <section
      aria-labelledby={`${inputId}-heading`}
      className="rounded-2xl border border-zinc-300 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <h2 id={`${inputId}-heading`} className="font-bold">
        このごみ、いつ出せる？
      </h2>
      <label htmlFor={inputId} className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">
        品名を入力すると、分別と次に出せる日がわかります
      </label>
      <input
        id={inputId}
        type="search"
        value={query}
        onFocus={ensureLoaded}
        onChange={(e) => {
          ensureLoaded();
          setQuery(e.target.value);
        }}
        placeholder="例：電池、スプレー缶、フライパン"
        autoComplete="off"
        className="mt-3 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/30 dark:border-zinc-700 dark:bg-zinc-950"
      />

      <div aria-live="polite">
        {loadError && (
          <p className="mt-3 text-sm text-red-700 dark:text-red-300">
            分別一覧を読み込めませんでした。ページを再読み込みしてください。
          </p>
        )}
        {query.trim() && dict && results.length === 0 && (
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            「{query}」は見つかりませんでした。別の言い方（ひらがな・素材名など）でも試してください。
          </p>
        )}
        {results.length > 0 && (
          <ul className="mt-3 flex flex-col gap-3">
            {results.map((item) => (
              <Result key={item.name} item={item} area={area} today={today} />
            ))}
          </ul>
        )}
      </div>

      {dict && query.trim() && (
        <p className="mt-3 text-xs text-zinc-500">
          出典：那須塩原市「ごみ分別一覧」（{dict.edition}現在）
        </p>
      )}
    </section>
  );
}

function Result({ item, area, today }: { item: Item; area: Area; today: string }) {
  const { ids, guidance } = classify(item);
  const label = ids.length > 0 ? ids.map((id) => CATEGORIES[id].name).join("・") : item.category;

  return (
    <li className="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-bold">{item.name}</span>
        <span className="text-zinc-400">→</span>
        {ids.length > 0 ? (
          ids.map((id) => (
            <span
              key={id}
              className={`rounded px-2 py-0.5 text-sm font-bold ${CATEGORIES[id].badge}`}
            >
              {CATEGORIES[id].name}
            </span>
          ))
        ) : (
          <span className="rounded bg-zinc-700 px-2 py-0.5 text-sm font-bold text-white">
            {label}
          </span>
        )}
      </div>

      {ids.map((id) => {
        const dates = nextCollectionDates(area, id, today, 2);
        return (
          <p key={id} className="mt-2 text-sm">
            <span className="text-zinc-600 dark:text-zinc-400">
              {ids.length > 1 ? `${CATEGORIES[id].name}の` : ""}次に出せる日：
            </span>
            <span className="font-semibold">
              {dates.length > 0
                ? dates.map((d) => (d === today ? `${formatDate(d)}＝今日` : formatDate(d))).join("、")
                : "登録済みのカレンダーにはありません"}
            </span>
          </p>
        );
      })}

      {item.note && (
        <p className="mt-2 whitespace-pre-line text-sm text-zinc-700 dark:text-zinc-300">{item.note}</p>
      )}
      {guidance && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{guidance}</p>}
    </li>
  );
}
