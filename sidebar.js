(function () {
  var items = [
    ["fa-solid fa-circle-user", "Home", "index.html#home"],
    ["fa-regular fa-address-card", "About", "index.html#about"],
    ["fa-solid fa-award", "Sertifikat", "index.html#certificate"],
    ["fa-regular fa-folder-open", "Project", "index.html#project"],
    ["fa-solid fa-code", "services", "index.html#service"],
    ["fa-regular fa-envelope", "Contact", "index.html#contact"],
    ["fa-solid fa-people-group", "Komunitas", "komunitas.html"],
    ["fa-regular fa-comments", "Chat", "chat.html"],
    ["fa-solid fa-robot", "Smart Talk", "smart-talk.html"]
  ];
  var here = location.pathname.split("/").pop();
  var nav = document.createElement("nav");
  nav.id = "side";
  nav.innerHTML =
    '<div class="side-profile"><img src="images/cima2.jpeg" alt="Cima"><h2>Cima</h2><p>@hicima_</p></div>' +
    '<div class="div-list"><ul class="ul-list">' +
    items.map(function (i) {
      return '<li' + (i[2] === here ? ' class="active"' : '') + '><i class="' + i[0] + '"></i><a href="' + i[2] + '">' + i[1] + '</a></li>';
    }).join("") +
    '</ul></div><p class="side-copy">© 2026 Cima (Rismatur Rahmi).<br>All rights reserved.</p>';
  var site = document.getElementById("real-site");
  if (!site) {
    document.body.classList.add("sub");
    document.body.appendChild(nav);
  }
  var btn = document.createElement("button");
  btn.id = "burger";
  btn.type = "button";
  btn.setAttribute("aria-label", "Menu");
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  (site || document.body).appendChild(btn);
  var root = document.documentElement;
  btn.onclick = function (e) { e.stopPropagation(); root.classList.toggle("menu-open"); };
  document.addEventListener("click", function (e) {
    if (e.target.closest("a") || !e.target.closest("#side, #real-site header")) root.classList.remove("menu-open");
  });
})();
