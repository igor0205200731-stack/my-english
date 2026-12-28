// Видео: посмотрел на YouTube → вернулся и написал по-английски, что понял.
window.Video = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, render, esc, addWord } = tools;
  const ID = /^[\w-]{11}$/;
  const thumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const mine = () => (C.state.videos || []).filter(v => ID.test(v.id) && VIDEO_LEVELS.some(l => l.id === v.level));
  const all = () => [...VIDEOS, ...mine()];

  const STARTERS = ["This video is about ", "I understood that ", "First, ", "Then ", "The speaker says ", "I liked ", "I didn't understand ", "In my opinion, "];

  // Подсказки по самым частым ошибкам. Это не полная проверка.
  function hints(text) {
    const out = [];
    if (/[а-яё]/i.test(text)) out.push("Есть русские буквы. Замени на английские слова.");
    if (/(^|[^A-Za-z'])i($|[^A-Za-z])/.test(text)) out.push("«I» (я) всегда пишется с большой буквы.");
    if (/(^|[.!?]\s+)[a-z]/.test(text)) out.push("Предложение начинай с большой буквы.");
    if (/\bi am agree\b/i.test(text)) out.push("Не «I am agree», а «I agree».");
    if (/\bvery (like|love)\b/i.test(text)) out.push("Не «very like», а «like it very much».");
    const s = text.match(/(?<!\b(?:does|did|can|will|would|should|could|let|make|makes)\s)\b(he|she) (go|like|want|say|make|have|do|get|buy|sell|think)\b/i);
    if (s) out.push(`После he / she нужна форма с -s: «${s[0]}» → ${s[2].toLowerCase() === "have" ? "has" : s[2].toLowerCase() === "go" ? "goes" : s[2].toLowerCase() === "do" ? "does" : s[2].toLowerCase() + "s"}.`);
    const an = text.match(/\ba ([aeio][a-z]+)\b/i);
    if (an && !/^one/i.test(an[1])) out.push(`Перед гласным звуком «an»: an ${an[1]}.`);
    if (/\b(peoples|informations|advices|moneys)\b/i.test(text)) out.push("people, information, advice, money — без -s.");
    if (/\bmore (better|bigger|easier|faster)\b/i.test(text)) out.push("«better» уже значит «лучше», слово more не нужно.");
    return out;
  }

  const count = text => (text.match(/[A-Za-z']+/g) || []).length;

  const passed = id => !!(C.state.watched[id] || (C.state.notes[id] && C.state.notes[id].done));
  const STAMP = `<u class="stamp">✓ Пройдено</u>`;
  const PAGE = 24;
  let shown = PAGE, shownLevel = "";

  function card(v) {
    const done = passed(v.id);
    return `<a class="video ${done ? "won" : ""}" href="#video/${v.id}"><span class="shot"><img src="${thumb(v.id)}" alt="" loading="lazy">${done ? STAMP : "<i>▶</i>"}</span><b>${esc(v.title)}</b><small>${esc(v.channel)}</small></a>`;
  }

  function list(level) {
    const notes = Object.entries(C.state.notes).filter(([, n]) => n.text);
    const chosen = VIDEO_LEVELS.find(l => l.id === level) || VIDEO_LEVELS.find(l => l.id === C.state.videoLevel) || VIDEO_LEVELS[0];
    C.state.videoLevel = chosen.id;
    C.save();
    if (shownLevel !== chosen.id) { shown = PAGE; shownLevel = chosen.id; }
    const atLevel = all().filter(v => v.level === chosen.id);
    // свои добавленные ролики темы не имеют и остаются в «Полезном»
    const inTopic = (v, id) => id === "useful" ? v.useful !== false : v.topic === id;
    const tabs = VIDEO_TOPICS.filter(t => !(["A2", "B1", "B2"].includes(chosen.id) && t.id === "useful") && atLevel.some(v => inTopic(v, t.id)));
    const topic = tabs.find(t => t.id === C.state.videoTopic) || (["A2", "B2"].includes(chosen.id) && tabs.find(t => t.id === "growth")) || tabs[0] || VIDEO_TOPICS[0];
    // сначала деньги и развитие, потом бизнес, язык и мультики
    const rank = { money: 0, growth: 1, business: 2, lang: 3, fun: 4 };
    // на B2 любимые авторы идут первыми
    const favourite = v => chosen.id === "B2" && ["Dan Martell", "007 Method"].includes(v.channel) ? 0 : 1;
    const mineLevel = atLevel.filter(v => inTopic(v, topic.id)).sort((a, b) => chosen.id === "C1" ? 0 : favourite(a) - favourite(b) || (rank[a.topic] ?? 5) - (rank[b.topic] ?? 5));
    render(`<h1>🎬 Смотри и понимай</h1>
      <div class="levels">${VIDEO_LEVELS.map(l => `<a class="${l === chosen ? "on" : ""}" href="#video/${l.id}">${l.art} ${l.id}</a>`).join("")}</div>
      <h2>${chosen.art} ${chosen.title}</h2><p class="muted">${chosen.tip}</p>
      ${chosen.id === "C1" ? `<div class="note warn">⚠️ Цифрам дохода в таких роликах не верь на слово: часто автор продаёт курс. Учи язык и идеи, деньги проверяй.</div>` : ""}
      <div class="topics">${tabs.map(t => {
        const n = atLevel.filter(v => inTopic(v, t.id)).length;
        return n ? `<button data-topic="${t.id}" class="${t === topic ? "on" : ""}" aria-pressed="${t === topic}">${t.title} <small>${n}</small></button>` : "";
      }).join("")}</div>
      <p class="watched-count">✅ Пройдено: <b>${mineLevel.filter(v => passed(v.id)).length}</b> из ${mineLevel.length}</p>
      <div class="videos">${mineLevel.slice(0, shown).map(card).join("")}</div>
      ${shown < mineLevel.length ? `<div class="row center"><button class="primary" id="more">Показать ещё (${mineLevel.length - shown})</button></div>` : ""}
      ${notes.length ? `<h2>📔 Мой дневник</h2>${notes.slice(-10).reverse().map(([id, n]) => `<a class="card diary" href="#video/${esc(id)}"><b>${esc((all().find(v => v.id === id) || {}).title || "Видео")}</b><span>${esc(n.text.slice(0, 160))}</span></a>`).join("")}` : ""}`);
    on("[data-topic]", b => { C.state.videoTopic = b.dataset.topic; C.save(); shown = PAGE; list(chosen.id); });
    if ($("#more")) $("#more").onclick = () => { const y = scrollY; shown += PAGE; list(chosen.id); scrollTo({ top: y, behavior: "instant" }); };
  }

  function watch(v) {
    const level = VIDEO_LEVELS.find(l => l.id === v.level);
    const note = C.state.notes[v.id] || { words: "", text: "" };
    const keep = () => {
      note.words = $("#words").value;
      note.text = $("#text").value;
      C.state.notes[v.id] = note;
      C.save();
    };
    render(`<a class="back" href="#video/${v.level}">← Видео</a><h1>${esc(v.title)}</h1>
      <a class="screen" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer"><img src="${thumb(v.id)}" alt="Открыть видео на YouTube"><i>▶</i>${passed(v.id) ? STAMP : ""}</a>
      <div class="row center"><button id="seen" class="${passed(v.id) ? "" : "primary play"}"></button></div>
      <p class="muted center">${level.tip} Откроется в новой вкладке — потом вернись сюда.</p>
      <div class="card"><h3>1️⃣ Какие слова услышал(а)?</h3><input id="words" value="${esc(note.words)}" placeholder="money, brand, start …">
        <div class="row"><input id="one" class="short" placeholder="Слово"><input id="tr1" class="short" placeholder="Перевод"><button id="addword">＋ в карточки</button><span id="wmsg" class="muted"></span></div></div>
      <div class="card"><h3>2️⃣ Напиши по-английски, что понял(а)</h3>
        <div class="chips-row">${STARTERS.map(s => `<button data-start="${esc(s)}">${esc(s.trim())}…</button>`).join("")}</div>
        <textarea id="text" rows="6" placeholder="This video is about …">${esc(note.text)}</textarea>
        <div class="bar big"><i id="meter"></i></div><p id="counter" class="muted small"></p>
        <div class="row"><button id="voice">🎙 Наговорить</button><button id="check">🔍 Проверить</button><button id="copy">🤖 Скопировать для Claude</button></div>
        <p id="status" class="muted small"></p><div id="hints"></div></div>
      <div class="row center"><button class="primary play" id="done">✅ Готово</button></div><div id="total"></div>`);

    const seenButton = () => { $("#seen").textContent = passed(v.id) ? "↺ Снять печать" : "✅ Посмотрел(а), поставить печать"; $("#seen").className = passed(v.id) ? "" : "primary play"; };
    const stamp = on => {
      $(".screen .stamp")?.remove();
      if (on) $(".screen").insertAdjacentHTML("beforeend", STAMP);
      seenButton();
    };
    seenButton();
    $("#seen").onclick = () => {
      if (passed(v.id)) {
        delete C.state.watched[v.id];
        if (note.done) { delete note.done; C.state.notes[v.id] = note; }
        C.save();
        return stamp(false);
      }
      C.state.watched[v.id] = C.day();
      C.track("videos");
      C.note("video", v.title);
      stamp(true);
      G.sound([330, 660, 990]);
      if (!C.state.watchedPaid[v.id]) { C.state.watchedPaid[v.id] = true; G.award(15, "видео пройдено"); }
      C.save();
    };

    const meter = () => {
      const n = count($("#text").value);
      $("#meter").style.width = Math.min(100, n / level.words * 100) + "%";
      $("#counter").textContent = `${n} из ${level.words} слов`;
    };
    meter();
    $("#text").oninput = () => { keep(); meter(); };
    $("#words").oninput = keep;
    on("[data-start]", b => {
      const t = $("#text");
      t.value += (t.value && !/\s$/.test(t.value) ? " " : "") + b.dataset.start;
      t.focus();
      keep();
      meter();
    });
    $("#addword").onclick = () => {
      const problem = addWord($("#one").value, $("#tr1").value);
      $("#wmsg").textContent = problem || "Добавлено ✅";
      if (!problem) $("#one").value = $("#tr1").value = "";
    };
    $("#voice").onclick = () => C.listen(said => {
      const t = $("#text");
      if (!t) return;
      t.value += (t.value ? " " : "") + said.charAt(0).toUpperCase() + said.slice(1) + ".";
      keep();
      meter();
    }, m => { const s = $("#status"); if (s) s.textContent = m; });
    $("#check").onclick = () => {
      const t = $("#text").value.trim();
      const found = t ? hints(t) : ["Сначала напиши хоть одно предложение."];
      const review = t ? C.check(t) : { notes: [] };
      $("#hints").innerHTML = found.length || review.notes.length
        ? `${review.notes.length ? `<div class="note wrong-box">${C.fixHtml(t, review)}</div>` : ""}<ul class="why-list">${found.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`
        : `<div class="note right-box">Частых ошибок не нашёл. Полную проверку сделает Claude или преподаватель.</div>`;
    };
    $("#copy").onclick = () => {
      const ask = `Проверь мой английский. Покажи каждую ошибку, объясни по-русски простыми словами и дай исправленный текст.\nЯ смотрел(а) видео: ${v.title}\nМой текст:\n${$("#text").value}`;
      navigator.clipboard.writeText(ask)
        .then(() => $("#status").textContent = "Скопировано. Вставь в чат с Claude.")
        .catch(() => $("#status").textContent = "Не скопировалось, выдели текст вручную.");
    };
    $("#done").onclick = () => {
      const n = count($("#text").value);
      const different = C.realWords($("#text").value).length, min = Math.ceil(level.words * 0.6);
      if (n < level.words || different < min) return void ($("#total").innerHTML = `<div class="note wrong-box center"><b>Мало слов — попробуй понять больше 💪</b><br>Всего слов: ${n} из ${level.words}<br>Разных английских слов: ${different} из ${min}</div>`);
      keep();
      const first = !note.done;
      note.done = C.day();
      stamp(true);
      C.track("videos");
      C.note("video", v.title);
      G.party();
      if (first) G.award(40, "видео разобрано");
      $("#total").innerHTML = `<div class="card right-box center"><h3>Разобрано! 🎉</h3><p>${first ? "+40 XP" : "XP за это видео уже получены"}</p>${C.report([["Слова, которые ты услышал(а)", note.words], ["Что ты понял(а)", note.text]], level.words)}<p>Теперь перескажи вслух, не глядя в текст.</p><a class="btn primary" href="#video/${v.level}">Следующее →</a></div>`;
    };
  }

  return function video(sub) {
    const v = all().find(x => x.id === sub);
    if (v) watch(v); else list(sub);
  };
};
