/* Hidro RM — meni, godina i galerija radova (iz assets/data/radovi.json) */
(function () {
  "use strict";

  /* ---------- mobilni meni ---------- */
  var dugme = document.querySelector(".meni-dugme");
  var nav = document.getElementById("nav");
  function zatvori() {
    document.body.classList.remove("meni-otvoren");
    dugme.setAttribute("aria-expanded", "false");
    dugme.setAttribute("aria-label", "Otvori meni");
  }
  if (dugme && nav) {
    dugme.addEventListener("click", function () {
      var otvoren = document.body.classList.toggle("meni-otvoren");
      dugme.setAttribute("aria-expanded", String(otvoren));
      dugme.setAttribute("aria-label", otvoren ? "Zatvori meni" : "Otvori meni");
      if (otvoren) { var prvi = nav.querySelector("a"); if (prvi) prvi.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) zatvori(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("meni-otvoren")) { zatvori(); dugme.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) zatvori(); });
  }

  /* ---------- godina u podnožju ---------- */
  document.querySelectorAll("[data-godina]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- galerija radova ---------- */
  var mreza = document.querySelector("[data-radovi]");
  if (!mreza) return;
  var filteri = document.querySelector("[data-filteri]");

  function el(tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst) e.textContent = tekst;
    return e;
  }

  function kartica(r) {
    var fig = el("figure", "rad");
    fig.dataset.kategorija = r.kategorija;
    var medij = el("div", "rad-medij");
    if (r.fajl && r.tip === "video") {
      var v = document.createElement("video");
      v.src = r.fajl; v.controls = true; v.preload = "metadata"; v.playsInline = true;
      if (r.poster) v.poster = r.poster;
      v.setAttribute("aria-label", r.naslov);
      medij.appendChild(v);
    } else if (r.fajl) {
      var dugmeSlika = el("button", "rad-uvecaj");
      dugmeSlika.type = "button";
      dugmeSlika.setAttribute("aria-label", "Uvećaj sliku: " + r.naslov);
      var img = document.createElement("img");
      img.src = r.fajl; img.alt = r.alt || r.naslov; img.loading = "lazy"; img.decoding = "async";
      dugmeSlika.appendChild(img);
      dugmeSlika.addEventListener("click", function () { uvecaj(r.fajl, r.alt || r.naslov, r.opis); });
      medij.appendChild(dugmeSlika);
    } else {
      var p = el("div", "rad-prazno");
      var ik = el("span", "ikona", r.tip === "video" ? "▶" : "▢");
      ik.setAttribute("aria-hidden", "true");
      p.appendChild(ik);
      p.appendChild(document.createTextNode(r.tip === "video" ? "Ovde ide snimak" : "Ovde ide fotografija"));
      medij.appendChild(p);
    }
    fig.appendChild(medij);
    var cap = el("figcaption");
    cap.appendChild(el("h3", "", r.naslov));
    if (r.mesto) cap.appendChild(el("p", "rad-mesto", r.mesto));
    if (r.opis) cap.appendChild(el("p", "", r.opis));
    if (r.demo) cap.appendChild(el("span", "demo-note", "čekamo fotografiju/snimak"));
    fig.appendChild(cap);
    return fig;
  }

  /* uvećana slika */
  var prozor = null;
  function uvecaj(src, alt, opis) {
    if (!prozor) {
      prozor = el("dialog", "uvecano");
      prozor.innerHTML = '<button type="button" class="uvecano-zatvori" aria-label="Zatvori">×</button><img alt=""><p></p>';
      prozor.querySelector(".uvecano-zatvori").addEventListener("click", function () { prozor.close(); });
      prozor.addEventListener("click", function (e) { if (e.target === prozor) prozor.close(); });
      document.body.appendChild(prozor);
    }
    var slika = prozor.querySelector("img");
    slika.src = src; slika.alt = alt;
    prozor.querySelector("p").textContent = opis || "";
    if (prozor.showModal) prozor.showModal(); else window.open(src, "_blank");
  }

  function filtriraj(id) {
    mreza.querySelectorAll(".rad").forEach(function (f) {
      f.hidden = id !== "sve" && f.dataset.kategorija !== id;
    });
    filteri.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.id === id));
    });
  }

  fetch("assets/data/radovi.json")
    .then(function (odg) { if (!odg.ok) throw new Error(odg.status); return odg.json(); })
    .then(function (podaci) {
      mreza.innerHTML = "";
      podaci.radovi.forEach(function (r) { mreza.appendChild(kartica(r)); });

      var kat = [{ id: "sve", naziv: "Svi radovi" }].concat(podaci.kategorije);
      kat.forEach(function (k) {
        var b = el("button", "", k.naziv);
        b.type = "button"; b.dataset.id = k.id;
        b.addEventListener("click", function () {
          filtriraj(k.id);
          history.replaceState(null, "", k.id === "sve" ? location.pathname : "#" + k.id);
        });
        filteri.appendChild(b);
      });
      filteri.hidden = false;
      var hes = location.hash.slice(1);
      filtriraj(kat.some(function (k) { return k.id === hes; }) ? hes : "sve");
    })
    .catch(function () {
      mreza.innerHTML = "";
      mreza.appendChild(el("p", "greska",
        "Radovi nisu učitani. Ako sajt otvarate duplim klikom na fajl, otvorite ga preko Go Live (Live Server) ili sa hostinga."));
    });
})();

/* snimak na početnoj: pušta se sam samo ako korisnik nije isključio animacije */
(function () {
  var v = document.querySelector("[data-petlja]");
  if (!v) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (u) {
      u.forEach(function (x) { if (x.isIntersecting) { v.play().catch(function () { v.controls = true; }); } else { v.pause(); } });
    }, { threshold: .3 }).observe(v);
  } else { v.autoplay = true; v.play(); }
})();
