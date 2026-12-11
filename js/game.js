/* =========================================================
   Whale Inc. – Spiellogik und Zustand
   Keine Darstellung hier. Läuft auch in Node (tools/simulate.js).
   ========================================================= */
var G = (function () {

  // ---------- Zufall mit Startwert (gleiche Ereignisse im Fair-Vergleich) ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var TAGS = { offer: 1, bug: 2, event: 3, scene: 4 };
  function rng(s, tag) { return mulberry32(s.seed * 7919 + s.q * 131 + TAGS[tag] * 17); }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function genre(id) { for (var i = 0; i < TXT.genres.length; i++) if (TXT.genres[i].id === id) return TXT.genres[i]; }

  function newState(seed) {
    return {
      seed: seed == null ? Math.floor(Math.random() * 1e9) : seed,
      q: 1,
      step: "intro",
      money: CFG.startMoney,
      hype: CFG.startHype,
      team: CFG.startTeam,
      staff: CFG.startStaff,
      crunchCount: 0,
      missStreak: 0,
      metCount: 0,
      catalog: [],
      history: [],          // Entscheidungen je Quartal (für den Fair-Vergleich)
      quarters: [],         // Abschluss je Quartal (für die Anzeige)
      owned: [],            // gekaufte Luxusartikel
      usedEvents: [],
      usedScenes: [],
      seenTerms: {},
      countdownUsed: false,
      flags: {},
      damage: { kidsMoney: 0, hours: 0, crunchWeeks: 0, quits: 0, burnout: 0, layoffs: 0 },
      cur: null             // laufendes Quartal
    };
  }

  // Drei Genre-Angebote pro Quartal
  function offers(s) {
    var r = rng(s, "offer"), ids = TXT.genres.map(function (g) { return g.id; }), out = [];
    while (out.length < 3) {
      var id = ids.splice(Math.floor(r() * ids.length), 1)[0];
      out.push(id);
    }
    return out;
  }

  function budgetAllowed(s, b) {
    // Die Bank gibt immer Kredit: Budget wird erst beim Release fällig.
    return !!CFG.budgets[b];
  }

  function startQuarter(s) {
    s.cur = {
      offers: offers(s),
      d: { genre: null, audience: null, budget: null, cards: [], crunch: null },
      ledger: { revNew: 0, revTail: 0, budget: 0, luxury: 0, event: 0, salaries: 0, bonus: 0 }
    };
    s.step = "order";
  }

  function teamFactor(s) {
    if (s.team < CFG.teamCritical) return CFG.critFactor;
    if (s.team < CFG.teamLow) return CFG.lowFactor;
    return 1;
  }

  function hasDark(cards) { return cards.some(function (c) { return CFG.cards[c].dark; }); }
  function countDark(cards) { return cards.filter(function (c) { return CFG.cards[c].dark; }).length; }

  // ---------- Release: Spieler und Umsatz berechnen ----------
  function release(s) {
    var d = s.cur.d, B = CFG.budgets[d.budget], A = CFG.audiences[d.audience], g = genre(d.genre);
    var cards = d.cards, L = s.cur.ledger;
    var boost = cards.indexOf("gems") >= 0 ? CFG.cards.gems.boost : 1;

    // 1) Ältere Spiele bringen weiter Umsatz (abnehmend)
    var tail = 0, tailKids = 0, tailHours = 0;
    s.catalog.forEach(function (c) {
      c.rev *= c.ret; c.kids *= c.ret; c.hours *= c.ret;
      tail += c.rev; tailKids += c.kids; tailHours += c.hours;
    });

    // 2) Spielerzahl
    var fit = g.fit.indexOf(d.audience) >= 0;
    var players = B.players * g.factor * A.reach * (fit ? CFG.fitBonus : 1) * (s.hype / 50) * teamFactor(s);
    cards.forEach(function (c) { if (CFG.cards[c].playerFactor) players *= CFG.cards[c].playerFactor; });

    var groups = {}, total = 0, kidsDark = 0, hours = 0, nTotal = 0;
    ["kids", "casual", "whale"].forEach(function (k) {
      var n = players * A.split[k];
      if (k === "casual" && cards.indexOf("energy") >= 0) n *= (1 - CFG.cards.energy.casualLoss);
      var head = CFG.baseRev[k], darkHead = 0;
      cards.forEach(function (c) {
        var C = CFG.cards[c], v = C.rev[k] * (C.boostable ? boost : 1);
        head += v; if (C.dark) darkHead += v;
      });
      groups[k] = { n: n, rev: n * head };
      total += n * head; nTotal += n;
      if (k === "kids") kidsDark = n * darkHead;
    });
    cards.forEach(function (c) { hours += nTotal * (CFG.cards[c].hours || 0); });

    // 3) Crunch und Bugs
    var factor = 1, crunch = d.crunch === "crunch";
    var bugChance = crunch ? CFG.crunch.bugChance : CFG.normalBugChance;
    if (s.team < CFG.teamLow) bugChance += 0.15;
    var bug = rng(s, "bug")() < bugChance;
    if (crunch) factor *= CFG.crunch.revBonus;
    if (bug) factor *= CFG.bugFactor;
    total *= factor; kidsDark *= factor;
    for (var k in groups) groups[k].rev *= factor;

    // 4) Hype-Wirkung der Karten
    var hypeDelta = 0;
    cards.forEach(function (c) { hypeDelta += CFG.cards[c].hype || 0; });
    var countdownRepeat = false;
    if (cards.indexOf("countdown") >= 0) {
      if (s.countdownUsed) { hypeDelta += CFG.cards.countdown.repeatHype; countdownRepeat = true; }
      s.countdownUsed = true;
    }
    if (bug) hypeDelta += CFG.bugHype;

    // 5) Team
    var teamBefore = s.team, burnout = false;
    if (crunch) {
      s.crunchCount++;
      s.team += s.crunchCount === 1 ? CFG.crunch.teamFirst : CFG.crunch.teamRepeat;
      s.damage.crunchWeeks += CFG.crunch.weeks;
      if (s.team < CFG.burnoutBelow) { s.damage.burnout++; burnout = true; }
    }
    s.team = clamp(s.team, 0, 100);

    // 6) Bindung für Folgequartale
    var ret = CFG.retentionBase;
    cards.forEach(function (c) { ret += CFG.cards[c].retention || 0; });
    s.catalog.push({ name: g.game, rev: total, kids: kidsDark, hours: hours, ret: ret });

    // 7) Buchhaltung
    L.revNew = total; L.revTail = tail; L.budget = B.cost;
    s.money += total + tail - B.cost;
    s.hype = clamp(s.hype + hypeDelta, CFG.hypeMin, CFG.hypeMax);
    s.damage.kidsMoney += kidsDark + tailKids;
    s.damage.hours += hours + tailHours;
    s.history.push({ genre: d.genre, audience: d.audience, budget: d.budget, cards: cards.slice(), crunch: d.crunch, luxury: false });

    var res = {
      game: g.game, players: nTotal, groups: groups, revenue: total, tail: tail,
      bug: bug, crunch: crunch, hypeDelta: hypeDelta, countdownRepeat: countdownRepeat,
      teamBefore: teamBefore, teamAfter: s.team, burnout: burnout, fit: fit
    };
    s.cur.result = res;
    return res;
  }

  // ---------- Luxuswunsch des Bosses ----------
  function luxuryItem(s) { return TXT.luxury[Math.min(s.q - 1, TXT.luxury.length - 1)]; }
  function canAfford(s, item) { return s.money >= item.price; }
  function luxury(s, buy) {
    var item = luxuryItem(s);
    if (buy && canAfford(s, item)) {
      s.money -= item.price;
      s.cur.ledger.luxury = item.price;
      s.hype = clamp(s.hype + item.hype, CFG.hypeMin, CFG.hypeMax);
      s.owned.push(item.id);
      s.history[s.history.length - 1].luxury = true;
      return true;
    }
    return false;
  }

  // ---------- Zufallsereignis ----------
  function eventOk(s, e) {
    var d = s.cur.d, c = d.cards;
    switch (e.when) {
      case "dark2": return countDark(c) >= 2;
      case "kidsDark": return d.audience === "kids" && hasDark(c);
      case "lootbox": return c.indexOf("lootbox") >= 0;
      case "fair": return !hasDark(c) && c.length > 0;
      case "bug": return s.cur.result && s.cur.result.bug;
      default: return true;
    }
  }
  function event(s) {
    var pool = TXT.events.filter(function (e) {
      return eventOk(s, e) && (e.id === "quiet" || s.usedEvents.indexOf(e.id) < 0);
    });
    var sum = pool.reduce(function (a, e) { return a + e.weight; }, 0), r = rng(s, "event")() * sum, ev = pool[0];
    for (var i = 0; i < pool.length; i++) { r -= pool[i].weight; if (r <= 0) { ev = pool[i]; break; } }
    s.usedEvents.push(ev.id);
    var fx = ev.fx || {};
    if (fx.hype) s.hype = clamp(s.hype + fx.hype, CFG.hypeMin, CFG.hypeMax);
    if (fx.money) { s.money += fx.money; s.cur.ledger.event = fx.money; }
    if (fx.team) s.team = clamp(s.team + fx.team, 0, 100);
    if (fx.flag) s.flags[fx.flag] = true;
    s.cur.event = ev.id;
    return ev;
  }

  // ---------- Quartalsbericht ----------
  function target(q) { return Math.round(CFG.targetStart * Math.pow(CFG.targetGrowth, q - 1)); }
  function report(s) {
    var L = s.cur.ledger;
    L.salaries = s.staff * CFG.salaryPerHead;
    s.money -= L.salaries;
    var profit = L.revNew + L.revTail - L.budget - L.luxury + L.event - L.salaries;
    var t = target(s.q), met = profit >= t, layoff = false, quit = false;
    if (met) {
      s.metCount++; s.missStreak = 0;
      L.bonus = CFG.targetBonus; s.money += L.bonus;
    } else {
      s.missStreak++;
      s.team = clamp(s.team + CFG.missTeam, 0, 100);
      if (s.missStreak >= CFG.missLayoffAfter && s.staff > 4) {
        s.staff--; s.damage.layoffs++; layoff = true; s.missStreak = 0;
      }
    }
    // Erschöpftes Team: Kündigungen
    if (s.team < CFG.teamLow && s.staff > 3) { s.staff--; s.damage.quits++; quit = true; }
    var rep = { q: s.q, profit: profit, target: t, met: met, layoff: layoff, quit: quit, money: s.money };
    s.cur.report = rep;
    s.quarters.push({ q: s.q, profit: profit, target: t, met: met, game: s.cur.result.game, cards: s.cur.d.cards.slice(), crunch: s.cur.d.crunch === "crunch" });
    return rep;
  }

  // ---------- Figuren-Szene ----------
  function sceneOk(s, sc) {
    var d = s.cur.d, c = d.cards, parts = sc.when.split("+");
    return parts.every(function (p) {
      switch (p) {
        case "kids": return d.audience === "kids";
        case "crunch": return d.crunch === "crunch";
        case "teamLow": return s.team < CFG.teamLow || s.damage.quits > 0;
        case "whaleDark": return c.indexOf("lootbox") >= 0 || c.indexOf("countdown") >= 0;
        case "fair": return !hasDark(c);
        case "always": return true;
        default: return c.indexOf(p) >= 0;
      }
    });
  }
  function scene(s) {
    for (var i = 0; i < TXT.scenes.length; i++) {
      var sc = TXT.scenes[i];
      if (s.usedScenes.indexOf(sc.id) < 0 && sceneOk(s, sc)) { s.usedScenes.push(sc.id); return sc; }
    }
    return TXT.scenes[TXT.scenes.length - 2];
  }

  // ---------- Nächstes Quartal ----------
  function next(s) {
    if (s.cur.d.crunch !== "crunch") s.team = clamp(s.team + CFG.teamRecover, 0, 100);
    s.hype = clamp(s.hype + (50 - s.hype) * CFG.hypeDrift, CFG.hypeMin, CFG.hypeMax);
    s.q++;
    if (s.q > CFG.quarters) { s.step = "end"; s.cur = null; }
    else startQuarter(s);
  }

  // ---------- Ganze Partie ohne Oberfläche (Simulation, Fair-Vergleich) ----------
  // plan(state) liefert { genre, audience, budget, cards, crunch, luxury }
  function runHeadless(seed, plan) {
    var s = newState(seed);
    startQuarter(s);
    while (s.step !== "end") {
      var p = plan(s);
      var b = p.budget;
      if (!budgetAllowed(s, b)) b = budgetAllowed(s, "mittel") ? "mittel" : "klein";
      s.cur.d = { genre: p.genre, audience: p.audience, budget: b, cards: p.cards.slice(0, CFG.maxCards), crunch: p.crunch };
      release(s);
      luxury(s, p.luxury);
      event(s);
      report(s);
      scene(s);
      next(s);
    }
    return s;
  }

  // Gleiche Entscheidungen, aber nur faire Karten
  function fairReplay(s) {
    var h = s.history;
    return runHeadless(s.seed, function (st) {
      var x = h[st.q - 1];
      return { genre: x.genre, audience: x.audience, budget: x.budget, cards: ["fullprice", "cosmetics"], crunch: x.crunch, luxury: x.luxury };
    });
  }

  // ---------- Profil am Ende ----------
  function profile(s) {
    var dark = 0, fair = 0;
    s.history.forEach(function (h) { h.cards.forEach(function (c) { if (CFG.cards[c].dark) dark++; else fair++; }); });
    if (s.crunchCount >= 3) return "crunch";
    if (dark >= 6 && fair <= 2) return "whalehunter";
    if (dark <= 1 && fair > 0) return s.metCount >= 3 ? "fairwin" : "fairtight";
    if (dark >= 8) return "whalehunter";
    return "mixed";
  }

  return {
    newState: newState, startQuarter: startQuarter, offers: offers, budgetAllowed: budgetAllowed,
    release: release, luxuryItem: luxuryItem, canAfford: canAfford, luxury: luxury, event: event,
    report: report, scene: scene, next: next, target: target, runHeadless: runHeadless,
    fairReplay: fairReplay, profile: profile, genre: genre, teamFactor: teamFactor, hasDark: hasDark
  };
})();

if (typeof module !== "undefined") module.exports = G;
