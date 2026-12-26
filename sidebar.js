(function () {
  var items = [
    ["fa-solid fa-circle-user", "Home", "index.html#home"],
    ["fa-regular fa-address-card", "About", "index.html#about"],
    ["fa-solid fa-award", "Sertifikat", "index.html#certificate"],
    ["fa-regular fa-folder-open", "Project", "index.html#project"],
    ["fa-solid fa-code", "services", "index.html#service"],
    ["fa-regular fa-envelope", "Contact", "index.html#contact"],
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
  document.body.classList.add("sub");
  document.body.appendChild(nav);
})();
