// ごみ収集日を iCalendar（.ics）形式で書き出す。
// 収集日ごとに終日の予定を作り、前日20時に通知（終日予定の開始0時の4時間前）を付ける。
import { allCollectionDays, type Area } from "./schedule";

const REMIND_BEFORE = "-PT4H"; // 前日 20:00

/** RFC 5545 のテキストエスケープ */
function escapeText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** 1行75オクテットで折り返す（UTF-8 の文字の途中では切らない） */
function fold(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = encoder.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // 継続行は先頭の空白1文字ぶん短い
    if (bytes + size > limit) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

const compact = (date: string) => date.replaceAll("-", "");

function nextDay(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

export function buildCalendar(area: Area): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//norifumi-app//gomi-calendar//JA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(`那須塩原市ごみ出し（${area}地区）`)}`,
    "X-WR-TIMEZONE:Asia/Tokyo",
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    "X-PUBLISHED-TTL:P1D",
  ];

  for (const { date, categories } of allCollectionDays(area)) {
    const names = categories.map((c) => c.name).join("・");
    const description = [
      "収集日当日の朝8時30分までに、決められたごみステーションに出してください。",
      ...categories.map((c) => `・${c.name}：${c.description}${c.howTo ? `（${c.howTo}）` : ""}`),
    ].join("\n");

    lines.push(
      "BEGIN:VEVENT",
      `UID:gomi-${area}-${compact(date)}@norifumi-app`,
      // データが変わらない限り同じ内容を返すよう固定値にする
      "DTSTAMP:20261127T000000Z",
      `DTSTART;VALUE=DATE:${compact(date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(date))}`,
      `SUMMARY:${escapeText(`ゴミ出し：${names}`)}`,
      `DESCRIPTION:${escapeText(description)}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(`明日は${names}の日です。朝8時30分までに出しましょう`)}`,
      `TRIGGER:${REMIND_BEFORE}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
