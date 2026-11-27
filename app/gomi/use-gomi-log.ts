"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabase } from "../lib/supabase";
import type { Area, CategoryId } from "./schedule";

export type LogEntry = { collectedOn: string; createdAt: string };

export type GomiLog =
  | { status: "disabled" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | {
      status: "ready";
      entries: Map<string, LogEntry>;
      record: (date: string, area: Area, categories: CategoryId[]) => Promise<void>;
      undo: (date: string) => Promise<void>;
      saving: boolean;
    };

type Row = { collected_on: string; created_at: string };

/** since（YYYY-MM-DD）以降のゴミ出し記録を読み込み、追加・取り消しを提供する */
export function useGomiLog(since: string): GomiLog {
  const [entries, setEntries] = useState<Map<string, LogEntry> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const supabase = getSupabase();

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;

    (async () => {
      // ログイン画面なしで使えるよう、端末ごとに匿名ユーザーでサインインする
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        const { error } = await supabase.auth.signInAnonymously();
        if (error) throw error;
      }
      const { data, error } = await supabase
        .from("gomi_logs")
        .select("collected_on, created_at")
        .gte("collected_on", since)
        .returns<Row[]>();
      if (error) throw error;
      if (cancelled) return;
      setEntries(
        new Map(
          data.map((r) => [r.collected_on, { collectedOn: r.collected_on, createdAt: r.created_at }]),
        ),
      );
    })().catch((e: unknown) => {
      if (!cancelled) setError(e instanceof Error ? e.message : String(e));
    });

    return () => {
      cancelled = true;
    };
  }, [supabase, since]);

  const record = useCallback(
    async (date: string, area: Area, categories: CategoryId[]) => {
      if (!supabase) return;
      setSaving(true);
      try {
        const { data, error } = await supabase
          .from("gomi_logs")
          .upsert(
            { collected_on: date, area, categories },
            { onConflict: "user_id,collected_on", ignoreDuplicates: true },
          )
          .select("collected_on, created_at")
          .returns<Row[]>();
        if (error) throw error;
        const createdAt = data[0]?.created_at ?? new Date().toISOString();
        setEntries((prev) => new Map(prev).set(date, { collectedOn: date, createdAt }));
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setSaving(false);
      }
    },
    [supabase],
  );

  const undo = useCallback(
    async (date: string) => {
      if (!supabase) return;
      setSaving(true);
      try {
        const { error } = await supabase.from("gomi_logs").delete().eq("collected_on", date);
        if (error) throw error;
        setEntries((prev) => {
          const next = new Map(prev);
          next.delete(date);
          return next;
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setSaving(false);
      }
    },
    [supabase],
  );

  if (!supabase) return { status: "disabled" };
  if (error) return { status: "error", message: error };
  if (!entries) return { status: "loading" };
  return { status: "ready", entries, record, undo, saving };
}
