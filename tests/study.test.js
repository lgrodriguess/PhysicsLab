// Confere os simulados ENEM, os testes rápidos e os conteúdos de apoio ao estudo.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadSite } = require("./load");

const { enem, study, summaries } = loadSite();
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

// Pergunta de múltipla escolha bem formada
function assertChoice(item, where, count) {
    const options = item.options;
    assert.ok(Array.isArray(options) && options.length === (count ?? options.length) && options.length >= 3, `${where}: alternativas`);
    assert.ok(Number.isInteger(item.correct) && item.correct >= 0 && item.correct < options.length, `${where}: índice da resposta`);
    assert.equal(new Set(options).size, options.length, `${where}: alternativas repetidas`);
    assert.ok((item.explanation || "").length > 20, `${where}: falta a explicação`);
}

test("ENEM: link oficial do INEP e simulados com 10 questões de 5 alternativas", () => {
    assert.match(enem.officialUrl, /^https:\/\/www\.gov\.br\/inep\//);
    assert.ok(enem.simulados.length >= 3);
    assert.equal(new Set(enem.simulados.map(s => s.id)).size, enem.simulados.length);
    for (const s of enem.simulados) {
        assert.equal(s.questions.length, 10, `${s.title}`);
        s.questions.forEach((q, n) => {
            assert.ok(q.statement.length > 40 && q.topic, `${s.title} q${n + 1}`);
            assertChoice(q, `${s.title} q${n + 1}`, 5);
        });
    }
});

test("ENEM: a resposta certa não fica concentrada numa letra só", () => {
    for (const s of enem.simulados) {
        const count = [0, 0, 0, 0, 0];
        s.questions.forEach(q => count[q.correct]++);
        assert.ok(Math.max(...count) <= 4, `${s.title}: ${count.join(",")}`);
    }
});

test("ENEM: nas questões numéricas, a resolução chega no valor da alternativa certa", () => {
    const numeric = /^[\d\s.,]+ [^\s]+\.?$/;
    let checked = 0;
    for (const s of enem.simulados) {
        for (const q of s.questions) {
            const answer = q.options[q.correct];
            if (!numeric.test(answer)) continue;
            const value = answer.replace(/\.$/, "");
            assert.ok(q.explanation.includes(value), `${s.title}: "${value}" não aparece na resolução`);
            checked++;
        }
    }
    assert.ok(checked >= 10, `só ${checked} questões numéricas conferidas`);
});

test("resumos: todo resumo tem um teste rápido de 3 perguntas", () => {
    for (const [key, s] of Object.entries(summaries)) {
        assert.equal(s.quiz?.length, 3, key);
        s.quiz.forEach((item, n) => assertChoice(item, `${key} quiz ${n + 1}`));
    }
});

test("apoio: matemática e gráficos têm exercícios válidos", () => {
    study.math.forEach(t => {
        assert.ok(t.rules.length >= 3, t.title);
        assertChoice(t.practice, t.title);
    });
    study.graphs.forEach(g => {
        assertChoice(g, g.title);
        const ymin = g.y.min ?? 0;
        for (const [x, y] of g.points) {
            assert.ok(x >= 0 && x <= g.x.max && y >= ymin && y <= g.y.max, `${g.title}: ponto (${x}, ${y}) fora dos eixos`);
        }
    });
});

test("apoio: método, glossário e física no dia a dia estão completos", () => {
    assert.ok(study.method.steps.length >= 5 && study.method.example.steps.length >= 5);
    assert.ok(study.glossary.length >= 10);
    study.glossary.forEach(g => assert.ok(g.term && g.everyday && g.physics, g.term));
    for (const item of study.everyday) {
        if (item.kind === "experiment") {
            assert.ok(item.materials.length && item.steps.length && item.explanation, item.title);
        } else {
            assert.equal(item.kind, "phenomenon", item.title);
            assert.ok(item.text.length > 80, item.title);
        }
    }
});

test("mapa dos assuntos: dependências existem e cada assunto aparece uma vez", () => {
    const { levels, topics } = study.connections;
    const placed = levels.flatMap(l => l.ids);
    assert.equal(new Set(placed).size, placed.length, "assunto repetido no mapa");
    assert.deepEqual([...placed].sort(), Object.keys(topics).sort());
    for (const [id, t] of Object.entries(topics)) {
        for (const need of t.needs) assert.ok(topics[need], `${id} depende de ${need}, que não existe`);
        if (t.page) assert.ok(html.includes(`id="${t.page}"`), `${id}: página ${t.page} não existe`);
    }
});

test("flashcards: cartões com área, pergunta e resposta", () => {
    assert.ok(study.flashcards.length >= 20);
    for (const c of study.flashcards) assert.ok(c.area && c.q.endsWith("?") && c.a.length > 20, c.q);
});
