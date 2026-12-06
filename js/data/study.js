// Conteúdos de apoio ao estudo (páginas "Apoio ao estudo", "Flashcards" e
// "Física no dia a dia"). A lógica das telas fica em js/features/study.js.
window.PhysicsLabStudy = {

    // ------------------------------------------------------------------
    // Como resolver questões de física
    // ------------------------------------------------------------------
    method: {
        steps: [
            { title: "Entenda a situação", text: "Leia o enunciado inteiro antes de fazer qualquer conta. O que está acontecendo? O que a questão pede exatamente?" },
            { title: "Separe os dados", text: "Liste cada valor com o seu símbolo e a sua unidade (v₀ = 72 km/h, t = 4 s…) e escreva qual é a incógnita. Dados \"escondidos\" também contam: \"parte do repouso\" significa v₀ = 0." },
            { title: "Converta para o SI", text: "Antes de usar qualquer fórmula, passe tudo para metro, quilograma, segundo, ampère… km/h ÷ 3,6 = m/s; cm ÷ 100 = m; min × 60 = s; mA ÷ 1000 = A." },
            { title: "Faça um desenho", text: "Um esboço simples (trajetória, forças, circuito, raios de luz) mostra sentidos e sinais e evita a maior parte dos erros." },
            { title: "Escolha a lei e isole a incógnita", text: "Procure a lei que liga os dados à incógnita. Isole a letra que você quer ANTES de colocar os números: fica mais fácil e você erra menos." },
            { title: "Calcule e confira", text: "Substitua, calcule e confira: a unidade final está certa? O valor faz sentido (um carro a 3 000 km/h não faz)? Respondeu o que foi pedido?" }
        ],
        example: {
            statement: "Um carro a 72 km/h freia e para em 4 s. Qual é a aceleração média do carro?",
            steps: [
                "Situação: o carro diminui a velocidade até parar. Pede-se a aceleração.",
                "Dados: v₀ = 72 km/h, v = 0 (para), t = 4 s. Incógnita: a.",
                "SI: 72 km/h ÷ 3,6 = 20 m/s.",
                "Desenho: seta da velocidade para a frente; a aceleração aponta para trás (o carro freia).",
                "Lei: v = v₀ + a·t → a = (v − v₀) / t.",
                "Conta: a = (0 − 20) / 4 = −5 m/s². O sinal negativo indica freada; 5 m/s² é um valor razoável para um carro."
            ]
        }
    },

    // ------------------------------------------------------------------
    // Matemática básica para física (cada tópico termina com um exercício)
    // ------------------------------------------------------------------
    math: [
        {
            title: "Notação científica",
            why: "Física usa números muito grandes (distância até o Sol) e muito pequenos (carga do elétron).",
            rules: [
                "Forma: um número entre 1 e 10 vezes uma potência de 10. Ex.: 0,00052 = 5,2 × 10⁻⁴ e 340 000 = 3,4 × 10⁵.",
                "Vírgula para a esquerda → expoente aumenta; vírgula para a direita → expoente diminui.",
                "Multiplicar: multiplique os números e SOME os expoentes. (2 × 10³) · (3 × 10⁴) = 6 × 10⁷.",
                "Dividir: divida os números e SUBTRAIA os expoentes. (8 × 10⁶) / (2 × 10²) = 4 × 10⁴."
            ],
            practice: {
                q: "Quanto vale (3 × 10⁸) · (2 × 10⁻³)?",
                options: ["6 × 10⁵", "6 × 10¹¹", "5 × 10⁵", "6 × 10⁻²⁴", "1,5 × 10¹¹"],
                correct: 0,
                explanation: "Multiplica 3 · 2 = 6 e soma os expoentes: 8 + (−3) = 5. Resultado: 6 × 10⁵."
            }
        },
        {
            title: "Isolar uma variável",
            why: "Quase toda questão pede uma grandeza que não está \"sozinha\" na fórmula.",
            rules: [
                "O que está multiplicando de um lado passa dividindo para o outro (e vice-versa).",
                "O que está somando passa subtraindo (e vice-versa).",
                "Quadrado vira raiz: v² = 2·g·h → v = √(2·g·h).",
                "Isole a letra antes de colocar os números. Ex.: U = R · i → i = U / R."
            ],
            practice: {
                q: "Na fórmula P = U² / R, como fica R isolado?",
                options: ["R = P / U²", "R = U² · P", "R = U² / P", "R = √(P · U)", "R = P · U"],
                correct: 2,
                explanation: "R está dividindo: passa multiplicando para o outro lado (P · R = U²) e depois P passa dividindo: R = U² / P."
            }
        },
        {
            title: "Proporção e regra de três",
            why: "Muitas questões perguntam \"o que acontece se dobrar…\" sem pedir conta completa.",
            rules: [
                "Diretamente proporcional: um dobra, o outro dobra (P = U · i: dobrando i, P dobra).",
                "Inversamente proporcional: um dobra, o outro cai pela metade (B = μ0·I / (2π·d): dobrando d, B cai pela metade).",
                "Com quadrado: se y ∝ x², dobrar x multiplica y por 4. Se y ∝ 1/x², dobrar x divide y por 4.",
                "Regra de três direta: 60 km em 1 h → em 2,5 h são 60 × 2,5 = 150 km."
            ],
            practice: {
                q: "Na Lei de Coulomb, F = k·|q1·q2| / d². Se a distância entre as cargas triplicar, a força fica",
                options: ["3 vezes maior.", "3 vezes menor.", "9 vezes maior.", "9 vezes menor.", "igual."],
                correct: 3,
                explanation: "F é inversamente proporcional a d². Triplicar d multiplica d² por 9, então F fica 9 vezes menor."
            }
        },
        {
            title: "Trigonometria no triângulo retângulo",
            why: "Para decompor forças e velocidades inclinadas em componentes.",
            rules: [
                "sen θ = cateto oposto / hipotenusa; cos θ = cateto adjacente / hipotenusa; tg θ = oposto / adjacente.",
                "Valores de prova: sen 30° = cos 60° = 0,5; sen 60° = cos 30° ≈ 0,87; sen 45° = cos 45° ≈ 0,71.",
                "Componentes de um vetor F inclinado de θ com a horizontal: Fx = F·cos θ e Fy = F·sen θ.",
                "Pitágoras: hipotenusa² = cateto² + cateto²."
            ],
            practice: {
                q: "Uma força de 100 N puxa um caixote fazendo 60° com o chão. A componente horizontal da força vale",
                options: ["100 N", "87 N", "71 N", "50 N", "0 N"],
                correct: 3,
                explanation: "Fx = F·cos 60° = 100 × 0,5 = 50 N."
            }
        },
        {
            title: "Conversão de unidades",
            why: "Misturar unidades é o erro mais comum em prova.",
            rules: [
                "km/h → m/s: divida por 3,6. m/s → km/h: multiplique por 3,6.",
                "Comprimento: 1 cm = 10⁻² m; 1 mm = 10⁻³ m. Área: 1 cm² = 10⁻⁴ m². Volume: 1 L = 10⁻³ m³ = 1 000 cm³.",
                "Tempo: 1 h = 60 min = 3 600 s.",
                "Energia elétrica: 1 kWh = 1 000 W × 3 600 s = 3,6 × 10⁶ J."
            ],
            practice: {
                q: "Uma velocidade de 108 km/h equivale a",
                options: ["10 m/s", "30 m/s", "36 m/s", "300 m/s", "388,8 m/s"],
                correct: 1,
                explanation: "Para passar de km/h para m/s, divida por 3,6: 108 ÷ 3,6 = 30 m/s."
            }
        },
        {
            title: "Vetores",
            why: "Força, velocidade, aceleração e campo têm direção e sentido, não só valor.",
            rules: [
                "Mesma direção e mesmo sentido: some os módulos. Sentidos opostos: subtraia.",
                "Perpendiculares: use Pitágoras. 3 N e 4 N perpendiculares dão resultante de 5 N.",
                "O sinal (+ ou −) indica o sentido em relação ao eixo escolhido."
            ],
            practice: {
                q: "Duas forças de 6 N e 8 N atuam num mesmo ponto, perpendiculares entre si. A resultante vale",
                options: ["2 N", "7 N", "10 N", "14 N", "48 N"],
                correct: 2,
                explanation: "Perpendiculares: R = √(6² + 8²) = √100 = 10 N."
            }
        }
    ],

    // ------------------------------------------------------------------
    // Treino de leitura de gráficos (pontos ligados por retas)
    // ------------------------------------------------------------------
    graphs: [
        {
            title: "Velocidade × tempo: inclinação",
            concept: "Num gráfico v × t, a inclinação da reta é a aceleração.",
            x: { label: "t (s)", max: 10 }, y: { label: "v (m/s)", max: 25 },
            points: [[0, 0], [4, 20], [10, 20]],
            q: "Qual é a aceleração do móvel nos primeiros 4 s?",
            options: ["0 m/s²", "4 m/s²", "5 m/s²", "20 m/s²", "80 m/s²"],
            correct: 2,
            explanation: "a = Δv / Δt = (20 − 0) / (4 − 0) = 5 m/s². De 4 s a 10 s a reta é horizontal: aceleração zero (velocidade constante)."
        },
        {
            title: "Velocidade × tempo: área",
            concept: "Num gráfico v × t, a área sob a curva é o deslocamento.",
            x: { label: "t (s)", max: 10 }, y: { label: "v (m/s)", max: 25 },
            points: [[0, 0], [4, 20], [10, 20]],
            fillArea: true,
            q: "Qual foi o deslocamento total de 0 a 10 s?",
            options: ["40 m", "120 m", "160 m", "200 m", "20 m"],
            correct: 2,
            explanation: "Área do triângulo (0 a 4 s): 4 × 20 / 2 = 40 m. Área do retângulo (4 a 10 s): 6 × 20 = 120 m. Total: 160 m."
        },
        {
            title: "Posição × tempo",
            concept: "Num gráfico s × t, a inclinação é a velocidade; onde a reta começa é a posição inicial.",
            x: { label: "t (s)", max: 5 }, y: { label: "s (m)", max: 60 },
            points: [[0, 10], [5, 60]],
            q: "Qual é a velocidade do móvel?",
            options: ["2 m/s", "10 m/s", "12 m/s", "50 m/s", "60 m/s"],
            correct: 1,
            explanation: "v = Δs / Δt = (60 − 10) / (5 − 0) = 10 m/s. Cuidado: 60/5 = 12 m/s está errado, porque o móvel começou em s = 10 m."
        },
        {
            title: "Movimento retardado",
            concept: "Reta descendo num gráfico v × t: a velocidade diminui, a aceleração é negativa.",
            x: { label: "t (s)", max: 6 }, y: { label: "v (m/s)", max: 30 },
            points: [[0, 30], [6, 0]],
            q: "O que o gráfico mostra?",
            options: [
                "Um corpo parado.",
                "Um corpo acelerando a 5 m/s².",
                "Um corpo freando com aceleração de −5 m/s², até parar em 6 s.",
                "Um corpo voltando para trás a partir de t = 0.",
                "Um corpo com velocidade constante de 30 m/s."
            ],
            correct: 2,
            explanation: "A velocidade cai de 30 m/s para 0 em 6 s: a = (0 − 30) / 6 = −5 m/s². A velocidade continua positiva (o corpo anda para a frente), só que cada vez mais devagar."
        },
        {
            title: "Tensão × corrente (resistor ôhmico)",
            concept: "Reta passando pela origem num gráfico U × i: a inclinação é a resistência.",
            x: { label: "i (A)", max: 2 }, y: { label: "U (V)", max: 25 },
            points: [[0, 0], [2, 20]],
            q: "Qual é a resistência do resistor?",
            options: ["0,1 Ω", "2 Ω", "10 Ω", "20 Ω", "40 Ω"],
            correct: 2,
            explanation: "R = U / i = 20 / 2 = 10 Ω. Como o gráfico é uma reta pela origem, a resistência é constante (resistor ôhmico)."
        },
        {
            title: "Força × deformação (mola)",
            concept: "Num gráfico F × x de uma mola, a inclinação é a constante elástica k e a área é a energia armazenada.",
            x: { label: "x (m)", max: 0.2 }, y: { label: "F (N)", max: 50 },
            points: [[0, 0], [0.2, 40]],
            fillArea: true,
            q: "Qual é a energia armazenada na mola quando ela está deformada 0,2 m?",
            options: ["0,4 J", "4 J", "8 J", "40 J", "200 J"],
            correct: 1,
            explanation: "A energia é a área do triângulo: 0,2 × 40 / 2 = 4 J. (A constante da mola é k = 40 / 0,2 = 200 N/m.)"
        },
        {
            title: "Temperatura × tempo (aquecendo gelo)",
            concept: "Trecho horizontal num gráfico de aquecimento: o corpo recebe calor, mas a temperatura não muda, porque está mudando de fase.",
            x: { label: "t (min)", max: 14 }, y: { label: "T (°C)", min: -20, max: 110 },
            points: [[0, -20], [2, 0], [6, 0], [10, 100], [14, 100]],
            q: "O que acontece entre 2 e 6 minutos?",
            options: [
                "O gelo esquenta de −20 °C a 0 °C.",
                "O gelo derrete (fusão) a 0 °C, recebendo calor sem mudar de temperatura.",
                "O aquecedor foi desligado.",
                "A água ferve.",
                "A água esfria."
            ],
            correct: 1,
            explanation: "No patamar a 0 °C o calor recebido é usado para derreter o gelo (calor latente). O patamar a 100 °C, de 10 a 14 min, é a ebulição."
        }
    ],

    // ------------------------------------------------------------------
    // Glossário: palavras com um sentido no dia a dia e outro na física
    // ------------------------------------------------------------------
    glossary: [
        { term: "Trabalho", everyday: "Qualquer esforço ou emprego.", physics: "Energia transferida por uma força ao longo de um deslocamento: W = F·d·cos θ. Segurar uma mala parada cansa, mas não realiza trabalho (não há deslocamento)." },
        { term: "Potência", everyday: "Força, poder (\"um carro potente\").", physics: "Rapidez com que a energia é transferida: P = E / Δt, em watts. Um chuveiro de 5 500 W gasta 5 500 J a cada segundo." },
        { term: "Energia", everyday: "Disposição, ânimo.", physics: "Capacidade de realizar trabalho, medida em joules. Não se cria nem se destrói: só muda de forma." },
        { term: "Força", everyday: "Força física de uma pessoa, poder.", physics: "Interação que muda o estado de movimento ou deforma um corpo, em newtons. Um corpo não \"tem\" força; ele aplica ou recebe forças." },
        { term: "Peso", everyday: "O número da balança, em kg.", physics: "Força da gravidade sobre o corpo: P = m·g, em newtons. A balança mostra a massa (kg). Na Lua o peso muda, a massa não." },
        { term: "Calor", everyday: "Sensação de tempo quente (\"está calor\").", physics: "Energia que passa de um corpo mais quente para um mais frio. Corpo não \"tem\" calor: tem energia térmica e temperatura." },
        { term: "Temperatura", everyday: "Quão quente ou frio algo parece.", physics: "Medida da agitação média das partículas. Dois corpos em contato chegam à mesma temperatura (equilíbrio térmico), mesmo que um pareça mais frio ao toque." },
        { term: "Frio", everyday: "Algo que \"entra\" pela janela.", physics: "Não existe \"transferência de frio\". Sentimos frio quando perdemos calor rapidamente para o ambiente." },
        { term: "Velocidade", everyday: "Rapidez.", physics: "Grandeza vetorial: tem valor, direção e sentido. Um carro fazendo uma curva a 60 km/h constantes está mudando de velocidade (a direção muda)." },
        { term: "Aceleração", everyday: "Ir mais rápido.", physics: "Qualquer variação da velocidade: aumentar, diminuir (freada) ou mudar de direção. Frear também é acelerar (aceleração negativa)." },
        { term: "Impulso", everyday: "Vontade repentina, empurrão.", physics: "Força × tempo de atuação (I = F·Δt), igual à variação da quantidade de movimento." },
        { term: "Pressão", everyday: "Cobrança, estresse.", physics: "Força dividida pela área: p = F / A. Faca afiada corta melhor porque a mesma força fica concentrada numa área menor." },
        { term: "Corrente elétrica", everyday: "\"Pegar corrente\", eletricidade em geral.", physics: "Quantidade de carga que passa por segundo num condutor: i = Q / Δt, em ampères." },
        { term: "Voltagem (tensão)", everyday: "\"A voltagem da tomada\".", physics: "Diferença de potencial entre dois pontos (U, em volts): energia por unidade de carga. É o \"empurrão\" que faz a corrente circular." },
        { term: "Gravidade zero", everyday: "Astronautas \"sem gravidade\" no espaço.", physics: "Na órbita da Estação Espacial a gravidade ainda é cerca de 90% da da superfície. Os astronautas flutuam porque estão em queda livre, junto com a estação." },
        { term: "Inércia", everyday: "Preguiça, falta de ação.", physics: "Tendência de um corpo manter seu estado de movimento (parado ou em movimento retilíneo uniforme). Quanto maior a massa, maior a inércia." }
    ],

    // ------------------------------------------------------------------
    // Física no dia a dia: fenômenos e experimentos caseiros
    // ------------------------------------------------------------------
    everyday: [
        { kind: "phenomenon", area: "Óptica", title: "Por que o céu é azul?", text: "A luz do Sol tem todas as cores. Ao atravessar o ar, a luz azul (de comprimento de onda menor) é espalhada pelas moléculas de gás muito mais do que a vermelha. Essa luz azul espalhada chega aos nossos olhos de todas as direções do céu. No pôr do sol, a luz atravessa muito mais ar: o azul se espalha pelo caminho e sobram o laranja e o vermelho." },
        { kind: "phenomenon", area: "Óptica", title: "Como se forma o arco-íris?", text: "Cada gota de chuva funciona como um pequeno prisma: a luz do Sol refrata ao entrar, reflete no fundo da gota e refrata de novo ao sair. Cada cor desvia um pouco diferente (dispersão), e as cores se separam. Por isso o arco-íris aparece com o Sol às suas costas." },
        { kind: "phenomenon", area: "Termologia", title: "Por que sentimos frio ao sair da piscina?", text: "A água no corpo evapora, e evaporar precisa de energia. Essa energia (calor latente) sai da pele, que esfria. Com vento a evaporação é mais rápida, e o frio é maior. O suor funciona do mesmo jeito para resfriar o corpo." },
        { kind: "phenomenon", area: "Termologia", title: "Como a garrafa térmica conserva a temperatura?", text: "Ela dificulta as três formas de troca de calor: o vácuo entre as paredes duplas impede a condução e a convecção, e as paredes espelhadas refletem a radiação térmica. A tampa evita a evaporação." },
        { kind: "phenomenon", area: "Termologia", title: "Por que a parte de trás da geladeira é quente?", text: "A geladeira não produz frio: ela retira calor de dentro e joga para fora, gastando energia elétrica no compressor. Esse calor sai pela grade traseira (o condensador). Por isso ela precisa de espaço atrás para ventilar." },
        { kind: "phenomenon", area: "Eletricidade", title: "Por que às vezes levamos choque ao fechar a porta do carro?", text: "Ao sair do carro, o atrito da roupa com o banco separa cargas e o corpo fica eletrizado. Ao tocar no metal da porta, as cargas escoam de uma vez numa pequena faísca. Acontece mais em dias secos, porque o ar úmido ajuda a descarregar o corpo aos poucos." },
        { kind: "phenomenon", area: "Ondas", title: "Por que ouvimos o som atrás de uma parede, mas não vemos a luz?", text: "Ondas contornam obstáculos (difração) quando têm comprimento de onda parecido com o tamanho do obstáculo. O som tem comprimento de onda de centímetros a metros e contorna portas e paredes; a luz tem comprimento de onda de menos de um milésimo de milímetro e quase não contorna." },
        { kind: "phenomenon", area: "Mecânica", title: "Por que a faca afiada corta melhor?", text: "Pressão é força dividida pela área (p = F / A). O fio afiado tem área de contato muito pequena, então a mesma força da mão produz uma pressão enorme no alimento. Pelo mesmo motivo, o salto fino afunda na grama e o tênis não." },
        {
            kind: "experiment", area: "Eletrostática", title: "Pente que atrai papel",
            materials: ["Um pente de plástico (ou caneta)", "Papel picado em pedacinhos", "Cabelo seco ou um pano de lã"],
            steps: ["Passe o pente várias vezes no cabelo seco.", "Aproxime o pente dos papeizinhos, sem encostar.", "Tente também aproximar o pente de um filete fino de água da torneira."],
            explanation: "O atrito transfere elétrons e o pente fica eletrizado. Ele polariza o papel (as cargas do papel se reorganizam) e o atrai. O filete de água também é desviado, porque as moléculas de água são polares."
        },
        {
            kind: "experiment", area: "Magnetismo", title: "Bússola caseira",
            materials: ["Uma agulha de costura", "Um ímã (pode ser de geladeira)", "Uma rodela de rolha ou tampa de garrafa", "Um prato com água"],
            steps: ["Esfregue a agulha no ímã umas 30 vezes, sempre no mesmo sentido.", "Coloque a agulha deitada sobre a rolha.", "Ponha a rolha para boiar no prato com água, longe de objetos de metal."],
            explanation: "A agulha fica imantada e se comporta como um pequeno ímã. Livre para girar, ela se alinha com o campo magnético da Terra, apontando aproximadamente para o norte geográfico."
        },
        {
            kind: "experiment", area: "Hidrostática", title: "O ovo que flutua",
            materials: ["Um copo alto com água", "Um ovo cru", "Sal de cozinha e uma colher"],
            steps: ["Coloque o ovo na água pura: ele afunda.", "Retire o ovo e dissolva várias colheres de sal na água.", "Coloque o ovo de novo e observe."],
            explanation: "O sal aumenta a densidade da água. O empuxo (peso do líquido deslocado) fica maior que o peso do ovo, e ele flutua. É por isso que é mais fácil boiar no mar do que na piscina."
        },
        {
            kind: "experiment", area: "Óptica", title: "A moeda que aparece",
            materials: ["Uma caneca opaca", "Uma moeda", "Água"],
            steps: ["Coloque a moeda no fundo da caneca.", "Afaste a cabeça até a borda esconder a moeda, e fique parado.", "Peça para alguém encher a caneca de água devagar."],
            explanation: "A luz que vem da moeda refrata ao sair da água para o ar e muda de direção. Os raios desviados passam por cima da borda e chegam ao seu olho: a moeda \"aparece\" num lugar um pouco acima de onde está."
        },
        {
            kind: "experiment", area: "Ondas e oscilações", title: "Pêndulo de barbante",
            materials: ["Um barbante", "Um objeto pequeno e pesado (chaveiro, porca)", "Cronômetro do celular"],
            steps: ["Amarre o objeto no barbante e prenda a outra ponta.", "Solte de uma pequena inclinação e cronometre 10 oscilações completas.", "Repita com o barbante 4 vezes mais curto e depois com um objeto mais pesado."],
            explanation: "Para pequenas oscilações, o período depende só do comprimento e da gravidade: T = 2π√(L/g). Com um barbante 4 vezes mais curto o período cai pela metade; trocar o objeto quase não muda nada."
        },
        {
            kind: "experiment", area: "Eletromagnetismo", title: "Eletroímã com prego",
            materials: ["Um prego grande de ferro", "Fio de cobre esmaltado ou fio fino encapado (1 a 2 m)", "Uma pilha comum de 1,5 V", "Clipes de papel"],
            steps: ["Enrole o fio no prego, dando muitas voltas bem juntas.", "Raspe o esmalte das pontas do fio e encoste-as nos polos da pilha por poucos segundos.", "Aproxime o prego dos clipes. Depois desconecte a pilha."],
            explanation: "A corrente nas voltas do fio cria um campo magnético (é um solenoide), e o ferro do prego concentra esse campo: o prego vira um ímã enquanto há corrente. Mais voltas, mais campo.",
            safety: "Use SOMENTE pilha comum e por poucos segundos (o fio esquenta). Nunca ligue na tomada."
        }
    ],

    // ------------------------------------------------------------------
    // Mapa de conexões entre assuntos (cada assunto lista do que depende)
    // ------------------------------------------------------------------
    connections: {
        levels: [
            { title: "Base", ids: ["math", "vectors", "units"] },
            { title: "Mecânica", ids: ["kinematics", "newton", "energy", "momentum", "hydro"] },
            { title: "Calor e ondas", ids: ["thermo", "oscillations", "waves", "optics"] },
            { title: "Eletricidade", ids: ["charges", "efield", "potential", "capacitors", "circuits"] },
            { title: "Eletromagnetismo", ids: ["magnetism", "induction", "emwaves"] }
        ],
        topics: {
            math: { name: "Matemática básica", needs: [] },
            vectors: { name: "Vetores", needs: ["math"] },
            units: { name: "Unidades e SI", needs: ["math"] },
            kinematics: { name: "Cinemática", needs: ["vectors", "units"] },
            newton: { name: "Leis de Newton", needs: ["kinematics", "vectors"] },
            energy: { name: "Trabalho e energia", needs: ["newton"] },
            momentum: { name: "Quantidade de movimento", needs: ["newton"] },
            hydro: { name: "Hidrostática", needs: ["newton"] },
            thermo: { name: "Termologia e calor", needs: ["energy"] },
            oscillations: { name: "Oscilações (MHS)", needs: ["energy", "kinematics"] },
            waves: { name: "Ondas e som", needs: ["oscillations"] },
            optics: { name: "Óptica", needs: ["waves"] },
            charges: { name: "Cargas e Lei de Coulomb", needs: ["newton", "vectors"], page: "electrostatics" },
            efield: { name: "Campo elétrico", needs: ["charges"], page: "electrostatics" },
            potential: { name: "Potencial elétrico", needs: ["efield", "energy"], page: "electrostatics" },
            capacitors: { name: "Capacitores", needs: ["potential"], page: "capacitors" },
            circuits: { name: "Corrente e circuitos", needs: ["potential"], page: "circuits" },
            magnetism: { name: "Magnetismo", needs: ["circuits", "newton"], page: "magnetism" },
            induction: { name: "Indução eletromagnética", needs: ["magnetism", "energy"] },
            emwaves: { name: "Ondas eletromagnéticas", needs: ["induction", "waves"] }
        }
    },

    // ------------------------------------------------------------------
    // Flashcards conceituais (além das perguntas dos resumos de Física III)
    // ------------------------------------------------------------------
    flashcards: [
        { area: "Mecânica", q: "Qual a diferença entre massa e peso?", a: "Massa é a quantidade de matéria (kg) e não muda de lugar para lugar. Peso é a força da gravidade sobre o corpo, P = m·g (N), e muda com a gravidade." },
        { area: "Mecânica", q: "O que diz a 1ª Lei de Newton (inércia)?", a: "Sem força resultante, um corpo parado continua parado e um corpo em movimento continua em linha reta com velocidade constante." },
        { area: "Mecânica", q: "O que diz a 2ª Lei de Newton?", a: "A força resultante é igual à massa vezes a aceleração: F = m·a. Mais força, mais aceleração; mais massa, menos aceleração." },
        { area: "Mecânica", q: "Ação e reação se anulam?", a: "Não. São forças iguais e opostas, mas atuam em corpos DIFERENTES, por isso não se cancelam." },
        { area: "Mecânica", q: "Um corpo em queda livre cai mais rápido se for mais pesado?", a: "Não. Sem resistência do ar, todos os corpos caem com a mesma aceleração g, independentemente da massa." },
        { area: "Mecânica", q: "Quando a energia mecânica se conserva?", a: "Quando só forças conservativas (peso, força elástica) realizam trabalho, ou seja, sem atrito nem resistência do ar." },
        { area: "Mecânica", q: "O que é quantidade de movimento?", a: "q = m·v, um vetor. Num sistema isolado (como numa colisão), a quantidade de movimento total se conserva." },
        { area: "Mecânica", q: "O que diz o Princípio de Arquimedes?", a: "Um corpo mergulhado num fluido recebe um empuxo para cima igual ao peso do fluido que ele desloca." },
        { area: "Termologia", q: "Qual a diferença entre calor e temperatura?", a: "Temperatura mede a agitação das partículas. Calor é a energia que passa de um corpo mais quente para um mais frio." },
        { area: "Termologia", q: "Quais são as três formas de propagação do calor?", a: "Condução (contato, principalmente em sólidos), convecção (movimento de fluidos) e radiação (ondas eletromagnéticas, funciona até no vácuo)." },
        { area: "Termologia", q: "Por que a temperatura fica constante durante uma mudança de fase?", a: "O calor recebido é usado para mudar o estado (calor latente), e não para aumentar a agitação das partículas." },
        { area: "Termologia", q: "O que diz a 1ª Lei da Termodinâmica?", a: "Q = τ + ΔU: o calor recebido por um gás vira trabalho realizado e/ou aumento da energia interna." },
        { area: "Ondas", q: "Qual a equação fundamental das ondas?", a: "v = λ·f: velocidade = comprimento de onda × frequência." },
        { area: "Ondas", q: "O som se propaga no vácuo?", a: "Não. O som é uma onda mecânica e precisa de um meio (ar, água, sólido). A luz, que é eletromagnética, se propaga no vácuo." },
        { area: "Ondas", q: "O que muda quando uma onda passa de um meio para outro (refração)?", a: "Mudam a velocidade e o comprimento de onda. A frequência continua a mesma, porque é definida pela fonte." },
        { area: "Ondas", q: "O que é o efeito Doppler?", a: "A mudança na frequência percebida quando fonte e observador se aproximam (som mais agudo) ou se afastam (som mais grave)." },
        { area: "Óptica", q: "Qual a diferença entre reflexão e refração?", a: "Na reflexão a luz volta para o mesmo meio. Na refração ela passa para outro meio, mudando de velocidade e, se chegar inclinada, de direção." },
        { area: "Óptica", q: "Que lente corrige a miopia? E a hipermetropia?", a: "Miopia: lente divergente. Hipermetropia: lente convergente." },
        { area: "Óptica", q: "Por que um objeto parece vermelho?", a: "Porque reflete principalmente a luz vermelha e absorve as outras cores da luz que o ilumina." },
        { area: "Eletricidade", q: "Qual a diferença entre condutor e isolante?", a: "No condutor (metais) há cargas livres que se movem com facilidade. No isolante (borracha, plástico) as cargas quase não se movem." },
        { area: "Eletricidade", q: "Associação em série × paralelo: o que é igual em cada uma?", a: "Em série, a corrente é a mesma em todos os elementos. Em paralelo, a tensão é a mesma em todos." },
        { area: "Eletricidade", q: "Como calcular o consumo de energia de um aparelho?", a: "E = P·Δt. Com P em kW e Δt em horas, o resultado sai em kWh, a unidade da conta de luz." },
        { area: "Eletromagnetismo", q: "O que a experiência de Ørsted mostrou?", a: "Que corrente elétrica cria campo magnético: uma bússola perto de um fio com corrente se desvia." },
        { area: "Eletromagnetismo", q: "O que é necessário para induzir corrente numa espira?", a: "Que o fluxo magnético através dela VARIE (Lei de Faraday). Ímã parado dentro da espira não induz nada." },
        { area: "Física moderna", q: "O que é um fóton?", a: "Um \"pacote\" de energia da luz. Sua energia é E = h·f: quanto maior a frequência, mais energia." },
        { area: "Física moderna", q: "O que o efeito fotoelétrico mostrou?", a: "Que a luz arranca elétrons de um metal só se a sua frequência for alta o bastante, não importa a intensidade. Isso mostrou que a luz se comporta como partícula (fótons)." }
    ]
};
