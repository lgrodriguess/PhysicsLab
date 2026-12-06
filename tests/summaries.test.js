// Testes dos resumos por matéria (js/data/summaries.js)
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadSite } = require("./load");

const { formulas, summaries } = loadSite();
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const formulaIds = new Set(formulas.map(f => f.id));

test("existe um resumo para cada matéria com simulador", () => {
    for (const page of ["electrostatics", "capacitors", "circuits", "magnetism", "induction"]) {
        assert.ok(summaries[page], `falta o resumo de ${page}`);
    }
});

for (const [page, s] of Object.entries(summaries)) {
    test(`resumo de ${s.title}: tem todas as seções`, () => {
        assert.ok(html.includes(`id="${page}"`), `a página ${page} não existe`);
        assert.ok(html.includes(`data-topic="${page}"`), `os exercícios não têm o tema ${page}`);
        for (const key of ["title", "icon", "color", "intro"]) {
            assert.ok(typeof s[key] === "string" && s[key].length, `falta ${key}`);
        }
        for (const key of ["map", "ideas", "formulaIds", "method", "traps", "checklist"]) {
            assert.ok(Array.isArray(s[key]) && s[key].length >= 3, `${key} precisa de pelo menos 3 itens`);
        }
        s.map.forEach(item => assert.ok(item.step && item.text, "item do mapa incompleto"));
        s.ideas.forEach(item => assert.ok(item.title && item.text, "ideia incompleta"));
        s.checklist.forEach(item => assert.ok(item.q && item.a, "pergunta sem resposta"));
    });

    test(`resumo de ${s.title}: todas as fórmulas existem na calculadora`, () => {
        for (const id of s.formulaIds) {
            assert.ok(formulaIds.has(id), `fórmula "${id}" não existe em formulas.js`);
        }
        assert.equal(new Set(s.formulaIds).size, s.formulaIds.length, "fórmula repetida no formulário");
    });
}

test("cada fórmula da calculadora aparece em algum resumo", () => {
    const used = new Set(Object.values(summaries).flatMap(s => s.formulaIds));
    const missing = [...formulas].map(f => f.id).filter(id => !used.has(id));
    assert.equal(missing.length, 0, `fórmulas fora dos resumos: ${missing.join(", ")}`);
});
