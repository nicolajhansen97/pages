// Shows the page in one language: the one in the link (index.html#de), else the browser's own, else English.
// Without JavaScript every language is shown, one after another.
(function () {
  var ids = ["en", "da", "sv", "no", "de", "nl", "fr", "es"];
  // The line under the title, and the name of the link to the other page.
  var words = {
    help: {
      en: ["Doctor games for ages 2–5", "Privacy"],
      da: ["Lægespil for børn på 2–5 år", "Privatliv"],
      sv: ["Doktorspel för barn 2–5 år", "Integritet"],
      no: ["Legespill for barn 2–5 år", "Personvern"],
      de: ["Arztspiele für Kinder von 2 bis 5", "Datenschutz"],
      nl: ["Dokterspelletjes voor 2 tot 5 jaar", "Privacy"],
      fr: ["Jeux de docteur pour les 2 à 5 ans", "Confidentialité"],
      es: ["Juegos de médicos de 2 a 5 años", "Privacidad"]
    },
    privacy: {
      en: ["Privacy Policy", "Help"],
      da: ["Privatlivspolitik", "Hjælp"],
      sv: ["Integritetspolicy", "Hjälp"],
      no: ["Personvernerklæring", "Hjelp"],
      de: ["Datenschutzerklärung", "Hilfe"],
      nl: ["Privacybeleid", "Hulp"],
      fr: ["Politique de confidentialité", "Aide"],
      es: ["Política de privacidad", "Ayuda"]
    }
  };

  function pick() {
    var h = location.hash.slice(1);
    if (ids.indexOf(h) >= 0) return h;
    var langs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).toLowerCase().slice(0, 2);
      if (l === "nb" || l === "nn") l = "no";
      if (ids.indexOf(l) >= 0) return l;
    }
    return "en";
  }

  function show() {
    var cur = pick();
    var page = words[document.body.getAttribute("data-page")];
    ids.forEach(function (id) {
      var s = document.querySelector('section[data-lang="' + id + '"]');
      if (s) s.hidden = id !== cur;
      var a = document.querySelector('nav a[href="#' + id + '"]');
      if (a) {
        a.className = id === cur ? "on" : "";
        if (id === cur) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      }
    });
    var shown = document.querySelector('section[data-lang="' + cur + '"]');
    document.documentElement.lang = shown ? shown.lang : "en";
    if (page) {
      document.getElementById("sub").textContent = page[cur][0];
      var links = document.querySelectorAll("a.other");
      for (var i = 0; i < links.length; i++) {
        links[i].textContent = page[cur][1];
        links[i].href = links[i].getAttribute("data-to") + "#" + cur;
      }
    }
  }

  window.addEventListener("hashchange", show);
  show();
})();
