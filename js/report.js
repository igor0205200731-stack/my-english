// Отчёты по дням: что пройдено и что выучено. Новый день начинается в 00:00 по Москве.
window.Report = (() => {
  const C = window.Core;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const GROUPS = [["level", "🏆", "Уровни курса"], ["video", "🎬", "Видео"], ["song", "🎧", "Песни и мотивация"], ["game", "🎮", "Игры"], ["talk", "💬", "Разговоры"], ["grammar", "✏️", "Грамматика"], ["phrase", "✍️", "Свои фразы"]];
  const COUNTS = [["words", "🔤", "занятий со словами"], ["listening", "👂", "фраз на слух"], ["speaking", "🎙️", "разговоров"], ["grammar", "✏️", "уроков грамматики"], ["videos", "🎬", "видео и песен"], ["games", "🎮", "игр"]];
  const data = key => C.state.days[key] || {};
  const busy = key => { const d = data(key); return !!(d.xp || (d.log || []).length || COUNTS.some(([f]) => d[f])); };

  const name = offset => offset === 0 ? "Сегодня" : offset === -1 ? "Вчера"
    : new Date(C.day(offset)).toLocaleDateString("ru-RU", { day: "numeric", month: "long", weekday: "short", timeZone: "UTC" });

  function dayHtml(key) {
    const d = data(key), log = d.log || [], learned = d.learned || [];
    if (!busy(key)) return `<p class="muted">Пока пусто. Один уровень — и тут будет что показать.</p>`;
    return `<div class="rtotals"><span><b>${d.xp || 0}</b>XP</span><span><b>${learned.length}</b>новых слов</span><span><b>${log.filter(x => x[0] === "level").length}</b>уровней</span></div>
      ${GROUPS.map(([kind, art, title]) => {
        const mine = log.filter(x => x[0] === kind);
        return mine.length ? `<h3>${art} ${title}</h3><ul class="rlist">${mine.map(x => `<li>${esc(x[1])}</li>`).join("")}</ul>` : "";
      }).join("")}
      ${learned.length ? `<h3>🧠 Что ты выучил(а)</h3><div class="rwords">${learned.map(w => `<span>${esc(w)}</span>`).join("")}</div>` : ""}
      <p class="muted small">${COUNTS.filter(([f]) => d[f]).map(([f, art, text]) => `${art} ${text}: ${d[f]}`).join(" · ")}</p>`;
  }

  function html() {
    const past = [];
    for (let offset = -1; offset >= -30; offset--) if (busy(C.day(offset))) past.push(offset);
    return `<h1>📋 Отчёты</h1>
      <div class="card"><h2>Сегодня</h2>${dayHtml(C.day())}</div>
      ${past.length ? past.map((offset, i) => `<details class="card" ${i ? "" : "open"}><summary><b>${name(offset)}</b> <span class="muted small">+${data(C.day(offset)).xp || 0} XP</span></summary>${dayHtml(C.day(offset))}</details>`).join("")
        : `<p class="muted center">Вчерашних отчётов пока нет. Новый день начинается в 00:00 по Москве.</p>`}`;
  }

  function card() {
    if (!busy(C.day(-1))) return "";
    const d = data(C.day(-1));
    return `<a class="report-link" href="#report"><i>📋</i><span><b>Отчёт за вчера</b><small>+${d.xp || 0} XP · новых слов: ${(d.learned || []).length} · уровней: ${(d.log || []).filter(x => x[0] === "level").length}</small></span><em>▶</em></a>`;
  }

  // Первый заход в новый день: показываем, что было вчера.
  function morning() {
    if (C.state.seenReport === C.day() || !busy(C.day(-1))) return;
    C.state.seenReport = C.day();
    C.save();
    window.Game.done({ title: "Новый день! ☀️", sub: "Вот что было вчера:", report: dayHtml(C.day(-1)), to: location.hash || "#home", back: "Поехали дальше", stay: false });
  }

  return { html, card, morning, dayHtml };
})();
