window.onload = function () {
  var soubory = window.location.pathname.split("/");
  var aktualniStranka = soubory[soubory.length - 1];
  if (!aktualniStranka) {
    aktualniStranka = "index.html";
  }

  var odkazy = document.querySelectorAll(".nav-btn");
  for (var i = 0; i < odkazy.length; i++) {
    var cil = odkazy[i].getAttribute("href");
    if (cil && cil.toLowerCase() === aktualniStranka.toLowerCase()) {
      odkazy[i].className = "nav-btn active";
      odkazy[i].setAttribute("aria-current", "page");
    }
  }

  var obrazky = document.querySelectorAll(".project-item img");
  for (var j = 0; j < obrazky.length; j++) {
    obrazky[j].onclick = function () {
      var zdroj = this.getAttribute("src");
      if (zdroj) {
        window.open(zdroj, "_blank");
      }
    };
  }

  var tlacitko = document.createElement("button");
  tlacitko.type = "button";
  tlacitko.className = "zpet-nahoru";
  tlacitko.innerHTML = "Zpět nahoru";
  tlacitko.setAttribute("aria-label", "Zpět nahoru");
  document.body.appendChild(tlacitko);

  window.onscroll = function () {
    var posun = window.scrollY || document.documentElement.scrollTop || 0;
    if (posun > 300) {
      tlacitko.className = "zpet-nahoru viditelne";
    } else {
      tlacitko.className = "zpet-nahoru";
    }
  };

  tlacitko.onclick = function () {
    window.scrollTo(0, 0);
  };
};