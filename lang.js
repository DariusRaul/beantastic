/* =========================================================
   Beantastic — language switch (RO / EN)

   The English text is written directly in index.html.
   The Romanian text is below: each key matches a
   data-i18n="..." (or data-i18n-attr) in index.html.
   To change a Romanian sentence, edit it here.
   ========================================================= */

const RO = {
  "meta.title": "Beantastic — Rulotă de cafea",
  "meta.desc": "Beantastic este o rulotă de cafea care servește cafea de specialitate și patiserie proaspătă pe Str. Moscovei nr. 1-3, Oradea. Deschis de luni până vineri, 07:00–16:00.",

  "nav.about": "Despre noi",
  "nav.menu": "Meniu",
  "nav.gallery": "Galerie",
  "nav.visit": "Unde ne găsești",
  "nav.book": "Rezervă rulota",
  "nav.open": "Deschide meniul",

  "hero.eyebrow": "Rulotă de cafea · Oradea",
  "hero.title": "Cafea bună,<br><em>parcată</em> lângă tine.",
  "hero.lead": "Beantastic este o rulotă mică cu un espressor mare, parcată pe Str. Moscovei în Oradea. Oprește-te în drum spre muncă pentru o cafea de specialitate și patiserie proaspătă, de luni până vineri, între 7 și 16.",
  "hero.find": "Unde ne găsești",
  "hero.menu": "Vezi meniul",
  "hero.badge": "Cafea proaspătă<br>pe roți",
  "alt.hero": "Rulota de cafea Beantastic",

  "strip.1": "Cafea de specialitate",
  "strip.2": "Lapte de ovăz și migdale",
  "strip.3": "Patiserie proaspătă",
  "strip.4": "Evenimente și nunți",
  "strip.5": "Câinii sunt bineveniți",

  "alt.about": "Barista servind cafea la fereastra rulotei",
  "about.eyebrow": "Povestea noastră",
  "about.title": "O rulotă mică, cu o mare dragoste pentru cafea.",
  "about.p1": "Am transformat o rulotă vintage într-un mic bar de cafea pe roți și am parcat-o pe Str. Moscovei în Oradea. Iar dacă plănuiești un eveniment, rulota poate veni la tine.",
  "about.p2": "Fiecare ceașcă este făcută din boabe proaspăt prăjite și preparată pe loc, la fereastra rulotei. Fără pereți, doar cafea și companie bună.",
  "about.stat1": "Rulotă",
  "about.stat2n": "Lun–Vin",
  "about.stat2": "Deschis în zilele lucrătoare",
  "about.stat3": "Ora deschiderii",

  "menu.eyebrow": "Meniul",
  "menu.title": "Servit la fereastră.",
  "menu.cold": "Reci și altele",
  "menu.iced": "Latte cu gheață",
  "menu.filter": "Cafea la filtru",
  "menu.choc": "Ciocolată caldă",
  "menu.grab": "La pachet",
  "menu.croissant": "Croissant cu unt",
  "menu.bun": "Chiflă cu cardamom",
  "menu.banana": "Chec cu banane",
  "menu.cookie": "Biscuitele zilei",
  "menu.beans": "Cafea boabe (250 g)",
  "menu.note": "Prețurile sunt provizorii — editează-le în index.html.",

  "card1.title": "Rezervă rulota",
  "card1.text": "Nunți, festivaluri, dimineți la birou sau zile de naștere: venim, ne instalăm și îți servim invitații.",
  "card2.title": "Cafea în drum spre muncă",
  "card2.text": "Ne găsești pe Str. Moscovei nr. 1-3, Oradea, în fiecare zi lucrătoare, între 07:00 și 16:00.",
  "card3.title": "Cafea la pachet",
  "card3.text": "Ia acasă o pungă din cafeaua pe care o servim săptămâna aceasta, măcinată pe loc.",

  "gallery.eyebrow": "Viața pe roți",
  "gallery.title": "Cafea proaspătă, direct de la fereastra rulotei.",
  "alt.g1": "Fotografie din galerie 1",
  "alt.g2": "Fotografie din galerie 2",
  "alt.g3": "Fotografie din galerie 3",
  "alt.g4": "Fotografie din galerie 4",
  "alt.g5": "Fotografie din galerie 5",

  "visit.eyebrow": "Unde ne găsești",
  "visit.title": "Treci să ne saluți în Oradea.",
  "visit.address": "Adresă",
  "visit.maps": "Deschide în Google Maps →",
  "visit.hours": "Program",
  "visit.weekdays": "Lun – Vin",
  "visit.weekend": "Sâm – Dum",
  "visit.closed": "Închis",
  "visit.contact": "Rezervări și contact",
  "alt.map": "Hartă cu locația Beantastic pe Str. Moscovei nr. 1-3, Oradea",

  "news.title": "Primește noutățile săptămânii.",
  "news.text": "Cafele noi, evenimente și, din când în când, o cafea gratuită. Fără spam.",
  "news.email": "Adresă de email",
  "news.placeholder": "tu@email.com",
  "news.button": "Abonează-te",

  "footer.tagline": "Cafea de specialitate pe roți.",
  "footer.rights": "© 2026 Beantastic. Toate drepturile rezervate."
};

(function () {
  const STORAGE_KEY = "beantastic-lang";
  const textEls = document.querySelectorAll("[data-i18n]");
  const attrEls = document.querySelectorAll("[data-i18n-attr]");

  // Remember the English text written in index.html.
  textEls.forEach(el => { el.dataset.en = el.innerHTML; });
  attrEls.forEach(el => {
    parseAttrs(el).forEach(([attr]) => {
      el.dataset["en" + attr.replace(/-/g, "")] = el.getAttribute(attr) || "";
    });
  });

  function parseAttrs(el) {
    return el.dataset.i18nAttr.split(";").map(pair => pair.split(":").map(s => s.trim()));
  }

  function setLanguage(lang) {
    const ro = lang === "ro";
    textEls.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = ro && RO[key] ? RO[key] : el.dataset.en;
    });
    attrEls.forEach(el => {
      parseAttrs(el).forEach(([attr, key]) => {
        const en = el.dataset["en" + attr.replace(/-/g, "")];
        el.setAttribute(attr, ro && RO[key] ? RO[key] : en);
      });
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-switch").forEach(sw => { sw.dataset.active = lang; });
    document.querySelectorAll(".lang-switch button").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // First visit: Romanian if the visitor's browser is in Romanian, otherwise English.
  // After that, the site remembers the visitor's choice.
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  const browserLang = (navigator.language || "ro").toLowerCase();
  setLanguage(saved || (browserLang.startsWith("ro") ? "ro" : "en"));
})();
