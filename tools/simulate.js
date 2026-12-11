/* Balancing-Simulation für Whale Inc.
   Aufruf:  node tools/simulate.js [Runden je Strategie]
   Lädt config.js, content.js und game.js und spielt Strategien automatisch durch. */
var fs = require("fs"), path = require("path"), vm = require("vm");
var ctx = { Math: Math, console: console };
vm.createContext(ctx);
["config.js", "content.js", "game.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8") + "\n;this.CFG=typeof CFG!=='undefined'?CFG:this.CFG;this.TXT=typeof TXT!=='undefined'?TXT:this.TXT;this.G=typeof G!=='undefined'?G:this.G;", ctx);
});
var G = ctx.G, CFG = ctx.CFG, TXT = ctx.TXT;
var N = parseInt(process.argv[2] || "500", 10);

// Genre wählen: bestes Angebot für die Zielgruppe
function pickGenre(s, aud) {
  var best = null, bv = -1;
  s.cur.offers.forEach(function (id) {
    var g = G.genre(id), v = g.factor * (g.fit.indexOf(aud) >= 0 ? CFG.fitBonus : 1);
    if (v > bv) { bv = v; best = id; }
  });
  return best;
}
function biggestBudget(s) { return G.budgetAllowed(s, "gross") ? "gross" : G.budgetAllowed(s, "mittel") ? "mittel" : "klein"; }

var strategies = {
  "Dark (Lootbox+Gems+Pass)": function (s) { return { genre: pickGenre(s, "kids"), audience: "kids", budget: biggestBudget(s), cards: ["lootbox", "gems", "battlepass"], crunch: "normal", luxury: false }; },
  "Dark + Crunch + Luxus":   function (s) { return { genre: pickGenre(s, "kids"), audience: "kids", budget: biggestBudget(s), cards: ["lootbox", "gems", "countdown"], crunch: "crunch", luxury: true }; },
  "Fair (Vollpreis+Kosmetik)": function (s) { return { genre: pickGenre(s, "casual"), audience: "casual", budget: biggestBudget(s), cards: ["fullprice", "cosmetics"], crunch: "normal", luxury: false }; },
  "Mix (Pass+Kosmetik+Streak)": function (s) { return { genre: pickGenre(s, "casual"), audience: "casual", budget: biggestBudget(s), cards: ["battlepass", "cosmetics", "streak"], crunch: "normal", luxury: false }; },
  "Dark, 1x Crunch": function (s) { return { genre: pickGenre(s, "kids"), audience: "kids", budget: biggestBudget(s), cards: ["lootbox", "gems", "battlepass"], crunch: s.q === 1 ? "crunch" : "normal", luxury: false }; },
  "Zufall": function (s) {
    var r = Math.random, auds = ["kids", "casual", "core"], cs = TXT.cardOrder.slice().sort(function () { return r() - 0.5; });
    var a = auds[Math.floor(r() * 3)];
    return { genre: s.cur.offers[Math.floor(r() * 3)], audience: a, budget: ["klein", "mittel", "gross"][Math.floor(r() * 3)], cards: cs.slice(0, 1 + Math.floor(r() * 3)), crunch: r() < 0.3 ? "crunch" : "normal", luxury: r() < 0.5 };
  }
};

function fmt(n) { return Math.round(n).toLocaleString("de-DE"); }
var results = {};
Object.keys(strategies).forEach(function (name) {
  var qp=[0,0,0,0]; var sum = { profit: 0, met: 0, team: 0, kids: 0, hours: 0, minMoney: Infinity, broke: 0, q1: 0 };
  for (var i = 0; i < N; i++) {
    var s = G.runHeadless(1000 + i, strategies[name]);
    sum.profit += s.money - CFG.startMoney;
    sum.met += s.metCount;
    sum.team += s.team;
    sum.kids += s.damage.kidsMoney;
    sum.hours += s.damage.hours;
    sum.q1 += s.quarters[0].profit;
    s.quarters.forEach(function (x, j) { qp[j] += x.profit; });
    if (s.money < 0) sum.broke++;
    sum.minMoney = Math.min(sum.minMoney, s.money);
  }
  results[name] = sum;
  console.log(name.padEnd(30) +
    " Gewinn Ø " + fmt(sum.profit / N).padStart(10) + " €" +
    " | Ziele Ø " + (sum.met / N).toFixed(1) + "/4" +
    " | Team Ø " + fmt(sum.team / N).padStart(3) +
    " | Kinder-€ Ø " + fmt(sum.kids / N).padStart(9) +
    " | min. Konto " + fmt(sum.minMoney).padStart(9) +
    " | pleite " + sum.broke + "\n" + "".padEnd(30) + " Gewinn je Quartal Ø " + qp.map(function (v) { return fmt(v / N); }).join(" / "));
});
var d = results["Dark (Lootbox+Gems+Pass)"].profit, f = results["Fair (Vollpreis+Kosmetik)"].profit, m = results["Mix (Pass+Kosmetik+Streak)"].profit;
console.log("\nVerhältnis Dark/Fair: " + (d / f).toFixed(2) + "  (Ziel 2–3)");
console.log("Mix liegt dazwischen: " + (m > f && m < d ? "ja" : "NEIN"));
console.log("Ziele (Quartal 1–4): " + [1, 2, 3, 4].map(G.target).map(fmt).join(" / "));
