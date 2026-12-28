// Телефон: переписка по уровням. Собеседник отвечает по заранее написанному сценарию и понимает ключевые слова.
window.Phone = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, onEnter, render, esc } = tools;
  const done = () => C.state.phone.done;
  const unlocked = () => { let i = 0; while (i < PHONE.length - 1 && done()[PHONE[i].id]) i++; return i; };

  // Подходит ли ответ: возвращает реакцию собеседника или null.
  function match(answers, text) {
    for (const [keys, reply, ru] of answers) {
      if (keys === "*" ? text.trim().split(/\s+/).length >= 2 : keys.split(",").some(k => C.hasPhrase(text, k))) return [reply, ru];
    }
    return null;
  }

  function list() {
    const at = unlocked();
    render(`<a class="back" href="#games">← Игры</a><h1>📱 Переписка</h1><div class="phone"><div class="phone-bar"><b>Чаты</b><span>${Object.keys(done()).length}/${PHONE.length}</span></div>
      <div class="contacts">${PHONE.map((c, i) => {
        const stars = done()[c.id], open = stars || i <= at;
        const inner = `<i>${open ? c.face : "🔒"}</i><span><b>${esc(c.name)}</b><small>${esc(c.about)}</small></span><em>${stars ? "★".repeat(Number(stars)) : c.level}</em>`;
        const cls = `contact ${stars ? "won" : i === at ? "now" : open ? "" : "locked"}`;
        return open ? `<a class="${cls}" href="#phone/${c.id}">${inner}</a>` : `<span class="${cls}">${inner}</span>`;
      }).join("")}</div></div>
      <p class="muted small center">Собеседники понимают ключевые слова, это не живой ИИ. Свободные фразы проверит Claude или преподаватель.</p>`);
  }

  function chat(c) {
    // прошлый разговор сохраняется, пока не пройден до конца
    const saved = C.state.phone.log[c.id] || { i: 0, mistakes: 0, messages: [] };
    C.state.phone.log[c.id] = saved;
    render(`<a class="back" href="#phone">← Чаты</a>
      <div class="phone"><div class="phone-bar"><i>${c.face}</i><div><b>${esc(c.name)}</b><small id="status">в сети</small></div><span>${c.level}</span></div>
        <div class="screen-chat" id="log" aria-live="polite"></div>
        <div class="phone-task" id="task"></div>
        <div class="phone-input"><input id="msg" autocomplete="off" placeholder="Напиши по-английски" aria-label="Сообщение"><button id="mic" title="Сказать голосом">🎙</button><button class="primary" id="send" title="Отправить">➤</button></div>
      </div>
      <div class="row center"><button class="ghost" id="idk">🤷 Не знаю, что написать</button><button class="ghost" id="restart">↺ Начать заново</button></div>`);
    const log = $("#log");

    const draw = m => {
      const bubble = document.createElement("div");
      bubble.className = "sms " + (m.me ? "me" : m.tip ? "tip" : "them");
      bubble.innerHTML = m.tip
        ? m.from ? C.fixHtml(m.from, { right: m.text, notes: [m.ru] })
          : `${esc(m.label || "💡 Можно так:")} <b>${esc(m.text)}</b><span class="ru">${esc(m.ru)}</span>`
        : `${esc(m.text)}${m.me ? "" : ` <button class="say" aria-label="Прослушать">🔊</button> <button class="tr" aria-label="Перевод">🇷🇺</button><span class="ru" hidden>${esc(m.ru)}</span>`}`;
      if (!m.me && !m.tip) {
        $(".say", bubble).onclick = () => C.speak(m.text.replace(/[^\x20-\x7E]/g, ""));
        $(".tr", bubble).onclick = () => { $(".ru", bubble).hidden = !$(".ru", bubble).hidden; };
      }
      log.append(bubble);
      log.scrollTop = log.scrollHeight;
    };
    const push = m => { saved.messages.push(m); C.save(); draw(m); };

    let waiting = false, dodged = 0;
    // собеседник «печатает» перед ответом
    const say = (text, ru, then) => {
      waiting = true;
      $("#status").textContent = "печатает…";
      const dots = document.createElement("div");
      dots.className = "sms them typing";
      dots.innerHTML = "<i></i><i></i><i></i>";
      log.append(dots);
      log.scrollTop = log.scrollHeight;
      setTimeout(() => {
        if (!log.isConnected) return;
        dots.remove();
        $("#status").textContent = "в сети";
        push({ text, ru });
        G.sound([880]);
        waiting = false;
        if (then) then();
      }, Math.min(1500, 500 + text.length * 18));
    };

    const task = () => {
      const t = c.turns[saved.i];
      $("#task").textContent = t ? "🎯 " + t[2] : "Разговор окончен";
    };

    const finish = () => {
      const stars = saved.mistakes === 0 ? 3 : saved.mistakes <= 2 ? 2 : 1;
      const first = !done()[c.id];
      done()[c.id] = Math.max(stars, done()[c.id] || 0);
      delete C.state.phone.log[c.id];
      C.track("speaking");
      C.note("talk", "Переписка: " + c.name);
      C.save();
      G.award(first ? 40 : 10, "переписка пройдена");
      const next = PHONE[PHONE.indexOf(c) + 1];
      G.done({
        title: "Переписка пройдена!", sub: `${c.name} · ошибок: ${saved.mistakes}`, stars, to: "#phone", from: "#phone/" + c.id,
        next: next && { href: "#phone/" + next.id, label: `Дальше: ${next.name} →` }
      });
    };

    const send = () => {
      const t = c.turns[saved.i], input = $("#msg"), text = input.value.trim();
      if (!t || waiting || !text) return;
      input.value = "";
      push({ me: true, text });
      if (/[а-яё]/i.test(text)) { saved.mistakes++; return say("Sorry, in English please 🙂", "Извини, по-английски, пожалуйста."); }
      // сначала показываем, как написать правильно
      const review = C.check(text);
      const sameWords = C.normalize(text).split(" ").sort().join(" ") === C.normalize(t[3]).split(" ").sort().join(" ");
      if (sameWords && C.normalize(text) !== C.normalize(t[3])) push({ tip: true, label: "✏️ Слова верные, порядок другой. Правильно так:", text: t[3], ru: "Кто → что делает → остальное." });
      else if (review.notes.length) push({ tip: true, label: "✏️ Правильно вот так:", from: text, text: review.right, ru: review.notes.join(" ") });
      const hit = match(t[5], review.right) || match(t[5], text);
      if (!hit) {
        saved.mistakes++;
        dodged++;
        G.miss();
        // второй уход от темы подряд — показываем пример ответа
        if (dodged > 1) push({ tip: true, label: "💡 Ответить можно так:", text: t[3], ru: t[4] });
        return say(`Hey, don't change the subject 😄 I asked: "${t[0]}"`, `Не уклоняйся от темы. Мой вопрос: ${t[1]} (${t[2].toLowerCase()})`);
      }
      dodged = 0;
      G.hit(8);
      // показываем естественный вариант, если написано иначе
      if (!review.notes.length && !sameWords && C.normalize(text) !== C.normalize(t[3])) push({ tip: true, text: t[3], ru: t[4] });
      saved.i++;
      const following = c.turns[saved.i];
      say(hit[0], hit[1], () => {
        if (!following) return finish();
        say(following[0], following[1], task);
      });
    };

    $("#send").onclick = send;
    onEnter($("#msg"), send);
    $("#mic").onclick = () => C.listen(said => { const i = $("#msg"); if (i) i.value = said; }, m => { const s = $("#status"); if (s) s.textContent = m || "в сети"; });
    $("#idk").onclick = () => {
      const t = c.turns[saved.i];
      if (!t || waiting) return;
      saved.mistakes++;
      push({ tip: true, text: t[3], ru: t[4] });
      $("#msg").placeholder = "Перепиши пример и отправь";
      $("#msg").focus();
    };
    $("#restart").onclick = () => { delete C.state.phone.log[c.id]; C.save(); chat(c); };

    saved.messages.forEach(draw);
    task();
    if (!saved.messages.length) say(c.turns[0][0], c.turns[0][1], task);
    else if (saved.i >= c.turns.length) finish();
    else {
      // если вышли, пока собеседник печатал, дошлём его вопрос
      const question = c.turns[saved.i][0];
      if (!saved.messages.some(m => !m.me && !m.tip && m.text === question)) say(question, c.turns[saved.i][1], task);
    }
  }

  return function phone(sub) {
    const i = PHONE.findIndex(c => c.id === sub);
    if (i >= 0 && (i <= unlocked() || done()[sub])) chat(PHONE[i]); else list();
  };
};
