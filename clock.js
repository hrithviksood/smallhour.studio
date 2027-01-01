/* small hour: the clock, the sky and the year, all on Sydney time. */
{
  const zone = "Australia/Sydney";
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: zone, year: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23"
  });
  const spoken = new Intl.DateTimeFormat("en-AU", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true });

  const sydney = () => {
    const p = {};
    for (const { type, value } of parts.formatToParts(new Date())) p[type] = value;
    return { y: p.year, h: +p.hour % 24, m: +p.minute, s: +p.second };
  };

  const notes = [
    [0, 2, "Within the studio’s working hours."],
    [2, 5, "The small hours. The studio is closed until ten tonight."],
    [5, 22, "The studio’s hours begin at 10 tonight."],
    [22, 24, "Within the studio’s working hours."]
  ];

  let override = null;
  const toggle = $("sky-toggle");

  const tints = document.querySelectorAll('meta[name="theme-color"]');
  let shown = null;
  const setSky = (h) => {
    const natural = (h >= 21 || h < 6) ? "night" : "day";
    const sky = override || natural;
    if (sky !== shown) {
      shown = sky;
      root.dataset.sky = sky;
      /* The browser's own bar follows the page's sky, not the device's light or dark setting. */
      tints.forEach((m) => m.setAttribute("content", sky === "night" ? "#0f1221" : "#f6f5f1"));
    }
    if (toggle) toggle.textContent = sky === "night" ? "View by day" : "View at night";
  };

  if (toggle) toggle.addEventListener("click", () => {
    override = root.dataset.sky === "night" ? "day" : "night";
    setSky(sydney().h);
  });

  const turn = (id, deg) => { const el = $(id); if (el) el.setAttribute("transform", `rotate(${deg.toFixed(2)} 200 200)`); };

  const tick = () => {
    const t = sydney();
    turn("h-hour", (t.h % 12) * 30 + t.m * 0.5);
    turn("h-min", t.m * 6 + t.s * 0.1);
    turn("h-sec", t.s * 6);
    const time = spoken.format(new Date()).replace(/\s?([ap])\.?m\.?$/i, (_, x) => ` ${x.toLowerCase()}m`);
    $("clock-time").textContent = `It's ${time} in Sydney.`;
    $("clock-note").textContent = notes.find(([a, b]) => t.h >= a && t.h < b)[2];
    $("year").textContent = t.y;
    setSky(t.h);
  };

  const sec = $("h-sec");
  if (still && sec) sec.style.display = "none";
  tick();
  setInterval(tick, still ? 30000 : 1000);
}
