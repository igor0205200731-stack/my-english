// Мини-игры на слова по уровням: пары, снегопад, спринт и «собери слово».
window.Games = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, render, esc, shuffle, pick } = tools;

  const GAMES = {
    snow: { art: "❄️", title: "Снегопад", tag: "реакция" },
    pairs: { art: "🧊", title: "Пары", tag: "память" },
    sprint: { art: "⏱️", title: "Спринт", tag: "скорость" },
    letters: { art: "🔤", title: "Собери слово", tag: "буквы" },
    flight: { art: "✈️", title: "Полёт", tag: "путешествие" },
    snowman: { art: "⛄", title: "Спаси снеговика", tag: "угадайка" },
    ear: { art: "👂", title: "Услышь", tag: "на слух" },
    gap: { art: "🕳️", title: "Дыра в фразе", tag: "контекст" },
    odd: { art: "🕵️", title: "Кто лишний", tag: "логика" },
    phrase: { art: "🏗️", title: "Стройка фраз", tag: "порядок слов" }
  };

  // Каждый уровень — 10 новых слов, от простых к сложным. Слова между уровнями не повторяются.
  const WORDS = [];
  for (const topic of WORD_TOPICS) for (const line of topic.words.trim().split("\n")) {
    const [en, ru] = line.split("|");
    WORDS.push({ en, ru, title: topic.title, cefr: topic.level });
  }
  for (const group of HARD_WORDS) for (const line of group.words.trim().split("\n")) {
    const [en, ru] = line.split("|");
    WORDS.push({ en, ru, title: group.title, cefr: group.level });
  }
  // 1000 уровней по 20 мирам. Первые уровни дают новые слова, дальше слова возвращаются
  // в новых сочетаниях, режимах и темпе, постепенно смещаясь к трудным.
  const TOTAL = 1000, PER_WORLD = 50;
  const FRESH = Math.floor(WORDS.length / 10);
  const WORLDS = ["Двор", "Деревня", "Город", "Вокзал", "Аэропорт", "Облака", "Горы", "Ледник", "Океан", "Остров", "Лондон", "Нью-Йорк", "Токио", "Дубай", "Офис", "Студия", "Сцена", "Космос", "Вершина", "Легенда"];
  const MODES = { normal: ["", "перевод → слово"], reverse: ["🔄", "слово → перевод"], ear: ["👂", "на слух"], boss: ["👑", "босс"] };

  // одинаковый номер уровня всегда даёт одинаковый набор слов
  function random(seed) {
    return () => {
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function makeLevel(n) {
    let words;
    if (n <= FRESH) words = WORDS.slice((n - 1) * 10, n === FRESH ? WORDS.length : n * 10);
    else {
      const rnd = random(n), from = Math.floor((n - FRESH) / (TOTAL - FRESH) * (WORDS.length - 90));
      const chosen = new Set();
      while (chosen.size < 8) chosen.add(WORDS[from + Math.floor(rnd() * (WORDS.length - from))]);
      while (chosen.size < 10) chosen.add(WORDS[Math.floor(rnd() * WORDS.length)]); // два слова на повторение
      words = [...chosen];
    }
    const mode = n % 25 === 0 ? "boss" : n > 14 && n % 7 === 0 ? "ear" : n > 9 && n % 5 === 0 ? "reverse" : "normal";
    const cefr = words.map(w => w.cefr).sort().pop();
    const world = Math.floor((n - 1) / PER_WORLD);
    const title = n <= FRESH ? words[words.length >> 1].title : WORLDS[world];
    const goal = (n <= FRESH ? 10 : n <= 200 ? 12 : 15) + (mode === "boss" ? 5 : 0);
    return { n, words, title, cefr, mode, world, goal };
  }

  const passed = key => (C.state.games.levels || {})[key] || {};
  const unlocked = key => { let n = 1; while (n < TOTAL && passed(key)[n]) n++; return n; };

  // Слова уровня без одинаковых переводов.
  function deck(level) {
    const seen = new Set();
    return shuffle(level.words.filter(w => !seen.has(w.ru) && seen.add(w.ru)));
  }

  // Похвала на пике: только когда идёт серия.
  const PRAISE = [["Unbelievable!", "Невероятно!"], ["You're on fire!", "Ты в огне!"], ["Insane!", "Это что-то!"], ["Like a native!", "Как носитель!"], ["Nobody can stop you!", "Тебя не остановить!"], ["Pure genius!", "Чистый гений!"], ["Smooth!", "Как по маслу!"], ["Next level!", "Другой уровень!"], ["That was clean!", "Чисто сработано!"], ["Beast mode!", "Режим зверя!"], ["Are you even real?", "Ты вообще настоящий?"], ["Money talks, and so do you!", "Деньги говорят, и ты тоже!"]];
  const WIN = [
    ["New words unlocked. New people unlocked.", "Новые слова — это новые люди, с которыми можно говорить."],
    ["Your future student just got a better teacher.", "У твоего будущего ученика только что стал лучше учитель."],
    ["One step closer to that window seat.", "Ещё на шаг ближе к тому месту у иллюминатора."],
    ["Yesterday you didn't have this level. Today you do.", "Вчера этого уровня у тебя не было. Сегодня есть."],
    ["The next level is scared of you.", "Следующий уровень тебя уже побаивается."],
    ["Ten words richer. Keep collecting.", "Плюс десять слов в копилку. Собирай дальше."],
    ["This is how a language barrier cracks.", "Вот так и трескается языковой барьер."],
    ["Somewhere a client is waiting for these words.", "Где-то клиент ждёт именно этих слов."]
  ];
  const LOSE = [
    ["Snow 1, you 0. The match isn't over.", "Снег 1 : 0. Матч ещё не окончен."],
    ["Your brain saved those words anyway.", "Мозг эти слова всё равно уже записал. Второй заход пойдёт легче."],
    ["Pilots crash in simulators so they fly well.", "Пилоты падают на тренажёре, чтобы хорошо летать. Это был тренажёр."],
    ["A mistake today is a free lesson.", "Сегодняшняя ошибка — бесплатный урок. За другие уроки платят."],
    ["Native speakers forget words too.", "Носители тоже забывают слова. Только спокойнее."],
    ["Slow is smooth, smooth is fast.", "Сначала точно, потом быстро."],
    ["The hard words are the expensive ones.", "Трудные слова — самые дорогие. Ты сейчас за ними."],
    ["Look in the basket. Red ones are your targets.", "Загляни в корзину: красные слова — твои следующие цели."],
    ["Nobody sees this fall. Everybody will see the result.", "Это падение никто не видит. А результат увидят все."],
    ["Breathe. Read. Tap. Again.", "Вдох. Прочитать. Нажать. Ещё раз."]
  ];
  // случайная фраза, но не та же, что в прошлый раз
  function phrase(list, key) {
    const last = C.state.games["last_" + key];
    let i = Math.floor(Math.random() * list.length);
    if (i === last) i = (i + 1) % list.length;
    C.state.games["last_" + key] = i;
    return list[i];
  }

  function burst(x, y, big) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < (big ? 18 : 9); i++) {
      const p = document.createElement("span");
      p.className = "spark";
      p.textContent = big ? ["✨", "🔥", "⭐"][i % 3] : "❄";
      p.style.left = x + "px";
      p.style.top = y + "px";
      document.body.append(p);
      const angle = Math.random() * Math.PI * 2, far = 50 + Math.random() * (big ? 130 : 70);
      p.animate([{ transform: "translate(-50%, -50%) scale(1.2)", opacity: 1 }, { transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far}px) scale(.3)`, opacity: 0 }],
        { duration: 600 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  const back = key => `<a class="back" href="#games/${key}">← Уровни</a>`;
  // «слово — перевод» для любого варианта, английского или русского
  const meaning = x => { const w = WORDS.find(v => v.en === x || v.ru === x); return w ? `${w.en} — ${w.ru}` : x; };
  const ORDER = "Порядок в английском: кто → что делает → остальное. В вопросе помощник (do, is, can) идёт первым.";

  function finish(key, level, score, stars, title, note) {
    const games = C.state.games;
    if (stars) {
      games.levels = games.levels || {};
      games.levels[key] = games.levels[key] || {};
      games.levels[key][level.n] = Math.max(stars, games.levels[key][level.n] || 0);
    }
    games[key] = Math.max(score, games[key] || 0);
    C.track("games");
    if (stars) C.note("game", `${GAMES[key].title}, уровень ${level.n}`);
    C.save();
    if (stars) G.award(10 + stars * 10, "уровень игры");
    const next = stars && level.n < TOTAL;
    const [en, ru] = stars ? phrase(WIN, "win") : phrase(LOSE, "lose");
    C.save();
    const following = next && makeLevel(level.n + 1);
    render(`${back(key)}<div class="card flash">
      <div class="stars">${[1, 2, 3].map(x => `<i class="${x <= stars ? "lit" : ""}">★</i>`).join("")}</div>
      <h2>${title}</h2><p class="muted">${note}</p>
      <div class="cheer"><b>${esc(en)}</b><span>${esc(ru)}</span><button id="say" title="Послушать">🔊</button></div>
      ${following ? `<p class="teaser">${level.n < FRESH ? "Впереди новые слова" : "Впереди"}: <b>${following.words.slice(0, 3).map(w => esc(w.en)).join(" · ")}</b> …</p>` : ""}
      <div class="row center">${next ? `<a class="btn primary play" href="#games/${key}-${level.n + 1}">Уровень ${level.n + 1} →</a>` : ""}<button class="${next ? "" : "primary play"}" id="again">${stars ? "Ещё раз" : "Реванш 💪"}</button></div></div>`);
    if (stars) G.done({
      title: `Уровень ${level.n} пройден!`, sub: note, stars, cheer: [en, ru], to: "#games/" + key, from: `#games/${key}-${level.n}`,
      next: next && { href: `#games/${key}-${level.n + 1}`, label: `Уровень ${level.n + 1} →` }
    });
    $("#say").onclick = () => C.speak(en);
    $("#again").onclick = () => PLAY[key](level);
  }

  function menu() {
    const chats = Object.keys(C.state.phone.done).length;
    render(`<h1>🎮 Игры</h1><div class="picks">${pick({ href: "#phone", art: "📱", level: "общение", title: "Переписка", note: `чат ${Math.min(chats + 1, PHONE.length)} из ${PHONE.length}`, part: chats / PHONE.length * 100 })}${Object.entries(GAMES).map(([key, g]) => {
      const done = Object.keys(passed(key)).length;
      return pick({ href: "#games/" + key, art: g.art, level: g.tag, title: g.title, note: `уровень ${unlocked(key)} из ${TOTAL}`, part: done / TOTAL * 100 });
    }).join("")}</div>`);
  }

  function levels(key, world) {
    const g = GAMES[key], at = unlocked(key), now = makeLevel(at);
    const open = Math.floor((at - 1) / PER_WORLD);
    const shown = world >= 0 && world < WORLDS.length ? world : open;
    const first = shown * PER_WORLD + 1;
    const done = Object.keys(passed(key)).length;
    render(`<a class="back" href="#games">← Игры</a><h1>${g.art} ${g.title}</h1>
      <div class="action"><i>${g.art}</i><div><b>Уровень ${at} <span class="of">из ${TOTAL}</span></b><span>Мир «${WORLDS[now.world]}» · ${esc(now.title)} · ${now.cefr}</span><div class="bar"><i style="width:${done / TOTAL * 100}%"></i></div></div><a class="btn primary play" href="#games/${key}-${at}">▶ Играть</a></div>
      <div class="world-nav">${shown ? `<a class="btn" href="#games/${key}-w${shown - 1}" aria-label="Предыдущий мир">←</a>` : "<span></span>"}
        <div><b>Мир ${shown + 1} из ${WORLDS.length}: ${WORLDS[shown]}</b><span>уровни ${first}–${first + PER_WORLD - 1}${shown > open ? " · 🔒 ещё закрыт" : ""}</span></div>
        ${shown < WORLDS.length - 1 ? `<a class="btn" href="#games/${key}-w${shown + 1}" aria-label="Следующий мир">→</a>` : "<span></span>"}</div>
      <div class="level-grid">${Array.from({ length: PER_WORLD }, (_, i) => {
        const n = first + i, l = makeLevel(n), stars = passed(key)[n], free = stars || n <= at;
        const icon = key === "snow" ? MODES[l.mode][0] : l.mode === "boss" ? "👑" : "";
        const inner = `<b>${free ? n : "🔒"}</b><em>${stars ? "★".repeat(Number(stars)) : (free ? "" : n + " · ") + l.cefr} ${icon}</em>`;
        const cls = `level-tile ${stars ? "won" : n === at ? "now" : free ? "" : "locked"}`;
        return free ? `<a class="${cls}" href="#games/${key}-${n}">${inner}</a>` : `<span class="${cls}">${inner}</span>`;
      }).join("")}</div>
      ${key === "snow" ? `<p class="muted small center">🔄 наоборот · 👂 на слух · 👑 босс</p>` : ""}`);
  }

  const PLAY = {
    pairs(level) {
      const words = deck(level).slice(0, level.n > FRESH ? 8 : 6);
      const tiles = shuffle(words.flatMap((w, i) => [{ i, text: w.en, en: true }, { i, text: w.ru }]));
      let open = null, found = 0, moves = 0, busy = false;
      render(`${back("pairs")}<h1>Уровень ${level.n}: найди пары</h1><p class="muted">Ходов: <b id="moves">0</b></p>
        <div class="memory">${tiles.map((t, n) => `<button data-n="${n}" aria-label="карточка ${n + 1}"><span>❄</span></button>`).join("")}</div>`);
      on("[data-n]", b => {
        const t = tiles[Number(b.dataset.n)];
        if (busy || b.classList.contains("up")) return;
        b.classList.add("up");
        b.innerHTML = `<span>${esc(t.text)}</span>`;
        if (t.en) C.speak(t.text);
        if (!open) { open = { b, t }; return; }
        moves++;
        $("#moves").textContent = moves;
        const first = open;
        open = null;
        if (first.t.i === t.i) {
          first.b.classList.add("right");
          b.classList.add("right");
          G.sound([659, 988]);
          if (++found === words.length) {
            const extra = moves - words.length;
            setTimeout(() => { if (b.isConnected) finish("pairs", level, Math.max(1, 20 - extra), extra <= words.length / 2 ? 3 : extra <= words.length ? 2 : 1, "Все пары найдены!", "Ходов: " + moves); }, 700);
          }
        } else {
          busy = true;
          const a = words[first.t.i], c = words[t.i];
          G.fix({ yours: `${first.t.text} и ${t.text} — не пара`, right: `${a.en} — ${a.ru}`, why: `А ${c.en} — это «${c.ru}».` });
          setTimeout(() => {
            for (const x of [first.b, b]) { x.classList.remove("up"); x.innerHTML = "<span>❄</span>"; }
            busy = false;
          }, 900);
        }
      });
    },

    snow(level) {
      const words = deck(level), goal = level.goal, PEAK = 4;
      const { mode } = level;
      const toRu = mode === "reverse" || mode === "ear";
      const label = w => toRu ? w.ru : w.en;
      let lives = 3, caught = 0, points = 0, combo = 0, i = 0;
      render(`${back("snow")}<div class="game-top"><b id="lives"></b><div class="prompt small-prompt"><small class="muted">${MODES[mode][0]} ${MODES[mode][1]}</small><b id="ask"></b></div><b id="score"></b></div>
        <div class="combo" id="combo"><div class="bar"><i id="meter"></i></div><b id="mode"></b></div>
        <div class="sky" id="sky"><div class="flakes" id="flakes"></div><div id="praise" role="status"></div><img class="preload" src="img/sky-peak.svg" alt=""></div>
        <div class="card basket"><h3>🧺 Поймано <span class="muted small">уровень ${level.n} · ${esc(WORLDS[level.world])} · ${level.cefr}</span></h3><div id="basket"><p class="muted small">Тут появятся слова с переводом.</p></div></div>`);
      const flakes = $("#flakes"), sky = $("#sky");
      const hud = () => {
        const peak = combo >= PEAK;
        $("#lives").textContent = "❤️".repeat(lives);
        $("#score").textContent = `⭐ ${points} · ${caught}/${goal}`;
        $("#meter").style.width = Math.min(100, combo / PEAK * 100) + "%";
        $("#mode").textContent = peak ? `🔥 ПИК ×2 · серия ${combo}` : `до пика: ${PEAK - combo}`;
        $("#combo").classList.toggle("peak", peak);
        sky.classList.toggle("peak", peak);
      };
      const praise = () => {
        const [en, ru] = phrase(PRAISE, "praise");
        $("#praise").innerHTML = `<div class="praise"><b>${esc(en)}</b><span>${esc(ru)}</span></div>`;
        if (combo % 3 === 0) C.speak(en, 1.1);
      };
      const next = () => {
        if (!flakes.isConnected) return;
        if (!lives) return finish("snow", level, points, 0, "Снег победил", `Поймано ${caught} из ${goal} · очков ${points}`);
        if (caught >= goal) return finish("snow", level, points, lives, "Уровень пройден!", `Очков ${points} · жизней ${lives}`);
        const w = words[i++ % words.length];
        const options = shuffle([w, ...shuffle(words.filter(x => x !== w)).slice(0, 3)]);
        // у каждой снежинки своя задержка, поэтому первой падает случайная
        const delays = shuffle([0, 0.3, 0.6, 0.9]);
        // разгоняется с каждой поимкой, но не быстрее потолка, чтобы можно было успеть
        const base = 8.6 - Math.min(level.n, 200) * 0.012 + (toRu ? 0.6 : 0); // перевод читать чуть дольше
        const seconds = Math.max(4.3, base - Math.min(combo, 8) * 0.25 - caught * 0.05);
        if (mode === "ear") {
          $("#ask").innerHTML = `<button id="hear">🔊 Ещё раз</button>`;
          $("#hear").onclick = () => C.speak(w.en);
          C.speak(w.en);
        } else $("#ask").textContent = mode === "reverse" ? w.en : w.ru;
        hud();
        flakes.innerHTML = options.map((o, k) => `<button class="flake" style="left:${k * 25 + 0.5 + Math.random() * 1.5}%;animation-duration:${seconds}s;animation-delay:${delays[k]}s">${esc(label(o))}</button>`).join("");
        let done = false;
        const settle = (ok, button) => {
          if (done) return;
          done = true;
          if (!ok) {
            const tapped = button && button.classList.contains("wrong") ? options[[...flakes.children].indexOf(button)] : null;
            G.fix({ yours: tapped && `${tapped.en} — это «${tapped.ru}»`, right: `${w.en} — ${w.ru}`, why: tapped ? "" : "Снежинка упала. Запомни это слово." });
          }
          const basket = $("#basket");
          if (basket.querySelector("p")) basket.innerHTML = "";
          basket.insertAdjacentHTML("afterbegin", `<span class="catch ${ok ? "ok" : "no"}"><b>${esc(w.en)}</b> ${esc(w.ru)}</span>`);
          flakes.querySelectorAll("button").forEach((b, k) => { b.style.animationPlayState = "paused"; if (options[k] === w) b.classList.add("right"); });
          if (ok) {
            caught++;
            combo++;
            const peak = combo >= PEAK;
            points += peak ? 2 : 1;
            const r = button.getBoundingClientRect();
            burst(r.left + r.width / 2, r.top + r.height / 2, peak);
            G.sound(peak ? [784, 988, 1319] : [659, 988]);
            if (peak) praise(); else if (mode !== "ear") C.speak(w.en);
            if (combo === PEAK) G.party();
          } else {
            lives--;
            combo = 0;
            $("#praise").innerHTML = "";
            sky.classList.remove("shake");
            void sky.offsetWidth; // чтобы тряска проигралась снова
            sky.classList.add("shake");
            G.sound([220]);
          }
          hud();
          setTimeout(next, ok ? 550 : 1500);
        };
        flakes.querySelectorAll("button").forEach((b, k) => {
          b.onclick = () => { if (options[k] !== w) b.classList.add("wrong"); settle(options[k] === w, b); };
          if (options[k] === w) b.addEventListener("animationend", () => settle(false, b));
        });
      };
      next();
    },

    sprint(level) {
      const words = deck(level), goal = level.n > 500 ? 18 : level.n > 100 ? 15 : 10, total = 45;
      let score = 0, left = total, truth = false;
      render(`${back("sprint")}<p class="muted center">Уровень ${level.n} · набери ${goal} за ${total} секунд</p>
        <div class="game-top"><b id="time">${total}</b><div class="bar big"><i id="clock" style="width:100%"></i></div><b id="score">⭐ 0</b></div>
        <div class="prompt"><b id="en"></b><span class="muted">это</span><b id="ru"></b></div>
        <div class="row center"><button class="big-answer no" data-a="0">✖ Нет</button><button class="big-answer yes" data-a="1">✔ Да</button></div>`);
      const next = () => {
        const w = words[Math.floor(Math.random() * words.length)];
        truth = Math.random() < 0.5;
        const other = shuffle(words.filter(x => x.ru !== w.ru))[0];
        $("#en").textContent = w.en;
        $("#ru").textContent = truth ? w.ru : other.ru;
      };
      const clock = $("#clock");
      const timer = setInterval(() => {
        if (!clock.isConnected) return clearInterval(timer);
        left--;
        $("#time").textContent = left;
        clock.style.width = left / total * 100 + "%";
        if (left > 0) return;
        clearInterval(timer);
        const stars = score >= goal * 1.6 ? 3 : score >= goal * 1.3 ? 2 : score >= goal ? 1 : 0;
        finish("sprint", level, score, stars, stars ? "Уровень пройден!" : "Время вышло", `Набрано ${score} из ${goal}`);
      }, 1000);
      on("[data-a]", b => {
        if (left <= 0) return;
        if ((b.dataset.a === "1") === truth) { score++; G.sound([784]); }
        else {
          score = Math.max(0, score - 1);
          G.sound([220]);
          const word = $("#en").textContent, shown = $("#ru").textContent;
          G.fix({ yours: truth ? "" : `«${shown}» — это не ${word}`, right: meaning(word) });
        }
        $("#score").textContent = "⭐ " + score;
        next();
      });
      next();
    },

    letters(level) {
      const words = deck(level).filter(w => /^[a-z' -]{2,24}$/i.test(w.en)).slice(0, 8);
      let i = 0, score = 0;
      const next = () => {
        const w = words[i];
        if (!w) {
          const part = score / words.length;
          return finish("letters", level, score, part === 1 ? 3 : part >= 0.75 ? 2 : part >= 0.5 ? 1 : 0, part >= 0.5 ? "Уровень пройден!" : "Ещё разок", `Без ошибок: ${score} из ${words.length}`);
        }
        let mix = shuffle([...w.en]);
        for (let k = 0; k < 5 && mix.join("") === w.en; k++) mix = shuffle(mix);
        const chosen = [];
        let missed = false;
        render(`${back("letters")}<h1>Уровень ${level.n} · ${i + 1}/${words.length}</h1><div class="prompt"><b>${esc(w.ru)}</b></div>
          <div class="slots" id="slots"></div><div class="bank" id="bank"></div><div class="row center"><button class="ghost" id="skip">🤷 Не знаю</button></div><div id="fb"></div>`);
        const solved = ok => {
          $("#skip").disabled = true;
          document.querySelectorAll("#bank button").forEach(x => x.disabled = true);
          if (ok && !missed) score++;
          C.speak(w.en);
          $("#fb").innerHTML = `<div class="verdict ${ok ? "good" : "bad"}"><div class="answer">${esc(w.en)} = ${esc(w.ru)}</div><button class="primary" id="go">Дальше →</button></div>`;
          $("#go").onclick = () => { i++; next(); };
        };
        const draw = () => {
          $("#slots").innerHTML = chosen.map(k => `<button disabled>${esc(mix[k])}</button>`).join("");
          $("#bank").innerHTML = mix.map((c, k) => `<button data-k="${k}" ${chosen.includes(k) ? "disabled" : ""}>${c === " " ? "␣" : esc(c)}</button>`).join("");
          on("[data-k]", b => {
            const k = Number(b.dataset.k);
            // принимаем только следующую верную букву
            if (mix[k].toLowerCase() !== w.en[chosen.length].toLowerCase()) {
              if (!missed) G.fix({ yours: `${w.en.slice(0, chosen.length)}${mix[k]}…`, right: w.en, why: `«${w.ru}» пишется так: ${[...w.en].join(" · ")}` });
              missed = true;
              b.classList.add("wrong");
              G.sound([220]);
              return;
            }
            chosen.push(k);
            G.sound([523 + chosen.length * 60]);
            draw();
            if (chosen.length === w.en.length) solved(true);
          });
        };
        draw();
        $("#skip").onclick = () => { missed = true; solved(false); };
      };
      next();
    }
  };


  /* ---------- Общий движок игр с вариантами ---------- */
  // make(слово, колода, состояние) → { html, options, correct, say, after, seconds }
  function quiz(key, level, make) {
    const words = deck(level), goal = 10;
    let lives = 3, right = 0, combo = 0, i = 0;
    render(`${back(key)}<div class="game-top"><b id="lives"></b><div class="bar big"><i id="progress"></i></div><b id="score"></b></div>
      <div id="stage"></div><div id="cheer" class="praise-line" role="status"></div>`);
    const stage = $("#stage");
    const hud = () => {
      $("#lives").textContent = "❤️".repeat(lives);
      $("#score").textContent = `${right}/${goal}`;
      $("#progress").style.width = right / goal * 100 + "%";
    };
    const next = () => {
      if (!stage.isConnected) return;
      hud();
      if (!lives) return finish(key, level, right, 0, "Не в этот раз", `Верно ${right} из ${goal}`);
      if (right >= goal) return finish(key, level, right, lives, "Уровень пройден!", "Жизней осталось: " + lives);
      const q = make(words[i++ % words.length], words, { right, goal, lives });
      stage.innerHTML = `${q.html}${q.seconds ? `<div class="bar clockbar"><i style="animation:drain ${q.seconds}s linear forwards"></i></div>` : ""}
        <div class="options">${q.options.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="after"></div>`;
      if (q.say) C.speak(q.say);
      if ($("#replay")) $("#replay").onclick = () => C.speak(q.say);
      let done = false, timer;
      const settle = picked => {
        if (done || !stage.isConnected) return;
        done = true;
        clearTimeout(timer);
        const ok = picked === q.correct;
        if (!ok) G.fix({ yours: picked && meaning(picked), right: meaning(q.correct), why: q.why || (picked ? "" : "Время вышло.") });
        stage.querySelectorAll("[data-k]").forEach(b => {
          b.disabled = true;
          const value = q.options[Number(b.dataset.k)];
          if (value === q.correct) b.classList.add("right");
          else if (value === picked) b.classList.add("wrong");
        });
        const bar = stage.querySelector(".clockbar i");
        if (bar) bar.style.animationPlayState = "paused";
        if (q.after) $("#after").innerHTML = `<div class="note center">${q.after}</div>`;
        if (ok) {
          right++;
          combo++;
          G.sound(combo >= 4 ? [784, 988, 1319] : [659, 988]);
          if (combo >= 4) {
            const [en, ru] = phrase(PRAISE, "praise");
            $("#cheer").innerHTML = `<b>🔥 ${esc(en)}</b> <span>${esc(ru)}</span>`;
          }
        } else {
          lives--;
          combo = 0;
          $("#cheer").innerHTML = "";
          G.sound([220]);
        }
        hud();
        setTimeout(next, ok ? (q.after ? 1400 : 700) : 1900);
      };
      stage.querySelectorAll("[data-k]").forEach(b => b.onclick = () => settle(q.options[Number(b.dataset.k)]));
      if (q.seconds) timer = setTimeout(() => settle(null), q.seconds * 1000);
    };
    next();
  }

  const others = (list, w, field, n) => shuffle(list.filter(x => x[field] !== w[field])).slice(0, n).map(x => x[field]);
  const examples = () => new Map(C.allWords().filter(w => w.ex).map(w => [w.en, w.ex]));
  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  Object.assign(PLAY, {
    flight(level) {
      quiz("flight", level, (w, words, s) => ({
        html: `<div class="airspace"><span class="plane-icon" style="left:${4 + s.right / s.goal * 80}%;top:${8 + (3 - s.lives) * 24}%">✈️</span><span class="goal-flag">🏝️</span></div>
          <div class="prompt"><b>${esc(w.ru)}</b></div>`,
        options: shuffle([w.en, ...others(words, w, "en", 2)]),
        correct: w.en,
        seconds: Math.max(4.5, 8 - level.n * 0.02)
      }));
    },

    ear(level) {
      quiz("ear", level, (w, words) => ({
        html: `<div class="prompt"><button class="primary listen" id="replay">🔊</button><span class="muted">Что ты слышишь?</span></div>`,
        options: shuffle([w.ru, ...others(words, w, "ru", 3)]),
        correct: w.ru,
        say: w.en,
        after: `<b>${esc(w.en)}</b> — ${esc(w.ru)}`
      }));
    },

    gap(level) {
      const ex = examples();
      quiz("gap", level, (w, words) => {
        const sentence = ex.get(w.en), re = new RegExp(`(^|[^A-Za-z])${escapeRe(w.en)}(?![A-Za-z])`, "i");
        const fits = sentence && re.test(sentence);
        return {
          html: fits
            ? `<div class="prompt"><b>${esc(sentence.replace(re, "$1___"))}</b><span class="muted">${esc(RU[sentence] || "")}</span></div>`
            : `<div class="prompt"><b>${esc(w.ru)}</b><span class="muted">Выбери слово</span></div>`,
          options: shuffle([w.en, ...others(words, w, "en", 3)]),
          correct: w.en,
          after: fits ? `${esc(sentence)}` : ""
        };
      });
    },

    odd(level) {
      quiz("odd", level, (w) => {
        const family = WORDS.filter(x => x.title === w.title);
        const same = [w, ...shuffle(family.filter(x => x.en !== w.en)).slice(0, 2)];
        const stranger = shuffle(WORDS.filter(x => x.title !== w.title))[0];
        const all = shuffle([...same, stranger]);
        return {
          html: `<div class="prompt"><b>Что не из темы?</b><span class="muted">Три слова — «${esc(w.title)}»</span></div>`,
          options: all.map(x => x.en),
          correct: stranger.en,
          why: `Лишнее слово из темы «${stranger.title}», остальные из темы «${w.title}».`,
          after: all.map(x => `<b>${esc(x.en)}</b> ${esc(x.ru)}`).join(" · ")
        };
      });
    },

    phrase(level) {
      const ex = examples();
      const long = s => s && s.split(" ").length >= 3 && RU[s];
      let list = level.words.map(w => ex.get(w.en)).filter(long);
      if (list.length < 5) list = list.concat(shuffle([...ex.values()].filter(long)).slice(0, 5 - list.length));
      list = shuffle(list).slice(0, 5);
      let lives = 3, i = 0;
      const next = () => {
        if (!lives) return finish("phrase", level, i, 0, "Стройка встала", `Построено ${i} из ${list.length}`);
        if (i >= list.length) return finish("phrase", level, i, lives, "Уровень пройден!", "Все фразы построены");
        const sentence = list[i], tokens = sentence.split(" ");
        const bank = shuffle(tokens.map((t, k) => k));
        let placed = 0;
        render(`${back("phrase")}<div class="game-top"><b id="lives">${"❤️".repeat(lives)}</b><div class="bar big"><i style="width:${i / list.length * 100}%"></i></div><b>${i + 1}/${list.length}</b></div>
          <div class="prompt"><b>${esc(RU[sentence])}</b></div><div class="slots" id="slots"></div><div class="bank" id="bank">${bank.map(k => `<button data-w="${k}">${esc(tokens[k])}</button>`).join("")}</div><div id="fb"></div>`);
        const solved = () => {
          document.querySelectorAll("#bank button").forEach(b => b.disabled = true);
          C.speak(sentence);
          $("#fb").innerHTML = `<div class="verdict ${lives ? "good" : "bad"}"><div class="answer">${esc(sentence)}</div><button class="primary" id="go">Дальше →</button></div>`;
          $("#go").onclick = () => { if (lives) i++; next(); };
        };
        on("[data-w]", b => {
          // одинаковые слова взаимозаменяемы
          if (tokens[Number(b.dataset.w)] !== tokens[placed]) {
            G.fix({ yours: `${tokens.slice(0, placed).join(" ")} ${tokens[Number(b.dataset.w)]}`.trim(), right: sentence, why: ORDER });
            lives--;
            $("#lives").textContent = "❤️".repeat(lives);
            b.classList.add("wrong");
            setTimeout(() => b.classList.remove("wrong"), 500);
            G.sound([220]);
            if (!lives) solved();
            return;
          }
          b.disabled = true;
          $("#slots").insertAdjacentHTML("beforeend", `<button disabled>${esc(tokens[placed])}</button>`);
          placed++;
          G.sound([523 + placed * 50]);
          if (placed === tokens.length) solved();
        });
      };
      next();
    },

    snowman(level) {
      const words = shuffle(deck(level).filter(w => /^[a-z' -]{3,18}$/i.test(w.en))).slice(0, 5);
      let lives = 3, i = 0, saved = 0;
      const next = () => {
        const w = words[i];
        if (!lives) return finish("snowman", level, saved, 0, "Снеговик растаял", `Спасено ${saved} из ${words.length}`);
        if (!w) return finish("snowman", level, saved, lives, "Уровень пройден!", `Спасено снеговиков: ${saved}`);
        const answer = w.en.toLowerCase(), guessed = new Set();
        let misses = 0, over = false;
        render(`${back("snowman")}<div class="game-top"><b>${"❤️".repeat(lives)}</b><div class="bar big"><i style="width:${i / words.length * 100}%"></i></div><b>${i + 1}/${words.length}</b></div>
          <div class="yard"><span id="man">⛄</span><i id="puddle"></i></div>
          <div class="prompt"><span class="muted">${esc(w.ru)}</span><b id="mask"></b></div>
          <div class="keys">${"abcdefghijklmnopqrstuvwxyz".split("").map(c => `<button data-c="${c}">${c}</button>`).join("")}</div><div id="fb"></div>`);
        const mask = () => $("#mask").textContent = [...answer].map(c => !/[a-z]/.test(c) ? (c === " " ? "   " : c) : guessed.has(c) || over ? c : "_").join(" ");
        const end = ok => {
          over = true;
          mask();
          document.removeEventListener("keydown", typed);
          document.querySelectorAll(".keys button").forEach(b => b.disabled = true);
          if (ok) { saved++; G.sound([659, 988, 1319]); C.speak(w.en); }
          else { lives--; G.sound([220]); G.fix({ right: `${w.en} — ${w.ru}`, why: `Пишется так: ${[...w.en].join(" · ")}` }); }
          $("#fb").innerHTML = `<div class="verdict ${ok ? "good" : "bad"}"><div class="answer">${esc(w.en)} = ${esc(w.ru)}</div><button class="primary" id="go">Дальше →</button></div>`;
          $("#go").onclick = () => { i++; next(); };
          $("#go").focus();
        };
        const guess = c => {
          const button = document.querySelector(`.keys [data-c="${c}"]`);
          if (over || !button || button.disabled) return;
          button.disabled = true;
          if (answer.includes(c)) {
            guessed.add(c);
            button.classList.add("right");
            G.sound([784]);
          } else {
            misses++;
            button.classList.add("wrong");
            $("#man").style.transform = `scale(${1 - misses * 0.13})`;
            $("#puddle").style.width = misses * 30 + "px";
            G.sound([262]);
          }
          mask();
          if ([...answer].every(x => !/[a-z]/.test(x) || guessed.has(x))) end(true);
          else if (misses >= 6) end(false);
        };
        // можно печатать и на клавиатуре
        const typed = e => {
          if (!document.getElementById("man")) return document.removeEventListener("keydown", typed);
          if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) guess(e.key.toLowerCase());
        };
        document.addEventListener("keydown", typed);
        on("[data-c]", b => guess(b.dataset.c));
        mask();
      };
      next();
    }
  });

  // адреса: #games, #games/snow (уровни), #games/snow-w3 (мир), #games/snow-3 (игра)
  return function games(sub = "") {
    const [key, part = ""] = sub.split("-");
    if (!GAMES[key]) return menu();
    if (part.startsWith("w")) return levels(key, Number(part.slice(1)));
    const n = Number(part);
    if (Number.isInteger(n) && n >= 1 && n <= TOTAL && (n <= unlocked(key) || passed(key)[n])) PLAY[key](makeLevel(n));
    else levels(key);
  };
};
