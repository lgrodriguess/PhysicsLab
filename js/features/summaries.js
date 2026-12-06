// Aba "Resumos por matéria" do Referencial teórico:
// troca entre resumos e fichas, monta o resumo de cada matéria e prepara a impressão.
// Textos em js/data/summaries.js; fórmulas do formulário em js/data/formulas.js.
document.addEventListener("DOMContentLoaded", () => {

    const picker = document.getElementById("summary-picker");
    const article = document.getElementById("summary-article");
    if (!picker || !article) return;

    const { escapeHTML, storage } = window.PhysicsUtils;
    const SUMMARIES = window.PhysicsLabSummaries || {};
    const FORMULAS = window.PhysicsLabFormulas || [];

    const tabs = document.querySelectorAll("#theory .theory-tab");
    const views = {
        summaries: document.getElementById("theory-summaries-view"),
        cards: document.getElementById("theory-cards-view")
    };

    const viewPref = storage("physicslab.theory.view", "summaries");
    const subjectPref = storage("physicslab.theory.summary", "electrostatics");
    // Matérias que o aluno marcou como estudadas (salvo só neste navegador)
    const studiedStore = storage("physicslab.theory.studied", []);
    const studied = new Set(studiedStore.load());
    const progress = document.getElementById("summary-progress");
    let current = null;

    // ------------------------------------------------------------------
    // Abas: resumos × fichas
    // ------------------------------------------------------------------
    function showView(name) {
        if (!views[name]) name = "summaries";
        tabs.forEach(tab => {
            const active = tab.dataset.view === name;
            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", String(active));
        });
        for (const [key, view] of Object.entries(views)) view.hidden = key !== name;
        viewPref.save(name);
    }

    tabs.forEach(tab => tab.addEventListener("click", () => showView(tab.dataset.view)));

    // ------------------------------------------------------------------
    // Montagem do resumo
    // ------------------------------------------------------------------
    const esc = escapeHTML;

    // Os nomes internos das variáveis viram os símbolos usados nas fórmulas
    const SYMBOLS = {
        Phi: "Φ", theta: "θ", lambda: "λ", sigma: "σ", rho: "ρ", kappa: "κ",
        omega: "ω", tau: "τ", emf: "ε", dPhi: "ΔΦ", dt: "Δt", dI: "ΔI",
        dV: "ΔV", kc: "k", f: "F/L"
    };
    const symbol = key => SYMBOLS[key] || key;

    // Linha do formulário a partir da fórmula da calculadora
    function formulaRow(id) {
        const formula = FORMULAS.find(f => f.id === id);
        if (!formula) return "";
        const vars = Object.entries(formula.vars)
            .map(([key, meta]) => `<span><strong>${esc(symbol(key))}</strong>: ${esc(meta.label.toLowerCase())}${meta.unit ? ` (${esc(meta.unit)})` : ""}</span>`)
            .join("");
        return `
            <tr>
                <th scope="row">${esc(formula.name)}</th>
                <td><span class="formula">${esc(formula.expr)}</span></td>
                <td class="summary-vars">${vars}</td>
            </tr>`;
    }

    function renderPicker(active) {
        picker.innerHTML = Object.entries(SUMMARIES).map(([key, s]) => `
            <button class="summary-choice ${s.color} ${key === active ? "active" : ""} ${studied.has(key) ? "studied" : ""}" type="button" data-summary="${key}" aria-pressed="${key === active}">
                <span class="summary-choice-icon" aria-hidden="true">${esc(s.icon)}</span>
                <span>${esc(s.title)}</span>
                ${studied.has(key) ? `<span class="summary-check" title="Estudado">✓<span class="sr-only"> estudado</span></span>` : ""}
            </button>`).join("");

        const total = Object.keys(SUMMARIES).length;
        const done = Object.keys(SUMMARIES).filter(key => studied.has(key)).length;
        if (progress) {
            progress.innerHTML = `<span>Você já estudou <strong>${done} de ${total}</strong> matérias</span><span class="summary-bar"><i style="width:${done / total * 100}%"></i></span>`;
        }
    }

    function renderSummary(key) {
        const s = SUMMARIES[key];
        if (!s) return;

        article.innerHTML = `
            <header class="summary-header">
                <div>
                    <span class="theory-area ${s.color}">RESUMO DE ESTUDO</span>
                    <h3>${esc(s.title)}</h3>
                    <p>${esc(s.intro)}</p>
                </div>
                <div class="summary-actions">
                    ${document.getElementById(key) ? `<button class="summary-action" type="button" data-go="${key}">⚗ Abrir simulador</button>` : ""}
                    <button class="summary-action" type="button" data-practice="${key}">✎ Fazer exercícios</button>
                    <button class="summary-action primary" type="button" data-print>🖨 Imprimir / salvar PDF</button>
                    <button class="summary-action ${studied.has(key) ? "done" : ""}" type="button" data-studied aria-pressed="${studied.has(key)}">${studied.has(key) ? "✓ Estudado" : "☐ Marcar como estudado"}</button>
                </div>
            </header>

            <section class="summary-section">
                <h4><span aria-hidden="true">🗺</span> Mapa da matéria</h4>
                <ol class="summary-map">
                    ${s.map.map(item => `
                        <li>
                            <strong>${esc(item.step)}</strong>
                            <span>${esc(item.text)}</span>
                        </li>`).join("")}
                </ol>
            </section>

            <section class="summary-section">
                <h4><span aria-hidden="true">💡</span> Ideias principais</h4>
                <div class="summary-ideas">
                    ${s.ideas.map(idea => `
                        <div class="summary-idea">
                            <strong>${esc(idea.title)}</strong>
                            <p>${esc(idea.text)}</p>
                        </div>`).join("")}
                </div>
            </section>

            <section class="summary-section">
                <h4><span aria-hidden="true">📐</span> Formulário</h4>
                <div class="table-responsive">
                    <table class="summary-formulas">
                        <thead>
                            <tr><th>Grandeza</th><th>Fórmula</th><th>Variáveis</th></tr>
                        </thead>
                        <tbody>
                            ${s.formulaIds.map(formulaRow).join("")}
                        </tbody>
                    </table>
                </div>
                <p class="summary-note">Todas essas fórmulas estão na Calculadora, que resolve para qualquer variável.</p>
            </section>

            <div class="summary-columns">
                <section class="summary-section">
                    <h4><span aria-hidden="true">🧭</span> Como resolver exercícios</h4>
                    <ol class="summary-steps">
                        ${s.method.map(step => `<li>${esc(step)}</li>`).join("")}
                    </ol>
                </section>

                <section class="summary-section">
                    <h4><span aria-hidden="true">⚠️</span> Pegadinhas de prova</h4>
                    <ul class="summary-traps">
                        ${s.traps.map(trap => `<li>${esc(trap)}</li>`).join("")}
                    </ul>
                </section>
            </div>

            <section class="summary-section">
                <h4><span aria-hidden="true">✅</span> Você sabe…?</h4>
                <p class="summary-note">Tente responder antes de abrir a resposta.</p>
                <div class="summary-checklist">
                    ${s.checklist.map(item => `
                        <details class="guide-question">
                            <summary>${esc(item.q)}</summary>
                            <p>${esc(item.a)}</p>
                        </details>`).join("")}
                </div>
            </section>

            ${s.quiz ? `
                <section class="summary-section summary-quiz">
                    <h4><span aria-hidden="true">🎯</span> Teste rápido</h4>
                    <p class="summary-note">Responda e veja na hora se acertou.</p>
                    ${s.quiz.map(window.PhysicsLabSheet.quickQuiz).join("")}
                </section>` : ""}

            <footer class="summary-print-footer">PhysicsLab · Laboratório virtual de Física III · lgrodriguess.github.io/PhysicsLab</footer>
        `;
    }

    function selectSubject(key) {
        if (!SUMMARIES[key]) key = Object.keys(SUMMARIES)[0];
        current = key;
        renderPicker(key);
        renderSummary(key);
        subjectPref.save(key);
    }

    picker.addEventListener("click", event => {
        const choice = event.target.closest(".summary-choice");
        if (choice) selectSubject(choice.dataset.summary);
    });

    // ------------------------------------------------------------------
    // Botões do resumo: exercícios da matéria e impressão
    // ------------------------------------------------------------------
    article.addEventListener("click", event => {
        const practice = event.target.closest("[data-practice]");
        if (practice) {
            window.navigateTo("exercises");
            const topic = document.querySelector(`.exercise-topic[data-topic="${practice.dataset.practice}"]`);
            if (topic) topic.click();
            return;
        }

        if (event.target.closest("[data-print]")) printSummary();

        if (event.target.closest("[data-studied]")) {
            if (studied.has(current)) studied.delete(current);
            else studied.add(current);
            studiedStore.save([...studied]);
            selectSubject(current);
        }
    });

    // Na impressão, abre todas as respostas e mostra só o resumo
    function printSummary() {
        const closed = [...article.querySelectorAll("details:not([open])")];
        closed.forEach(d => { d.open = true; });
        document.body.classList.add("printing-summary");

        const restore = () => {
            closed.forEach(d => { d.open = false; });
            document.body.classList.remove("printing-summary");
            window.removeEventListener("afterprint", restore);
        };
        window.addEventListener("afterprint", restore);
        window.print();
    }

    selectSubject(subjectPref.load());
    showView(viewPref.load());
});
