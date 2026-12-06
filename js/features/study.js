// Páginas de estudo: Simulados ENEM, Flashcards, Apoio ao estudo
// (método, matemática, gráficos, glossário, mapa) e Física no dia a dia.
// Textos em js/data/study.js e js/data/enem.js.
document.addEventListener("DOMContentLoaded", () => {

    const { escapeHTML: esc, storage, shuffle } = window.PhysicsUtils;
    const STUDY = window.PhysicsLabStudy;
    const ENEM = window.PhysicsLabEnem;
    const SUMMARIES = window.PhysicsLabSummaries || {};
    const { quickQuiz } = window.PhysicsLabSheet;

    // ==================================================================
    // Simulados ENEM
    // ==================================================================
    const enemList = document.getElementById("enem-list");
    const enemSheet = document.getElementById("enem-sheet");
    const enemIntro = document.getElementById("enem-intro");
    const bestStore = storage("physicslab.enem.best", {});

    function renderEnemList() {
        const best = bestStore.load();
        enemList.innerHTML = ENEM.simulados.map(s => {
            const b = best[s.id];
            return `
                <article class="enem-card">
                    <h3>${esc(s.title)}</h3>
                    <p class="enem-meta">${s.questions.length} questões · ${s.questions.length * ENEM.minutesPerQuestion} min</p>
                    <p>${esc(s.theme)}</p>
                    <p class="enem-topics">${[...new Set(s.questions.map(q => q.topic))].map(esc).join(" · ")}</p>
                    <div class="enem-card-foot">
                        <span class="enem-best">${b ? `Melhor nota: <strong>${b.score}/${b.total}</strong>` : "Ainda não feito"}</span>
                        <button class="primary-button" type="button" data-enem="${s.id}">Começar →</button>
                    </div>
                </article>`;
        }).join("");
    }

    if (enemList) {
        document.getElementById("enem-official").href = ENEM.officialUrl;
        renderEnemList();

        enemList.addEventListener("click", event => {
            const id = event.target.closest("[data-enem]")?.dataset.enem;
            const simulado = ENEM.simulados.find(s => s.id === id);
            if (!simulado) return;

            enemList.hidden = true;
            enemIntro.hidden = true;
            window.PhysicsLabSheet.render(enemSheet, simulado.questions.map(q => ({
                kind: "choice",
                label: q.topic,
                statement: `<p>${esc(q.statement)}</p>`,
                options: q.options,
                correct: q.correct,
                explanation: q.explanation,
                source: "Questão autoral no estilo ENEM (PhysicsLab)."
            })), {
                title: `${simulado.title}: ${simulado.theme}`,
                minutes: simulado.questions.length * ENEM.minutesPerQuestion,
                onFinish({ score, total }) {
                    const best = bestStore.load();
                    if (!best[id] || score > best[id].score) {
                        best[id] = { score, total };
                        bestStore.save(best);
                    }
                },
                onClose() {
                    enemSheet.innerHTML = "";
                    enemList.hidden = false;
                    enemIntro.hidden = false;
                    renderEnemList();
                }
            });
            enemSheet.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }

    // ==================================================================
    // Flashcards
    // ==================================================================
    const flashBox = document.getElementById("flashcards-box");
    if (flashBox) {
        // Cartões gerais + as perguntas de revisão dos resumos de Física III
        const deck = [
            ...STUDY.flashcards,
            ...Object.values(SUMMARIES).flatMap(s => s.checklist.map(item => ({ area: s.title, q: item.q, a: item.a })))
        ].map(card => ({ ...card, key: `${card.area}|${card.q}` }));

        const knownStore = storage("physicslab.flashcards.known", []);
        let known = new Set(knownStore.load());
        let area = "all";
        let onlyReview = false;
        let queue = [];
        let index = 0;
        let flipped = false;

        const areas = [...new Set(deck.map(c => c.area))];
        const filters = document.getElementById("flashcards-filters");
        filters.innerHTML = [`<button class="theory-filter active" type="button" data-area="all">Todas</button>`,
            ...areas.map(a => `<button class="theory-filter" type="button" data-area="${esc(a)}">${esc(a)}</button>`)].join("");

        function start() {
            queue = shuffle(deck.filter(c => (area === "all" || c.area === area) && (!onlyReview || !known.has(c.key))));
            index = 0;
            flipped = false;
            draw();
        }

        function draw() {
            const total = deck.filter(c => area === "all" || c.area === area);
            const knownCount = total.filter(c => known.has(c.key)).length;
            document.getElementById("flashcards-progress").textContent =
                `Você já sabe ${knownCount} de ${total.length} cartões${area === "all" ? "" : ` de ${area}`}.`;

            if (!queue.length) {
                flashBox.innerHTML = `<div class="flashcard done"><p>${onlyReview ? "Nada para revisar aqui! Você marcou todos como \"sabia\"." : "Nenhum cartão neste filtro."}</p></div>`;
                return;
            }
            if (index >= queue.length) {
                flashBox.innerHTML = `
                    <div class="flashcard done">
                        <p>Fim do baralho!</p>
                        <button class="primary-button" type="button" data-flash="restart">Embaralhar e recomeçar</button>
                    </div>`;
                return;
            }

            const card = queue[index];
            flashBox.innerHTML = `
                <button class="flashcard ${flipped ? "flipped" : ""}" type="button" data-flash="flip" aria-live="polite">
                    <span class="flashcard-area">${esc(card.area)} · ${index + 1}/${queue.length}</span>
                    <span class="flashcard-text">${esc(flipped ? card.a : card.q)}</span>
                    <span class="flashcard-hint">${flipped ? "Resposta" : "Pense na resposta e toque para virar"}</span>
                </button>
                <div class="flashcard-actions">
                    <button class="secondary-button" type="button" data-flash="again" ${flipped ? "" : "disabled"}>↺ Revisar de novo</button>
                    <button class="primary-button" type="button" data-flash="know" ${flipped ? "" : "disabled"}>✓ Eu sabia</button>
                </div>`;
        }

        flashBox.addEventListener("click", event => {
            const action = event.target.closest("[data-flash]")?.dataset.flash;
            if (!action) return;
            if (action === "flip") { flipped = !flipped; draw(); return; }
            if (action === "restart") { start(); return; }

            const card = queue[index];
            if (action === "know") known.add(card.key);
            if (action === "again") {
                known.delete(card.key);
                queue.push(card); // volta para o fim do baralho
            }
            knownStore.save([...known]);
            index++;
            flipped = false;
            draw();
        });

        filters.addEventListener("click", event => {
            const button = event.target.closest("[data-area]");
            if (!button) return;
            area = button.dataset.area;
            filters.querySelectorAll("[data-area]").forEach(b => b.classList.toggle("active", b === button));
            start();
        });

        document.getElementById("flashcards-review").addEventListener("change", event => {
            onlyReview = event.target.checked;
            start();
        });

        document.getElementById("flashcards-reset").addEventListener("click", () => {
            known = new Set();
            knownStore.save([]);
            start();
        });

        // Teclado: espaço vira, setas respondem
        document.addEventListener("keydown", event => {
            if (!document.getElementById("flashcards").classList.contains("active")) return;
            if (event.target.closest("input, select, textarea")) return;
            if (event.key === " " && !event.target.closest("button")) {
                event.preventDefault();
                flashBox.querySelector('[data-flash="flip"]')?.click();
            }
            if (flipped && event.key === "ArrowRight") flashBox.querySelector('[data-flash="know"]')?.click();
            if (flipped && event.key === "ArrowLeft") flashBox.querySelector('[data-flash="again"]')?.click();
        });

        start();
    }

    // ==================================================================
    // Apoio ao estudo (abas)
    // ==================================================================
    const support = document.getElementById("support-content");
    if (support) {
        const tabsEl = document.getElementById("support-tabs");
        const tabPref = storage("physicslab.support.tab", "method");

        // Gráfico de linhas simples em SVG, a partir dos pontos do exercício
        function graphSVG(g) {
            const W = 420, H = 260, L = 52, R = 16, T = 30, B = 40;
            const ymin = g.y.min ?? 0;
            const sx = x => L + x / g.x.max * (W - L - R);
            const sy = y => T + (g.y.max - y) / (g.y.max - ymin) * (H - T - B);
            const ticks = (min, max) => {
                const raw = (max - min) / 5;
                const pow = 10 ** Math.floor(Math.log10(raw));
                const step = [1, 2, 2.5, 5, 10].map(m => m * pow).find(s => s >= raw);
                const list = [];
                for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) list.push(Number(v.toFixed(6)));
                return list;
            };
            const num = v => String(v).replace(".", ",");

            let svg = "";
            for (const t of ticks(0, g.x.max)) {
                svg += `<line x1="${sx(t)}" y1="${T}" x2="${sx(t)}" y2="${H - B}" class="graph-grid"/>`;
                svg += `<text x="${sx(t)}" y="${H - B + 16}" text-anchor="middle" class="graph-tick">${num(t)}</text>`;
            }
            for (const t of ticks(ymin, g.y.max)) {
                svg += `<line x1="${L}" y1="${sy(t)}" x2="${W - R}" y2="${sy(t)}" class="graph-grid"/>`;
                svg += `<text x="${L - 6}" y="${sy(t) + 4}" text-anchor="end" class="graph-tick">${num(t)}</text>`;
            }
            const y0 = sy(Math.max(0, ymin));
            svg += `<line x1="${L}" y1="${y0}" x2="${W - R}" y2="${y0}" class="graph-axis"/>`;
            svg += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" class="graph-axis"/>`;

            const pts = g.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
            if (g.fillArea) {
                svg += `<polygon points="${sx(g.points[0][0])},${y0} ${pts.join(" ")} ${sx(g.points.at(-1)[0])},${y0}" class="graph-area"/>`;
            }
            svg += `<polyline points="${pts.join(" ")}" class="graph-line"/>`;
            svg += g.points.map(([x, y]) => `<circle cx="${sx(x)}" cy="${sy(y)}" r="3.5" class="graph-point"/>`).join("");
            svg += `<text x="${W - R}" y="${H - 6}" text-anchor="end" class="graph-label">${esc(g.x.label)}</text>`;
            svg += `<text x="${L - 6}" y="${T - 14}" text-anchor="end" class="graph-label">${esc(g.y.label)}</text>`;

            const desc = `Gráfico ${g.y.label} por ${g.x.label} com os pontos ${g.points.map(([x, y]) => `(${num(x)}; ${num(y)})`).join(", ")}`;
            return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(desc)}">${svg}</svg>`;
        }

        // Mapa de conexões: clicar num assunto mostra do que ele depende e para o que serve de base
        function mapHTML(selected) {
            const { levels, topics } = STUDY.connections;
            const dependents = id => Object.keys(topics).filter(k => topics[k].needs.includes(id));
            const sel = topics[selected];
            const related = sel ? new Set([...sel.needs, ...dependents(selected)]) : new Set();
            const name = id => esc(topics[id].name);

            return `
                <p class="summary-note">Toque num assunto para ver do que ele depende (estude antes) e para quais assuntos ele é base (vem depois).</p>
                <div class="map-levels">
                    ${levels.map(level => `
                        <div class="map-level">
                            <h4>${esc(level.title)}</h4>
                            ${level.ids.map(id => `
                                <button class="map-topic ${id === selected ? "selected" : ""} ${sel && sel.needs.includes(id) ? "needed" : ""} ${sel && related.has(id) && !sel.needs.includes(id) ? "next" : ""}" type="button" data-topic="${id}">
                                    ${name(id)}
                                </button>`).join("")}
                        </div>`).join("")}
                </div>
                ${sel ? `
                    <div class="map-detail">
                        <h4>${name(selected)}</h4>
                        <p><span class="map-key needed"></span><strong>Estude antes:</strong> ${sel.needs.length ? sel.needs.map(name).join(", ") : "é um ponto de partida."}</p>
                        <p><span class="map-key next"></span><strong>É base para:</strong> ${dependents(selected).map(name).join(", ") || "fecha esta trilha."}</p>
                        ${sel.page ? `<button class="summary-action" type="button" data-go="${sel.page}">Abrir o simulador deste assunto</button>` : ""}
                    </div>` : ""}`;
        }

        const tabs = {
            method: () => `
                <ol class="method-steps">
                    ${STUDY.method.steps.map(s => `<li><strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></li>`).join("")}
                </ol>
                <div class="method-example">
                    <h4>Exemplo resolvido</h4>
                    <p class="method-statement">${esc(STUDY.method.example.statement)}</p>
                    <ol>${STUDY.method.example.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
                </div>`,

            math: () => `
                <div class="support-grid">
                    ${STUDY.math.map(topic => `
                        <article class="support-card">
                            <h4>${esc(topic.title)}</h4>
                            <p class="support-why">${esc(topic.why)}</p>
                            <ul>${topic.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
                            <div class="support-practice"><strong class="support-practice-title">Teste rápido</strong>${quickQuiz(topic.practice)}</div>
                        </article>`).join("")}
                </div>`,

            graphs: () => `
                <div class="support-grid">
                    ${STUDY.graphs.map(g => `
                        <article class="support-card">
                            <h4>${esc(g.title)}</h4>
                            <p class="support-why">${esc(g.concept)}</p>
                            ${graphSVG(g)}
                            ${quickQuiz(g)}
                        </article>`).join("")}
                </div>`,

            glossary: () => `
                <div class="glossary">
                    ${STUDY.glossary.map(item => `
                        <article class="glossary-item">
                            <h4>${esc(item.term)}</h4>
                            <p><span class="glossary-tag everyday">No dia a dia</span>${esc(item.everyday)}</p>
                            <p><span class="glossary-tag physics">Na física</span>${esc(item.physics)}</p>
                        </article>`).join("")}
                </div>`,

            map: () => mapHTML(null)
        };

        function showTab(name) {
            if (!tabs[name]) name = "method";
            tabsEl.querySelectorAll("[data-tab]").forEach(tab => {
                const active = tab.dataset.tab === name;
                tab.classList.toggle("active", active);
                tab.setAttribute("aria-selected", String(active));
            });
            support.innerHTML = tabs[name]();
            tabPref.save(name);
        }

        tabsEl.addEventListener("click", event => {
            const tab = event.target.closest("[data-tab]");
            if (tab) showTab(tab.dataset.tab);
        });

        support.addEventListener("click", event => {
            const topic = event.target.closest(".map-topic");
            // Clicar de novo no assunto já escolhido desmarca
            if (topic) support.innerHTML = mapHTML(topic.classList.contains("selected") ? null : topic.dataset.topic);
        });

        showTab(tabPref.load());
    }

    // ==================================================================
    // Física no dia a dia
    // ==================================================================
    const everyday = document.getElementById("everyday-list");
    if (everyday) {
        const filtersEl = document.getElementById("everyday-filters");
        let kind = "all";

        function draw() {
            everyday.innerHTML = STUDY.everyday.filter(item => kind === "all" || item.kind === kind).map(item => `
                <article class="everyday-card ${item.kind}">
                    <span class="theory-area ${item.kind === "experiment" ? "green" : "blue"}">${item.kind === "experiment" ? "Experimento" : "Fenômeno"} · ${esc(item.area)}</span>
                    <h3>${esc(item.title)}</h3>
                    ${item.kind === "experiment" ? `
                        <h4>Material</h4>
                        <ul>${item.materials.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
                        <h4>Como fazer</h4>
                        <ol>${item.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
                        ${item.safety ? `<p class="everyday-safety">${esc(item.safety)}</p>` : ""}
                        <details class="guide-question">
                            <summary>Por que acontece?</summary>
                            <p>${esc(item.explanation)}</p>
                        </details>` : `<p>${esc(item.text)}</p>`}
                </article>`).join("");
        }

        filtersEl.addEventListener("click", event => {
            const button = event.target.closest("[data-kind]");
            if (!button) return;
            kind = button.dataset.kind;
            filtersEl.querySelectorAll("[data-kind]").forEach(b => b.classList.toggle("active", b === button));
            draw();
        });

        draw();
    }
});
