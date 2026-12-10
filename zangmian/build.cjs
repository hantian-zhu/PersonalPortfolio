const { copyFileSync, mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join, resolve } = require("node:path");

const root = __dirname;
const destination = resolve(process.argv[2] || join(root, "dist"));
const sources = {
  "../data/questions": "data/questions.js",
  "../data/results": "data/results.js",
  "./scoring": "utils/scoring.js",
  "./guide": "utils/guide.js",
};
const factories = Object.entries(sources).map(([id, path]) =>
  `${JSON.stringify(id)}: (module, require) => {\n${readFileSync(join(root, "miniprogram", path), "utf8")}\n}`
).join(",\n");
const bundle = `(() => {
  const modules = {${factories}};
  const cache = new Map();
  function load(id) {
    if (cache.has(id)) return cache.get(id).exports;
    if (!Object.prototype.hasOwnProperty.call(modules, id)) throw new Error("Unknown module: " + id);
    const module = { exports: {} };
    cache.set(id, module);
    modules[id](module, load);
    return module.exports;
  }
  window.Zangmian = { ...load("../data/questions"), ...load("./scoring"), ...load("./guide") };
})();\n`;
mkdirSync(destination, { recursive: true });
for (const name of ["index.html", "style.css", "app.js"]) {
  copyFileSync(join(root, "web", name), join(destination, name));
}
writeFileSync(join(destination, "assessment.js"), bundle, "utf8");
