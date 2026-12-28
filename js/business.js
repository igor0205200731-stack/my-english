// Бизнес-квест: этапы открываются по очереди — дела в жизни, фразы и проверка.
window.Business = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, render, esc, shuffle } = tools;
  const biz = () => C.state.biz;

  const tasksDone = s => s.tasks.filter((_, i) => biz().tasks[s.id + i]).length;
  const complete = s => tasksDone(s) === s.tasks.length && !!biz().quiz[s.id];
  const current = () => { const i = QUEST.findIndex(s => !complete(s)); return i < 0 ? QUEST.length : i; };

  function reward(key, n, why) {
    if (biz().paid[key]) return;
    biz().paid[key] = true;
    G.award(n, why);
  }

  function map() {
    const at = current(), sold = biz().sale;
    const node = (s, i) => ({
      href: i <= at ? "#business/" + s.id : "", icon: complete(s) ? "✅" : s.art, title: `${i + 1}. ${s.title}`, sub: s.goal,
      state: complete(s) ? "won" : i === at ? "now" : i < at ? "open" : "locked"
    });
    render(`<div class="course-hero biz"><div><p class="eyebrow">Квест · путь магазина</p><h1>Этап ${Math.min(at + 1, QUEST.length)}<i> / ${QUEST.length}</i></h1>
        <p>${sold ? "Есть первая продажа! 🎉" : "От идеи до своего бренда"}</p>
        <div class="bar big"><i style="width:${Math.min(at, QUEST.length) / QUEST.length * 100}%"></i></div></div><span class="chest">${sold ? "🏆" : "💰"}</span></div>
      ${PHASES.map((p, n) => {
        const list = QUEST.slice(p.from, p.to), done = list.filter(complete).length;
        const here = at >= p.from && at < p.to;
        return `<details class="card chapter" ${here ? "open" : ""}><summary>${p.art} Фаза ${n + 1}: ${p.title} <span class="muted small">${done}/${list.length}</span></summary>${G.road(list.map((s, i) => node(s, p.from + i)))}</details>`;
      }).join("")}
      <div class="card center"><h3>💰 Первая продажа</h3>
        ${sold ? `<p>Сделана: ${esc(sold)}. Теперь повтори!</p>` : `<p class="muted">Нажми, когда человек реально заплатит.</p><button class="primary" id="sold" ${at >= PHASES[0].to ? "" : "disabled"}>У меня первая продажа!</button>`}</div>
      <p class="muted small center">Квест учит шагам и английскому. Прибыль он не гарантирует: она зависит от товара, спроса и твоих действий.</p>`);
    if ($("#sold")) $("#sold").onclick = () => {
      biz().sale = C.day();
      C.save();
      G.party();
      G.award(500, "первая продажа");
      map();
    };
  }

  const STEPS = [["✅", "Сделай"], ["🗣️", "Скажи"], ["✍️", "Напиши"], ["🎮", "Проверь"]];

  // Этап показывается по одному шагу: сверху видно, где ты и что дальше.
  function stage(s, step) {
    const n = QUEST.indexOf(s);
    const said = biz().said || (biz().said = {});
    const ready = () => [tasksDone(s) === s.tasks.length, !!said[s.id], !!(biz().notes[s.id] || "").trim(), !!biz().quiz[s.id]];
    if (step === undefined) { const first = ready().indexOf(false); step = first < 0 ? 3 : first; }
    render(`<div class="stage-top"><a class="back" href="#business">← Карта</a><span>Этап ${n + 1} из ${QUEST.length}</span></div>
      <div class="stage-head"><i>${s.art}</i><div><h1>${s.title}</h1><p>${s.goal}</p></div></div>
      <div class="stepper" id="stepper"></div>
      <div class="card step-card" id="step"></div>
      <div class="step-nav">${step ? `<button id="prev">← Назад</button>` : "<span></span>"}${step < 3 ? `<button class="primary" id="nextstep">Дальше: ${STEPS[step + 1][1]} →</button>` : ""}</div>
      <div id="total"></div>`);

    const stepper = () => {
      const r = ready();
      $("#stepper").innerHTML = STEPS.map(([art, name], i) => `<button data-step="${i}" class="${i === step ? "on" : ""} ${r[i] ? "ok" : ""}" ${i === step ? 'aria-current="step"' : ""}><i>${r[i] ? "✓" : art}</i><b>${i + 1}. ${name}</b></button>`).join("");
      on("[data-step]", b => stage(s, Number(b.dataset.step)));
    };
    const wasComplete = complete(s);
    const next = QUEST[n + 1];
    const check = () => {
      stepper();
      const panel = $("#total");
      if (!complete(s)) {
        // проверка сдана, а дела не отмечены: говорим прямо, чего не хватает
        if (biz().quiz[s.id]) {
          panel.innerHTML = `<div class="card wrong-box center"><h3>Почти! Осталось отметить дела</h3><p>Этап засчитается, когда все дела в шаге 1 отмечены.</p><button class="primary" id="totasks">К делам →</button></div>`;
          $("#totasks").onclick = () => stage(s, 0);
        } else panel.innerHTML = "";
        return;
      }
      reward("stage:" + s.id, 50, "этап пройден");
      C.save();
      panel.innerHTML = `<div class="card right-box center"><h3>✅ Этап пройден</h3><div class="row center">${next ? `<a class="btn primary" href="#business/${next.id}">Следующий: ${next.title} →</a>` : ""}<a class="btn" href="#business">На карту</a></div></div>`;
      if (wasComplete || celebrated) return;
      celebrated = true;
      G.done({
        title: `Этап ${n + 1} пройден!`, sub: s.title, to: "#business", from: "#business/" + s.id,
        next: next && { href: "#business/" + next.id, label: `Этап ${n + 2} →` }
      });
    };
    let celebrated = false;
    const heading = (title, hint) => `<h2>${title}</h2><p class="muted">${hint}</p>`;
    const box = $("#step");

    if (step === 0) {
      box.innerHTML = heading("Сделай это в жизни", "Сделал(а) дело — нажми на него.") +
        (s.note ? `<div class="note warn">⚠️ ${esc(s.note)}</div>` : "") +
        `<div class="todo">${s.tasks.map((task, i) => `<button data-task="${i}" class="${biz().tasks[s.id + i] ? "got" : ""}" aria-pressed="${!!biz().tasks[s.id + i]}"><i>${biz().tasks[s.id + i] ? "✓" : i + 1}</i>${esc(task)}</button>`).join("")}</div>`;
      on("[data-task]", b => {
        const key = s.id + b.dataset.task;
        const value = !biz().tasks[key];
        biz().tasks[key] = value;
        b.classList.toggle("got", value);
        b.setAttribute("aria-pressed", value);
        $("i", b).textContent = value ? "✓" : Number(b.dataset.task) + 1;
        C.save();
        if (value) reward("task:" + key, 15, "дело сделано");
        check();
      });
    } else if (step === 1) {
      box.innerHTML = heading("Скажи вслух", "Нажми на фразу, послушай и повтори.") +
        `<div class="todo">${s.say.map(([en, ru], i) => `<button data-say="${esc(en)}"><i>🔊</i><span><b>${esc(en)}</b><span class="ru">${esc(ru)}</span></span></button>`).join("")}</div>`;
      on("[data-say]", b => { C.speak(b.dataset.say); b.classList.add("got"); });
    } else if (step === 2) {
      box.innerHTML = heading("Напиши по-английски: " + s.field[0].toLowerCase(), "Одно-два предложения. Начало уже подсказано.") +
        `<textarea id="note" rows="4" placeholder="${esc(s.field[1])}">${esc(biz().notes[s.id] || "")}</textarea><p class="muted small">Сохраняется само.</p>`;
      $("#note").oninput = e => { biz().notes[s.id] = e.target.value; C.save(); stepper(); };
    } else {
      box.innerHTML = heading("Проверь себя", "Ответь на все вопросы.") + `<div id="quiz"></div>`;
      // неверный вариант объясняется, и можно выбрать ещё раз
      let solved = 0;
      const passedBefore = !!biz().quiz[s.id];
      s.quiz.forEach(([question, options, correct, why], q) => {
        const item = document.createElement("div");
        item.className = "question";
        item.innerHTML = `<h3>${q + 1}. ${esc(question)}</h3><div class="options">${shuffle(options.map((_, i) => i)).map(i => `<button data-a="${i}">${esc(options[i])}</button>`).join("")}</div><div class="fb"></div>`;
        $("#quiz").append(item);
        if (passedBefore) {
          item.querySelectorAll("button").forEach(x => { x.disabled = true; if (Number(x.dataset.a) === correct) x.classList.add("right"); });
          $(".fb", item).innerHTML = `<div class="note right-box">Уже решено. ${esc(why)}</div>`;
          return;
        }
        on("#quiz > div:last-child [data-a]", b => {
          const ok = Number(b.dataset.a) === correct;
          b.classList.add(ok ? "right" : "wrong");
          b.disabled = true;
          const mine = options[Number(b.dataset.a)];
          $(".fb", item).innerHTML = ok
            ? `<div class="note right-box">Верно! ${esc(why)}</div>`
            : `<div class="note wrong-box"><b>«${esc(mine)}»</b> — ${esc(QUEST_WRONG[mine] || "это не подходит")}.<br>Попробуй ещё раз 💪</div>`;
          if (!ok) return G.miss();
          item.querySelectorAll("button").forEach(x => x.disabled = true);
          G.hit(5);
          if (++solved === s.quiz.length) { biz().quiz[s.id] = true; C.save(); check(); }
        });
      });
    }
    if ($("#prev")) $("#prev").onclick = () => stage(s, step - 1);
    if ($("#nextstep")) $("#nextstep").onclick = () => { if (step === 1) { said[s.id] = true; C.save(); } stage(s, step + 1); };
    check();
  }

  return function business(sub) {
    const i = QUEST.findIndex(s => s.id === sub);
    if (i < 0 || i > current()) return map();
    stage(QUEST[i]);
  };
};
