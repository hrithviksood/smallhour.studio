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
    [0, 1, "These are the quiet hours. A lot of this gets made now."],
    [1, 5, "The small hours. Even the studio is asleep."],
    [5, 12, "Morning. The making happens tonight."],
    [12, 18, "Afternoon. The quiet hours start at 10 tonight."],
    [18, 22, "Evening. The quiet hours start at 10."],
    [22, 24, "These are the quiet hours. A lot of this gets made now."]
  ];

  let override = null;
  const toggle = $("sky-toggle");

  const setSky = (h) => {
    const natural = (h >= 21 || h < 6) ? "night" : "day";
    const sky = override || natural;
    root.dataset.sky = sky;
    if (toggle) toggle.textContent = sky === "night"
      ? (natural === "night" ? "See it in daylight" : "Back to daylight")
      : (natural === "day" ? "See it after dark" : "Back to the dark");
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
