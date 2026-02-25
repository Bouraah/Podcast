// assets/js/script.js
document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // 1) Viewport Check (optional, aber nicht nervig)
  // =========================================================
  const getViewportWidth = () =>
    window.innerWidth || document.documentElement.clientWidth;

  const vw = getViewportWidth();
  const percentage = (vw / screen.width) * 100;

  console.log(`Viewport-Breite: ${vw}px (${percentage.toFixed(1)}% von Screen)`);

  // Nur warnen wenn wirklich extrem klein (und nur einmal pro Session)
  if (percentage < 30 && !sessionStorage.getItem("smallViewportWarned")) {
    sessionStorage.setItem("smallViewportWarned", "1");
    alert("Zu wenig Platz! Bitte drehe das Gerät oder vergrößere das Fenster.");
  }

  // =========================================================
  // 2) Dropdown Navigation: Klick + Outside Click + ESC
  // =========================================================
  const dropdown = document.querySelector(".dropdown");
  const dropBtn = document.querySelector(".dropbtn");
  const dropMenu = document.querySelector(".dropdown-content");

  const openMenu = () => {
    if (!dropMenu) return;
    dropMenu.style.display = "block";
    dropBtn?.setAttribute("aria-expanded", "true");
  };

  const closeMenu = () => {
    if (!dropMenu) return;
    dropMenu.style.display = "";
    dropBtn?.setAttribute("aria-expanded", "false");
  };

  const isMenuOpen = () => dropMenu && dropMenu.style.display === "block";

  if (dropBtn && dropMenu) {
    dropBtn.setAttribute("aria-haspopup", "true");
    dropBtn.setAttribute("aria-expanded", "false");

    // Klick toggelt Menü (wichtig für Mobile)
    dropBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isMenuOpen()) closeMenu();
      else openMenu();
    });

    // Klick außerhalb schließt
    document.addEventListener("click", (e) => {
      if (!dropdown) return;
      if (!dropdown.contains(e.target)) closeMenu();
    });

    // ESC schließt
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // optional: wenn Maus rausgeht, schließen (nur wenn per Klick offen)
    dropdown?.addEventListener("mouseleave", () => {
      if (isMenuOpen()) closeMenu();
    });
  }

  // =========================================================
  // 3) Aktiven Menüpunkt markieren (passt zu deinem CSS .active)
  // =========================================================
  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("nav a[href]").forEach((a) => {
    const href = (a.getAttribute("href") || "").split("/").pop().toLowerCase();
    if (href === currentFile) a.classList.add("active");
  });

  // =========================================================
  // 4) Datenmodell (repariert) + Beispieldaten
  // =========================================================
  class Podcast {
    constructor(
      titel,
      beschreibung,
      autor,
      besitzerName,
      besitzerEmail,
      bildUrl,
      feedUrl,
      kategorien,
      letztesUpdate
    ) {
      this.titel = titel;
      this.beschreibung = beschreibung;
      this.autor = autor;
      this.besitzerName = besitzerName;
      this.besitzerEmail = besitzerEmail;
      this.bildUrl = bildUrl;
      this.feedUrl = feedUrl;
      this.kategorien = kategorien;
      this.letztesUpdate = letztesUpdate;
      this.episoden = [];
    }

    addEpisode(episode) {
      this.episoden.push(episode);
      this.episoden.sort((a, b) => b.datum - a.datum);
    }
  }

  class Episode {
    constructor(titel, beschreibung, dauerSekunden, datum, audio) {
      this.titel = titel;
      this.beschreibung = beschreibung;
      this.dauer = dauerSekunden; // Sekunden
      this.datum = datum; // Date
      this.audio = audio; // EpisodeAudio oder null
    }

    getDauerInStundenUndMinuten() {
      const stunden = Math.floor(this.dauer / 3600);
      const minuten = Math.floor((this.dauer % 3600) / 60);
      return `${stunden}h ${minuten}min`;
    }
  }

  class EpisodeAudio {
    constructor(url, groesse, typ) {
      this.url = url;
      this.groesse = groesse;
      this.typ = typ;
    }
  }

  // ---- Beispiel-Podcasts (korrigiert) ----
  const podcast1 = new Podcast(
    "Fanjan",
    "Gespräche über Gesellschaft, Kultur und aktuelle Themen.",
    "Abdulrahman Abu Malih",
    "Thmanyah",
    "comments@fanjan.de",
    "assets/img/Fanjan Logo.webp",
    "https://thmanyah.com/podcasts/fnjan",
    ["Society & Culture", "Interviews"],
    new Date("2026-02-02T00:00:00.000Z")
  );

  podcast1.addEpisode(
    new Episode(
      "Wie KI Jobs verändert",
      "Themen: Berufe, Automatisierung, neue Chancen, Gesellschaft.",
      4009,
      new Date("2026-02-02T06:35:21.000Z"),
      new EpisodeAudio("audio/ki.mp3", 0, "audio/mpeg")
    )
  );

  podcast1.addEpisode(
    new Episode(
      "Selbstfindung und persönliche Entwicklung im Alltag",
      "Wie Gewohnheiten und Mindset das Leben verändern.",
      3600,
      new Date("2026-01-08T00:00:00.000Z"),
      null
    )
  );

  const podcast2 = new Podcast(
    "Fahim",
    "Islam, Quran und Lebenspraxis im Alltag.",
    "Verschiedene Referenten",
    "Fahim Podcast",
    "comments@fahim.de",
    "assets/img/Fahim Podcast .png",
    "https://podcasts.apple.com/gb/podcast/%D9%81%D8%A7%D9%87%D9%85/id1657745574",
    ["Religion & Spiritualität", "Bildung"],
    new Date("2026-02-06T00:00:00.000Z")
  );

  podcast2.addEpisode(
    new Episode(
      "Quran im Alltag umsetzen",
      "Wie man Quran-Verständnis praktisch lebt.",
      2700,
      new Date("2026-02-06T00:00:00.000Z"),
      new EpisodeAudio("audio/quran.mp3", 0, "audio/mpeg")
    )
  );

  const podcasts = [podcast1, podcast2];

  // Ausgabe in Konsole (zum Testen)
  let ausgabe = "";
  podcasts.forEach((p) => {
    ausgabe += `${p.titel}:\n`;
    p.episoden.forEach((e) => {
      ausgabe += `  - ${e.titel} (${e.getDauerInStundenUndMinuten()})\n`;
    });
  });
  console.log(ausgabe);

  // =========================================================
  // 5) OPTIONAL: Wenn du später dynamisch HTML füllen willst
  // (Hier erstmal nur vorbereitet – macht noch nichts kaputt)
  // =========================================================
  // Beispiel: du könntest hier anhand von IDs Inhalte setzen.
  // if (document.querySelector("#pcdetailmain")) { ... }
});
