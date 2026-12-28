// Мой пингвин: растёт за уровни курса, а на кристаллы ему покупаются одежда и вещи.
window.Shop = (() => {
  const C = window.Core;

  /* ---------- Рост: [сколько уровней курса нужно, имя, размер, что нового] ---------- */
  const STAGES = [
    [0, "Птенец", .72, "только вылупился"], [3, "Малыш", .8, "получил свой шарф"], [10, "Ученик", .88, "носит рюкзак"],
    [25, "Путешественник", .94, "собрал чемодан"], [60, "Профи", 1, "весь сияет"], [120, "Легенда", 1.06, "золотая звезда"]
  ];
  const STAGE_GEMS = 50;
  const passed = () => Object.keys((C.state.course || {}).stars || {}).length;
  const stage = () => STAGES.reduce((n, [need], i) => passed() >= need ? i : n, 0);

  /* ---------- Рисунок пингвина (поле 200×236) ---------- */
  const BASE = `<ellipse cx="100" cy="208" rx="62" ry="8" fill="#0a2a55" opacity=".22"/>
    <path d="M46 112C20 128 16 158 26 172c12-4 24-18 30-34z" fill="#1b2a52"/><path d="M154 108c30-4 40-30 36-52-16 2-32 18-46 34z" fill="#1b2a52"/>
    <path d="M100 18c-46 0-64 42-64 96 0 56 22 90 64 90s64-34 64-90c0-54-18-96-64-96z" fill="#24365f"/>
    <path d="M100 62c-30-24-52-2-48 30-8 16-10 30-10 44 0 36 24 58 58 58s58-22 58-58c0-14-2-28-10-44 4-32-18-54-48-30z" fill="#fff"/>
    <circle cx="78" cy="82" r="11" fill="#14213d"/><circle cx="122" cy="82" r="11" fill="#14213d"/><circle cx="82" cy="78" r="4" fill="#fff"/><circle cx="126" cy="78" r="4" fill="#fff"/>
    <ellipse cx="62" cy="100" rx="9" ry="6" fill="#ff9bb0" opacity=".8"/><ellipse cx="138" cy="100" rx="9" ry="6" fill="#ff9bb0" opacity=".8"/>
    <path d="M84 98q16-8 32 0-6 18-16 19-10-1-16-19z" fill="#ffab2b"/><path d="M87 101q13 7 26 0" fill="none" stroke="#c97500" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 206q4-16 22-12 10 4 10 12zM110 206q0-8 10-12 18-4 22 12z" fill="#ffab2b"/>`;
  const SCARF = `<path d="M44 122q56 26 112 0l6 18q-62 30-124 0z" fill="#e8455f"/><path d="M122 138l20-6 10 44-20 7z" fill="#c9324b"/><path d="M56 132l8 14M84 140l4 15M112 141l-2 15" stroke="#ffd84d" stroke-width="6" stroke-linecap="round"/>`;
  const EGG = `<path d="M58 42q4-40 42-40t42 40l-14-8-12 12-16-12-16 12-12-12z" fill="#fdf6e3" stroke="#d8c9a3" stroke-width="2"/>`;
  const PACK = `<rect x="22" y="104" width="38" height="66" rx="16" fill="#2f9e6e"/><rect x="28" y="136" width="24" height="24" rx="8" fill="#227752"/>`;
  const SPARKS = `<g fill="#ffd84d"><path d="M22 34l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M178 150l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/></g>`;
  const STAR = `<path d="M100 168l8 17 18 2-14 12 4 18-16-9-16 9 4-18-14-12 18-2z" fill="#ffcf3f" stroke="#c98f00" stroke-width="3"/>`;
  const jacket = color => `<path d="M40 128q-6 68 60 76 66-8 60-76-28 22-60 22t-60-22z" fill="${color}"/>`;

  // [id, место, цена, название, рисунок]
  const CLOTHES = [
    ["santa", "head", 40, "Колпак Санты", `<path d="M54 42Q84-14 140 18q26 14 30 40-22-18-28-8l2-8z" fill="#e8455f"/><rect x="50" y="34" width="100" height="17" rx="8.5" fill="#fff"/><circle cx="170" cy="60" r="11" fill="#fff"/>`],
    ["ushanka", "head", 60, "Ушанка", `<path d="M48 52q0-52 52-52t52 52q-52-18-104 0z" fill="#8a5a3b"/><rect x="46" y="36" width="108" height="18" rx="9" fill="#d9b48a"/><path d="M48 46q-18 22-6 52 14 6 18-6l2-46zM152 46q18 22 6 52-14 6-18-6l-2-46z" fill="#8a5a3b"/>`],
    ["phones", "head", 70, "Наушники", `<path d="M40 84q-4-76 60-76t60 76" fill="none" stroke="#14213d" stroke-width="10" stroke-linecap="round"/><rect x="28" y="68" width="24" height="40" rx="11" fill="#2383dd"/><rect x="148" y="68" width="24" height="40" rx="11" fill="#2383dd"/>`],
    ["tophat", "head", 100, "Цилиндр", `<rect x="68" y="-12" width="64" height="48" rx="6" fill="#14213d"/><rect x="68" y="20" width="64" height="11" fill="#e8455f"/><rect x="50" y="32" width="100" height="11" rx="5.5" fill="#14213d"/>`],
    ["crown", "head", 180, "Корона", `<path d="M62 42L58 2l24 20L100-8l18 30 24-20-4 40z" fill="#ffcf3f" stroke="#c98f00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="24" r="6" fill="#e8455f"/>`],
    ["glasses", "face", 45, "Очки учёного", `<g fill="none" stroke="#b8860b" stroke-width="4"><circle cx="78" cy="82" r="18"/><circle cx="122" cy="82" r="18"/><path d="M96 80h8M60 78l-12-6M140 78l12-6"/></g>`],
    ["shades", "face", 80, "Крутые очки", `<path d="M54 70h40l-4 22q-16 12-32 0zM106 70h40l-4 22q-16 12-32 0z" fill="#10131f"/><path d="M92 74h16M54 72l-10-4M146 72l10-4" stroke="#10131f" stroke-width="5"/>`],
    ["sweater", "body", 90, "Новогодний свитер", `${jacket("#c9324b")}<path d="M100 156v34M85 164l30 18M115 164l-30 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    ["hoodie", "body", 110, "Худи", `${jacket("#7b3fe4")}<rect x="70" y="170" width="60" height="22" rx="10" fill="#6a2fd0"/><path d="M90 150v18M110 150v18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
    ["puffer", "body", 130, "Пуховик", `${jacket("#2383dd")}<path d="M44 164q56 18 112 0M52 184q48 16 96 0" fill="none" stroke="#155a9e" stroke-width="4"/><path d="M100 148v55" stroke="#fff" stroke-width="3"/>`],
    ["suit", "body", 200, "Костюм бизнесмена", `${jacket("#1f2433")}<path d="M76 146l24 44 24-44z" fill="#fff"/><path d="M95 150h10l4 30-9 10-9-10z" fill="#e8455f"/>`],
    ["bow", "chest", 35, "Бабочка", `<path d="M100 160l-26-14v28zM100 160l26-14v28z" fill="#ffab2b"/><circle cx="100" cy="160" r="7" fill="#c97500"/>`],
    ["medal", "chest", 120, "Медаль", `<path d="M84 142l16 30 16-30z" fill="#2383dd"/><circle cx="100" cy="178" r="16" fill="#ffcf3f" stroke="#c98f00" stroke-width="3"/><text x="100" y="184" font-size="17" font-weight="800" text-anchor="middle" fill="#8a5a00">1</text>`],
    ["cape", "back", 150, "Плащ супергероя", `<path d="M52 118Q4 170 12 214q44-20 88-12 44-8 88 12 8-44-40-96z" fill="#d62f45"/>`],
    ["boots", "feet", 60, "Зимние ботинки", `<path d="M54 210q2-28 26-22 14 6 14 22zM106 210q0-16 14-22 24-6 26 22z" fill="#8a5a3b"/><path d="M56 196h34M110 196h34" stroke="#d9b48a" stroke-width="6" stroke-linecap="round"/>`],
    ["sneakers", "feet", 80, "Кроссовки", `<path d="M52 210q0-24 26-20 16 6 16 20zM106 210q0-14 16-20 26-4 26 20z" fill="#fff" stroke="#2383dd" stroke-width="4"/><path d="M62 200h18M120 200h18" stroke="#e8455f" stroke-width="4"/>`]
  ];
  // вещи вокруг пингвина (поле 600×380): у каждой своё место, поэтому можно поставить все
  const HOUSE = [
    ["snowman", 40, "Снеговик", `<g transform="translate(470 228)"><circle cx="40" cy="92" r="34" fill="#fff" stroke="#c7dcf5" stroke-width="2"/><circle cx="40" cy="46" r="24" fill="#fff" stroke="#c7dcf5" stroke-width="2"/><circle cx="32" cy="40" r="3.5" fill="#14213d"/><circle cx="48" cy="40" r="3.5" fill="#14213d"/><path d="M40 48l22 5-22 5z" fill="#ff8a2b"/><rect x="24" y="8" width="32" height="18" rx="3" fill="#14213d"/></g>`],
    ["tree", 60, "Ёлка", `<g transform="translate(120 140)"><rect x="44" y="140" width="16" height="30" fill="#7a4a24"/><path d="M52 0l38 56H70l34 48H80l30 42H-6l30-42H0l34-48H14z" fill="#1f7a55"/><circle cx="40" cy="62" r="6" fill="#ffd84d"/><circle cx="68" cy="98" r="6" fill="#e8455f"/><circle cx="34" cy="120" r="6" fill="#7cc6ff"/><circle cx="72" cy="132" r="6" fill="#ffd84d"/></g>`],
    ["fire", 50, "Костёр", `<g transform="translate(402 300)"><path d="M0 46l56-14M0 32l56 14" stroke="#7a4a24" stroke-width="10" stroke-linecap="round"/><path class="flame" d="M28 40Q4 28 18 6q2 12 10 10-6-18 8-28-2 16 10 24 10 16-18 28z" fill="#ff8a2b"/><path class="flame" d="M28 40q-10-6-2-18 8 8 10 2 8 10-8 16z" fill="#ffe166"/></g>`],
    ["igloo", 120, "Иглу", `<g transform="translate(8 236)"><path d="M0 110a80 80 0 0 1 160 0z" fill="#e8f4ff" stroke="#a9ccee" stroke-width="3"/><path d="M12 80h136M30 52h100M54 36v16M106 36v16M40 52v28M80 52v28M120 52v28M22 80v30M140 80v30" stroke="#a9ccee" stroke-width="2"/><path d="M56 110a24 28 0 0 1 48 0z" fill="#1b3560"/></g>`],
    ["books", 45, "Стопка книг", `<g transform="translate(196 322)"><rect y="28" width="58" height="13" rx="3" fill="#e8455f"/><rect x="5" y="14" width="52" height="13" rx="3" fill="#2383dd"/><rect x="2" width="50" height="13" rx="3" fill="#ffab2b"/></g>`],
    ["flag", 35, "Флаг English", `<g transform="translate(424 150)"><rect width="6" height="150" fill="#6b7a99"/><path d="M6 4h92v52H6z" fill="#14387a"/><text x="52" y="37" font-size="19" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">ENGLISH</text></g>`],
    ["sled", 70, "Санки", `<g transform="translate(92 334)"><path d="M0 24h70q18 0 16-20" fill="none" stroke="#c9324b" stroke-width="6" stroke-linecap="round"/><rect x="6" y="4" width="60" height="9" rx="4" fill="#a9682f"/><path d="M16 13v11M54 13v11" stroke="#6b7a99" stroke-width="4"/></g>`],
    ["laptop", 150, "Ноутбук для дела", `<g transform="translate(360 334)"><rect x="8" width="56" height="36" rx="5" fill="#14213d"/><rect x="13" y="5" width="46" height="26" fill="#7cc6ff"/><path d="M0 40h72l-6 8H6z" fill="#9aa8c4"/></g>`],
    ["plane", 220, "Самолёт мечты", `<g class="flyer" transform="translate(360 30)"><path d="M0 30q10-16 70-12l20-24h14l-8 26h38l12-14h10l-6 20 6 8q-60 20-140 8Q-4 40 0 30z" fill="#fff" stroke="#9cc0e8" stroke-width="2"/><circle cx="26" cy="27" r="3" fill="#2383dd"/><circle cx="40" cy="27" r="3" fill="#2383dd"/><circle cx="54" cy="27" r="3" fill="#2383dd"/></g>`]
  ];
  const SNOW = [["", 0, "❄️", "Обычный снег"], ["stars", 60, "✨", "Звёздочки"], ["hearts", 60, "💙", "Сердечки"], ["money", 90, "💸", "Денежный дождь"], ["petals", 70, "🌸", "Лепестки"]];
  const SKINS = [["", 0, "Зимний день", "linear-gradient(160deg,#2383dd,#9bd3ff)"], ["sunset", 80, "Закат в горах", "linear-gradient(170deg,#3b2a78,#c4517a 55%,#ffab5e)"],
    ["aurora", 120, "Северное сияние", "linear-gradient(165deg,#06143a,#0d6b7a 45%,#48d6a0 70%,#14204f)"], ["night", 90, "Звёздная ночь", "radial-gradient(circle at 75% 20%,#fff6c9 0 7%,transparent 8%),linear-gradient(170deg,#050b26,#1b2b6b)"]];
  const SKY = { "": ["#2383dd", "#bfe4ff"], sunset: ["#3b2a78", "#ffab5e"], aurora: ["#06143a", "#48d6a0"], night: ["#050b26", "#2a3f8f"] };
  const TABS = [["head", "🎩 Голова"], ["face", "👓 Очки"], ["body", "🧥 Одежда"], ["chest", "🎀 Значки"], ["back", "🦸 Плащ"], ["feet", "👟 Обувь"], ["house", "🏠 Дом"], ["snow", "🌨️ Снег"], ["skin", "🏔️ Фон"]];
  const PHRASES = [["Let's study!", "Давай учиться!"], ["You can do it.", "У тебя получится."], ["One more level?", "Ещё один уровень?"], ["I believe in you.", "Я в тебя верю."],
    ["I want new clothes!", "Хочу новую одежду!"], ["Don't give up.", "Не сдавайся."], ["We are a team.", "Мы команда."], ["Speak it out loud!", "Скажи это вслух!"]];

  const state = () => {
    const s = C.state;
    s.owned = s.owned || [];
    s.worn = s.worn || {};
    return s;
  };

  // слои пингвина снизу вверх
  function penguin(worn, level) {
    const wear = slot => (CLOTHES.find(c => c[0] === worn[slot] && c[1] === slot) || [])[4] || "";
    return [wear("back"), level >= 2 ? PACK : "", BASE, wear("body"), level >= 1 ? SCARF : "", level >= 5 && !worn.chest ? STAR : "", wear("chest"), wear("feet"), wear("face"),
      wear("head") || (level === 0 ? EGG : ""), level >= 4 ? SPARKS : ""].join("");
  }
  const draw = (worn, level) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -16 200 236">${penguin(worn, level)}</svg>`);
  const src = () => draw(state().worn, stage());

  // Пингвин дорос до новой ступени: дарим кристаллы и возвращаем её имя.
  function grow() {
    const s = state(), now = stage();
    if (now <= (s.petStage || 0)) return "";
    s.gems = (s.gems || 0) + STAGE_GEMS * (now - (s.petStage || 0));
    s.petStage = now;
    C.save();
    return STAGES[now][1];
  }

  function apply() {
    const s = state();
    document.body.dataset.snow = s.snow || "";
    document.body.dataset.skin = s.skin || "";
    const splash = document.querySelector("#splash img");
    if (splash) splash.src = src();
  }

  function scene() {
    const s = state(), level = stage(), size = STAGES[level][2], w = 200 * size, h = 236 * size, [top, bottom] = SKY[s.skin || ""];
    const things = HOUSE.filter(([id]) => s.worn["h-" + id] === id);
    const back = ["plane", "tree", "flag", "igloo", "snowman"], art = list => list.map(x => x[3]).join("");
    return `<svg class="pet-scene" viewBox="0 0 600 380" role="img" aria-label="Твой пингвин">
      <defs><linearGradient id="pet-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
      <rect width="600" height="380" fill="url(#pet-sky)"/>
      <circle cx="80" cy="66" r="30" fill="#fff6c9" opacity=".9"/>
      <path d="M0 270l110-120 80 90 90-130 110 140 80-80 130 110v100H0z" fill="#fff" opacity=".45"/>
      <path d="M0 300q150-46 300-14t300-6v100H0z" fill="#f4faff"/>
      ${art(things.filter(x => back.includes(x[0])))}
      ${level >= 3 ? `<g transform="translate(218 ${350 - 44})"><rect y="8" width="46" height="36" rx="6" fill="#a9682f"/><path d="M14 8V2h18v6" fill="none" stroke="#6e4420" stroke-width="5"/><path d="M0 24h46" stroke="#6e4420" stroke-width="4"/></g>` : ""}
      <svg class="pet-body" x="${300 - w / 2}" y="${352 - h + 14 * size}" width="${w}" height="${h}" viewBox="0 -16 200 236">${penguin(s.worn, level)}</svg>
      ${art(things.filter(x => !back.includes(x[0])))}
    </svg>`;
  }

  // одна карточка товара: купить, надеть или снять
  function button(key, price, on, removable) {
    const s = state(), have = !price || s.owned.includes(key);
    if (on) return removable ? `<button data-shop="off:${key}">Снять</button>` : `<button disabled>✓ Выбрано</button>`;
    if (have) return `<button class="primary" data-shop="use:${key}">${key.startsWith("house") ? "Поставить" : "Надеть"}</button>`;
    return `<button class="primary" data-shop="buy:${key}" ${s.gems < price ? "disabled" : ""}>💎 ${price}</button>`;
  }
  const item = (art, name, action) => `<div class="shop-item">${art}<b>${name}</b>${action}</div>`;

  /* ---------- Приколюхи ---------- */
  const FISH_PRICE = 5, QUIZ_GEMS = 2, QUIZ_LIMIT = 5;
  let quiet, answer = null, taps = [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const $ = sel => document.querySelector("#app " + sel);

  function say(en, ru, voice = true) {
    const bubble = $(".pet-say");
    if (!bubble) return;
    bubble.innerHTML = `<b>${esc(en)}</b>${esc(ru)}`;
    bubble.hidden = false;
    if (voice) C.speak(en);
    clearTimeout(quiet);
    quiet = setTimeout(() => { bubble.hidden = true; }, 3500);
  }
  function move(kind) {
    const body = $(".pet-body");
    if (!body) return;
    body.classList.remove("jump", "dance", "flip", "shake");
    body.getBoundingClientRect();
    body.classList.add(kind);
  }
  // летящие штуки: к пингвину или вверх от него
  function fly(art, way, count = 1) {
    const stage = $(".pet-stage");
    if (!stage) return;
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("span");
      bit.className = "fx " + way;
      bit.textContent = art;
      bit.style.animationDelay = i * 0.12 + "s";
      if (way === "up") bit.style.left = 38 + Math.random() * 22 + "%";
      stage.append(bit);
      setTimeout(() => bit.remove(), 1600 + i * 120);
    }
  }
  const money = () => { const cell = $(".pet-money b"); if (cell) cell.textContent = "💎 " + state().gems; };
  const asked = () => C.today().petQuiz || 0;

  function quiz() {
    const box = $(".pet-quiz");
    if (!box) return;
    const all = C.allWords(), known = all.filter(w => C.state.cards[w.en]), pool = known.length >= 3 ? known : all.slice(0, 150);
    const word = pick(pool), options = [word.en];
    while (options.length < 3) { const other = pick(all.slice(0, 300)).en; if (!options.includes(other)) options.push(other); }
    answer = word;
    options.sort(() => Math.random() - .5);
    box.innerHTML = `<div class="card center"><p class="muted small">${asked() < QUIZ_LIMIT ? `За верный ответ +${QUIZ_GEMS} 💎 · сегодня ${asked()} из ${QUIZ_LIMIT}` : "Кристаллы за сегодня собраны, играй просто так"}</p>
      <h3>Как по-английски «${esc(word.ru)}»?</h3><div class="row center">${options.map(o => `<button data-guess="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`;
    say("Question time!", "Время вопроса!", false);
    box.scrollIntoView({ block: "nearest" });
  }

  function guess(button) {
    if (!answer) return;
    const right = button.dataset.guess === answer.en, word = answer;
    answer = null;
    document.querySelectorAll("#app [data-guess]").forEach(b => { b.disabled = true; if (b.dataset.guess === word.en) b.classList.add("right"); });
    if (right) {
      if (asked() < QUIZ_LIMIT) {
        C.today().petQuiz = asked() + 1;
        state().gems += QUIZ_GEMS;
        C.save();
        money();
        fly("💎", "up", 3);
      }
      move("jump");
      say("Correct!", `Верно: ${word.en} — ${word.ru}`);
    } else {
      button.classList.add("wrong");
      move("shake");
      say("Not quite!", `Правильно: ${word.en} — ${word.ru}`);
    }
    $(".pet-quiz .card").insertAdjacentHTML("beforeend", `<div class="row center"><button class="primary" data-pet="quiz">Ещё вопрос</button></div>`);
  }

  function act(kind) {
    if (kind === "feed") {
      const s = state();
      if (s.gems < FISH_PRICE) return say("No fish, no coins!", "Не хватает кристаллов на рыбку.");
      s.gems -= FISH_PRICE;
      C.today().fish = (C.today().fish || 0) + 1;
      C.save();
      money();
      fly("🐟", "toward");
      setTimeout(() => { move("jump"); fly("💙", "up", 5); say(...pick([["Yummy!", "Вкуснятина!"], ["Delicious fish!", "Вкусная рыбка!"], ["I'm full. Thank you!", "Я наелся. Спасибо!"]])); }, 700);
    } else if (kind === "dance") {
      move("dance");
      fly("🎵", "up", 6);
      say("Let's dance!", "Давай танцевать!");
      window.Game.sound([523, 659, 523, 784, 659, 1047]);
    } else if (kind === "snow") {
      fly("⚪", "toward");
      setTimeout(() => { move("shake"); fly("❄️", "up", 6); say(...pick([["Hey! That's cold!", "Эй! Холодно же!"], ["Nice shot!", "Меткий бросок!"]])); }, 700);
    } else if (kind === "five") {
      move("jump");
      fly("✋", "up", 1);
      fly("✨", "up", 4);
      say("High five!", "Дай пять!");
      window.Game.sound([659, 988]);
    } else if (kind === "quiz") quiz();
  }

  function tapped() {
    const now = Date.now();
    taps = taps.filter(t => now - t < 2500).concat(now);
    if (taps.length >= 5) {
      taps = [];
      move("flip");
      fly("⭐", "up", 8);
      return say("Wow, a backflip!", "Секрет найден: сальто!");
    }
    move("jump");
    say(...pick(PHRASES));
  }

  let tab = "head";
  function goods() {
    const s = state(), level = stage();
    if (tab === "snow") return SNOW.map(([id, price, art, name]) => item(`<i>${art}</i>`, name, button("snow." + id, price, (s.snow || "") === id))).join("");
    if (tab === "skin") return SKINS.map(([id, price, name, look]) => item(`<u style="background:${look}"></u>`, name, button("skin." + id, price, (s.skin || "") === id))).join("");
    if (tab === "house") return HOUSE.map(([id, price, name, art]) => {
      const box = { snowman: "466 220 100 140", tree: "110 130 130 180", fire: "395 265 80 90", igloo: "0 250 180 100", books: "190 310 70 60", flag: "415 145 115 160", sled: "85 325 100 45", laptop: "355 325 85 60", plane: "355 0 180 90" }[id];
      return item(`<svg class="thing" viewBox="${box}">${art}</svg>`, name, button("house." + id, price, s.worn["h-" + id] === id, true));
    }).join("");
    return CLOTHES.filter(c => c[1] === tab).map(([id, slot, price, name]) => item(`<img src="${draw({ [slot]: id }, level)}" alt="">`, name, button("outfit." + id, price, s.worn[slot] === id, true))).join("");
  }

  function html() {
    const grown = grow();
    const s = state(), level = stage(), [, name, , about] = STAGES[level], next = STAGES[level + 1];
    const from = STAGES[level][0], part = next ? (passed() - from) / (next[0] - from) * 100 : 100;
    return `<div class="shop-page">
      ${grown ? `<div class="note right-box center"><b>🎉 Пингвин вырос: теперь он «${grown}»!</b><br>Подарок: +${STAGE_GEMS} 💎</div>` : ""}
      <div class="pet-stage">${scene()}<p class="pet-say">${C.didStudy(C.day()) ? "<b>Great job today!</b>Сегодня ты молодец!" : "<b>I miss you! Let's study.</b>Соскучился! Давай позанимаемся."}</p></div>
      <div class="pet-actions">${[["feed", "🐟", `Покормить · ${FISH_PRICE} 💎`], ["dance", "💃", "Танец"], ["snow", "⛄", "Снежок"], ["five", "✋", "Дай пять"], ["quiz", "❓", "Вопрос за 💎"]].map(([id, art, name]) => `<button data-pet="${id}"><i>${art}</i>${name}</button>`).join("")}</div>
      <div class="pet-quiz"></div>
      <div class="pet-money"><span><b>💎 ${s.gems || 0}</b>кристаллы</span><span><b>${level + 1} из ${STAGES.length}</b>ступень</span><span><b>${passed()}</b>уровней курса</span><span><b>🔥 ${C.streak()}</b>дней подряд</span></div>
      <div class="card"><h3>🐧 ${name}: ${about}</h3><div class="bar big"><i style="width:${part}%"></i></div>
        <p class="muted small">${next ? `До ступени «${next[1]}» ещё ${next[0] - passed()} ур. курса. Подарок: +${STAGE_GEMS} 💎` : "Выше некуда. Ты легенда!"}</p>
        <div class="row center"><a class="btn primary" href="#course">▶ Пройти уровень и вырастить</a></div>
        <div class="pet-path">${STAGES.map(([need, title], i) => `<span class="${i <= level ? "got" : ""} ${i === level ? "here" : ""}"><img src="${draw({}, i)}" alt=""><b>${title}</b><small>${need ? need + " ур." : "старт"}</small></span>`).join("")}</div></div>
      <div class="pet-tabs">${TABS.map(([id, title]) => `<button data-tab="${id}" class="${id === tab ? "on" : ""}">${title}</button>`).join("")}</div>
      <div class="shop-grid">${goods()}</div>
      <p class="muted small center">Кристаллы дают: сундук дня, каждый новый уровень курса и рост пингвина. Нажми на пингвина — он что-нибудь скажет.</p></div>`;
  }

  // карточка пингвина на главной
  function card() {
    grow();
    const level = stage(), next = STAGES[level + 1];
    return `<a class="pet-card" href="#pet"><img src="${src()}" alt=""><span><b>Мой пингвин: ${STAGES[level][1]}</b><small>${next ? `вырастет через ${next[0] - passed()} ур.` : "самая высокая ступень"} · 💎 ${state().gems || 0}</small></span><em>▶</em></a>`;
  }

  const priceOf = key => {
    const [kind, id] = key.split(".");
    const found = kind === "outfit" ? CLOTHES.find(c => c[0] === id) : kind === "house" ? HOUSE.find(c => c[0] === id) : (kind === "snow" ? SNOW : SKINS).find(c => c[0] === id);
    return found && found[kind === "outfit" ? 2 : 1];
  };
  const redraw = () => {
    const page = document.querySelector("#app .shop-page");
    if (page) page.outerHTML = html();
  };

  document.addEventListener("click", e => {
    const chosen = e.target.closest("[data-tab]");
    if (chosen) { tab = chosen.dataset.tab; return redraw(); }
    const deed = e.target.closest("[data-pet]");
    if (deed) return act(deed.dataset.pet);
    const option = e.target.closest("[data-guess]");
    if (option) return guess(option);
    if (e.target.closest(".pet-body")) return tapped();
    const target = e.target.closest("[data-shop]");
    if (!target) return;
    const [action, key] = target.dataset.shop.split(":"), [kind, id] = key.split("."), s = state(), price = priceOf(key);
    if (price === undefined) return;
    if (action === "buy") {
      if (s.gems < price || s.owned.includes(key)) return;
      s.gems -= price;
      s.owned.push(key);
    } else if (action === "use" && price && !s.owned.includes(key)) return;
    if (kind === "outfit" || kind === "house") {
      const slot = kind === "house" ? "h-" + id : CLOTHES.find(c => c[0] === id)[1];
      s.worn[slot] = action === "off" ? "" : id;
    } else s[kind] = id;
    C.save();
    apply();
    if (action === "buy") { window.Game.party(); window.Game.sound([523, 659, 784, 1047]); }
    redraw();
  });

  // кристаллы в углу: видны на любой странице
  const counter = document.createElement("a");
  counter.id = "gems";
  counter.href = "#pet";
  counter.title = "Кристаллы: потратить на пингвина";
  let shown;
  function count() {
    const n = state().gems || 0;
    if (n === shown) return;
    counter.innerHTML = `💎 <b>${n}</b>`;
    counter.setAttribute("aria-label", `Кристаллов: ${n}`);
    if (shown !== undefined) {
      counter.classList.remove("bump");
      counter.getBoundingClientRect();
      counter.classList.add("bump");
    }
    shown = n;
  }
  document.body.append(counter);
  window.addEventListener("saved", count);
  window.addEventListener("hashchange", count);
  window.addEventListener("storage", () => setTimeout(count));
  count();

  apply();
  return { html, card, src, apply, grow };
})();
