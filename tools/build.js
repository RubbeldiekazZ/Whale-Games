/* Baut eine einzelne Datei dist/whale-inc.html, in der CSS und JavaScript eingebettet sind.
   Aufruf: node tools/build.js
   Die Einzeldatei kann man verschicken, auf einen USB-Stick legen und offline öffnen. */
var fs = require("fs"), path = require("path");
var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, function (_, f) {
  return "<style>\n" + fs.readFileSync(path.join(root, f), "utf8") + "\n</style>";
});
html = html.replace(/<script src="([^"]+)"><\/script>/g, function (_, f) {
  return "<script>\n" + fs.readFileSync(path.join(root, f), "utf8").replace(/<\/script/gi, "<\\/script") + "\n</script>";
});
html = html.replace(/\s*<!-- Feste Reihenfolge[^>]*-->/, "");
fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "whale-inc.html"), html);
console.log("dist/whale-inc.html geschrieben (" + Math.round(html.length / 1024) + " KB)");
