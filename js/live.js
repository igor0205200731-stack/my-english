// Раздел «Живая речь»: разговоры с другом, тренировка на слух и словарик сленга.
window.Live = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, render, esc, shuffle, pick, addWord } = tools;
  const SPEEDS = [[0.8, "🐢 Учебная"], [1, "🙂 Обычная"], [1.25, "⚡ Как в жизни"]];
  const WHERE = { all: ["везде", "ok"], friends: ["с друзьями", "warn"], chat: ["в переписке", "info"] };
  const say = text => C.speak(text, C.state.liveRate);
  const back = `<a class="back" href="#live">← Живая речь</a>`;

  function speedBar() {
    return `<div class="speed" role="group" aria-label="Скорость речи">${SPEEDS.map(([v, n]) => `<button data-speed="${v}" class="${C.state.liveRate === v ? "on" : ""}" aria-pressed="${C.state.liveRate === v}">${n}</button>`).join("")}</div>`;
  }
  function bindSpeed() {
    on("[data-speed]", b => {
      C.state.liveRate = Number(b.dataset.speed);
      C.save();
      document.querySelectorAll("[data-speed]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    });
  }

  function menu() {
    render(`<h1>Говори как свой</h1>
      <div class="picks">
        ${CHATS.map(c => pick({ href: "#live/" + c.id, art: c.art, level: "чат", title: c.title, note: C.state.chats[c.id] ? "пройден" : "🎧 на слух", won: C.state.chats[c.id] })).join("")}
        ${pick({ href: "#live/test", art: "📝", level: "тест", title: "Тест по сленгу", note: C.state.games.slang ? "рекорд " + C.state.games.slang + "/10" : "10 вопросов" })}
        ${pick({ href: "#live/ear", art: "👂", level: "слух", title: "Поймай фразу", note: "gonna, wanna…" })}
        ${pick({ href: "#live/words", art: "😎", level: "слова", title: "Сленг", note: SLANG.reduce((n, g) => n + g.items.length, 0) + " выражений" })}
      </div>
      <h2>🆘 Если не понял</h2>
      <div class="rescue">${RESCUE.map(([en, ru]) => `<button data-say="${esc(en)}"><b>${esc(en)}</b><span>${esc(ru)}</span></button>`).join("")}</div>
      <p class="muted small center">Здесь голос браузера. Настоящих людей слушай ещё в видео и на созвонах.</p>`);
    on("[data-say]", b => say(b.dataset.say));
  }

  // Друг говорит вслух, текст скрыт: сначала пробуешь понять на слух.
  function chat(c) {
    render(`${back}<h1>${c.art} ${c.title}</h1>${speedBar()}<div id="chat"></div><div id="panel"></div>`);
    bindSpeed();
    const key = "c:" + c.id;
    let i = C.state.resume[key] || 0, mistakes = 0;
    for (const [en, ru, replies] of c.turns.slice(0, i)) $("#chat").insertAdjacentHTML("beforeend", `<div class="bubble friend"><b>${esc(en)}</b><span class="ru">${esc(ru)}</span></div><div class="bubble me"><b>${esc(replies[0][0])}</b><span class="ru">${esc(replies[0][1])}</span></div>`);
    const turn = () => {
      const t = c.turns[i];
      if (!t) {
        delete C.state.resume[key];
        C.state.chats[c.id] = true;
        C.track("speaking");
        C.note("talk", "Разговор: " + c.title);
        G.party();
        G.award(30, "разговор пройден");
        $("#panel").innerHTML = `<div class="card right-box center"><h3>Разговор вытянут 🎉</h3><p>Ошибок: ${mistakes}</p><div class="row center"><button id="again">Ещё раз быстрее</button><a class="btn primary" href="#live">Дальше</a></div></div>`;
        $("#again").onclick = () => { C.state.liveRate = 1.25; C.save(); chat(c); };
        return;
      }
      const [en, ru, replies] = t;
      const bubble = document.createElement("div");
      bubble.className = "bubble friend";
      bubble.innerHTML = `<button class="replay">🔊</button> <button class="reveal">👀 Текст</button><div class="hidden-text" hidden><b>${esc(en)}</b><span class="ru">${esc(ru)}</span></div>`;
      $("#chat").append(bubble);
      const show = () => { $(".hidden-text", bubble).hidden = false; $(".reveal", bubble).hidden = true; };
      $(".replay", bubble).onclick = () => say(en);
      $(".reveal", bubble).onclick = show;
      say(en);
      const order = shuffle(replies.map((_, n) => n));
      $("#panel").innerHTML = `<div class="options">${order.map(n => `<button data-n="${n}">${esc(replies[n][0])}</button>`).join("")}</div>`;
      on("#panel [data-n]", b => {
        if (Number(b.dataset.n) !== 0) {
          mistakes++;
          G.miss();
          b.disabled = true;
          b.classList.add("wrong");
          b.insertAdjacentHTML("beforeend", `<span class="ru">${esc(replies[Number(b.dataset.n)][1])}</span>`);
          return;
        }
        show();
        G.hit(10);
        const me = document.createElement("div");
        me.className = "bubble me";
        me.innerHTML = `<b>${esc(replies[0][0])}</b> <button>🔊</button><span class="ru">${esc(replies[0][1])}</span>`;
        $("button", me).onclick = () => say(replies[0][0]);
        $("#chat").append(me);
        i++;
        C.state.resume[key] = i;
        C.save();
        $("#panel").innerHTML = `<div class="row center"><button class="primary" id="next">Дальше →</button></div>`;
        $("#next").onclick = turn;
        $("#next").scrollIntoView({ block: "nearest" });
      });
      $("#panel").scrollIntoView({ block: "nearest" });
    };
    turn();
  }

  function ear() {
    const queue = shuffle(REDUCTIONS).slice(0, 10);
    let i = 0, right = 0;
    const next = () => {
      const q = queue[i];
      if (!q) {
        G.party();
        render(`${back}<div class="card flash"><div class="word">${right}/${queue.length}</div><p>поймано на слух</p><div class="row center"><button class="primary" id="again">Ещё раз</button></div></div>`);
        $("#again").onclick = ear;
        return;
      }
      const [short, full, ru] = q;
      const options = shuffle([ru, ...shuffle(REDUCTIONS.filter(x => x !== q)).slice(0, 2).map(x => x[2])]);
      render(`${back}<h1>👂 ${i + 1}/${queue.length}</h1>${speedBar()}
        <div class="card center"><div class="row center"><button class="primary" id="play">🔊 Слушать</button></div>
          <div class="options">${options.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="fb"></div></div>`);
      bindSpeed();
      $("#play").onclick = () => say(short);
      say(short);
      on("[data-o]", b => {
        const ok = b.dataset.o === ru;
        document.querySelectorAll("[data-o]").forEach(x => { x.disabled = true; if (x.dataset.o === ru) x.classList.add("right"); });
        if (ok) { right++; G.hit(5); } else { b.classList.add("wrong"); G.miss(); }
        $("#fb").innerHTML = `<div class="note"><b class="heard">${esc(short)}</b><div class="muted">= ${esc(full)}</div></div><div class="row center"><button class="primary" id="next">Дальше →</button></div>`;
        $("#next").onclick = () => { i++; next(); };
      });
    };
    next();
  }

  function words() {
    const mine = new Set(C.state.own.map(w => w.en));
    render(`${back}<h1>😎 Сленг</h1>
      <div class="action"><i>📝</i><div><b>Тест по сленгу</b><span>${C.state.games.slang ? "Рекорд " + C.state.games.slang + " из 10" : "10 вопросов"}</span></div><a class="btn primary" href="#live/test">Пройти</a></div>
      ${speedBar()}
      ${SLANG.map((g, gi) => `<h2>${g.title}</h2><div class="slang">${g.items.map(([term, ru, ex, exRu, where], n) => `<div class="term">
        <em class="${WHERE[where][1]}">${WHERE[where][0]}</em><b>${esc(term)}</b><strong>${esc(ru)}</strong>
        <button data-say="${esc(ex)}">${esc(ex)} 🔊</button><span class="ru">${esc(exRu)}</span>
        <button class="add" data-add="${gi}:${n}" ${mine.has(term) ? "disabled" : ""}>${mine.has(term) ? "✓ в карточках" : "＋ учить"}</button></div>`).join("")}</div>`).join("")}
      <p class="muted small center">На уроке с учениками сленг лучше не использовать.</p>`);
    bindSpeed();
    on("[data-say]", b => say(b.dataset.say));
    on("[data-add]", b => {
      const [gi, n] = b.dataset.add.split(":").map(Number);
      const [term, ru, ex] = SLANG[gi].items[n];
      const problem = addWord(term, ru, ex);
      b.textContent = problem ? "✓ уже есть" : "✓ в карточках";
      b.disabled = true;
    });
  }

  function test() {
    const all = SLANG.flatMap(g => g.items), queue = shuffle(all).slice(0, 10);
    let i = 0, right = 0;
    const next = () => {
      const q = queue[i];
      if (!q) {
        C.state.games.slang = Math.max(right, C.state.games.slang || 0);
        C.save();
        if (right >= 7) G.party();
        G.daily("slangXp", right * 3, "тест по сленгу");
        render(`${back}<div class="card flash"><div class="word">${right}/10</div><p>${right >= 7 ? "Отличный результат! 🎉" : "Загляни в словарик и попробуй ещё"}</p><div class="row center"><button class="primary" id="again">Ещё раз</button><a class="btn" href="#live/words">Словарик</a></div></div>`);
        $("#again").onclick = test;
        return;
      }
      const [term, meaning, example, exampleRu] = q;
      const options = shuffle([meaning, ...shuffle([...new Set(all.map(x => x[1]).filter(m => m !== meaning))]).slice(0, 3)]);
      render(`${back}<p class="muted">${i + 1} / 10</p><div class="prompt"><b>${esc(term)}</b><span class="muted">Что это значит?</span></div>
        <div class="options">${options.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fb"></div>`);
      on("[data-k]", b => {
        const ok = options[Number(b.dataset.k)] === meaning;
        document.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (options[Number(x.dataset.k)] === meaning) x.classList.add("right"); });
        if (ok) { right++; G.hit(3); } else { b.classList.add("wrong"); G.miss(); }
        $("#fb").innerHTML = `<div class="note center"><b>${esc(example)}</b><span class="ru">${esc(exampleRu)}</span></div><div class="row center"><button class="primary" id="go">Дальше →</button></div>`;
        $("#go").onclick = () => { i++; next(); };
      });
    };
    next();
  }

  return function live(sub) {
    const c = CHATS.find(x => x.id === sub);
    if (c) return chat(c);
    if (sub === "test") return test();
    if (sub === "ear") return ear();
    if (sub === "words") return words();
    menu();
  };
};
