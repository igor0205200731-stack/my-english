// Слушай: личные песни (только на этом компьютере) и мотивация с YouTube.
window.Songs = (tools) => {
  const C = window.Core, G = window.Game;
  const { $, on, render, esc } = tools;
  const thumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const MOODS = [["happy", "😊", "радостная"], ["sad", "😢", "грустная"], ["calm", "😌", "спокойная"], ["angry", "😤", "злая"], ["romantic", "🥰", "романтичная"], ["powerful", "💪", "мощная"]];
  const THEMES = [["love", "❤️", "любовь"], ["dreams", "✨", "мечты"], ["money", "💰", "деньги"], ["friends", "🤝", "дружба"], ["struggle", "🧗", "трудности"], ["freedom", "🕊️", "свобода"], ["party", "🎉", "веселье"], ["success", "🏆", "успех"]];
  const notes = () => C.state.songs;
  const passed = id => !!(notes()[id] && notes()[id].done);
  const stamp = `<u class="stamp">✓ Пройдено</u>`;

  // Песни лежат в папке music на этом компьютере. На сайте по ссылке их нет.
  const local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  let loaded = false;
  function loadLocal() {
    if (!local || loaded) return;
    loaded = true;
    const script = document.createElement("script");
    script.src = "music/list.js";
    script.onload = () => { if (/^#songs($|\/local)/.test(location.hash)) window.dispatchEvent(new Event("hashchange")); };
    document.body.append(script);
  }
  const mine = () => window.LOCAL_SONGS || [];

  const chips = (note, items, field) => `<div class="chips-row">${items.map(([en, art, ru]) => `<button data-pick="${field}:${en}" class="${note[field] === en ? "on" : ""}" aria-pressed="${note[field] === en}">${art} ${en} <span class="muted small">${ru}</span></button>`).join("")}</div>`;

  // сколько разных английских слов нужно, чтобы засчитать
  const NEED = { song: { words: 5, text: 8, goal: 25 }, speech: { words: 5, text: 0, goal: 20 } };
  function counters(need) {
    for (const [field, min] of [["words", need.words], ["text", need.text]]) {
      const line = document.getElementById("need-" + field);
      if (!line) continue;
      const n = C.realWords($("#" + field).value).length;
      line.hidden = !min;
      line.textContent = n >= min ? `✅ Слов достаточно: ${n}` : `Английских слов: ${n} из ${min}`;
      line.classList.toggle("ok", n >= min);
    }
  }
  function tooFew(note, need) {
    const words = C.realWords(note.words).length, text = C.realWords(note.text).length;
    if (words >= need.words && text >= need.text) return "";
    return `<div class="note wrong-box center"><b>Мало слов — попробуй понять больше 🎧</b><br>
      Расслышанные слова: ${words} из ${need.words}${need.text ? `<br>Что понял(а): ${text} из ${need.text}` : ""}
      <span class="ru">Считаются разные английские слова. Повторы и случайные буквы не в счёт.</span></div>`;
  }

  function bind(note, keep, need) {
    on("[data-pick]", b => {
      const [field, value] = b.dataset.pick.split(":");
      note[field] = value;
      document.querySelectorAll(`#app [data-pick^="${field}:"]`).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      keep();
    });
    $("#words").oninput = e => { note.words = e.target.value; keep(); counters(need); };
    $("#text").oninput = e => { note.text = e.target.value; keep(); counters(need); };
    counters(need);
    $("#check").onclick = () => {
      const text = $("#text").value.trim();
      if (!text) return void ($("#hints").innerHTML = `<div class="note wrong-box">Сначала напиши предложение.</div>`);
      const review = C.check(text);
      $("#hints").innerHTML = review.notes.length
        ? `<div class="note wrong-box">${C.fixHtml(text, review)}</div>`
        : `<div class="note right-box">Частых ошибок не нашёл.</div>`;
    };
  }

  const writing = note => `<div class="card"><h3>✍️ Какие слова расслышал(а)?</h3><input id="words" value="${esc(note.words || "")}" placeholder="money, dream, never …"><p class="need" id="need-words"></p></div>
    <div class="card"><h3>💬 Напиши по-английски, о чём это</h3>
      <textarea id="text" rows="3" placeholder="I think it is about …">${esc(note.text || "")}</textarea><p class="need" id="need-text"></p>
      <div class="row"><button id="check">🔍 Проверить</button></div><div id="hints"></div></div>`;

  function complete(id, note, title, points, need) {
    const first = !note.done;
    note.done = C.day();
    notes()[id] = note;
    C.track("videos");
    C.note("song", title);
    if (first) G.award(points, "прослушано");
    const xp = first ? `+${points} XP за прослушивание` : "XP за эту запись уже получены";
    G.done({ title: "Прослушано!", sub: `${title} · ${xp}`, to: "#songs", from: "#songs/" + id, back: "К списку",
      report: C.report([["Слова, которые ты расслышал(а)", note.words], ["О чём это", note.text]], need.goal) });
  }

  function list(tab) {
    const music = tab === "music";
    render(`<h1>🎧 Слушай</h1>
      <div class="levels"><a class="${music ? "" : "on"}" href="#songs">🔥 Мотивация</a><a class="${music ? "on" : ""}" href="#songs/music">🎵 Мои песни</a></div>
      ${music ? (mine().length
        ? `<div class="tracks">${mine().map(s => `<a class="track ${passed(s.id) ? "won" : ""}" href="#songs/${s.id}"><i>${passed(s.id) ? "✓" : "▶"}</i><span><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></span></a>`).join("")}</div>`
        : `<div class="card flash"><div class="word">🎵</div><p>Личные песни есть только в версии на твоём компьютере.</p></div>`)
        : `<p class="muted">Настройся и лови английскую речь. Открывается на YouTube.</p>
        <div class="videos">${MOTIVATION.map(m => `<a class="video ${passed(m.id) ? "won" : ""}" href="#songs/${m.id}"><span class="shot"><img src="${thumb(m.id)}" alt="" loading="lazy">${passed(m.id) ? stamp : "<i>▶</i>"}</span><b>${esc(m.title)}</b><small>${m.minutes} мин · ${esc(m.about)}</small></a>`).join("")}</div>`}`);
  }

  function speech(m) {
    const note = notes()[m.id] || {};
    const keep = () => { notes()[m.id] = note; C.save(); };
    render(`<a class="back" href="#songs">← Слушай</a><h1>${esc(m.title)}</h1><p class="muted">${esc(m.who)} · ${m.minutes} мин</p>
      <a class="screen" href="https://www.youtube.com/watch?v=${m.id}" target="_blank" rel="noopener noreferrer"><img src="${thumb(m.id)}" alt="Открыть на YouTube"><i>▶</i>${note.done ? stamp : ""}</a>
      <div class="card center"><h3>🎧 Послушал(а)?</h3><p class="muted">Чтобы засчиталось, напиши ниже хотя бы ${NEED.speech.words} слов, которые расслышал(а).</p><button class="primary" id="just">✅ Засчитать</button></div>
      <details class="card" open><summary>🧠 Попробовать понять</summary>
        <p>Послушай пару минут. Какая тут главная мысль?</p>${chips(note, IDEAS.map(([en, art, ru]) => [en, art, ru]), "idea")}
        <div id="guess"></div>${writing(note)}</details>
      <div id="total"></div>`);
    bind(note, keep, NEED.speech);
    const verdict = () => {
      if (!note.idea) return;
      const right = IDEAS.find(x => x[0] === m.idea), ok = note.idea === m.idea;
      $("#guess").innerHTML = `<div class="note ${ok ? "right-box" : "wrong-box"}">${ok ? "Да, в точку!" : `Скорее про другое: ${right[1]} ${right[0]} — ${right[2]}.`} ${esc(m.about)}</div>`;
    };
    on('[data-pick^="idea:"]', verdict);
    verdict();
    $("#just").onclick = () => {
      const problem = tooFew(note, NEED.speech);
      $("#total").innerHTML = problem;
      if (!problem) complete(m.id, note, m.title, 15, NEED.speech);
    };
  }

  /* ---------- Плеер ---------- */
  const ICON = {
    play: `<path d="M8 5v14l11-7z"/>`, pause: `<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>`,
    prev: `<path d="M6 5h2v14H6zM20 5v14L9 12z"/>`, next: `<path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/>`
  };
  const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
  const clock = sec => !isFinite(sec) ? "0:00" : `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  const settings = { rate: 1, repeat: false, autoplay: false };

  function playerHtml(s) {
    const n = mine().indexOf(s);
    return `<div class="player" data-id="${s.id}" style="--hue:${(n * 47 + 250) % 360}">
      <div class="disc" aria-hidden="true"><span>♪</span></div>
      <b class="p-title">${esc(s.title)}</b><span class="p-artist">${esc(s.artist)}</span>
      <div class="eq" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="animation-delay:-${(i * 137 % 90) / 100}s;animation-duration:${0.6 + (i * 53 % 50) / 100}s"></i>`).join("")}</div>
      <input type="range" class="seek" min="0" max="1000" value="0" aria-label="Перемотка">
      <div class="times"><span class="now">0:00</span><span class="all">0:00</span></div>
      <div class="controls">
        <button data-act="prev" aria-label="Предыдущая песня">${svg("prev")}</button>
        <button data-act="back" aria-label="Назад на 10 секунд">−10</button>
        <button data-act="play" class="big" aria-label="Играть">${svg("play")}</button>
        <button data-act="fwd" aria-label="Вперёд на 10 секунд">+10</button>
        <button data-act="next" aria-label="Следующая песня">${svg("next")}</button>
      </div>
      <div class="extras">
        ${[[0.75, "🐢 0.75"], [1, "1×"], [1.25, "⚡ 1.25"]].map(([v, name]) => `<button data-rate="${v}">${name}</button>`).join("")}
        <button data-act="repeat">🔁 Повтор</button>
      </div></div>`;
  }

  // Один проигрыватель на весь сайт: песня не прерывается при переходе в другой раздел.
  const audio = new Audio();
  audio.preload = "metadata";
  const POSITIONS = "my-english-songpos";
  let track = null, started = false, resumeAt = 0, savedAt = 0;
  const positions = () => { try { return JSON.parse(localStorage.getItem(POSITIONS)) || {}; } catch (e) { return {}; } };

  // где остановились: чтобы после перезагрузки не начинать сначала
  function remember() {
    if (!track || !audio.duration || resumeAt) return;
    const all = positions();
    all[track.id] = audio.currentTime < audio.duration - 5 ? Math.floor(audio.currentTime) : 0;
    savedAt = audio.currentTime;
    try { localStorage.setItem(POSITIONS, JSON.stringify(all)); } catch (e) {}
  }
  function load(s) {
    if (track && track.id === s.id) return;
    remember();
    track = s;
    started = false;
    resumeAt = positions()[s.id] || 0;
    audio.src = s.file;
    audio.defaultPlaybackRate = audio.playbackRate = settings.rate;
    audio.loop = settings.repeat;
  }

  const mini = document.createElement("div");
  mini.id = "mini";
  mini.hidden = true;
  mini.innerHTML = `<button class="m-play"></button><a><b></b><span></span></a><button class="m-close" aria-label="Выключить песню">✕</button><i></i>`;
  document.body.append(mini);
  const icon = (button, playing) => {
    if (button.dataset.playing === String(playing)) return;
    button.dataset.playing = playing;
    button.innerHTML = svg(playing ? "pause" : "play");
    button.setAttribute("aria-label", playing ? "Пауза" : "Играть");
  };

  // обновляет большой плеер на странице песни и маленький внизу
  function refresh() {
    const part = audio.duration ? audio.currentTime / audio.duration : 0;
    const box = document.querySelector("#app .player");
    if (box) {
      const own = !!track && box.dataset.id === track.id;
      box.classList.toggle("playing", own && !audio.paused);
      icon($('[data-act="play"]', box), own && !audio.paused);
      const seek = $(".seek", box);
      seek.value = own ? part * 1000 : 0;
      seek.style.setProperty("--done", (own ? part * 100 : 0) + "%");
      $(".now", box).textContent = clock(own ? audio.currentTime : 0);
      $(".all", box).textContent = clock(own ? audio.duration : 0);
    }
    const show = started && !!track && location.hash !== "#songs/" + track.id;
    mini.hidden = !show;
    document.body.classList.toggle("has-mini", show);
    if (!show) return;
    icon($(".m-play", mini), !audio.paused);
    $("a", mini).href = "#songs/" + track.id;
    $("b", mini).textContent = track.title;
    $("span", mini).textContent = track.artist;
    $("i", mini).style.width = part * 100 + "%";
  }

  $(".m-play", mini).onclick = () => audio.paused ? audio.play().catch(refresh) : audio.pause();
  $(".m-close", mini).onclick = () => { audio.pause(); started = false; refresh(); };
  audio.addEventListener("loadedmetadata", () => { if (resumeAt) audio.currentTime = resumeAt; resumeAt = 0; refresh(); });
  // зимний фон замолкает, пока играет песня
  const tell = playing => window.dispatchEvent(new CustomEvent("song", { detail: playing }));
  audio.addEventListener("play", () => { started = true; tell(true); refresh(); });
  audio.addEventListener("pause", () => tell(false));
  audio.addEventListener("ended", () => tell(false));
  audio.addEventListener("pause", () => { remember(); refresh(); });
  audio.addEventListener("ended", () => { remember(); refresh(); });
  audio.addEventListener("seeked", () => { remember(); refresh(); });
  audio.addEventListener("timeupdate", () => { if (Math.abs(audio.currentTime - savedAt) > 3) remember(); refresh(); });
  audio.addEventListener("error", () => { const line = document.querySelector("#app .p-artist"); if (line) line.textContent = "Не получилось открыть файл песни."; });
  window.addEventListener("pagehide", remember);
  window.addEventListener("hashchange", () => setTimeout(refresh));

  function player(s) {
    const box = $(".player"), seek = $(".seek", box);
    const songsList = mine(), n = songsList.indexOf(s);
    const own = () => !!track && track.id === s.id;
    // пока играет другая песня, она не выключается, пока не нажмёшь «играть» здесь
    if (audio.paused) load(s);
    const paint = () => {
      box.querySelectorAll("[data-rate]").forEach(b => b.classList.toggle("on", Number(b.dataset.rate) === settings.rate));
      $('[data-act="repeat"]', box).classList.toggle("on", settings.repeat);
      audio.defaultPlaybackRate = audio.playbackRate = settings.rate;
      audio.loop = settings.repeat;
    };
    const play = () => { load(s); audio.play().catch(refresh); };
    const go = step => {
      settings.autoplay = own() && !audio.paused;
      location.hash = "#songs/" + songsList[(n + step + songsList.length) % songsList.length].id;
    };
    const actions = {
      play: () => own() && !audio.paused ? audio.pause() : play(),
      back: () => { if (own()) audio.currentTime = Math.max(0, audio.currentTime - 10); },
      fwd: () => { if (own()) audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); },
      prev: () => go(-1),
      next: () => go(1),
      repeat: () => { settings.repeat = !settings.repeat; paint(); }
    };
    box.querySelectorAll("[data-act]").forEach(b => b.onclick = actions[b.dataset.act]);
    box.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => { settings.rate = Number(b.dataset.rate); paint(); });
    seek.oninput = () => { if (own() && audio.duration) { audio.currentTime = seek.value / 1000 * audio.duration; refresh(); } };
    paint();
    refresh();
    if (settings.autoplay) { settings.autoplay = false; play(); }
  }

  function song(s) {
    const note = notes()[s.id] || {};
    const keep = () => { notes()[s.id] = note; C.save(); };
    render(`<a class="back" href="#songs/music">← Мои песни</a>
      ${playerHtml(s)}
      <div class="card"><h3>1️⃣ Какое настроение?</h3>${chips(note, MOODS, "mood")}</div>
      <div class="card"><h3>2️⃣ О чём песня?</h3>${chips(note, THEMES, "theme")}</div>
      ${writing(note)}
      <div class="row center"><button class="primary play" id="done">✅ Готово</button></div><div id="total"></div>`);
    bind(note, keep, NEED.song);
    player(s);
    $("#done").onclick = () => {
      if (!note.mood || !note.theme) return void ($("#total").innerHTML = `<div class="note wrong-box center">Выбери настроение и тему 🎧</div>`);
      const problem = tooFew(note, NEED.song);
      $("#total").innerHTML = problem;
      if (!problem) complete(s.id, note, s.title, 30, NEED.song);
    };
  }

  return function songs(sub) {
    loadLocal();
    const m = MOTIVATION.find(x => x.id === sub), s = mine().find(x => x.id === sub);
    if (m) speech(m); else if (s) song(s); else list(sub === "music" || /^local/.test(sub || "") ? "music" : "motivation");
  };
};
