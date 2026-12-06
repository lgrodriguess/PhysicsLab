// Simulados no estilo ENEM. As questões são AUTORAIS (escritas para o PhysicsLab),
// no formato da prova: contexto do dia a dia, 5 alternativas e resolução comentada.
// Não são questões reais do ENEM; as provas oficiais ficam no link do INEP (officialUrl).
//
// correct: índice da alternativa certa (0 = A ... 4 = E). Use g = 10 m/s².
window.PhysicsLabEnem = {
    officialUrl: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos",
    minutesPerQuestion: 3,
    simulados: [
        {
            id: "s1",
            title: "Simulado 1",
            theme: "Movimento, forças e energia",
            questions: [
                {
                    topic: "Cinemática",
                    statement: "Um ônibus faz uma viagem de 180 km. Os primeiros 90 km são percorridos a 90 km/h, mas, por causa de obras na pista, os 90 km restantes são feitos a 60 km/h. Qual foi a velocidade média do ônibus na viagem toda?",
                    options: ["65 km/h", "70 km/h", "72 km/h", "75 km/h", "80 km/h"],
                    correct: 2,
                    explanation: "Tempo no 1º trecho: 90/90 = 1 h. No 2º: 90/60 = 1,5 h. Velocidade média = distância total / tempo total = 180/2,5 = 72 km/h. Não é a média simples (75 km/h), porque o ônibus passa mais tempo no trecho lento."
                },
                {
                    topic: "Cinemática",
                    statement: "Em campanhas de trânsito, explica-se que a distância de frenagem cresce muito com a velocidade. Um carro a 40 km/h consegue parar em 8 m. Com a mesma desaceleração, a distância de frenagem a 80 km/h será de",
                    options: ["8 m.", "16 m.", "24 m.", "32 m.", "64 m."],
                    correct: 3,
                    explanation: "Pela equação de Torricelli, 0 = v² − 2ad, então d = v²/(2a): a distância é proporcional ao quadrado da velocidade. Dobrar a velocidade multiplica a distância por 4: 4 × 8 = 32 m."
                },
                {
                    topic: "Leis de Newton",
                    statement: "Em uma freada brusca, um passageiro sem cinto de segurança é projetado para a frente do veículo. Esse fenômeno ocorre porque o passageiro",
                    options: [
                        "tende a manter a velocidade que tinha, por inércia.",
                        "é empurrado para a frente por uma força exercida pelo banco.",
                        "sofre a ação de uma força de atração do para-brisa.",
                        "recebe a força de reação ao atrito dos pneus com o chão.",
                        "fica mais pesado durante a freada."
                    ],
                    correct: 0,
                    explanation: "Primeira Lei de Newton (inércia): sem uma força que o segure, como a do cinto, o corpo continua se movendo com a velocidade que tinha, enquanto o carro desacelera. Não existe força empurrando o passageiro para a frente."
                },
                {
                    topic: "Massa e peso",
                    statement: "Um astronauta de 60 kg vai à Lua, onde a aceleração da gravidade vale cerca de 1,6 m/s². Na Lua, a massa e o peso do astronauta valem, respectivamente,",
                    options: ["60 kg e 600 N.", "9,6 kg e 96 N.", "60 kg e 96 N.", "9,6 kg e 600 N.", "37,5 kg e 60 N."],
                    correct: 2,
                    explanation: "A massa (quantidade de matéria) não muda de lugar para lugar: continua 60 kg. O peso é a força da gravidade, P = m·g = 60 × 1,6 = 96 N."
                },
                {
                    topic: "Energia mecânica",
                    statement: "Em uma montanha-russa, um carrinho parte praticamente do repouso do alto de uma descida de 20 m de altura. Desprezando o atrito e a resistência do ar, a velocidade do carrinho no ponto mais baixo da descida é de aproximadamente",
                    options: ["2 m/s.", "10 m/s.", "14 m/s.", "20 m/s.", "200 m/s."],
                    correct: 3,
                    explanation: "A energia potencial vira cinética: m·g·h = m·v²/2, então v = √(2·g·h) = √(2 × 10 × 20) = √400 = 20 m/s. A massa do carrinho não influencia."
                },
                {
                    topic: "Potência",
                    statement: "O motor de um elevador de obra precisa levantar uma carga de 500 kg a uma altura de 10 m em 20 s, com velocidade constante. A potência útil mínima do motor deve ser de",
                    options: ["1 250 W.", "2 500 W.", "5 000 W.", "10 000 W.", "25 000 W."],
                    correct: 1,
                    explanation: "O trabalho para subir a carga é igual ao ganho de energia potencial: m·g·h = 500 × 10 × 10 = 50 000 J. Potência = trabalho / tempo = 50 000 / 20 = 2 500 W."
                },
                {
                    topic: "Hidrostática",
                    statement: "A cada 10 m de profundidade na água, a pressão aumenta cerca de 1 atm. Um mergulhador está a 20 m de profundidade no mar, onde a pressão na superfície é de 1 atm. A pressão total que ele sente é de aproximadamente",
                    options: ["1 atm.", "1,2 atm.", "2 atm.", "3 atm.", "20 atm."],
                    correct: 3,
                    explanation: "Pressão total = pressão atmosférica + pressão da coluna de água = 1 atm + 2 atm = 3 atm (Lei de Stevin)."
                },
                {
                    topic: "Empuxo",
                    statement: "Um navio de aço, material bem mais denso que a água, consegue flutuar. Isso acontece porque",
                    options: [
                        "o casco oco desloca um volume de água cujo peso é igual ao peso do navio.",
                        "o aço fica menos denso quando está na água salgada.",
                        "o motor do navio produz uma força para cima.",
                        "o ar dentro do navio puxa o casco para cima.",
                        "a água do mar não exerce pressão sobre objetos metálicos."
                    ],
                    correct: 0,
                    explanation: "Princípio de Arquimedes: o empuxo é igual ao peso do líquido deslocado. Como o casco é oco, o navio desloca muita água e o empuxo consegue equilibrar o seu peso. A densidade média do navio (aço + ar) é menor que a da água."
                },
                {
                    topic: "Torque",
                    statement: "As maçanetas ficam do lado oposto às dobradiças das portas. Abrir uma porta empurrando perto da maçaneta é mais fácil do que empurrando perto das dobradiças porque",
                    options: [
                        "a força aplicada fica maior.",
                        "o atrito nas dobradiças diminui.",
                        "a porta fica mais leve longe das dobradiças.",
                        "a massa da porta se concentra perto da maçaneta.",
                        "a mesma força produz um torque maior, por estar mais longe do eixo de rotação."
                    ],
                    correct: 4,
                    explanation: "O efeito de girar (torque ou momento) é força × distância ao eixo. Quanto mais longe das dobradiças, menor a força necessária para o mesmo torque."
                },
                {
                    topic: "Quantidade de movimento",
                    statement: "Em uma colisão, o airbag reduz o risco de ferimentos graves principalmente porque",
                    options: [
                        "diminui a velocidade do carro antes da batida.",
                        "aumenta o tempo da colisão do corpo, reduzindo a força média sobre ele.",
                        "anula a quantidade de movimento do passageiro.",
                        "diminui a massa do passageiro durante o impacto.",
                        "transforma a energia cinética em energia potencial."
                    ],
                    correct: 1,
                    explanation: "O corpo precisa perder a mesma quantidade de movimento de qualquer jeito (impulso = F·Δt = Δq). Se o tempo de parada aumenta, a força média diminui. É o mesmo motivo de dobrar os joelhos ao pular de um lugar alto."
                }
            ]
        },
        {
            id: "s2",
            title: "Simulado 2",
            theme: "Calor, ondas e luz",
            questions: [
                {
                    topic: "Calorimetria",
                    statement: "Para fazer um café, uma pessoa aquece 2 litros de água (2 000 g) de 20 °C até 70 °C. Considerando o calor específico da água igual a 1 cal/(g·°C), a quantidade de calor absorvida pela água foi de",
                    options: ["10 kcal.", "40 kcal.", "50 kcal.", "100 kcal.", "140 kcal."],
                    correct: 3,
                    explanation: "Q = m·c·ΔT = 2 000 × 1 × (70 − 20) = 100 000 cal = 100 kcal."
                },
                {
                    topic: "Condução de calor",
                    statement: "Ao entrar em casa descalça, uma pessoa sente o piso de cerâmica mais frio do que o tapete, embora os dois estejam à mesma temperatura. A explicação é que a cerâmica",
                    options: [
                        "está, na verdade, a uma temperatura mais baixa.",
                        "conduz calor melhor, retirando calor do pé mais rapidamente.",
                        "transfere frio para o pé.",
                        "tem mais calor armazenado que o tapete.",
                        "reflete o calor do corpo de volta para o ambiente."
                    ],
                    correct: 1,
                    explanation: "Os dois estão em equilíbrio térmico com a sala. A sensação de frio vem da rapidez com que o pé perde calor: a cerâmica é melhor condutora térmica que o tapete. Frio não é transferido; o que se transfere é calor."
                },
                {
                    topic: "Dilatação térmica",
                    statement: "Em ferrovias antigas, os trilhos eram instalados com pequenos espaços entre si. Esses espaços servem para",
                    options: [
                        "escoar a água da chuva.",
                        "reduzir o barulho dos trens.",
                        "economizar material na construção.",
                        "facilitar a troca dos trilhos danificados.",
                        "permitir a dilatação dos trilhos nos dias quentes, evitando que entortem."
                    ],
                    correct: 4,
                    explanation: "Com o aumento da temperatura, o metal dilata (aumenta de comprimento). Sem folga, os trilhos se empurrariam e poderiam empenar."
                },
                {
                    topic: "Mudança de fase",
                    statement: "A panela de pressão cozinha os alimentos mais rapidamente do que uma panela comum porque",
                    options: [
                        "a pressão maior aumenta a temperatura de ebulição da água, acima de 100 °C.",
                        "o vapor preso dentro dela é mais quente que a chama.",
                        "a água ferve mais depressa, em temperatura menor.",
                        "a panela é feita de um metal que conduz melhor o calor.",
                        "a pressão alta diminui a quantidade de calor necessária para cozinhar."
                    ],
                    correct: 0,
                    explanation: "A temperatura de ebulição depende da pressão. Com a panela fechada, a pressão interna sobe e a água só ferve por volta de 120 °C; os alimentos ficam em contato com água mais quente e cozinham mais rápido."
                },
                {
                    topic: "Ondas",
                    statement: "Uma emissora de rádio FM transmite na frequência de 100 MHz. Sabendo que as ondas de rádio se propagam a 3 × 10⁸ m/s, o comprimento de onda dessa transmissão é de",
                    options: ["0,3 m.", "3 m.", "30 m.", "300 m.", "3 km."],
                    correct: 1,
                    explanation: "v = λ·f, então λ = v/f = 3 × 10⁸ / (100 × 10⁶) = 3 m."
                },
                {
                    topic: "Som",
                    statement: "Durante uma tempestade, uma pessoa vê um relâmpago e ouve o trovão 3 segundos depois. Considerando a velocidade do som no ar igual a 340 m/s e que a luz chega praticamente no mesmo instante, a distância até o local do raio é de cerca de",
                    options: ["113 m.", "340 m.", "1 km.", "3 km.", "100 km."],
                    correct: 2,
                    explanation: "d = v·t = 340 × 3 = 1 020 m, ou seja, cerca de 1 km. A luz é tão rápida que seu tempo de chegada pode ser desprezado."
                },
                {
                    topic: "Refração",
                    statement: "Um canudo colocado num copo com água parece \"quebrado\" na superfície da água. Esse efeito é explicado pela",
                    options: [
                        "reflexão da luz na parede do copo.",
                        "difração da luz ao passar pelo canudo.",
                        "absorção da luz pela água.",
                        "refração da luz, que muda de velocidade e de direção ao passar da água para o ar.",
                        "dispersão da luz em várias cores."
                    ],
                    correct: 3,
                    explanation: "Ao passar de um meio para outro (água → ar), a luz muda de velocidade e desvia. Por isso a parte submersa do canudo aparece em uma posição diferente da real."
                },
                {
                    topic: "Espelhos",
                    statement: "Os retrovisores externos de muitos carros trazem o aviso \"os objetos estão mais próximos do que parecem\". Isso acontece porque esses espelhos são",
                    options: [
                        "planos, e formam imagens do mesmo tamanho.",
                        "côncavos, e formam imagens maiores.",
                        "convexos, e formam imagens menores, o que amplia o campo de visão.",
                        "côncavos, e formam imagens invertidas.",
                        "convexos, e formam imagens maiores e invertidas."
                    ],
                    correct: 2,
                    explanation: "Espelhos convexos sempre formam imagens virtuais, direitas e menores. A imagem menor permite ver uma área maior, mas dá a impressão de que o carro está mais longe."
                },
                {
                    topic: "Lentes",
                    statement: "Uma pessoa míope enxerga bem objetos próximos, mas vê embaçados os objetos distantes, porque a imagem se forma antes da retina. Para corrigir a miopia, usam-se lentes",
                    options: [
                        "convergentes, que aproximam a imagem.",
                        "divergentes, que afastam a imagem e a levam até a retina.",
                        "planas, que apenas protegem o olho.",
                        "bifocais em todos os casos.",
                        "convergentes, que aumentam o tamanho da imagem."
                    ],
                    correct: 1,
                    explanation: "Na miopia o olho converge demais a luz. Uma lente divergente espalha um pouco os raios antes de entrarem no olho, e a imagem passa a se formar sobre a retina."
                },
                {
                    topic: "Cores",
                    statement: "Em um palco iluminado apenas por luz azul, um ator veste uma camisa que, sob a luz do Sol, é vermelha. Para a plateia, a camisa parecerá",
                    options: ["vermelha.", "azul.", "roxa.", "branca.", "preta."],
                    correct: 4,
                    explanation: "Uma camisa vermelha reflete principalmente a luz vermelha e absorve as outras cores. Iluminada só com azul, ela absorve essa luz e quase nada é refletido: parece preta."
                }
            ]
        },
        {
            id: "s3",
            title: "Simulado 3",
            theme: "Eletricidade, magnetismo e energia em casa",
            questions: [
                {
                    topic: "Consumo de energia",
                    statement: "Um chuveiro elétrico de 5 500 W é usado 20 minutos por dia, todos os dias, durante 30 dias. O consumo de energia elétrica do chuveiro nesse mês é de",
                    options: ["5,5 kWh.", "55 kWh.", "110 kWh.", "165 kWh.", "1 650 kWh."],
                    correct: 1,
                    explanation: "E = P·Δt. Por dia: 5,5 kW × (1/3) h ≈ 1,83 kWh. No mês: 5,5 × (20 × 30 / 60) = 5,5 × 10 = 55 kWh."
                },
                {
                    topic: "Corrente elétrica",
                    statement: "Esse mesmo chuveiro de 5 500 W funciona ligado a uma tensão de 220 V. O disjuntor do circuito precisa suportar, no mínimo, a corrente de funcionamento do chuveiro, que é de",
                    options: ["4 A.", "12,5 A.", "25 A.", "40 A.", "50 A."],
                    correct: 2,
                    explanation: "P = U·i, então i = P/U = 5 500 / 220 = 25 A."
                },
                {
                    topic: "Circuitos residenciais",
                    statement: "Nas residências, as lâmpadas e as tomadas são ligadas em paralelo, e não em série. Uma vantagem dessa ligação é que",
                    options: [
                        "a corrente é a mesma em todos os aparelhos.",
                        "o consumo de energia da casa diminui.",
                        "a resistência total da casa aumenta a cada aparelho ligado.",
                        "cada aparelho recebe a mesma tensão da rede e funciona de forma independente dos outros.",
                        "se uma lâmpada queimar, todas as outras se apagam."
                    ],
                    correct: 3,
                    explanation: "Em paralelo, todos os aparelhos ficam ligados diretamente aos dois fios da rede: recebem a mesma tensão (127 V ou 220 V) e um pode ser desligado sem afetar os outros."
                },
                {
                    topic: "Diferença de potencial",
                    statement: "Pássaros pousam em fios da rede elétrica sem levar choque. Isso acontece porque",
                    options: [
                        "os pés do pássaro estão no mesmo fio, praticamente no mesmo potencial, e não há corrente pelo corpo dele.",
                        "as penas são isolantes perfeitos.",
                        "a corrente nos fios de alta tensão é muito pequena.",
                        "o corpo do pássaro tem resistência nula.",
                        "a eletricidade só passa pelos fios durante a noite."
                    ],
                    correct: 0,
                    explanation: "Corrente pelo corpo só existe se houver diferença de potencial entre dois pontos dele. Com os dois pés no mesmo fio, a diferença é desprezível. Se ele tocasse dois fios ao mesmo tempo, levaria choque."
                },
                {
                    topic: "Potência elétrica",
                    statement: "Um chuveiro tem as posições \"verão\" e \"inverno\". Na posição \"inverno\", em que a água sai mais quente com a mesma tensão, o chuveiro usa uma resistência elétrica",
                    options: [
                        "maior, pois P = R·i.",
                        "maior, pois mais resistência gera mais calor sempre.",
                        "igual, mas com mais corrente vinda da rede.",
                        "nula, para a corrente passar livremente.",
                        "menor, pois com a mesma tensão P = U²/R aumenta quando R diminui."
                    ],
                    correct: 4,
                    explanation: "Com a tensão da rede fixa, P = U²/R. Uma resistência menor deixa passar mais corrente e dissipa mais potência, aquecendo mais a água."
                },
                {
                    topic: "Eficiência energética",
                    statement: "Uma lâmpada de LED de 9 W ilumina tanto quanto uma lâmpada incandescente de 60 W. Ao trocar a incandescente pela LED, a economia de energia em 1 000 horas de uso é de",
                    options: ["5,1 kWh.", "9 kWh.", "51 kWh.", "60 kWh.", "69 kWh."],
                    correct: 2,
                    explanation: "A diferença de potência é 60 − 9 = 51 W = 0,051 kW. Em 1 000 h: 0,051 × 1 000 = 51 kWh. A LED gasta menos porque transforma mais energia em luz e menos em calor."
                },
                {
                    topic: "Indução eletromagnética",
                    statement: "Em uma usina hidrelétrica, a água em queda gira as turbinas, ligadas a geradores. Nos geradores, a energia elétrica é produzida porque",
                    options: [
                        "a água conduz eletricidade para os fios.",
                        "a rotação faz variar o fluxo magnético nas bobinas, induzindo uma força eletromotriz.",
                        "o atrito da água com a turbina eletriza as pás.",
                        "a turbina armazena energia elétrica, como uma pilha.",
                        "o campo magnético da Terra empurra os elétrons dos fios."
                    ],
                    correct: 1,
                    explanation: "Lei de Faraday: ímãs e bobinas girando uns em relação aos outros fazem o fluxo magnético variar, e essa variação induz uma FEM (tensão) nas bobinas."
                },
                {
                    topic: "Transformador",
                    statement: "Um transformador ideal reduz a tensão da rede de 220 V para 5,5 V. Se o enrolamento primário tem 2 000 espiras, o secundário tem",
                    options: ["20 espiras.", "50 espiras.", "400 espiras.", "500 espiras.", "80 000 espiras."],
                    correct: 1,
                    explanation: "No transformador ideal, U1/U2 = N1/N2. Então N2 = N1 × U2/U1 = 2 000 × 5,5/220 = 50 espiras."
                },
                {
                    topic: "Eletromagnetismo",
                    statement: "Uma bússola é colocada sob um fio esticado. Quando se liga uma corrente contínua no fio, a agulha da bússola se desvia. Essa observação mostra que",
                    options: [
                        "a corrente elétrica cria um campo magnético ao seu redor.",
                        "o fio ficou imantado permanentemente.",
                        "a bússola atrai os elétrons do fio.",
                        "o campo magnético da Terra deixou de existir.",
                        "a agulha ficou eletrizada pela corrente."
                    ],
                    correct: 0,
                    explanation: "É a experiência de Ørsted: toda corrente elétrica cria um campo magnético ao redor do fio, que age sobre a agulha da bússola. Desligando a corrente, a agulha volta a apontar para o norte."
                },
                {
                    topic: "Ondas eletromagnéticas",
                    statement: "O forno de micro-ondas aquece os alimentos porque as ondas eletromagnéticas emitidas por ele",
                    options: [
                        "tornam os alimentos radioativos.",
                        "aquecem primeiro o prato, que passa o calor ao alimento.",
                        "são ondas sonoras de alta frequência.",
                        "fazem as moléculas de água do alimento oscilarem, aumentando sua energia térmica.",
                        "transformam a água do alimento em gelo e depois em vapor."
                    ],
                    correct: 3,
                    explanation: "As micro-ondas agitam as moléculas de água (que são polares). Essa agitação é energia térmica, que aquece o alimento. Não há radioatividade: micro-ondas são radiação não ionizante."
                }
            ]
        }
    ]
};
