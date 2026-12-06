// Campo magnético criado por correntes: fio retilíneo, espira e solenoide.
// O desenho é um corte: cada condutor atravessa a tela (⊙ saindo, ⊗ entrando)
// e as linhas de campo são traçadas a partir do campo somado de todos eles.
document.addEventListener("DOMContentLoaded", () => {

    const scene = document.getElementById("field-scene");
    if (!scene) return;

    const { colors: COLORS, constants, formatSI, formatNumber } = window.PhysicsUtils;
    const MU0 = constants.mu0;
    const EARTH_FIELD = 50e-6; // campo magnético da Terra, aproximado (T)

    const page = document.getElementById("fields");
    const inputs = {
        source: document.getElementById("field-source"),
        current: document.getElementById("field-current"),
        direction: document.getElementById("field-direction"),
        distance: document.getElementById("field-distance"),
        radius: document.getElementById("field-radius"),
        turns: document.getElementById("field-turns"),
        length: document.getElementById("field-length")
    };
    const resetButton = document.getElementById("field-reset");

    const caption = document.getElementById("field-caption");
    const whereResult = document.getElementById("field-where");
    const bResult = document.getElementById("field-b");
    const earthResult = document.getElementById("field-earth");
    const explanation = document.getElementById("field-explanation");

    const defaults = { source: "wire", current: 5, direction: "1", distance: 10, radius: 10, turns: 100, length: 20 };

    // Limites de cada campo numérico (iguais aos do HTML)
    const limits = {
        current: [0.1, 100],
        distance: [1, 50],
        radius: [1, 50],
        turns: [1, 2000],
        length: [1, 100]
    };

    const DIRECTION_LABELS = {
        wire: ["⊙ Saindo da tela", "⊗ Entrando na tela"],
        coil: ["⊙ em cima, ⊗ embaixo", "⊗ em cima, ⊙ embaixo"]
    };

    // Mostra só os campos e fórmulas da forma escolhida
    function updateVisibleInputs(source) {
        page.querySelectorAll("[data-source]").forEach(el => {
            el.hidden = !el.dataset.source.split(" ").includes(source);
        });
        const labels = DIRECTION_LABELS[source === "wire" ? "wire" : "coil"];
        inputs.direction.options[0].textContent = labels[0];
        inputs.direction.options[1].textContent = labels[1];
    }

    function calculate() {
        const source = inputs.source.value;
        const dir = Number(inputs.direction.value);
        updateVisibleInputs(source);

        const values = {};
        for (const [key, [min, max]] of Object.entries(limits)) {
            const raw = inputs[key].value.trim();
            const value = Number(raw);
            if (raw === "" || !Number.isFinite(value) || value < min || value > max ||
                (key === "turns" && !Number.isInteger(value))) {
                explanation.textContent = "Informe valores válidos dentro dos limites indicados nos campos.";
                return;
            }
            values[key] = value;
        }

        const I = values.current;
        let B, where, text;

        if (source === "wire") {
            const d = values.distance / 100;
            B = MU0 * I / (2 * Math.PI * d);
            where = `Campo a ${formatNumber(values.distance)} cm do fio`;
            caption.textContent = "Vista de cima: o fio atravessa a tela. As linhas de campo são círculos em volta dele.";
            text = `As linhas de campo são círculos centrados no fio, e o campo enfraquece com a distância (B ∝ 1/d). ` +
                `Regra da mão direita: com o polegar no sentido da corrente (${dir > 0 ? "saindo da tela" : "entrando na tela"}), ` +
                `os dedos dobrados giram no sentido ${dir > 0 ? "anti-horário" : "horário"}, que é o sentido das linhas.`;
        } else if (source === "loop") {
            const R = values.radius / 100;
            B = MU0 * values.turns * I / (2 * R);
            where = "Campo no centro da espira";
            caption.textContent = "Corte da espira vista de lado: o fio fura a tela em cima e embaixo, com correntes opostas.";
            text = `No centro, os campos de todos os pedaços da espira apontam para o mesmo lado e se somam. ` +
                `Regra da mão direita: dobrando os dedos no sentido da corrente, o polegar aponta para a ${dir > 0 ? "direita" : "esquerda"}, que é o sentido de B no centro. ` +
                `A espira funciona como um pequeno ímã, com o polo norte do lado para onde B aponta.`;
        } else {
            const L = values.length / 100;
            B = MU0 * (values.turns / L) * I;
            where = "Campo no interior do solenoide";
            caption.textContent = "Corte do solenoide visto de lado: cada volta do fio fura a tela em cima e embaixo.";
            text = `Dentro do solenoide as linhas são paralelas e igualmente espaçadas: o campo é praticamente uniforme e só depende de N/L (espiras por metro), não do raio. ` +
                `Fora, os campos das voltas quase se cancelam. Pela regra da mão direita, B aponta para a ${dir > 0 ? "direita" : "esquerda"}: ` +
                `o solenoide se comporta como um ímã em barra com o polo norte ${dir > 0 ? "à direita" : "à esquerda"}.`;
        }

        whereResult.textContent = where;
        bResult.textContent = formatSI(B, "T");
        earthResult.textContent = `${formatNumber(B / EARTH_FIELD, 2)} ×`;
        explanation.textContent = text;

        drawScene(source, dir, values);
    }

    // ---------------- Desenho ----------------
    const W = 600, H = 330, CX = 300, CY = 165;
    const BLUE = COLORS.blue;
    const ORANGE = COLORS.orange;
    const f1 = n => n.toFixed(1);

    function arrow(x1, y1, x2, y2, color, width = 3) {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const h = 11, w = 6;
        const bx = x2 - h * Math.cos(ang), by = y2 - h * Math.sin(ang);
        const head = [[x2, y2], [bx + w * Math.sin(ang), by - w * Math.cos(ang)], [bx - w * Math.sin(ang), by + w * Math.cos(ang)]]
            .map(p => p.map(f1).join(",")).join(" ");
        return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>
                <polygon points="${head}" fill="${color}"/>`;
    }

    // Ponta de seta pequena no meio de uma linha de campo
    function chevron(x, y, ux, uy) {
        const s = 6;
        const p = [[x + ux * s, y + uy * s], [x - ux * s - uy * s * 0.8, y - uy * s + ux * s * 0.8], [x - ux * s + uy * s * 0.8, y - uy * s - ux * s * 0.8]];
        return `<polygon points="${p.map(q => q.map(f1).join(",")).join(" ")}" fill="${BLUE}"/>`;
    }

    // Condutores do corte: posição na tela e sinal (+1 saindo, −1 entrando)
    function conductors(source, dir, values) {
        if (source === "wire") return [{ x: CX, y: CY, s: dir }];

        if (source === "loop") {
            const r = 45 + (values.radius - 1) / 49 * 80;
            return [{ x: CX, y: CY - r, s: dir }, { x: CX, y: CY + r, s: -dir }];
        }

        const r = 55;
        const length = Math.min(440, 120 + values.length * 3.2);
        const count = Math.max(2, Math.min(values.turns, Math.floor(length / 18) + 1));
        const list = [];
        for (let i = 0; i < count; i++) {
            const x = CX - length / 2 + length * i / (count - 1);
            list.push({ x, y: CY - r, s: dir }, { x, y: CY + r, s: -dir });
        }
        return list;
    }

    // Campo no plano da tela (soma de fios longos); y da tela cresce para baixo
    function fieldAt(x, y, wires) {
        let bx = 0, by = 0;
        for (const w of wires) {
            const dx = x - w.x, dy = y - w.y;
            const r2 = dx * dx + dy * dy || 1e-9;
            bx += w.s * dy / r2;
            by -= w.s * dx / r2;
        }
        return [bx, by];
    }

    // Segue a linha de campo a partir de (x, y), nos dois sentidos, e devolve os pontos em ordem (no sentido de B)
    function trace(x0, y0, wires) {
        const step = 2.5;
        const follow = sign => {
            const pts = [];
            let x = x0, y = y0, travelled = 0;
            for (let i = 0; i < 1600; i++) {
                const [ax, ay] = fieldAt(x, y, wires);
                const a = Math.hypot(ax, ay) || 1;
                const mx = x + sign * step / 2 * ax / a, my = y + sign * step / 2 * ay / a;
                const [bx, by] = fieldAt(mx, my, wires);
                const b = Math.hypot(bx, by) || 1;
                x += sign * step * bx / b;
                y += sign * step * by / b;
                travelled += step;
                pts.push([x, y]);
                if (x < -10 || x > W + 10 || y < -10 || y > H + 10) return { pts, closed: false };
                if (wires.some(w => Math.hypot(x - w.x, y - w.y) < 9)) return { pts, closed: false };
                if (travelled > 40 && Math.hypot(x - x0, y - y0) < step * 1.5) return { pts, closed: true };
            }
            return { pts, closed: false };
        };

        const forward = follow(1);
        if (forward.closed) return { pts: [[x0, y0], ...forward.pts], closed: true };
        const backward = follow(-1);
        return { pts: [...backward.pts.reverse(), [x0, y0], ...forward.pts], closed: false };
    }

    function seeds(source, values, wires) {
        if (source === "wire") {
            const radii = [28, 55, 90, 130, 175, 225];
            radii.push(30 + (values.distance - 1) / 49 * 220);
            return radii.map(r => [CX + r, CY]);
        }
        // Espira e solenoide: sementes no eixo vertical que passa pelo centro, entre os fios
        const top = wires[0].y, bottom = wires[1].y;
        // Longe dos fios, para as linhas não ficarem presas girando em volta de uma volta só
        const n = 7;
        return Array.from({ length: n }, (_, i) => [CX, top + (bottom - top) * (0.15 + 0.7 * i / (n - 1))]);
    }

    function drawScene(source, dir, values) {
        const wires = conductors(source, dir, values);
        let svg = `<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="${COLORS.canvas}"/>`;

        // Espira e solenoide vistos de lado (contorno das voltas)
        if (source === "loop") {
            const r = CY - wires[0].y;
            svg += `<ellipse cx="${CX}" cy="${CY}" rx="16" ry="${f1(r)}" fill="${BLUE}" fill-opacity="0.05" stroke="${COLORS.neutral}" stroke-width="2"/>`;
        } else if (source === "solenoid") {
            const xs = [...new Set(wires.map(w => w.x))];
            for (const x of xs) {
                svg += `<ellipse cx="${f1(x)}" cy="${CY}" rx="7" ry="55" fill="none" stroke="${COLORS.line}" stroke-width="2"/>`;
            }
        }

        // Linhas de campo
        for (const [sx, sy] of seeds(source, values, wires)) {
            const { pts, closed } = trace(sx, sy, wires);
            if (pts.length < 4) continue;
            const d = pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join("") + (closed ? "Z" : "");
            svg += `<path class="field-line" d="${d}" fill="none" stroke="${BLUE}" stroke-width="1.8" opacity="0.75"/>`;

            // Setas ao longo da linha, mostrando o sentido de B
            const every = closed ? Math.max(1, Math.floor(pts.length / 4)) : 70;
            for (let i = Math.floor(every / 2); i < pts.length - 1; i += every) {
                const [x, y] = pts[i];
                if (x < 8 || x > W - 8 || y < 8 || y > H - 8) continue;
                const [nx, ny] = pts[i + 1];
                const len = Math.hypot(nx - x, ny - y) || 1;
                svg += chevron(x, y, (nx - x) / len, (ny - y) / len);
            }
        }

        // Ponto onde o campo é calculado, com o vetor B
        if (source === "wire") {
            const px = CX + 30 + (values.distance - 1) / 49 * 220;
            svg += `<line x1="${CX}" y1="${CY}" x2="${f1(px)}" y2="${CY}" stroke="${COLORS.textSoft}" stroke-dasharray="4 4"/>`;
            svg += `<text x="${f1((CX + px) / 2)}" y="${CY + 16}" text-anchor="middle" font-size="12" fill="${COLORS.textMuted}">d</text>`;
            svg += `<circle cx="${f1(px)}" cy="${CY}" r="4" fill="${COLORS.ink}"/>`;
            svg += arrow(px, CY, px, CY - 46 * dir, BLUE, 3.5);
            svg += `<text x="${f1(px + 10)}" y="${CY - 30 * dir + 4}" font-size="14" font-weight="700" fill="${BLUE}">B</text>`;
        } else {
            svg += arrow(CX - 34 * dir, CY, CX + 34 * dir, CY, BLUE, 4);
            svg += `<text x="${CX}" y="${CY - 10}" text-anchor="middle" font-size="14" font-weight="700" fill="${BLUE}">B</text>`;
        }

        // Condutores por cima: ⊙ corrente saindo da tela, ⊗ entrando
        for (const w of wires) {
            svg += `<circle cx="${f1(w.x)}" cy="${f1(w.y)}" r="9" fill="white" stroke="${ORANGE}" stroke-width="2.5"/>`;
            svg += w.s > 0
                ? `<circle cx="${f1(w.x)}" cy="${f1(w.y)}" r="2.8" fill="${ORANGE}"/>`
                : `<path d="M${f1(w.x - 5)} ${f1(w.y - 5)}L${f1(w.x + 5)} ${f1(w.y + 5)}M${f1(w.x + 5)} ${f1(w.y - 5)}L${f1(w.x - 5)} ${f1(w.y + 5)}" stroke="${ORANGE}" stroke-width="2.5"/>`;
        }

        scene.innerHTML = svg;
    }

    page.addEventListener("input", calculate);
    page.addEventListener("change", calculate);

    resetButton.addEventListener("click", () => {
        for (const [key, value] of Object.entries(defaults)) inputs[key].value = value;
        calculate();
    });

    calculate();
});
