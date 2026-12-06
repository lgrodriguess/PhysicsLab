// Folha de prova: mostra uma lista de questões, com cronômetro, entrega, nota,
// correção comentada e versão para imprimir. Usada pelo simulado dos Exercícios
// e pelos Simulados ENEM.
//
// Formato de cada questão:
//   { label, statement (HTML do próprio site), kind: "choice" | "numeric",
//     options, correct            (choice)
//     answer, unit, tolerance     (numeric)
//     explanation | solution[] , source }
window.PhysicsLabSheet = (() => {

    const letter = i => String.fromCharCode(65 + i);
    const esc = text => window.PhysicsUtils.escapeHTML(text);
    const pad = n => String(n).padStart(2, "0");
    const clock = seconds => `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;

    function isRight(q, given) {
        if (q.kind === "choice") return given === q.correct;
        if (!Number.isFinite(given)) return false;
        const tolerance = q.tolerance ?? 0.02;
        return Math.abs(given - q.answer) <= Math.abs(q.answer) * tolerance + 1e-9;
    }

    function answerText(q) {
        if (q.kind === "choice") return `${letter(q.correct)}) ${esc(q.options[q.correct])}`;
        return `${window.PhysicsLabExerciseBank.fmt(q.answer, 3)} ${q.unit}`;
    }

    // container: onde desenhar; options: { title, subtitle, minutes, onFinish(result), onClose }
    function render(container, questions, options = {}) {
        const { parseNumber } = window.PhysicsUtils;
        const limit = options.minutes ? options.minutes * 60 : 0;
        let elapsed = 0;
        let finished = false;

        container.innerHTML = `
            <article class="sheet">
                <header class="sheet-header">
                    <div>
                        <span class="eyebrow">${esc(options.subtitle || "LISTA DE QUESTÕES")}</span>
                        <h3>${esc(options.title || "Simulado")}</h3>
                        <p class="sheet-info">${questions.length} questões${limit ? ` · ${options.minutes} minutos` : ""}</p>
                    </div>
                    <div class="sheet-tools">
                        <span class="sheet-clock" aria-live="off" title="Tempo">${limit ? clock(limit) : "00:00"}</span>
                        <button class="secondary-button" type="button" data-sheet="print">🖨 Imprimir</button>
                        ${options.onClose ? `<button class="secondary-button" type="button" data-sheet="close">✕ Fechar</button>` : ""}
                    </div>
                </header>

                <ol class="sheet-questions">
                    ${questions.map((q, n) => `
                        <li class="sheet-question" data-index="${n}">
                            <div class="sheet-question-meta">
                                <strong>Questão ${n + 1}</strong>
                                ${q.label ? `<span>${esc(q.label)}</span>` : ""}
                            </div>
                            <div class="sheet-statement">${q.statement}</div>
                            ${q.kind === "choice" ? `
                                <div class="sheet-options" role="radiogroup" aria-label="Alternativas da questão ${n + 1}">
                                    ${q.options.map((opt, i) => `
                                        <label class="sheet-option">
                                            <input type="radio" name="sheet-q${n}" value="${i}">
                                            <span class="sheet-letter">${letter(i)}</span>
                                            <span>${esc(opt)}</span>
                                        </label>`).join("")}
                                </div>` : `
                                <label class="sheet-numeric">
                                    <span>Resposta</span>
                                    <input type="text" inputmode="decimal" autocomplete="off" aria-label="Resposta da questão ${n + 1} em ${esc(q.unit)}">
                                    <span class="calc-unit">${esc(q.unit)}</span>
                                </label>`}
                            <div class="sheet-review" hidden></div>
                        </li>`).join("")}
                </ol>

                <div class="sheet-result" hidden></div>

                <div class="sheet-actions">
                    <button class="primary-button" type="button" data-sheet="submit">Entregar e ver nota ✓</button>
                </div>

                <section class="sheet-key">
                    <h4>Gabarito</h4>
                    <ol>${questions.map(q => `<li>${answerText(q)}</li>`).join("")}</ol>
                </section>
            </article>
        `;

        const sheet = container.querySelector(".sheet");
        const clockEl = sheet.querySelector(".sheet-clock");

        const timer = setInterval(() => {
            if (finished) return;
            elapsed++;
            if (limit) {
                const left = Math.max(0, limit - elapsed);
                clockEl.textContent = clock(left);
                clockEl.classList.toggle("warning", left <= 60);
                if (left === 0) submit(true);
            } else {
                clockEl.textContent = clock(elapsed);
            }
        }, 1000);

        function readAnswer(q, item) {
            if (q.kind === "choice") {
                const checked = item.querySelector("input:checked");
                return checked ? Number(checked.value) : null;
            }
            const raw = item.querySelector(".sheet-numeric input").value;
            return raw.trim() === "" ? null : parseNumber(raw);
        }

        function submit(timeUp = false) {
            if (finished) return;
            finished = true;
            clearInterval(timer);

            let score = 0;
            questions.forEach((q, n) => {
                const item = sheet.querySelector(`.sheet-question[data-index="${n}"]`);
                const given = readAnswer(q, item);
                const ok = given !== null && isRight(q, given);
                if (ok) score++;

                item.classList.add(ok ? "right" : "wrong");
                item.querySelectorAll("input").forEach(input => { input.disabled = true; });
                if (q.kind === "choice") {
                    item.querySelectorAll(".sheet-option").forEach((label, i) => {
                        if (i === q.correct) label.classList.add("correct");
                        else if (i === given) label.classList.add("chosen-wrong");
                    });
                }

                const review = item.querySelector(".sheet-review");
                const body = q.solution
                    ? `<ol class="exercise-solution">${q.solution.map(step => `<li>${step}</li>`).join("")}</ol>`
                    : `<p>${esc(q.explanation || "")}</p>`;
                review.innerHTML = `
                    <strong>${ok ? "✓ Certa" : given === null ? "— Em branco" : "✗ Errada"}</strong>
                    <span> · Resposta: ${answerText(q)}</span>
                    ${body}
                    ${q.source ? `<p class="sheet-source">${esc(q.source)}</p>` : ""}`;
                review.hidden = false;
            });

            const pct = Math.round(score / questions.length * 100);
            const result = sheet.querySelector(".sheet-result");
            result.innerHTML = `
                <strong>${timeUp ? "⏰ O tempo acabou! " : ""}Você acertou ${score} de ${questions.length} (${pct}%)</strong>
                <span>Tempo usado: ${clock(elapsed)}. Confira a correção de cada questão abaixo do enunciado.</span>`;
            result.className = `sheet-result ${pct >= 70 ? "good" : pct >= 40 ? "ok" : "low"}`;
            result.hidden = false;
            sheet.querySelector('[data-sheet="submit"]').hidden = true;
            result.scrollIntoView({ behavior: "smooth", block: "center" });

            if (options.onFinish) options.onFinish({ score, total: questions.length, seconds: elapsed });
        }

        sheet.addEventListener("click", event => {
            const action = event.target.closest("[data-sheet]")?.dataset.sheet;
            if (action === "submit") submit();
            if (action === "print") print();
            if (action === "close") {
                clearInterval(timer);
                options.onClose();
            }
        });

        // Imprime só a folha (sem menus); o gabarito sai numa página separada no fim
        function print() {
            document.body.classList.add("printing-sheet");
            const restore = () => {
                document.body.classList.remove("printing-sheet");
                window.removeEventListener("afterprint", restore);
            };
            window.addEventListener("afterprint", restore);
            window.print();
        }

        return { stop: () => clearInterval(timer) };
    }

    // Pergunta rápida de múltipla escolha, corrigida na hora (usada nos resumos,
    // na matemática básica e no treino de gráficos). item: { q, options, correct, explanation }
    function quickQuiz(item) {
        return `
            <div class="quick-quiz" data-correct="${item.correct}">
                <p class="quick-question">${esc(item.q)}</p>
                <div class="quick-options">
                    ${item.options.map((opt, i) => `
                        <button class="quick-option" type="button" data-i="${i}">
                            <span class="sheet-letter">${letter(i)}</span>${esc(opt)}
                        </button>`).join("")}
                </div>
                <p class="quick-feedback" hidden>${esc(item.explanation)}</p>
            </div>`;
    }

    document.addEventListener("click", event => {
        const option = event.target.closest(".quick-option");
        if (!option) return;
        const quiz = option.closest(".quick-quiz");
        if (quiz.classList.contains("answered")) return;

        const correct = Number(quiz.dataset.correct);
        const chosen = Number(option.dataset.i);
        quiz.classList.add("answered");
        quiz.querySelectorAll(".quick-option").forEach((button, i) => {
            button.disabled = true;
            if (i === correct) button.classList.add("correct");
            else if (i === chosen) button.classList.add("wrong");
        });
        const feedback = quiz.querySelector(".quick-feedback");
        feedback.insertAdjacentHTML("afterbegin", `<strong>${chosen === correct ? "✓ Isso mesmo! " : "✗ Não é essa. "}</strong>`);
        feedback.hidden = false;
    });

    return { render, isRight, quickQuiz };
})();
