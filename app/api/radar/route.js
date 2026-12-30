import { XMLParser } from "fast-xml-parser";

const feeds = [
  ["OpenAI", "https://openai.com/news/rss.xml"],
  ["Google DeepMind", "https://deepmind.google/blog/rss.xml"],
];
const parser = new XMLParser({ parseTagValue: false });

async function latest([source, url]) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!response.ok) throw Error(String(response.status));
  const xml = await response.text();
  if (/<!DOCTYPE/i.test(xml)) throw Error("Unexpected document type");
  const items = parser.parse(xml).rss.channel.item;
  const origin = new URL(url).origin;
  let newest;
  for (const { title, link, pubDate } of [items].flat()) {
    const date = Date.parse(pubDate);
    if (
      typeof title !== "string" ||
      !title.trim() ||
      !Number.isFinite(date) ||
      date > Date.now() ||
      date <= (newest?.date ?? 0) ||
      !URL.canParse(link) ||
      new URL(link).origin !== origin
    )
      continue;
    newest = { source, title: title.trim(), link, date };
  }
  return newest;
}

export async function GET() {
  const results = await Promise.allSettled(feeds.map(latest));
  const items = results
    .map((result) => result.value)
    .filter(Boolean)
    .sort((a, b) => b.date - a.date);
  return Response.json(
    { items, checked: Date.now(), partial: items.length < feeds.length },
    {
      status: items.length ? 200 : 503,
      headers: {
        "Cache-Control": items.length
          ? "public, max-age=0, s-maxage=55"
          : "no-store",
      },
    },
  );
}
