const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createApp() {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) {
        elements.set(id, {
          textContent: "",
          innerHTML: "",
          classList: { remove() {} }
        });
      }
      return elements.get(id);
    }
  };
  const context = vm.createContext({
    document,
    window: { addEventListener() {} },
    marked: { parse: (text) => text },
    DOMPurify: { sanitize: (text) => text },
    console
  });
  vm.runInContext(readFileSync(join(__dirname, "..", "app.js"), "utf8"), context);
  vm.runInContext(`
    applyHeroVariant = () => {};
    rewriteAnchorLinks = () => {};
    enhanceEmbeds = () => {};
    renderBlogToc = () => {};
    activateNav = () => {};
    animateContent = () => {};
  `, context);
  return { context, elements };
}

for (const outcome of ["success", "failure"]) {
  test(`older route ${outcome} cannot overwrite the latest page`, async () => {
    const { context, elements } = createApp();
    let finishOld;
    const oldRequest = new Promise((resolve, reject) => {
      finishOld = outcome === "success" ? resolve : reject;
    });
    context.testFetch = (file) =>
      file === "02-about.md" ? oldRequest : Promise.resolve("Experience content");
    vm.runInContext("fetchMarkdown = testFetch", context);

    const oldRender = vm.runInContext('renderRoute("/about")', context);
    await vm.runInContext('renderRoute("/experience")', context);
    finishOld(outcome === "success" ? "About content" : new Error("Old request failed"));
    await oldRender;

    assert.equal(elements.get("page-title").textContent, "Experience");
    assert.equal(elements.get("content").innerHTML, "Experience content");
  });
}
