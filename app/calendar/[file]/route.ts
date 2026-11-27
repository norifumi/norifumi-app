import { buildCalendar } from "../../gomi/ical";

// /calendar/A.ics と /calendar/B.ics をビルド時に生成する
// （cacheComponents 有効時は、リクエスト情報を読まない GET はプリレンダーされる）

const FILES = { "A.ics": "A", "B.ics": "B" } as const;

export function generateStaticParams() {
  return Object.keys(FILES).map((file) => ({ file }));
}

export async function GET(_req: Request, ctx: RouteContext<"/calendar/[file]">) {
  const { file } = await ctx.params;
  const area = FILES[file as keyof typeof FILES];
  if (!area) return new Response("Not Found", { status: 404 });

  return new Response(buildCalendar(area), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="gomi-${area}.ics"`,
    },
  });
}
