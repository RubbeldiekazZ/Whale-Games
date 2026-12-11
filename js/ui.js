/* =========================================================
   Whale Inc. – Darstellung
   Zeigt den Zustand aus game.js an und nimmt Entscheidungen an.
   ========================================================= */
(function () {
  var SAVE_KEY = "whaleinc-v1";
  var S = null;                 // Spielstand
  var $ = function (id) { return document.getElementById(id); };
  var panel = $("panel"), top = $("top"), overlay = $("overlay"), bossbox = $("bossbox");
  var office = $("office"), octx = office.getContext("2d");
  var frame = 0;

  // ---------- Hilfen ----------
  function eur(n) { return (n < 0 ? "−" : "") + Math.abs(Math.round(n)).toLocaleString("de-DE") + " €"; }
  function num(n) { return Math.round(n).toLocaleString("de-DE"); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { var j = localStorage.getItem(SAVE_KEY); return j ? JSON.parse(j) : null; } catch (e) { return null; } }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function term(key) {
    if (!S || S.seenTerms[key]) return "";
    S.seenTerms[key] = true;
    return '<div class="term"><b>Erklärt:</b> ' + esc(TXT.glossary[key]) + "</div>";
  }
  function sprite(el, name, s) { el.appendChild(spriteCanvas(name, s)); }
  function say(text, who) {
    bossbox.innerHTML = '<div><div id="bossface"></div><div class="who">' + esc(who || "Max Moneta, CEO") + '</div></div><div class="bubble">' + esc(text) + "</div>";
    sprite($("bossface"), who === "Aktionäre" ? "investor" : "boss", 3);
  }

  // ---------- Bühne an Fenster anpassen ----------
  function fit() {
    var st = $("stage"), k = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    st.style.transformOrigin = "center center";
    st.style.transform = "translate(-50%, -50%) scale(" + k + ")";
  }
  window.addEventListener("resize", fit);

  // ---------- Kopfzeile ----------
  var STEP_IDX = { order: 0, cards: 1, production: 2, release: 3, boss: 4, report: 5, scene: 5 };
  function renderTop() {
    var idx = STEP_IDX[S.step];
    var steps = TXT.steps.map(function (n, i) {
      return '<span class="' + (i === idx ? "on" : i < idx ? "done" : "") + '">' + esc(n) + "</span>";
    }).join("");
    top.innerHTML =
      '<div class="brand" id="brandlogo">' + esc(TXT.title) + "</div>" +
      '<div class="stat"><small>Quartal</small><b>' + Math.min(S.q, CFG.quarters) + " / " + CFG.quarters + "</b></div>" +
      '<div class="stat money"><small>Geld</small><b class="' + (S.money < 0 ? "neg" : "") + '">' + eur(S.money) + "</b></div>" +
      '<div class="stat"><small>Hype ' + Math.round(S.hype) + '</small><div class="meter"><i style="width:' + S.hype + '%"></i></div></div>' +
      '<div class="stat"><small>Team ' + Math.round(S.team) + " · " + S.staff + ' Leute</small><div class="meter team' + (S.team < CFG.teamLow ? " low" : "") + '"><i style="width:' + S.team + '%"></i></div></div>' +
      '<div class="steps">' + (idx == null ? "" : steps) + "</div>" +
      '<button class="small ghost" data-act="restart">Neues Spiel</button>';
    $("brandlogo").prepend(spriteCanvas("logo", 2));
    // Liste der bisherigen Spiele unter dem Büro
    var h = $("hist");
    h.innerHTML = '<div class="h">Eure Spiele</div>' + (S.quarters.length ? S.quarters.map(function (x) {
      return '<div class="g"><span>Q' + x.q + '</span><span class="nm">„' + esc(x.game) + '“' + (x.crunch ? " · Crunch" : "") + '</span><span class="ic" data-q="' + x.q + '"></span><span class="' + (x.met ? "pos" : "neg") + '">' + eur(x.profit) + " " + (x.met ? "✓" : "✗") + "</span></div>";
    }).join("") : '<div class="hint">Noch keine. Das ändert sich gleich.</div>');
    S.quarters.forEach(function (x) {
      var el = h.querySelector('[data-q="' + x.q + '"]');
      x.cards.forEach(function (c) { el.appendChild(spriteCanvas(c, 2)); });
    });
  }

  // ---------- Büro (Canvas 320×200, doppelt groß angezeigt) ----------
  function drawOffice() {
    var c = octx, night = S && S.cur && S.cur.d && S.cur.d.crunch === "crunch" && ["production", "release"].indexOf(S.step) >= 0;
    c.imageSmoothingEnabled = false;
    // Wand und Boden
    c.fillStyle = "#29366f"; c.fillRect(0, 0, 320, 100);
    c.fillStyle = "#1c2350"; for (var x = 0; x < 320; x += 16) c.fillRect(x, 0, 1, 100);
    c.fillStyle = "#5a3b28"; c.fillRect(0, 100, 320, 100);
    c.fillStyle = "#6b4630"; for (var y = 104; y < 200; y += 12) c.fillRect(0, y, 320, 2);
    c.fillStyle = "#14131f"; c.fillRect(0, 98, 320, 3);
    // Fenster mit Stadt
    [[10, 12], [96, 12]].forEach(function (w) {
      c.fillStyle = "#14131f"; c.fillRect(w[0] - 2, w[1] - 2, 80, 58);
      c.fillStyle = night ? "#14131f" : "#41a6f6"; c.fillRect(w[0], w[1], 76, 54);
      if (night) { c.fillStyle = "#f4f4f4"; [[8, 6], [30, 12], [60, 4], [45, 20]].forEach(function (p) { c.fillRect(w[0] + p[0], w[1] + p[1], 1, 1); }); }
      var hs = [22, 34, 18, 40, 28, 16, 30];
      for (var i = 0; i < 7; i++) {
        var bx = w[0] + i * 11, bh = hs[(i + w[0]) % 7];
        c.fillStyle = night ? "#29366f" : "#566c86"; c.fillRect(bx, w[1] + 54 - bh, 10, bh);
        c.fillStyle = night ? "#ffcd75" : "#94b0c2";
        for (var yy = w[1] + 58 - bh; yy < w[1] + 50; yy += 5) if ((yy + i + frame * (night ? 1 : 0)) % 3) c.fillRect(bx + 3, yy, 2, 2);
      }
      c.fillStyle = "#14131f"; c.fillRect(w[0] + 37, w[1], 2, 54);
    });
    // Yacht-Bild
    if (S && S.owned.indexOf("yacht") >= 0) {
      c.fillStyle = "#ffcd75"; c.fillRect(184, 16, 38, 22);
      c.fillStyle = "#41a6f6"; c.fillRect(186, 18, 34, 18);
      drawSprite(c, "yacht", 187, 21, 1);
    }
    // Logo
    drawSprite(c, "logo", 244, 10, 2);
    c.fillStyle = "#ffcd75"; c.font = "bold 8px monospace"; c.fillText("WHALE INC.", 250, 42);
    // Plakat
    c.fillStyle = "#b13e53"; c.fillRect(250, 50, 50, 14);
    c.fillStyle = "#f4f4f4"; c.font = "6px monospace"; c.fillText("PROFIT=LIEBE", 252, 59);

    // Schreibtische mit Entwickler*innen
    var staff = S ? S.staff : 8, team = S ? S.team : 100, crunch = night;
    for (var i2 = 0; i2 < 8; i2++) {
      var col = i2 % 4, row = Math.floor(i2 / 4), dx = 6 + col * 46, dy = 86 + row * 48;
      if (i2 < staff) {
        var spr = (team < 50 || crunch) ? "devTired" : ((frame + i2) % 2 ? "dev1" : "dev2");
        drawSprite(c, spr, dx, dy, 2);
        if ((team < 50 || crunch) && (frame + i2) % 4 === 0) { c.fillStyle = "#f4f4f4"; c.font = "8px monospace"; c.fillText("z", dx + 26, dy + 4 - (frame % 2) * 2); }
      } else {
        // leerer Platz
        c.fillStyle = "#14131f"; c.fillRect(dx, dy + 20, 32, 2);
        c.fillStyle = "#8a5a3c"; c.fillRect(dx + 2, dy + 22, 28, 2); c.fillRect(dx + 2, dy + 24, 4, 6); c.fillRect(dx + 26, dy + 24, 4, 6);
        c.fillStyle = "#f4f4f4"; c.fillRect(dx + 10, dy + 14, 12, 6);
        c.fillStyle = "#b13e53"; c.font = "5px monospace"; c.fillText("LEER", dx + 10, dy + 19);
      }
    }
    // Boss-Ecke
    if (S && S.owned.indexOf("chair") >= 0) drawSprite(c, "chair", 252, 96, 2);
    drawSprite(c, "boss", 252, 104 + (frame % 4 === 0 ? 1 : 0), 2);
    if (S && S.owned.indexOf("watch") >= 0) {
      drawSprite(c, "watch", 254, 124, 1);
      if (frame % 3 === 0) { c.fillStyle = "#f4f4f4"; c.fillRect(256, 121, 1, 1); c.fillRect(258, 120, 1, 2); }
    }
    c.fillStyle = "#14131f"; c.fillRect(238, 134, 66, 4);
    c.fillStyle = "#8a5a3c"; c.fillRect(240, 136, 62, 10); c.fillRect(242, 146, 4, 14); c.fillRect(296, 146, 4, 14);
    c.fillStyle = "#ffcd75"; c.fillRect(248, 131, 10, 3);
    // Geldsäcke
    var bags = S ? Math.max(0, Math.min(8, Math.floor(S.money / 300000))) : 0;
    for (var b = 0; b < bags; b++) drawSprite(c, "moneybag", 278 + (b % 3) * 13 - (b > 2 ? 6 : 0), 168 - Math.floor(b / 3) * 10, 1);
    // Lamba im Büro
    if (S && S.owned.indexOf("car") >= 0) drawSprite(c, "car", 150, 172, 2);
  }
  setInterval(function () { frame++; if (S) drawOffice(); }, 350);

  // ---------- Startbildschirm ----------
  function showTitle() {
    var saved = load();
    overlay.hidden = false; overlay.className = "";
    overlay.innerHTML =
      '<div id="tlogo"></div><h1>' + esc(TXT.title) + '</h1><div class="sub">' + esc(TXT.subtitle) + "</div>" +
      '<div class="row">' +
      (saved && saved.step !== "end" ? '<button data-act="continue">' + esc(TXT.continueGame) + " (Quartal " + saved.q + ")</button>" : "") +
      '<button data-act="new"' + (saved && saved.step !== "end" ? ' class="ghost"' : "") + ">" + esc(TXT.newGame) + "</button></div>" +
      '<div class="q">Dauer: ca. 15–20 Minuten · 4 Quartale · Alle Firmen und Spiele sind erfunden.</div>' +
      '<div class="credits">Ein Serious Game über Dark Patterns. Läuft offline. Keine echten Käufe, keine Daten.</div>';
    sprite($("tlogo"), "logo", 10);
  }

  // ---------- Panel je Schritt ----------
  function render() {
    renderTop();
    drawOffice();
    overlay.hidden = true;
    var f = VIEWS[S.step];
    if (f) f();
    save();
  }

  var VIEWS = {};

  VIEWS.intro = function () {
    var i = S.introPage || 0;
    say(TXT.intro[i]);
    panel.innerHTML =
      "<h2>Willkommen bei Whale Inc.</h2>" +
      '<p>Du leitest das Publishing. Jedes Quartal gibst du ein Spiel in Auftrag und entscheidest, womit es Geld verdient.</p>' +
      '<div class="fx"><div>Geld ist dein Highscore.</div><div>Hype bringt mehr Spieler*innen.</div><div>Die Aktionäre wollen jedes Quartal 25 % mehr Gewinn.</div></div>' +
      term("hype") +
      '<p class="hint">Sprechblase ' + (i + 1) + " von " + TXT.intro.length + "</p>" +
      '<button class="go" data-act="intro">' + (i < TXT.intro.length - 1 ? "Weiter" : "Los geht's") + "</button>";
  };

  VIEWS.order = function () {
    var d = S.cur.d;
    say(S.q === 1 ? TXT.boss.order : TXT.boss.order2);
    var gHtml = S.cur.offers.map(function (id) {
      var g = G.genre(id), stars = g.factor >= 1.15 ? "★★★" : g.factor >= 1 ? "★★" : "★";
      return '<button class="opt' + (d.genre === id ? " sel" : "") + '" data-act="genre" data-v="' + id + '"><b>' + esc(g.name) + "</b><small>„" + esc(g.game) + "“</small><small>Beliebt: " + stars + "</small><small>Passt zu: " + g.fit.map(function (a) { return TXT.audiences[a].name; }).join(", ") + "</small></button>";
    }).join("");
    var g = d.genre && G.genre(d.genre);
    var aHtml = ["kids", "casual", "core"].map(function (a) {
      var fit = g && g.fit.indexOf(a) >= 0;
      return '<button class="opt' + (d.audience === a ? " sel" : "") + '" data-act="audience" data-v="' + a + '"><b>' + esc(TXT.audiences[a].name) + "</b><small>" + esc(TXT.audiences[a].text) + "</small>" + (fit ? '<span class="fit">✓ passt zum Genre (+20 % Spieler)</span>' : "") + "</button>";
    }).join("");
    var bHtml = ["klein", "mittel", "gross"].map(function (b) {
      var B = CFG.budgets[b];
      return '<button class="opt' + (d.budget === b ? " sel" : "") + '" data-act="budget" data-v="' + b + '"><b>' + esc(TXT.budgets[b].name) + " · " + eur(B.cost) + "</b><small>" + esc(TXT.budgets[b].text) + "</small><small>ca. " + num(B.players) + " Spieler*innen (bei Hype 50)</small></button>";
    }).join("");
    panel.innerHTML =
      "<h2>Quartal " + S.q + ": Auftrag</h2>" +
      '<div class="label">1. Genre (3 Angebote)</div><div class="grid3">' + gHtml + "</div>" +
      '<div class="label">2. Zielgruppe</div><div class="grid3">' + aHtml + "</div>" +
      '<div class="label">3. Budget</div><div class="grid3">' + bHtml + "</div>" +
      '<p class="hint">Die Bank gibt Kredit: Das Budget wird erst beim Release bezahlt. Gehälter: ' + eur(S.staff * CFG.salaryPerHead) + " pro Quartal.</p>" +
      '<button class="go" data-act="toCards"' + (d.genre && d.audience && d.budget ? "" : " disabled") + ">Weiter: Monetarisieren</button>";
  };

  var hoverCard = null;
  VIEWS.cards = function () {
    var d = S.cur.d, full = d.cards.length >= CFG.maxCards;
    var anyFair = d.cards.some(function (c) { return !CFG.cards[c].dark; });
    say(anyFair && !G.hasDark(d.cards) ? TXT.boss.cardsFair : TXT.boss.cardsHint);
    var html = TXT.cardOrder.map(function (id) {
      var C = TXT.cards[id], sel = d.cards.indexOf(id) >= 0;
      return '<button class="card ' + C.type + (sel ? " sel" : "") + (!sel && full ? " off" : "") + '" data-act="card" data-v="' + id + '" data-hover="' + id + '"><span class="ic" data-ic="' + id + '"></span><b>' + esc(C.name) + '</b><span class="arr">Umsatz ' + esc(C.arrows) + '</span><span class="ln">' + esc(C.line) + "</span></button>";
    }).join("");
    panel.innerHTML =
      "<h2>Monetarisieren</h2><h3>„" + esc(G.genre(d.genre).game) + "“ · Baue bis zu " + CFG.maxCards + " Mechaniken ein (" + d.cards.length + "/" + CFG.maxCards + ")</h3>" +
      '<div class="cards">' + html + "</div>" +
      '<div class="cardinfo" id="cardinfo"></div>' +
      '<button class="go" data-act="toProduction">Weiter: Produktion</button>';
    panel.querySelectorAll("[data-ic]").forEach(function (el) { sprite(el, el.getAttribute("data-ic"), 4); });
    showCardInfo(hoverCard || d.cards[d.cards.length - 1]);
  };
  function showCardInfo(id) {
    var el = $("cardinfo"); if (!el) return;
    if (!id) { el.innerHTML = '<span class="hint">Fahre über eine Karte oder tippe sie an, um mehr zu erfahren. Was die Karten anrichten, siehst du erst nach dem Release.</span>'; return; }
    var C = TXT.cards[id];
    el.innerHTML = "<b>" + esc(C.name) + ":</b> " + esc(C.line) + '<br><span class="back">Kennt man ' + esc(C.known) + ".</span>" +
      (C.term ? '<br><span class="hint">' + esc(TXT.glossary[C.term]) + "</span>" : "");
  }

  VIEWS.production = function () {
    var d = S.cur.d;
    say(TXT.boss.crunchHint);
    var opt = function (k) {
      var P = TXT.production[k];
      return '<button class="opt' + (d.crunch === k ? " sel" : "") + '" data-act="crunch" data-v="' + k + '"><b>' + esc(P.name) + "</b><small>" + esc(P.text) + "</small>" +
        (k === "crunch" ? '<small>Umsatz +' + Math.round((CFG.crunch.revBonus - 1) * 100) + " % · Bug-Risiko " + Math.round(CFG.crunch.bugChance * 100) + " %</small>" : "<small>Bug-Risiko " + Math.round(CFG.normalBugChance * 100) + " % · Team erholt sich</small>") + "</button>";
    };
    panel.innerHTML =
      "<h2>Produktion</h2><h3>Wann soll „" + esc(G.genre(d.genre).game) + "“ fertig sein?</h3>" +
      '<div class="grid3" style="grid-template-columns:1fr 1fr">' + opt("normal") + opt("crunch") + "</div>" +
      term("crunch") +
      '<p>Dein Team: <b>' + S.staff + " Leute</b>, Teamgesundheit <b>" + Math.round(S.team) + "/100</b>." + (S.crunchCount ? " Ihr hattet schon " + S.crunchCount + "× Crunch." : "") + "</p>" +
      '<p class="hint">Eingebaut: ' + (d.cards.length ? d.cards.map(function (c) { return TXT.cards[c].name; }).join(", ") : "keine Mechaniken") + "</p>" +
      '<button class="go" data-act="toRelease"' + (d.crunch ? "" : " disabled") + ">Release!</button>";
  };

  VIEWS.release = function () {
    if (!S.cur.result) G.release(S), renderTop();
    var r = S.cur.result, d = S.cur.d, tot = r.revenue || 1;
    var good = r.revenue + r.tail > 3 * CFG.budgets[d.budget].cost;
    say(good ? TXT.boss.releaseGood : TXT.boss.releaseBad);
    var who = { kids: "mia", casual: "casual", whale: "whale" };
    var react = function (k) {
      var key = TXT.reactionOrder.filter(function (c) { return d.cards.indexOf(c) >= 0; })[0] || "none";
      return TXT.reactions[k][key];
    };
    var gHtml = ["kids", "casual", "whale"].map(function (k) {
      var g = r.groups[k], ps = g.n / r.players * 100, rs = g.rev / tot * 100;
      return '<div class="grp"><span data-who="' + who[k] + '"></span><span class="name">' + esc(TXT.groups[k].name) + '</span><div class="say">„' + esc(react(k)) + '“</div>' +
        '<div class="bars"><span>Spieler*innen ' + Math.round(ps) + ' %</span><div class="bar"><i data-w="' + ps + '"></i></div>' +
        '<span>Umsatz ' + Math.round(rs) + ' %</span><div class="bar rev"><i data-w="' + rs + '"></i></div></div></div>';
    }).join("");
    var w = r.groups.whale, wp = Math.round(w.n / r.players * 100), wr = Math.round(w.rev / tot * 100);
    var fx = d.cards.map(function (c) { return "<div><b>" + esc(TXT.cards[c].name) + ":</b> " + esc(TXT.cards[c].after) + "</div>"; });
    if (r.countdownRepeat) fx.push("<div>Der Fake-Countdown zieht nicht mehr. Hype " + CFG.cards.countdown.repeatHype + ".</div>");
    if (r.crunch) fx.push("<div>Crunch: Das Spiel kam früher raus. Teamgesundheit " + Math.round(r.teamBefore) + " → " + Math.round(r.teamAfter) + ".</div>");
    if (r.burnout) fx.push("<div>Jemand im Team ist mit Burnout krankgeschrieben.</div>");
    if (r.bug) fx.push("<div>Bugs! Das Spiel stürzt oft ab. Umsatz −" + Math.round((1 - CFG.bugFactor) * 100) + " %, Hype " + CFG.bugHype + ".</div>");
    if (!d.cards.length) fx.push("<div>Ohne Mechaniken verdient das Spiel nur an Werbung.</div>");
    panel.innerHTML =
      "<h2>Release: „" + esc(r.game) + "“</h2>" +
      '<div class="row" style="align-items:baseline;gap:24px"><div><div class="hint">Spieler*innen</div><div class="big" id="cntP">0</div></div><div><div class="hint">Umsatz dieses Spiels</div><div class="big" id="cntR">0 €</div></div>' +
      (r.tail > 0 ? '<div><div class="hint">+ ältere Spiele</div><div class="big" style="font-size:24px">' + eur(r.tail) + "</div></div>" : "") + "</div>" +
      '<div class="groups">' + gHtml + "</div>" +
      (wr >= 30 ? '<div class="insight">' + wp + " % deiner Spieler*innen (die Whales) bringen " + wr + " % deines Umsatzes.</div>" : "") +
      term("whale") +
      '<div class="label">Nebenwirkungen</div><div class="fx">' + fx.join("") + "</div>" +
      '<button class="go" data-act="toBoss">Weiter</button>';
    panel.querySelectorAll("[data-who]").forEach(function (el) { sprite(el, el.getAttribute("data-who"), 4); });
    setTimeout(function () { panel.querySelectorAll("[data-w]").forEach(function (el) { el.style.width = el.getAttribute("data-w") + "%"; }); }, 60);
    countUp($("cntP"), r.players, num); countUp($("cntR"), r.revenue, eur);
  };
  function countUp(el, to, f) {
    var t0 = null;
    function step(t) { if (!el.isConnected) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / 1200); el.textContent = f(to * k); if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  VIEWS.boss = function () {
    var item = G.luxuryItem(S), c = S.cur;
    var afford = G.canAfford(S, item);
    var html = "<h2>Der Boss hat einen Wunsch</h2>" +
      '<div class="lux"><span id="luxspr"></span><div><b style="font-size:20px">' + esc(item.name) + '</b><p>' + esc(item.text) + '</p><div class="price">' + eur(item.price) + '</div><div class="hint">Bringt kurz Hype +' + item.hype + " (Presse liebt Protz).</div></div></div>";
    if (c.lux == null) {
      say(TXT.boss.luxuryAsk);
      html += '<div class="row"><button data-act="lux" data-v="1"' + (afford ? "" : " disabled") + ">Kaufen</button><button class=\"ghost\" data-act=\"lux\" data-v=\"0\">Ablehnen</button></div>" +
        (afford ? "" : '<p class="hint">Gerade nicht genug Geld auf dem Konto.</p>');
    } else {
      say(c.lux ? TXT.boss.luxuryYes : (afford ? TXT.boss.luxuryNo : TXT.boss.luxuryBroke));
      if (!c.event) { G.event(S); renderTop(); drawOffice(); }
      var ev = TXT.events.filter(function (e) { return e.id === c.event; })[0];
      var fx = ev.fx || {}, parts = [];
      if (fx.hype) parts.push("Hype " + (fx.hype > 0 ? "+" : "") + fx.hype);
      if (fx.money) parts.push("Geld " + (fx.money > 0 ? "+" : "−") + eur(Math.abs(fx.money)));
      html += '<p>' + (c.lux ? "Gekauft. Der Boss strahlt." : "Abgelehnt. Der Boss schmollt.") + "</p>" +
        '<div class="label">Ereignis</div><div class="event"><b>' + esc(ev.title) + "</b><p>" + esc(ev.text) + "</p>" + (parts.length ? '<span class="hint" style="color:#ffcd75">' + parts.join(" · ") + "</span>" : "") + "</div>" +
        '<button class="go" data-act="toReport">Zum Quartalsbericht</button>';
    }
    panel.innerHTML = html;
    sprite($("luxspr"), item.sprite, item.sprite === "car" || item.sprite === "yacht" ? 4 : 7);
  };

  VIEWS.report = function () {
    if (!S.cur.report) { G.report(S); renderTop(); }
    var rp = S.cur.report, L = S.cur.ledger;
    say(rp.met ? TXT.boss.reportGood : TXT.boss.reportBad);
    var row = function (t, v) { return "<tr><td>" + esc(t) + '</td><td class="' + (v < 0 ? "neg" : "") + '">' + eur(v) + "</td></tr>"; };
    var quotes = rp.met ? TXT.report.good : TXT.report.bad;
    panel.innerHTML =
      "<h2>" + esc(TXT.report.title) + "</h2>" +
      '<div class="row" style="gap:20px;align-items:center"><div class="investors" id="inv"></div><div class="verdict ' + (rp.met ? "good" : "bad") + '" style="flex:1">„' + esc(quotes[0]) + " " + esc(quotes[1]) + "“</div></div>" +
      '<table class="ledger">' +
      row("Umsatz neues Spiel", L.revNew) + (L.revTail ? row("Umsatz ältere Spiele", L.revTail) : "") +
      row("Budget", -L.budget) + row("Gehälter", -L.salaries) +
      (L.luxury ? row("Boss-Wunsch", -L.luxury) : "") + (L.event ? row("Ereignis", L.event) : "") +
      '<tr class="sum"><td>Gewinn</td><td class="' + (rp.profit < 0 ? "neg" : "pos") + '">' + eur(rp.profit) + "</td></tr>" +
      "<tr><td>Ziel der Aktionäre</td><td>" + eur(rp.target) + " " + (rp.met ? "✓" : "✗") + "</td></tr></table>" +
      (rp.met ? '<p class="pos">' + esc(TXT.report.bonus) + ": +" + eur(L.bonus) + "</p>" : "") +
      (rp.layoff ? '<p class="neg">' + esc(TXT.report.layoff) + "</p>" : "") +
      (rp.quit ? '<p class="neg">Das Team ist erschöpft. Eine Person hat gekündigt.</p>' : "") +
      '<p class="hint">' + esc(TXT.report.note) + (S.q < CFG.quarters ? " Ziel im nächsten Quartal: " + eur(G.target(S.q + 1)) + "." : "") + "</p>" +
      '<button class="go" data-act="toScene">Weiter</button>';
    for (var i = 0; i < 3; i++) sprite($("inv"), "investor", 4);
  };

  // Figuren-Szene: dunkles Overlay, ohne Auswahl, ohne Belohnung
  VIEWS.scene = function () {
    if (!S.cur.sceneId) S.cur.sceneId = G.scene(S).id;
    var sc = TXT.scenes.filter(function (x) { return x.id === S.cur.sceneId; })[0];
    overlay.hidden = false; overlay.className = "dark";
    overlay.innerHTML = '<div id="scspr"></div><div class="scene" id="sctext"></div><button id="scgo" data-act="next" style="visibility:hidden">Weiter</button>';
    sprite($("scspr"), sc.who, 10);
    var el = $("sctext"), i = 0, txt = sc.text;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = txt; $("scgo").style.visibility = "visible"; return; }
    (function type() {
      if (!el.isConnected) return;
      el.textContent = txt.slice(0, ++i);
      if (i < txt.length) setTimeout(type, 28); else setTimeout(function () { var b = $("scgo"); if (b) b.style.visibility = "visible"; }, 900);
    })();
  };

  // ---------- Ende: Feier, dann Enthüllung ----------
  VIEWS.end = function () {
    overlay.hidden = false; overlay.className = "";
    var profit = S.money - CFG.startMoney;
    if (!S.endPhase) {
      overlay.innerHTML = '<canvas id="confetti" width="1280" height="720"></canvas><div class="party"><div class="sub" style="color:#ffcd75;font-size:28px">' + esc(TXT.reveal.party) + '</div><div class="big">' + eur(profit) + '</div><canvas id="lamba" width="640" height="120" style="width:640px;height:120px"></canvas><div class="sub">„' + esc(TXT.reveal.partyBoss) + '“</div><button data-act="reveal" style="font-size:22px">' + esc(TXT.reveal.revealButton) + "</button></div>";
      party();
      return;
    }
    if (!S.fair) { var f = G.fairReplay(S); S.fair = { profit: f.money - CFG.startMoney }; save(); }
    var D = S.damage;
    var kidsN = Math.round(D.kidsMoney / CFG.pocketMoney), yearsN = (D.hours / CFG.hoursPerYear);
    var team = (D.crunchWeeks || D.quits || D.layoffs || D.burnout) ? fill(TXT.reveal.teamLine, { weeks: D.crunchWeeks, quits: D.quits, burnout: D.burnout, layoffs: D.layoffs }) : TXT.reveal.teamNone;
    var prof = TXT.profiles[G.profile(S)];
    if (S.endPhase < 2) {
      overlay.innerHTML =
        '<div class="reveal"><h2>' + esc(TXT.reveal.hiddenTitle) + "</h2>" +
        '<div class="rline"><div class="n">' + eur(D.kidsMoney) + '</div><div class="t">' + esc(TXT.reveal.kidsMoney) + "<small>" + esc(fill(TXT.reveal.kidsCompare, { n: num(kidsN) })) + "</small></div></div>" +
        '<div class="rline"><div class="n">' + num(D.hours) + ' h</div><div class="t">' + esc(TXT.reveal.hours) + "<small>" + esc(fill(TXT.reveal.hoursCompare, { n: num(yearsN) })) + "</small></div></div>" +
        '<div class="rline"><div class="n" style="font-size:30px">' + esc(TXT.reveal.team) + '</div><div class="t">' + esc(team) + "</div></div>" +
        '<div class="rline fairl"><div class="n">' + eur(S.fair.profit) + '</div><div class="t">' + esc(TXT.reveal.fair) + "<small>Du: " + eur(profit) + " " + esc(TXT.reveal.fairNote) + "</small></div></div>" +
        "</div>" +
        '<button class="late" data-act="profile">' + esc(TXT.reveal.profileButton) + "</button>";
    } else {
      overlay.innerHTML =
        '<div id="profspr"></div>' +
        '<div class="endgrid rline"><div class="box"><h3>' + esc(TXT.reveal.profileTitle) + ": " + esc(prof.name) + "</h3><p>" + esc(prof.text) + "</p>" +
        '<p class="hint" style="font-size:18px">Gewinn: ' + eur(profit) + "<br>Davon von Minderjährigen: " + eur(D.kidsMoney) + "<br>Fair wären es gewesen: " + eur(S.fair.profit) + "</p></div>" +
        '<div class="box"><h3>' + esc(TXT.reveal.questionsTitle) + "</h3><ol>" +
        TXT.questions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div></div>" +
        '<button class="late" data-act="restart">' + esc(TXT.reveal.restart) + "</button>";
      sprite($("profspr"), "logo", 6);
    }
    var lines = overlay.querySelectorAll(".rline, .late"), k = 0;
    (function show() { if (k < lines.length && lines[k].isConnected) { lines[k++].classList.add("show"); setTimeout(show, 1100); } })();
  };

  function party() {
    var cv = $("confetti"), c = cv.getContext("2d"), lb = $("lamba"), l = lb.getContext("2d");
    var cols = ["#ffcd75", "#a7f070", "#41a6f6", "#ef7d57", "#b13e53", "#f4f4f4"], bits = [];
    for (var i = 0; i < 160; i++) bits.push({ x: Math.random() * 1280, y: Math.random() * -720, v: 2 + Math.random() * 4, c: cols[i % cols.length] });
    var x = -160;
    l.imageSmoothingEnabled = false;
    (function tick() {
      if (!cv.isConnected) return;
      c.clearRect(0, 0, 1280, 720);
      bits.forEach(function (b) { b.y += b.v; if (b.y > 720) b.y = -10; c.fillStyle = b.c; c.fillRect(Math.round(b.x / 6) * 6, Math.round(b.y / 6) * 6, 6, 6); });
      l.clearRect(0, 0, 640, 120);
      x = Math.min(x + 6, 224);
      drawSprite(l, "boss", x + 64, 0, 4);
      drawSprite(l, "car", x, 44, 6);
      requestAnimationFrame(tick);
    })();
  }

  // ---------- Eingaben ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
    var act = b.getAttribute("data-act"), v = b.getAttribute("data-v");
    var d = S && S.cur && S.cur.d;
    switch (act) {
      case "new": S = G.newState(); S.introPage = 0; render(); break;
      case "continue": S = load(); render(); break;
      case "restart": showConfirmRestart(); break;
      case "restartYes": clearSave(); S = null; showTitle(); break;
      case "restartNo": overlay.hidden = true; if (S && (S.step === "scene" || S.step === "end")) render(); break;
      case "intro":
        if ((S.introPage || 0) < TXT.intro.length - 1) S.introPage = (S.introPage || 0) + 1;
        else G.startQuarter(S);
        render(); break;
      case "genre": d.genre = v; render(); break;
      case "audience": d.audience = v; render(); break;
      case "budget": d.budget = v; render(); break;
      case "toCards": S.step = "cards"; hoverCard = null; render(); break;
      case "card":
        var i = d.cards.indexOf(v);
        if (i >= 0) d.cards.splice(i, 1); else if (d.cards.length < CFG.maxCards) d.cards.push(v);
        hoverCard = v; render(); break;
      case "toProduction": S.step = "production"; render(); break;
      case "crunch": d.crunch = v; render(); break;
      case "toRelease": S.step = "release"; render(); break;
      case "toBoss": S.step = "boss"; render(); break;
      case "lux": S.cur.lux = G.luxury(S, v === "1"); render(); break;
      case "toReport": S.step = "report"; render(); break;
      case "toScene": S.step = "scene"; render(); break;
      case "next": G.next(S); render(); break;
      case "reveal": S.endPhase = 1; render(); break;
      case "profile": S.endPhase = 2; render(); break;
    }
  });
  document.addEventListener("mouseover", function (e) {
    var c = e.target.closest("[data-hover]"); if (!c) return;
    var id = c.getAttribute("data-hover"); if (id !== hoverCard) { hoverCard = id; showCardInfo(id); }
  });

  function showConfirmRestart() {
    overlay.hidden = false; overlay.className = "";
    overlay.innerHTML = "<h1 style=\"font-size:40px\">Neues Spiel?</h1><div class=\"sub\">Der aktuelle Spielstand wird gelöscht.</div><div class=\"row\"><button class=\"red\" data-act=\"restartYes\">Ja, neu anfangen</button><button class=\"ghost\" data-act=\"restartNo\">Weiterspielen</button></div>";
  }

  // ---------- Start ----------
  fit();
  showTitle();
})();
