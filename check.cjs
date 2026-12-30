const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    for (const width of [390, 1440]) {
      const p = await b.newPage({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      p.on("pageerror", console.error);
      p.setDefaultTimeout(4000);
      await p.route("**/api/radar", (route) =>
        route.fulfill({ status: 503, body: "{}" }),
      );
      async function measure(url) {
        await p.goto(url, { waitUntil: "networkidle" });
        await p.locator("#berita .section-head p").evaluate((el) => {
          el.textContent = "Feed belum tersedia. Menampilkan arsip pilihan.";
        });
        // The desktop hero is intentionally narrower than the HTML reference.
        if (url.startsWith("file:") && width > 950) {
          await p.addStyleTag({
            content: `.hero-intro { grid-template-columns: 1.2fr 1fr; max-width: clamp(800px, 67vw, 1060px) }
                      .hero-copy { max-width: 440px; justify-self: start }`,
          });
        }
        await p.addStyleTag({
          content: "*{animation:none!important;transition:none!important}",
        });
        return p.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              "header,main,footer,header *,main *,footer *",
            ),
            (el) => [
              el.tagName,
              el.offsetLeft,
              el.offsetTop,
              el.offsetWidth,
              el.offsetHeight,
              el.innerText?.trim().replace(/\s+/g, " "),
            ],
          ),
        );
      }
      const a = await measure(
          require("url").pathToFileURL(process.cwd() + "/index.html").href,
        ),
        c = await measure("http://127.0.0.1:3187");
      let diff = c.filter((e, i) => JSON.stringify(e) !== JSON.stringify(a[i]));
      console.log(
        width,
        a.length,
        c.length,
        diff.length,
        diff.slice(0, 4).map((e) => e.slice(0, 5)),
      );
      if (diff.length || a.length !== c.length) throw Error("Layout mismatch");
      if (width < 500) {
        await p.click(".menu");
        await p.click("nav a:first-child");
      }
      await p.click("[data-pocket-tab=report]");
      if (!(await p.isVisible("#pocket-report"))) throw Error("tab");
      for (const key of ["basic", "prompt", "ethics", "pocket"]) {
        await p.click("[data-open=" + key + "]");
        await p.waitForSelector("dialog[open] #dialog-title");
        await p.click(".close");
      }
      await p.fill("input", "Test");
      await p.selectOption("select", { index: 1 });
      await p.fill("textarea", "Test");
      const [d] = await Promise.all([
        p.waitForEvent("download"),
        p.click("[type=submit]"),
      ]);
      console.log(d.suggestedFilename());
    }
  } finally {
    await b.close();
  }
})();
