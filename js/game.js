// Игровая часть: очки опыта (XP), ранги, серии верных ответов и награды.
// XP показывает, сколько ты занимаешься. Настоящий уровень английского считается в «Маршруте».
window.Game = (() => {
  const C = window.Core;
  const DAILY_GOAL = 100;
  const RANKS = ["Пассажир", "Турист", "Путешественник", "Бортпроводник", "Пилот", "Капитан", "Наставник", "Легенда"];
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ранг 1 → 2 стоит 100 XP, каждый следующий на 50 дороже.
  function rank(xp = C.state.xp || 0) {
    let n = 1, rest = xp, need = 100;
    while (rest >= need) { rest -= need; n++; need += 50; }
    return { n, rest, need, name: RANKS[Math.min(RANKS.length - 1, Math.floor((n - 1) / 2))] };
  }

  const learned = () => Object.values(C.state.cards).filter(c => c.box >= 3).length;
  const started = () => Object.keys(C.state.cards).length;
  const BADGES = [
    ["first", "👣", "Первый шаг", "Получить первые очки", () => [C.state.xp, 1]],
    ["s3", "🔥", "Разогрев", "3 дня подряд", () => [C.streak(), 3]],
    ["s7", "☀️", "Неделя силы", "7 дней подряд", () => [C.streak(), 7]],
    ["s30", "🏔️", "Месяц без пропусков", "30 дней подряд", () => [C.streak(), 30]],
    ["w10", "❄️", "Первые слова", "Начать 10 слов", () => [started(), 10]],
    ["w100", "📚", "Словарный запас", "Начать 100 слов", () => [started(), 100]],
    ["m50", "💎", "Крепкая память", "Закрепить 50 слов", () => [learned(), 50]],
    ["g5", "✏️", "Грамотей", "Сдать 5 уроков", () => [Object.values(C.state.grammar).filter(x => x >= 80).length, 5]],
    ["d1", "💬", "Первый разговор", "Пройти первый диалог", () => [Object.keys(C.state.dialogs).length, 1]],
    ["d5", "🎙️", "Собеседник", "Пройти 5 диалогов", () => [Object.keys(C.state.dialogs).length, 5]],
    ["x500", "🚀", "Разгон", "Набрать 500 XP", () => [C.state.xp, 500]],
    ["x3000", "✈️", "Взлёт", "Набрать 3000 XP", () => [C.state.xp, 3000]]
  ];

  /* ---------- Эффекты ---------- */
  function party() {
    if (calm()) return;
    const colors = ["#ffd84d", "#ffab2b", "#2383dd", "#7cc6ff", "#ffffff", "#ff6f7d"];
    for (let i = 0; i < 80; i++) {
      const p = document.createElement("span");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      document.body.append(p);
      p.animate([{ transform: "none" }, { transform: `translate(${Math.random() * 200 - 100}px, 105vh) rotate(${Math.random() * 900}deg)` }],
        { duration: 1500 + Math.random() * 1500, easing: "cubic-bezier(.3,.4,.7,1)", fill: "forwards" }).onfinish = () => p.remove();
    }
  }

  let audio;
  function sound(notes) {
    if (!C.state.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      notes.forEach((freq, i) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.09;
        o.type = "triangle";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(audio.destination);
        o.start(t);
        o.stop(t + 0.25);
      });
    } catch (e) { console.warn("Звук недоступен", e); }
  }

  function pop(text) {
    const el = document.createElement("div");
    el.className = "xp-pop";
    el.textContent = text;
    el.style.marginLeft = Math.random() * 80 - 40 + "px";
    document.body.append(el);
    setTimeout(() => el.remove(), 1300);
  }

  function toast(icon, title, text) {
    let box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("role", "status"); document.body.append(box); }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<i>${icon}</i><div><b></b><span></span></div>`;
    el.querySelector("b").textContent = title;
    el.querySelector("span").textContent = text;
    box.append(el);
    setTimeout(() => el.remove(), 4200);
  }

  function checkBadges() {
    let fresh = false;
    for (const [id, icon, title, text, progress] of BADGES) {
      const [have, need] = progress();
      if (have >= need && !C.state.badges.includes(id)) {
        C.state.badges.push(id);
        fresh = true;
        toast(icon, "Награда: " + title, text);
      }
    }
    if (fresh) { C.save(); party(); }
  }

  /* ---------- Начисление ---------- */
  let combo = 0;
  function award(n, why) {
    if (n <= 0) return;
    const before = rank().n, today = C.today(), had = today.xp || 0;
    C.state.xp = (C.state.xp || 0) + n;
    today.xp = had + n;
    C.save();
    pop(`+${n} XP${why ? " · " + why : ""}`);
    const now = rank();
    if (now.n > before) { toast("⭐", "Новый ранг: " + now.n, now.name); party(); sound([523, 659, 784, 1047]); }
    if (had < DAILY_GOAL && today.xp >= DAILY_GOAL) { toast("🎯", "Цель дня выполнена!", DAILY_GOAL + " XP за сегодня"); party(); }
    checkBadges();
    refresh();
  }

  // Верный ответ: очки, звук и бонус за каждые 5 подряд.
  function hit(n) {
    combo++;
    sound([659, 988]);
    award(n);
    if (combo % 5 === 0) { toast("⚡", `Серия ${combo} подряд!`, "Бонус +10 XP"); award(10); }
  }
  function miss() { combo = 0; sound([220]); }

  // Сердце разбивается на весь экран: видно, какая это ошибка из возможных.
  function crack(used, total) {
    document.getElementById("crack")?.remove();
    const left = total - used;
    const heart = "M50 88C20 68 5 50 5 31 5 17 16 7 29 7c9 0 17 5 21 13C54 12 62 7 71 7c13 0 24 10 24 24 0 19-15 37-45 57z";
    const half = (side, points) => `<svg class="${side}" viewBox="0 0 100 95" aria-hidden="true"><clipPath id="crack-${side}"><polygon points="${points}"/></clipPath><path d="${heart}" clip-path="url(#crack-${side})"/></svg>`;
    const box = document.createElement("div");
    box.id = "crack";
    box.setAttribute("role", "alert");
    box.innerHTML = `<div class="crack-heart">
        ${half("l", "0,0 50,0 50,22 40,40 57,54 44,70 50,95 0,95")}${half("r", "50,0 100,0 100,95 50,95 44,70 57,54 40,40 50,22")}
        ${Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg"></i>`).join("")}</div>
      <b>${used} из ${total}</b>
      <span>${left > 1 ? "Ошибка! Соберись 💪" : left === 1 ? "Осталась одна попытка!" : "Уровень заново"}</span>`;
    document.body.append(box);
    const close = () => box.remove();
    box.onclick = close;
    setTimeout(close, left > 1 ? 1800 : 2600);
  }

  // Награда, которую можно получить только раз в день.
  function daily(key, n, why) {
    if (C.today()[key]) return;
    C.today()[key] = true;
    award(n, why);
  }

  /* ---------- Неделя, сундук и заморозка ---------- */
  const FREEZE_PRICE = 50, FREEZE_MAX = 2;

  function weekHtml() {
    C.useFreezes();
    const s = C.state, xp = C.today().xp || 0, opened = s.chest === C.day(), ready = xp >= DAILY_GOAL && !opened;
    const monday = -((new Date(C.day()).getUTCDay() + 6) % 7);
    const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((name, k) => {
      const offset = monday + k, key = C.day(offset);
      const [art, cls] = C.didStudy(key) ? ["🔥", "did"] : s.frozen[key] ? ["❄️", "ice"] : ["", ""];
      return `<span class="${cls} ${offset === 0 ? "now" : ""}"><i>${art}</i>${name}</span>`;
    }).join("");
    return `<section class="card streak-week">
      <div class="sw-top"><h3>🔥 Серия: ${C.streak()} дн.</h3><span>💎 ${s.gems} · ❄️ ${s.freezes}</span></div>
      <div class="sw-days">${days}</div>
      <div class="daybox ${ready ? "ready" : ""}"><i>${opened ? "✅" : "🎁"}</i>
        <div><b>${opened ? "На сегодня всё! 🎉" : ready ? "Сундук дня готов!" : "Сундук дня"}</b>
        ${opened ? `<span>Новый сундук в 00:00 по МСК, ${left()}. Заниматься дальше можно, XP идут.</span>` : ready ? "" : `<span>ещё ${DAILY_GOAL - xp} XP</span><div class="bar"><i style="width:${xp / DAILY_GOAL * 100}%"></i></div>`}</div>
        ${ready ? `<button class="primary" id="open-chest">Открыть</button>` : ""}</div>
      <button id="buy-freeze" ${s.gems < FREEZE_PRICE || s.freezes >= FREEZE_MAX ? "disabled" : ""}>❄️ Заморозка серии за ${FREEZE_PRICE} 💎</button>
      <a class="btn" href="#pet">🐧 Потратить на пингвина</a>
      <p class="muted small">Пропустишь день — заморозка сохранит серию. Больше ${FREEZE_MAX} не накопить.</p>
    </section>`;
  }

  const redraw = () => window.dispatchEvent(new Event("hashchange"));
  function left() {
    const minutes = Math.ceil(C.untilMidnight() / 60000);
    return `через ${Math.floor(minutes / 60)} ч ${minutes % 60} мин`;
  }
  // ровно в полночь по Москве открытая главная сама покажет новый день
  let shownDay = C.day();
  setInterval(() => {
    if (C.day() === shownDay) return;
    shownDay = C.day();
    if (!location.hash || location.hash === "#home") { redraw(); window.Report.morning(); }
  }, 1000);
  document.addEventListener("click", e => {
    const s = C.state;
    if (e.target.closest("#open-chest") && s.chest !== C.day() && (C.today().xp || 0) >= DAILY_GOAL) {
      const gems = 20 + Math.floor(Math.random() * 4) * 5;
      s.chest = C.day();
      s.gems += gems;
      C.save();
      redraw();
      party();
      sound([523, 659, 784, 1047]);
      toast("🎁", `+${gems} 💎 из сундука`, "Ты держишь слово. Так и надо!");
    } else if (e.target.closest("#buy-freeze") && s.gems >= FREEZE_PRICE && s.freezes < FREEZE_MAX) {
      s.gems -= FREEZE_PRICE;
      s.freezes++;
      C.save();
      redraw();
      toast("❄️", "Заморозка куплена", "Один пропущенный день не порвёт серию.");
    }
  });

  /* ---------- Отображение ---------- */
  function refresh() {
    if (window.Rail) window.Rail();
    const box = document.getElementById("hud");
    if (!box) return;
    const r = rank();
    box.innerHTML = `<div class="hud-top"><b>${r.n}</b><span>${r.name}</span><em>🔥 ${C.streak()}</em></div>
      <div class="bar"><i style="width:${r.rest / r.need * 100}%"></i></div><small>${r.rest} / ${r.need} XP</small>`;
  }

  function dailyHtml() {
    const xp = C.today().xp || 0, r = rank();
    return `<div class="card xp-card">
      <div class="medal">${r.n}</div>
      <div><h3>Ранг: ${r.name}</h3><p class="muted small">Сегодня ${xp} из ${DAILY_GOAL} XP ${xp >= DAILY_GOAL ? "✅ цель дня взята" : ""}</p>
      <div class="bar big"><i style="width:${Math.min(100, xp / DAILY_GOAL * 100)}%"></i></div>
      <p class="muted small">До следующего ранга ${r.need - r.rest} XP</p></div></div>`;
  }

  function badgesHtml() {
    const got = BADGES.filter(b => C.state.badges.includes(b[0])).length;
    return `<h2>Награды · ${got} из ${BADGES.length}</h2><div class="badges">${BADGES.map(([id, icon, title, text]) =>
      `<div class="award ${C.state.badges.includes(id) ? "got" : ""}"><i>${icon}</i><b>${title}</b><span>${text}</span></div>`).join("")}</div>`;
  }

  // Извилистая снежная дорога. items: { href, icon, title, sub, state: won | now | locked | open }
  function road(items) {
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const step = 124, xs = [22, 50, 78, 50], trees = ["🌲", "⛄", "🌲", "🌲", "❄️"];
    const points = items.map((_, i) => [xs[i % 4], 66 + i * step]);
    const line = list => list.map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = list[i - 1];
      return `C${px} ${py + step / 2} ${x} ${y - step / 2} ${x} ${y}`;
    }).join(" ");
    let walked = items.findIndex(x => x.state === "now");
    if (walked < 0) walked = items.filter(x => x.state === "won").length - 1;
    const height = items.length * step + 16;
    const stops = items.map((it, i) => {
      const [x, y] = points[i];
      const side = i % 4 < 2 ? "right" : "left";
      const inner = `<i>${it.state === "locked" ? "🔒" : it.icon}</i>${it.state === "now" ? `<em>ты здесь</em>` : ""}<span class="tag"><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></span>`;
      const tree = i % 2 === 0 ? `<span class="tree" style="left:${x < 50 ? 4 : 92}%;top:${y + 34}px" aria-hidden="true">${trees[i % trees.length]}</span>` : "";
      const cls = `stop ${it.state} ${side}`, place = `style="left:${x}%;top:${y}px"`;
      return tree + (it.href ? `<a class="${cls}" ${place} href="${it.href}">${inner}</a>` : `<span class="${cls}" ${place}>${inner}</span>`);
    }).join("");
    return `<div class="road" style="height:${height}px">
      <svg viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">
        <path class="bed" d="${line(points)}"/><path class="snowline" d="${line(points)}"/>
        ${walked > 0 ? `<path class="walked" d="${line(points.slice(0, walked + 1))}"/>` : ""}
      </svg>${stops}</div>`;
  }

  // Праздничный экран после уровня: сам переносит на карту, где пройденное отмечено.
  // Если есть отчёт, экран не закрывается сам: его надо успеть прочитать.
  function done({ title, sub = "", stars, cheer, to, from, next, report, back = "На карту", stay = true }) {
    document.getElementById("celebrate")?.remove();
    const box = document.createElement("div");
    box.id = "celebrate";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = `<div class="done-card"><div class="done-seal">✓</div><h2></h2><p class="done-sub"></p>
      ${stars ? `<div class="stars">${[1, 2, 3].map(x => `<i class="${x <= stars ? "lit" : ""}">★</i>`).join("")}</div>` : ""}
      <div class="done-cheer" hidden><b></b><span></span></div>
      <div class="row center">${next ? `<button class="primary" data-go="next"></button>` : ""}<button class="${next ? "" : "primary"}" data-go="map">${back}</button>${report && stay ? `<button data-go="stay">Остаться</button>` : ""}</div>
      ${report ? "" : `<div class="done-timer"><i></i></div><small class="muted">Сейчас вернёмся на карту. <button class="ghost" data-go="stay">Остаться</button></small>`}</div>`;
    if (report) {
      box.querySelector(".done-card").classList.add("with-report");
      box.querySelector(".done-sub").insertAdjacentHTML("afterend", `<div class="done-report">${report}</div>`);
    }
    box.querySelector("h2").textContent = title;
    box.querySelector(".done-sub").textContent = sub;
    if (cheer) {
      const c = box.querySelector(".done-cheer");
      c.hidden = false;
      c.querySelector("b").textContent = cheer[0];
      c.querySelector("span").textContent = cheer[1];
    }
    if (next) box.querySelector('[data-go="next"]').textContent = next.label;
    document.body.append(box);
    // над отчётом ничего не должно летать, иначе его не прочитать
    if (report) document.querySelectorAll(".confetti, .xp-pop").forEach(x => x.remove());
    else party();
    sound([523, 659, 784, 1047]);

    let timer = report ? null : setTimeout(() => go("map"), 4500);
    const close = () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", close);
      document.removeEventListener("keydown", key);
      box.remove();
    };
    const key = e => { if (e.key === "Escape") close(); };
    function go(where) {
      close();
      if (where === "stay") return;
      if (where === "next") { location.hash = next.href; return; }
      location.hash = to;
      // показываем на карте, что уровень отмечен, и где идти дальше
      setTimeout(() => {
        const passedNode = document.querySelector(`#app a[href="${from}"]`);
        if (passedNode) passedNode.classList.add("just");
        const here = document.querySelector("#app .stop.now, #app .level-tile.now") || passedNode;
        if (here) here.scrollIntoView({ block: "center" });
      }, 120);
    }
    box.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
      if (b.dataset.go !== "stay") return go(b.dataset.go);
      clearTimeout(timer);
      close();
    });
    window.addEventListener("hashchange", close);
    document.addEventListener("keydown", key);
    box.querySelector("button.primary").focus({ preventScroll: true });
  }

  // Плашка сверху: что было не так и как правильно. Не мешает играть, закрывается касанием.
  let fixTimer;
  function fix({ yours, right, why }) {
    let box = document.getElementById("fix");
    if (!box) {
      box = document.createElement("button");
      box.id = "fix";
      box.type = "button";
      box.setAttribute("aria-live", "polite");
      box.onclick = () => box.remove();
      document.body.append(box);
      window.addEventListener("hashchange", () => document.getElementById("fix")?.remove());
    }
    box.innerHTML = `<span class="fix-yours" hidden></span><span class="fix-right">✅ <b></b></span><small hidden></small>`;
    if (yours) { const y = box.querySelector(".fix-yours"); y.hidden = false; y.textContent = "❌ " + yours; }
    box.querySelector("b").textContent = right;
    if (why) { const w = box.querySelector("small"); w.hidden = false; w.textContent = why; }
    clearTimeout(fixTimer);
    fixTimer = setTimeout(() => box.remove(), 5000);
  }

  return { fix, done, road, rank, award, hit, miss, crack, daily, party, sound, refresh, dailyHtml, weekHtml, badgesHtml };
})();
