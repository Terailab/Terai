import { useState, useEffect } from "react";

const day = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const clock = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

export default function Radar() {
  const [feed, setFeed] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch("/api/radar", {
          signal: controller.signal,
        });
        if (!response.ok) throw Error("Feed unavailable");
        const data = await response.json();
        if (!controller.signal.aborted) {
          setFeed(data);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
      }
    }
    refresh();
    const timer = setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      controller.abort();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <>
      <div className="section-head">
        <h2>Perkembangan AI.</h2>
        <p role="status">
          {failed
            ? feed
              ? "Pembaruan tertunda. Menampilkan berita terakhir."
              : "Feed belum tersedia. Menampilkan arsip pilihan."
            : feed
              ? feed.partial
                ? "Sebagian sumber belum tersedia."
                : "Berita terbaru dari OpenAI dan Google DeepMind."
              : "Memeriksa sumber resmi. Menampilkan arsip pilihan."}
          {feed &&
            " Terakhir diperiksa " + clock.format(feed.checked) + " WIB."}
        </p>
      </div>
      {feed ? (
        <div className="newslist">
          {feed.items.map((item) => (
            <a
              className="news"
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={item.source}
            >
              <time dateTime={new Date(item.date).toISOString()}>
                {day.format(item.date)}
              </time>
              <div>
                <h3>{item.title}</h3>
                <div className="source">{item.source}</div>
              </div>
              <span className="more">Baca sumber resmi</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="newslist">
          <a
            className="news"
            href="https://openai.com/index/introducing-gpt-5-2/"
            target="_blank"
            rel="noopener"
          >
            <time dateTime="2025-12-11">11 Des 2025</time>
            <div>
              <h3>OpenAI memperkenalkan GPT-5.2</h3>
              <div className="source">OpenAI · Pengumuman model</div>
            </div>
            <span className="more">Baca sumber resmi</span>
          </a>
          <a
            className="news"
            href="https://www.anthropic.com/news/claude-opus-4-5"
            target="_blank"
            rel="noopener"
          >
            <time dateTime="2025-11-24">24 Nov 2025</time>
            <div>
              <h3>Anthropic merilis Claude Opus 4.5</h3>
              <div className="source">Anthropic · Pengumuman model</div>
            </div>
            <span className="more">Baca sumber resmi</span>
          </a>
        </div>
      )}
    </>
  );
}
