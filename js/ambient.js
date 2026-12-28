// Тихий зимний фон: ветер или камин. Звук рождается прямо в браузере, файлов нет.
(() => {
  const button = document.getElementById("ambient");
  const MODES = [["off", "🔇", "Звуки"], ["wind", "🌬️", "Ветер"], ["fire", "🔥", "Камин"]];
  const KEY = "my-english-ambient";
  let mode = "off", ctx, master, sources = [], timer, songPlaying = false;
  try { mode = localStorage.getItem(KEY) || "off"; } catch (e) {}
  if (!MODES.some(([m]) => m === mode)) mode = "off";

  function label() {
    const [, icon, name] = MODES.find(([m]) => m === mode);
    button.textContent = `${icon} ${name}`;
    button.dataset.icon = icon;
    button.setAttribute("aria-label", mode === "off" ? "Включить зимние звуки" : `Играет: ${name}. Нажми, чтобы сменить`);
  }

  // brown = мягкий низкий шум, иначе обычный белый
  function noise(seconds, brown) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate), data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * white) / 1.02; data[i] = last * 3.5; } else data[i] = white;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    return source;
  }
  const node = (make, settings) => {
    const n = ctx[make]();
    for (const [key, value] of Object.entries(settings)) if (n[key] && n[key].value !== undefined) n[key].value = value; else n[key] = value;
    return n;
  };

  function stop() {
    sources.forEach(s => s.stop());
    sources = [];
    clearInterval(timer);
    if (master) master.disconnect();
    master = null;
  }

  function start() {
    stop();
    if (mode === "off") return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx = ctx || new Audio();
    ctx.resume();
    master = node("createGain", { gain: songPlaying ? 0 : 1 });
    master.connect(ctx.destination);
    const loop = noise(6, true);
    loop.loop = true;
    const wind = mode === "wind";
    const filter = node("createBiquadFilter", { type: wind ? "bandpass" : "lowpass", frequency: wind ? 450 : 240, Q: wind ? 0.9 : 0.5 });
    const volume = node("createGain", { gain: wind ? 0.22 : 0.2 });
    loop.connect(filter).connect(volume).connect(master);
    loop.start();
    sources.push(loop);
    if (wind) {
      // порывы: медленно меняется высота и громкость
      for (const [speed, depth, target] of [[0.07, 230, filter.frequency], [0.11, 0.09, volume.gain]]) {
        const wave = node("createOscillator", { frequency: speed }), amount = node("createGain", { gain: depth });
        wave.connect(amount).connect(target);
        wave.start();
        sources.push(wave);
      }
    } else {
      // потрескивание дров
      timer = setInterval(() => {
        if (Math.random() > 0.3 || ctx.state !== "running") return;
        const spark = noise(0.03, false), high = node("createBiquadFilter", { type: "highpass", frequency: 1200 + Math.random() * 2500 }), loud = ctx.createGain(), t = ctx.currentTime;
        loud.gain.setValueAtTime(0.02 + Math.random() * 0.09, t);
        loud.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
        spark.connect(high).connect(loud).connect(master);
        spark.start();
      }, 90);
    }
  }

  button.onclick = () => {
    mode = MODES[(MODES.findIndex(([m]) => m === mode) + 1) % MODES.length][0];
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    label();
    start();
  };
  // браузер разрешает звук только после первого касания страницы
  const wake = e => {
    if (e.target.closest && e.target.closest("#ambient")) return;
    document.removeEventListener("pointerdown", wake);
    if (!master) start();
  };
  document.addEventListener("pointerdown", wake);
  // пока играет песня или вкладка скрыта, фон молчит
  window.addEventListener("song", e => { songPlaying = e.detail; if (master) master.gain.value = songPlaying ? 0 : 1; });
  document.addEventListener("visibilitychange", () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
  label();
})();
