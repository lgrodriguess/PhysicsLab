document.addEventListener("DOMContentLoaded", () => {

    const navItems = document.querySelectorAll(".nav-item");
    const pages = document.querySelectorAll(".page");

    // Nome que aparece no topo pra cada página
    const pageNames = {
        home: "Início",
        electrostatics: "Eletrostática",
        capacitors: "Capacitores",
        circuits: "Circuitos elétricos",
        magnetism: "Magnetismo",
        enem: "Simulados ENEM",
        flashcards: "Flashcards",
        support: "Apoio ao estudo",
        everyday: "Física no dia a dia",
        calculator: "Calculadora",
        exercises: "Exercícios",
        theory: "Referencial teórico"
    };

    // Troca a página visível (esconde as outras) e atualiza o menu e a URL
    function navigateTo(pageId, { updateHash = true } = {}) {

        const targetPage = document.getElementById(pageId);

        if (!targetPage || !targetPage.classList.contains("page")) return;

        pages.forEach(page => {
            page.classList.remove("active");
        });

        targetPage.classList.add("active");

        navItems.forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.page === pageId
            );
        });

        markSubject(pageId);

        document.title = pageId === "home" ? "PhysicsLab" : `${pageNames[pageId]} · PhysicsLab`;

        if (updateHash && location.hash !== `#${pageId}`) {
            history.pushState(null, "", `#${pageId}`);
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    window.navigateTo = navigateTo;

    // ------------------------------------------------------------------
    // Matérias no menu: cada uma abre e mostra Simulador (se houver), Resumo e Exercícios
    // ------------------------------------------------------------------
    const subjects = document.querySelectorAll(".nav-subject");
    let chosen = null; // { key, part } do último clique num item de matéria

    // Abre a matéria da página atual (o simulador dela, ou a escolhida no menu) e fecha as outras
    function markSubject(pageId) {
        const own = [...subjects].find(g => g.dataset.subject === pageId && g.hasAttribute("data-has-sim"));
        const state = own ? { key: pageId, part: "sim" }
            : chosen && ["theory", "exercises"].includes(pageId) ? chosen : null;
        subjects.forEach(group => {
            const on = !!state && group.dataset.subject === state.key;
            group.classList.toggle("open", on);
            const head = group.querySelector(".nav-item");
            head.classList.toggle("active", on);
            head.setAttribute("aria-expanded", String(on));
            group.querySelectorAll("[data-part]").forEach(b => b.classList.toggle("active", on && b.dataset.part === state.part));
        });
        // Vindo de uma matéria, só ela fica marcada (não o "Exercícios" geral)
        if (state) document.querySelector(`.nav-item[data-page="${pageId}"]`)?.classList.remove("active");
    }

    function openSubject(key, part) {
        chosen = { key, part };
        if (part === "sim") navigateTo(key);
        if (part === "summary") window.PhysicsLabOpenSummary?.(key);
        if (part === "practice") {
            navigateTo("exercises");
            document.querySelector(`.exercise-topic[data-topic="${key}"]`)?.click();
        }
    }

    // O seletor de resumos do Referencial teórico avisa qual matéria está aberta
    window.PhysicsLabMarkSubject = key => {
        chosen = { key, part: "summary" };
        markSubject("theory");
    };

    subjects.forEach(group => {
        const key = group.dataset.subject;
        // Clicar na matéria abre o simulador; sem simulador, o resumo
        group.querySelector(".nav-item").addEventListener("click", () =>
            openSubject(key, group.hasAttribute("data-has-sim") ? "sim" : "summary"));
        group.querySelectorAll("[data-part]").forEach(button =>
            button.addEventListener("click", () => openSubject(key, button.dataset.part)));
    });

    // Qualquer clique em item do menu (data-page) ou botão com data-go troca de página
    document.addEventListener("click", event => {

        const navItem = event.target.closest(".nav-item[data-page]");
        if (navItem) {
            chosen = null;
            navigateTo(navItem.dataset.page);
            return;
        }

        // Linhas de matéria da página inicial abrem a matéria como no menu
        const subjectLink = event.target.closest("[data-open-subject]");
        if (subjectLink) {
            document.querySelector(`.nav-subject[data-subject="${subjectLink.dataset.openSubject}"] .nav-item`)?.click();
            return;
        }

        const goElement = event.target.closest("[data-go]");
        if (goElement) {
            chosen = null;
            navigateTo(goElement.dataset.go);
        }

    });

    // Faz o botão "voltar" do navegador funcionar, lendo o # da URL
    function syncWithHash() {
        const pageId = location.hash.slice(1) || "home";
        navigateTo(pageId, { updateHash: false });
    }

    window.addEventListener("popstate", syncWithHash);

    if (location.hash) syncWithHash();

});
