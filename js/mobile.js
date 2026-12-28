// Телефон: нижняя панель как в приложении и меню «Ещё». На широком экране всё это скрыто стилями.
(() => {
  const nav = document.getElementById("nav");
  const icon = page => nav.querySelector(`a[href="#${page}"] svg`).outerHTML;
  const MAIN = [["home", "Сегодня"], ["course", "Курс"], ["games", "Игры"], ["video", "Видео"]];

  const bar = document.createElement("div");
  bar.id = "tabbar";
  bar.innerHTML = MAIN.map(([page, name]) => `<a href="#${page}">${icon(page)}<span>${name}</span></a>`).join("") +
    `<button type="button" id="more-menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24"><path d="M5 6h4v4H5zM15 6h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z"/></svg><span>Ещё</span></button>`;
  const veil = document.createElement("div");
  veil.id = "veil";
  // панель можно убрать и вернуть, выбор запоминается
  const hide = document.createElement("button");
  hide.type = "button";
  hide.id = "bar-hide";
  hide.textContent = "▼ Убрать";
  const show = document.createElement("button");
  show.type = "button";
  show.id = "bar-show";
  show.textContent = "☰ Меню";
  const setBar = off => {
    document.body.classList.toggle("bar-off", off);
    try { localStorage.setItem("my-english-bar", off ? "off" : "on"); } catch (e) {}
  };
  hide.onclick = () => setBar(true);
  show.onclick = () => setBar(false);
  document.body.append(veil, bar, hide, show);
  try { if (localStorage.getItem("my-english-bar") === "off") document.body.classList.add("bar-off"); } catch (e) {}
  const more = bar.querySelector("#more-menu");

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    more.setAttribute("aria-expanded", open);
  }

  function mark() {
    let page = location.hash.slice(1).split("/")[0] || "home";
    if (page === "phone") page = "games";
    if (page === "today" || page === "shop" || page === "pet" || page === "report") page = "home";
    const main = MAIN.some(([p]) => p === page);
    bar.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
    more.classList.toggle("on", !main);
  }

  more.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  veil.addEventListener("click", () => setMenu(false));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("hashchange", () => { setMenu(false); mark(); });
  mark();
})();
