// Resumos de estudo de cada matéria (aba "Resumos" do Referencial teórico).
// A chave é o tema dos exercícios e o id da página do simulador, quando a matéria tem um.
//
// Formato de cada resumo:
//   title       nome da matéria
//   icon        símbolo usado no menu
//   color       cor da etiqueta (green, teal, blue, purple, orange)
//   intro       uma frase dizendo do que a matéria trata
//   map         a ordem lógica dos assuntos: { step, text }
//   ideas       as ideias principais: { title, text }
//   formulaIds  fórmulas do formulário, na ordem; vêm de js/data/formulas.js
//   method      passo a passo para resolver exercícios
//   traps       pegadinhas de prova
//   checklist   "Você sabe…?": { q, a }
window.PhysicsLabSummaries = {

    electrostatics: {
        title: "Eletrostática",
        icon: "±",
        color: "green",
        intro: "Estuda cargas elétricas em repouso: como elas se atraem e se repelem, o campo que criam ao redor e a energia associada à sua posição.",
        map: [
            { step: "Carga elétrica", text: "Propriedade da matéria: positiva ou negativa, quantizada (múltiplos de e) e conservada." },
            { step: "Força (Coulomb)", text: "Interação entre duas cargas, que cai com o quadrado da distância." },
            { step: "Campo elétrico", text: "A \"influência\" que uma carga cria no espaço: força por unidade de carga." },
            { step: "Fluxo e Lei de Gauss", text: "Relaciona o campo que atravessa uma superfície fechada com a carga dentro dela." },
            { step: "Potencial elétrico", text: "Energia por unidade de carga: um número (escalar), mais fácil de somar que o campo." }
        ],
        ideas: [
            {
                title: "Força e campo são vetores",
                text: "A força entre cargas e o campo elétrico têm módulo, direção e sentido. Com várias cargas, vale a superposição: o campo total é a soma vetorial dos campos de cada carga. Some as componentes x e y separadamente, nunca só os módulos."
            },
            {
                title: "O campo existe mesmo sem carga de prova",
                text: "Uma carga Q cria um campo E ao seu redor. Uma segunda carga q colocada ali sente a força F = q · E. Em carga positiva, a força tem o sentido do campo; em carga negativa, o sentido oposto."
            },
            {
                title: "Linhas de campo",
                text: "Saem das cargas positivas e chegam às negativas. Onde as linhas estão mais juntas, o campo é mais intenso. Elas nunca se cruzam, porque em cada ponto o campo tem uma única direção."
            },
            {
                title: "Lei de Gauss: simetria facilita tudo",
                text: "O fluxo total através de uma superfície fechada depende só da carga interna: Φ = Qint / ε0. Em situações com simetria (esfera, fio longo, plano infinito), isso dá o campo sem precisar somar carga por carga."
            },
            {
                title: "Potencial é escalar",
                text: "O potencial V = k · Q / r tem sinal, mas não direção: com várias cargas, basta somar os números. As superfícies equipotenciais são sempre perpendiculares às linhas de campo, e o campo aponta para onde o potencial diminui."
            }
        ],
        formulaIds: ["coulomb", "efield", "eforce", "eaccel", "eflux", "gauss", "gaussline", "gaussplane", "potential", "uniformv", "ework"],
        method: [
            "Desenhe as cargas e o ponto de interesse, com as distâncias.",
            "Converta tudo para o SI: µC → 10⁻⁶ C, nC → 10⁻⁹ C, cm → 10⁻² m.",
            "Calcule o módulo do campo (ou da força) de cada carga separadamente.",
            "Desenhe o vetor de cada uma: sai da carga positiva, aponta para a negativa.",
            "Some os vetores por componentes (x e y). Para o potencial, some os números com sinal.",
            "Confira se a resposta faz sentido: sinal, unidade e ordem de grandeza."
        ],
        traps: [
            "Esquecer de elevar a distância ao quadrado na Lei de Coulomb e no campo (mas não no potencial: V = k · Q / r).",
            "Somar os módulos dos campos de duas cargas como se estivessem na mesma direção.",
            "Achar que campo nulo implica potencial nulo, ou o contrário. No meio de duas cargas iguais, E = 0 mas V ≠ 0.",
            "Usar o módulo da carga no potencial. No potencial, o sinal de q importa.",
            "Esquecer de converter microcoulomb e centímetro para o SI."
        ],
        checklist: [
            { q: "Se a distância entre duas cargas triplica, o que acontece com a força?", a: "Fica 9 vezes menor, pois F é proporcional a 1/r²." },
            { q: "Em que sentido aponta a força sobre um elétron num campo que aponta para a direita?", a: "Para a esquerda: a carga é negativa, então a força é oposta ao campo." },
            { q: "Qual é o fluxo através de uma superfície fechada sem nenhuma carga dentro?", a: "Zero. Todo campo que entra também sai (Lei de Gauss)." },
            { q: "Por que o potencial é mais fácil de calcular que o campo?", a: "Porque é escalar: com várias cargas, basta somar os valores com sinal, sem decompor vetores." },
            { q: "Qual é o trabalho para mover uma carga ao longo de uma equipotencial?", a: "Zero, porque a diferença de potencial entre os pontos é nula (W = q · ΔV)." }
        ]
    },

    capacitors: {
        title: "Capacitores",
        icon: "⫴",
        color: "teal",
        intro: "Estuda dispositivos que armazenam carga e energia no campo elétrico entre dois condutores, e como dielétricos e associações mudam essa capacidade.",
        map: [
            { step: "Capacitância", text: "Quanto de carga o capacitor guarda por volt aplicado: C = Q / V." },
            { step: "Geometria", text: "Placas paralelas: C cresce com a área e diminui com a distância." },
            { step: "Energia", text: "O capacitor carregado guarda energia no campo entre as placas." },
            { step: "Dielétricos", text: "Um isolante entre as placas multiplica C por κ." },
            { step: "Associações", text: "Série e paralelo: regras opostas às dos resistores." }
        ],
        ideas: [
            {
                title: "C é uma característica do capacitor",
                text: "A capacitância depende só da geometria (área, distância) e do material entre as placas. Ela NÃO depende da carga nem da tensão: dobrar a tensão dobra a carga, e a razão Q / V continua a mesma."
            },
            {
                title: "Placas paralelas",
                text: "C = κ · ε0 · A / d. Placas maiores acomodam mais carga; placas mais próximas criam um campo mais forte para a mesma carga. O campo entre as placas é uniforme e vale E = V / d."
            },
            {
                title: "Energia armazenada",
                text: "Carregar o capacitor exige trabalho, que fica guardado como energia potencial elétrica: U = ½ · C · V² = Q² / (2C) = ½ · Q · V. Essa energia está no campo elétrico entre as placas."
            },
            {
                title: "Dielétrico: bateria ligada × desligada",
                text: "O dielétrico se polariza e enfraquece o campo interno, aumentando C para κ · C0. Com a bateria LIGADA, a tensão fica fixa e a carga aumenta κ vezes. Com a bateria DESLIGADA, a carga fica fixa e a tensão cai κ vezes."
            },
            {
                title: "Associações",
                text: "Em paralelo, todos têm a mesma tensão e as capacitâncias se SOMAM. Em série, todos têm a mesma carga e somam-se os INVERSOS: 1/Ceq = 1/C1 + 1/C2. Em série, o capacitor menor fica com a maior tensão."
            }
        ],
        formulaIds: ["capcharge", "capplate", "capenergy", "energydensity", "cseries", "cparallel", "cspherical"],
        method: [
            "Identifique o que fica constante: a tensão (bateria ligada) ou a carga (capacitor isolado).",
            "Calcule a capacitância pela geometria (C = κ · ε0 · A / d) ou pela associação.",
            "Use Q = C · V para achar a grandeza que falta.",
            "Em associações, reduza o circuito por partes até um único Ceq e depois volte distribuindo Q e V.",
            "Para energia, escolha a forma de U que usa as grandezas que você já tem."
        ],
        traps: [
            "Usar a regra dos resistores: em capacitores, PARALELO soma direto e SÉRIE soma os inversos.",
            "Achar que a capacitância muda quando muda a tensão aplicada.",
            "Não verificar se a bateria está ligada ou desligada antes de inserir o dielétrico.",
            "Esquecer o ½ na energia ou não elevar a tensão ao quadrado.",
            "Esquecer de converter µF para F (10⁻⁶) e mm para m (10⁻³)."
        ],
        checklist: [
            { q: "O que acontece com C se a distância entre as placas dobrar?", a: "C cai pela metade, pois C é inversamente proporcional a d." },
            { q: "Dois capacitores de 4 µF em série: quanto vale Ceq?", a: "2 µF. Em série, Ceq = C1 · C2 / (C1 + C2) = 16 / 8." },
            { q: "Com a bateria ligada, o que o dielétrico faz com a energia armazenada?", a: "Aumenta κ vezes, porque U = ½ · C · V² e V não muda." },
            { q: "Com o capacitor desligado da bateria, o que o dielétrico faz com a tensão?", a: "Diminui κ vezes: a carga é constante e V = Q / C." },
            { q: "Em dois capacitores em série, qual fica com a maior tensão?", a: "O de menor capacitância, porque a carga é igual e V = Q / C." }
        ]
    },

    circuits: {
        title: "Circuitos elétricos",
        icon: "ϟ",
        color: "blue",
        intro: "Estuda cargas em movimento em circuitos: corrente, resistência, como associar resistores e como a energia elétrica é transformada.",
        map: [
            { step: "Corrente", text: "Quantidade de carga que passa por segundo: I = ΔQ / Δt." },
            { step: "Resistência e Lei de Ohm", text: "Oposição à passagem de corrente: U = R · I." },
            { step: "Associações", text: "Série, paralelo e misto: reduzir o circuito a uma resistência equivalente." },
            { step: "Potência", text: "Energia transformada por segundo: P = U · I." },
            { step: "Kirchhoff e fonte real", text: "Conservação da carga nos nós e da energia nas malhas." }
        ],
        ideas: [
            {
                title: "Corrente não se gasta",
                text: "A corrente é o fluxo de cargas, que se conservam. Num fio sem ramificações, a corrente é a mesma em todos os pontos, antes e depois de cada resistor. O que os resistores consomem é energia, não corrente."
            },
            {
                title: "Lei de Ohm",
                text: "Num resistor ôhmico, a tensão é proporcional à corrente: U = R · I. A resistência depende do material e da forma do fio: R = ρ · L / A (mais comprido, mais resistência; mais grosso, menos)."
            },
            {
                title: "Série × paralelo",
                text: "Em SÉRIE há um só caminho: a corrente é igual em todos, as tensões se dividem e Req = R1 + R2 + … Em PARALELO há vários caminhos: a tensão é igual em todos, a corrente se divide e 1/Req = 1/R1 + 1/R2 + … O Req em paralelo é sempre menor que o menor resistor."
            },
            {
                title: "Potência e efeito Joule",
                text: "P = U · I = R · I² = U² / R. Em série (mesma corrente), o resistor MAIOR dissipa mais. Em paralelo (mesma tensão), o resistor MENOR dissipa mais. É por isso que um curto-circuito (R ≈ 0) é perigoso: a corrente fica enorme."
            },
            {
                title: "Leis de Kirchhoff",
                text: "Lei dos nós: a soma das correntes que chegam a um nó é igual à soma das que saem. Lei das malhas: percorrendo qualquer caminho fechado, a soma das tensões é zero. Servem para circuitos que não se reduzem a série e paralelo."
            }
        ],
        formulaIds: ["current", "ohm", "resistivity", "parallel", "power", "joule", "realbattery"],
        method: [
            "Identifique os trechos em série e em paralelo. Redesenhe o circuito se ajudar.",
            "Reduza por partes: resolva primeiro os paralelos internos, depois some as séries, até ter um único Req.",
            "Ache a corrente total: I = U / Req.",
            "Volte ao circuito original: em série, use a corrente para achar cada tensão; em paralelo, use a tensão para achar cada corrente.",
            "Confira: a soma das tensões em série deve dar a tensão da fonte, e a soma das correntes em paralelo deve dar a corrente total."
        ],
        traps: [
            "Somar resistências em paralelo como se estivessem em série.",
            "Achar que em paralelo a tensão se divide (quem se divide é a corrente).",
            "Usar P = R · I² com a corrente total para um resistor que está num ramo do paralelo.",
            "Esquecer a resistência interna da fonte real: a tensão nos terminais é U = ε − r · I.",
            "Errar a fórmula rápida de dois resistores em paralelo: é produto sobre soma (R1 · R2 / (R1 + R2)), não soma sobre produto."
        ],
        checklist: [
            { q: "Três resistores de 30 Ω em paralelo: quanto vale Req?", a: "10 Ω. Resistores iguais em paralelo: Req = R / n." },
            { q: "Uma lâmpada de 60 W ligada em 120 V: qual é a corrente?", a: "0,5 A, pois I = P / U." },
            { q: "Por que um curto-circuito pode causar incêndio?", a: "Com R quase zero, a corrente fica muito grande e a potência dissipada (R · I²) nos fios aquece tudo." },
            { q: "Em série, um resistor de 10 Ω e outro de 20 Ω: qual dissipa mais?", a: "O de 20 Ω. A corrente é a mesma e P = R · I²." },
            { q: "O que diz a lei dos nós de Kirchhoff?", a: "Tudo o que entra num nó sai: a soma das correntes que chegam é igual à soma das que saem (conservação da carga)." }
        ]
    },

    magnetism: {
        title: "Magnetismo",
        icon: "◎",
        color: "purple",
        intro: "Estuda o campo magnético, a força que ele exerce sobre cargas em movimento e correntes, e como correntes elétricas criam campos magnéticos.",
        map: [
            { step: "Campo magnético", text: "Criado por ímãs e por cargas em movimento (correntes)." },
            { step: "Força sobre carga", text: "F = |q| · v · B · sen θ: só age em cargas que se movem." },
            { step: "Movimento em campo", text: "Força perpendicular à velocidade: trajetória circular ou hélice." },
            { step: "Força sobre fios", text: "Um fio com corrente num campo sofre força: F = B · I · L · sen θ." },
            { step: "Fontes de campo", text: "Fio retilíneo, espira e solenoide criam campos com formas típicas." }
        ],
        ideas: [
            {
                title: "Só carga em movimento sente força magnética",
                text: "Uma carga parada não sente nada do campo magnético. Em movimento, a força vale F = |q| · v · B · sen θ, onde θ é o ângulo entre v e B. Com v paralela a B (θ = 0°), a força é nula; com v perpendicular (θ = 90°), é máxima."
            },
            {
                title: "Regra da mão direita (tapa)",
                text: "Mão aberta: polegar no sentido da velocidade, dedos no sentido do campo; a palma empurra no sentido da força para carga POSITIVA. Para carga negativa, a força sai das costas da mão. A força é sempre perpendicular a v e a B."
            },
            {
                title: "Força magnética não muda a rapidez",
                text: "Como a força é sempre perpendicular à velocidade, ela não realiza trabalho: muda só a direção. Com v perpendicular a B, a carga faz um círculo de raio r = m · v / (|q| · B). Com um ângulo qualquer, faz uma hélice."
            },
            {
                title: "Correntes criam campos",
                text: "Um fio retilíneo cria linhas de campo circulares ao seu redor (B = μ0 · I / (2π · d)). O sentido vem da outra regra da mão direita: polegar na corrente, dedos curvados mostram o campo. Um solenoide cria um campo uniforme no seu interior, como um ímã."
            },
            {
                title: "Fios paralelos",
                text: "Dois fios com correntes no MESMO sentido se atraem; em sentidos OPOSTOS, se repelem. Cada fio está no campo do outro e sofre a força F = B · I · L."
            }
        ],
        formulaIds: ["magforce", "radius", "wireforce", "wire", "loop", "solenoid", "parallelwires", "looptorque"],
        method: [
            "Identifique os vetores v (ou I) e B e o ângulo θ entre eles.",
            "Calcule o módulo da força com F = |q| · v · B · sen θ (ou F = B · I · L · sen θ para fios).",
            "Ache o sentido com a regra da mão direita e inverta se a carga for negativa.",
            "Se pedirem o movimento, use que a força magnética é a resultante centrípeta: |q| · v · B = m · v² / r.",
            "Para campos criados por correntes, escolha a fórmula da geometria certa: fio, espira ou solenoide."
        ],
        traps: [
            "Achar que a força magnética tem a direção do campo (ela é perpendicular a B).",
            "Esquecer de inverter o sentido da força para cargas negativas.",
            "Usar sen θ com θ medido em relação à direção errada (θ é o ângulo entre v e B).",
            "Achar que o campo magnético acelera a carga e aumenta a velocidade dela.",
            "Confundir as duas regras da mão direita: a do tapa (força) e a do polegar na corrente (campo criado pelo fio)."
        ],
        checklist: [
            { q: "Um próton se move paralelo ao campo magnético. Qual é a força sobre ele?", a: "Zero, porque sen 0° = 0." },
            { q: "Se a velocidade de uma carga em movimento circular dobrar, o que acontece com o raio?", a: "Dobra, porque r = m · v / (|q| · B)." },
            { q: "A força magnética realiza trabalho sobre uma carga?", a: "Não. Ela é perpendicular à velocidade, então só muda a direção do movimento." },
            { q: "Dois fios paralelos com correntes no mesmo sentido se atraem ou se repelem?", a: "Se atraem." },
            { q: "Como é o campo magnético dentro de um solenoide longo?", a: "Praticamente uniforme e paralelo ao eixo, com B = μ0 · (N / L) · I." }
        ]
    },

    induction: {
        title: "Indução eletromagnética",
        icon: "↝",
        color: "orange",
        intro: "Estuda como um campo magnético variável gera tensão e corrente elétrica: o princípio de geradores, transformadores e carregadores por indução.",
        map: [
            { step: "Fluxo magnético", text: "Quanto campo atravessa uma espira: Φ = B · A · cos θ." },
            { step: "Lei de Faraday", text: "Variação de fluxo gera FEM: ε = −N · ΔΦ / Δt." },
            { step: "Lei de Lenz", text: "A corrente induzida se opõe à variação que a criou." },
            { step: "Aplicações", text: "FEM de movimento, geradores e transformadores." },
            { step: "Indutância", text: "Bobinas resistem a mudanças de corrente e guardam energia." }
        ],
        ideas: [
            {
                title: "O que importa é a VARIAÇÃO do fluxo",
                text: "Um campo magnético constante, por mais forte que seja, não gera corrente. A FEM aparece quando o fluxo muda, e quanto mais rápido muda, maior a FEM. Ímã parado dentro da bobina: nada. Ímã se movendo: corrente."
            },
            {
                title: "Três jeitos de variar o fluxo",
                text: "Como Φ = B · A · cos θ, o fluxo muda se mudar o campo B (aproximar ou afastar um ímã), a área A (uma espira que se deforma ou uma barra deslizando) ou o ângulo θ (uma espira girando, como num gerador)."
            },
            {
                title: "Lei de Lenz: a natureza resiste à mudança",
                text: "O sentido da corrente induzida é tal que o campo que ela cria se opõe à VARIAÇÃO do fluxo. Se o fluxo aumenta, o campo induzido é contrário ao externo; se diminui, tem o mesmo sentido. Isso é a conservação da energia."
            },
            {
                title: "Geradores e transformadores",
                text: "Num gerador, uma bobina gira num campo e o fluxo varia senoidalmente, gerando corrente alternada (ε máx = N · B · A · ω). Num transformador, a corrente alternada no primário cria fluxo variável que induz tensão no secundário: U1 / U2 = N1 / N2."
            },
            {
                title: "Indutância",
                text: "Uma bobina se opõe a variações da sua própria corrente (autoindutância, ε = −L · ΔI / Δt) e guarda energia no campo magnético (U = ½ · L · I²). É a \"inércia\" dos circuitos elétricos."
            }
        ],
        formulaIds: ["flux", "faraday", "motional", "generator", "transformer", "selfinductance", "inductorenergy", "mutualinductance", "coupling"],
        method: [
            "Calcule o fluxo no início e no fim: Φ = B · A · cos θ (θ entre B e a NORMAL da espira).",
            "Ache a variação: ΔΦ = Φfinal − Φinicial.",
            "Aplique Faraday: |ε| = N · |ΔΦ| / Δt.",
            "Para o sentido, use Lenz: o campo induzido se opõe à variação; depois, a regra da mão direita dá o sentido da corrente.",
            "Se pedirem a corrente, use a Lei de Ohm: I = ε / R."
        ],
        traps: [
            "Achar que campo forte gera corrente (só a variação gera).",
            "Medir θ entre B e o PLANO da espira em vez de entre B e a NORMAL.",
            "Achar que o campo induzido é sempre oposto ao externo (ele é oposto à VARIAÇÃO).",
            "Esquecer de multiplicar pelo número de espiras N.",
            "Achar que o transformador funciona com corrente contínua (sem variação de fluxo, não há indução)."
        ],
        checklist: [
            { q: "Um ímã parado dentro de uma bobina gera corrente?", a: "Não. Sem variação de fluxo não há FEM induzida." },
            { q: "Qual é o fluxo quando B é paralelo ao plano da espira?", a: "Zero: θ = 90° entre B e a normal, e cos 90° = 0." },
            { q: "O que acontece com a FEM se a mesma variação de fluxo ocorrer na metade do tempo?", a: "Dobra, porque ε é proporcional a ΔΦ / Δt." },
            { q: "Um transformador tem 1000 espiras no primário e 50 no secundário. Ligado em 220 V, qual é a tensão de saída?", a: "11 V, pois U2 = U1 · N2 / N1." },
            { q: "Ao aproximar o polo norte de um ímã de uma espira, que polo a espira cria do lado do ímã?", a: "Um polo norte, que repele o ímã e se opõe à aproximação (Lei de Lenz)." }
        ]
    }
};

// Teste rápido no fim de cada resumo (múltipla escolha, corrigido na hora)
(() => {
    const quizzes = {
        electrostatics: [
            { q: "Se a distância entre duas cargas dobrar, a força elétrica entre elas", options: ["dobra.", "cai pela metade.", "fica 4 vezes maior.", "fica 4 vezes menor.", "não muda."], correct: 3, explanation: "F = k·|q1·q2| / d². Com d dobrado, d² fica 4 vezes maior e a força, 4 vezes menor." },
            { q: "As linhas de campo elétrico", options: ["saem das cargas negativas e chegam às positivas.", "saem das cargas positivas e chegam às negativas.", "são círculos fechados em volta das cargas.", "podem se cruzar.", "só existem dentro de condutores."], correct: 1, explanation: "Por convenção, as linhas saem das positivas e chegam às negativas. Elas nunca se cruzam, porque em cada ponto o campo tem uma só direção." },
            { q: "Dentro de um condutor em equilíbrio eletrostático, o campo elétrico é", options: ["nulo.", "máximo.", "igual ao da superfície.", "sempre apontado para o centro.", "igual ao campo da Terra."], correct: 0, explanation: "As cargas livres se reorganizam na superfície até o campo interno ser zero; é a blindagem eletrostática (gaiola de Faraday)." }
        ],
        capacitors: [
            { q: "Dobrando a distância entre as placas de um capacitor plano (mesma área, no vácuo), a capacitância", options: ["dobra.", "cai pela metade.", "fica 4 vezes maior.", "não muda.", "fica 4 vezes menor."], correct: 1, explanation: "C = ε0·A / d: C é inversamente proporcional a d." },
            { q: "Ao preencher o espaço entre as placas com um dielétrico de constante κ = 3, a capacitância", options: ["cai para um terço.", "não muda.", "triplica.", "fica 9 vezes maior.", "zera."], correct: 2, explanation: "O dielétrico multiplica a capacitância por κ: C' = κ·C = 3C." },
            { q: "Dois capacitores iguais, de capacitância C, ligados em série, equivalem a", options: ["2C", "C", "C/2", "C²", "4C"], correct: 2, explanation: "Em série, 1/Ceq = 1/C + 1/C = 2/C, então Ceq = C/2. (Em paralelo seria 2C.)" }
        ],
        circuits: [
            { q: "Numa casa, as lâmpadas estão em paralelo. Se uma queimar, as outras", options: ["apagam todas.", "continuam acesas, com o mesmo brilho.", "brilham mais forte.", "brilham mais fraco.", "piscam."], correct: 1, explanation: "Em paralelo cada lâmpada fica ligada direto à rede, com a mesma tensão. Uma queimada não interrompe as outras." },
            { q: "Um resistor de 10 Ω é percorrido por uma corrente de 2 A. A potência dissipada é", options: ["5 W", "12 W", "20 W", "40 W", "200 W"], correct: 3, explanation: "P = R·i² = 10 × 2² = 40 W." },
            { q: "Em uma associação de resistores em série, é igual para todos os resistores", options: ["a tensão.", "a potência.", "a corrente.", "a resistência.", "a energia dissipada."], correct: 2, explanation: "Em série só existe um caminho: a mesma corrente passa por todos. A tensão se divide entre eles." }
        ],
        magnetism: [
            { q: "Uma carga se move paralelamente às linhas de um campo magnético uniforme. A força magnética sobre ela", options: ["é máxima.", "é nula.", "aponta no sentido do campo.", "aponta contra o movimento.", "depende só da massa."], correct: 1, explanation: "F = |q|·v·B·sen θ e, com θ = 0°, sen θ = 0: não há força." },
            { q: "A força magnética sobre uma carga em movimento", options: ["aumenta a velocidade da carga.", "diminui a velocidade da carga.", "muda só a direção do movimento, sem realizar trabalho.", "é sempre paralela à velocidade.", "transforma a carga em ímã."], correct: 2, explanation: "A força é sempre perpendicular à velocidade: muda a direção (movimento circular), mas não muda o módulo da velocidade nem a energia cinética." },
            { q: "Se o campo magnético dobrar, o raio da trajetória circular de uma partícula", options: ["dobra.", "fica 4 vezes maior.", "cai pela metade.", "não muda.", "fica 4 vezes menor."], correct: 2, explanation: "r = m·v / (|q|·B): r é inversamente proporcional a B." }
        ],
        induction: [
            { q: "Um ímã forte fica parado dentro de uma bobina. A corrente induzida na bobina é", options: ["muito grande.", "alternada.", "nula, porque o fluxo não varia.", "contínua e constante.", "igual à do ímã."], correct: 2, explanation: "Pela Lei de Faraday, só há FEM induzida quando o fluxo magnético varia. Ímã parado, fluxo constante: nada é induzido." },
            { q: "A Lei de Lenz diz que a corrente induzida", options: ["tem sempre o sentido horário.", "cria um campo que se opõe à variação do fluxo que a produziu.", "reforça sempre o campo externo.", "não depende do fluxo.", "só aparece em fios de cobre."], correct: 1, explanation: "O campo da corrente induzida sempre se opõe à VARIAÇÃO do fluxo: contra o aumento, a favor quando o fluxo diminui." },
            { q: "Por que um transformador não funciona com corrente contínua constante?", options: ["Porque a corrente contínua é fraca demais.", "Porque corrente constante produz fluxo constante, e sem variação de fluxo não há indução.", "Porque o núcleo de ferro derrete.", "Porque só funciona com pilhas.", "Funciona normalmente."], correct: 1, explanation: "O transformador depende da indução: o fluxo no núcleo precisa variar, o que só acontece com corrente variável (alternada)." }
        ]
    };
    for (const [key, quiz] of Object.entries(quizzes)) {
        if (window.PhysicsLabSummaries[key]) window.PhysicsLabSummaries[key].quiz = quiz;
    }
})();
