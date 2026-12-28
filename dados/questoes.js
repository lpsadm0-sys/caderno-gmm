// o: [[alternativa, por que está certa/errada], ...] — a primeira é a correta; o site embaralha.
// base: a ideia em palavras simples · ex: exemplo · dica: pegadinha ou macete.
// v: true = base conferida em 16/12/2026 ou resposta calculada; false = a conferir.
const QUESTOES = [];
function Q(q){ QUESTOES.push(q); }

Q({id:"n01",t:"esp-con:1",v:true,f:"Constituição Federal, arts. 1º, 3º e 4º",
e:"Na Semana da Cidadania de uma escola municipal de Marabá, a turma do 9º ano produziu quatro cartazes e pediu ao guarda municipal da ronda escolar que os distribuísse em três murais: “Fundamentos da República”, “Objetivos fundamentais” e “Relações internacionais”. Os cartazes diziam:\n\nI. Cidadania.\nII. Garantir o desenvolvimento nacional.\nIII. Cooperação entre os povos para o progresso da humanidade.\nIV. Os valores sociais do trabalho e da livre iniciativa.\n\nPara seguir a Constituição, o guarda deve colocar os cartazes I, II, III e IV, respectivamente, nos murais de",
o:[["fundamentos, objetivos, relações internacionais e fundamentos.","Cidadania (I) e trabalho com livre iniciativa (IV) estão no art. 1º: são fundamentos. “Garantir” (II) é verbo de ação: objetivo, art. 3º. A cooperação entre os povos (III) fala de outros países: art. 4º."],
["objetivos, fundamentos, relações internacionais e objetivos.","Trocou os murais. Cidadania é algo que a República já tem como base, por isso vai para fundamentos. “Garantir o desenvolvimento” é uma meta, por isso vai para objetivos."],
["fundamentos, objetivos, objetivos e fundamentos.","Quase tudo certo. O erro está no cartaz III: cooperação entre os povos envolve outros países, então pertence às relações internacionais (art. 4º)."],
["relações internacionais, objetivos, relações internacionais e fundamentos.","O cartaz “Cidadania” não trata de relação com outros países. É a base interna do Estado (art. 1º)."],
["fundamentos, fundamentos, relações internacionais e objetivos.","Trocou II e IV. O cartaz II começa com verbo no infinitivo (objetivo). O IV é uma base já afirmada no art. 1º (fundamento)."]],
base:"Pense numa casa. Os fundamentos são o alicerce, o que sustenta a República hoje (art. 1º). Os objetivos são a reforma que se quer fazer, aonde se quer chegar (art. 3º). Os princípios das relações internacionais são o jeito de tratar os vizinhos (art. 4º).",
ex:"“Dignidade da pessoa humana” já vale hoje e sustenta as leis: fundamento. “Erradicar a pobreza” ainda precisa ser alcançado: objetivo. “Defesa da paz” orienta a conversa com outros países: relações internacionais.",
dica:"Fundamentos: SO-CI-DI-VA-PLU (soberania, cidadania, dignidade, valores sociais do trabalho e da livre iniciativa, pluralismo). Objetivos começam sempre com verbo: construir, garantir, erradicar, promover."});

Q({id:"n02",t:"esp-con:1",v:true,f:"Constituição Federal, art. 1º, caput e parágrafo único; art. 2º",
e:"Numa palestra em uma escola de Marabá, o guarda Sérgio pediu que três alunos resumissem os princípios fundamentais da Constituição. Eles disseram:\n\nRafael: “A República Federativa do Brasil é formada pela união indissolúvel dos Estados, dos Municípios e do Distrito Federal.”\nMarta: “Todo o poder emana do povo, que o exerce exclusivamente por meio de representantes eleitos.”\nPedro: “São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo, o Judiciário e o Ministério Público.”\n\nDe acordo com a Constituição, o guarda deve considerar correta a fala de",
o:[["Rafael, apenas.","Só Rafael repetiu o texto. Marta usou “exclusivamente” e Pedro acrescentou um quarto Poder."],
["Rafael e Marta, apenas.","Marta errou: o povo exerce o poder por representantes OU diretamente (plebiscito, referendo, iniciativa popular)."],
["Rafael e Pedro, apenas.","Pedro errou: o Ministério Público é muito importante, mas não é um dos Poderes. São só três."],
["Marta e Pedro, apenas.","As duas falas estão erradas, por causa de “exclusivamente” e do Ministério Público."],
["Rafael, Marta e Pedro.","Marcaria quem ouviu rápido. Cada frase precisa ser conferida palavra por palavra."]],
base:"O Brasil é uma federação: as partes não podem se separar (união indissolúvel). O poder é do povo, que age de duas formas, escolhendo representantes ou decidindo diretamente.",
ex:"Quando você vota em vereador, age por representante. Quando assina um projeto de iniciativa popular ou vota num plebiscito, age diretamente.",
dica:"Desconfie de palavras absolutas como “exclusivamente”, “apenas” e “sempre”. A banca costuma estragar uma frase correta com uma palavra só."});

Q({id:"n03",t:"esp-con:2",v:true,f:"Constituição Federal, art. 5º, XI",
e:"Durante a madrugada, uma equipe da Guarda Municipal ouve, vindos do interior de uma residência, gritos de socorro de uma mulher e ruídos de agressão. O proprietário, à porta, proíbe a entrada e afirma que ninguém pode ingressar sem mandado judicial. Considerando a inviolabilidade do domicílio, é correto afirmar que a equipe",
o:[["pode entrar, pois o flagrante delito e a prestação de socorro dispensam o consentimento do morador, de dia ou de noite.","A Constituição abre a exceção para flagrante delito, desastre e socorro, sem limitar horário."],
["só pode entrar durante o dia e com mandado judicial.","O limite “durante o dia” vale apenas para a ordem judicial. Flagrante e socorro não esperam amanhecer."],
["não pode entrar, porque a casa é asilo inviolável e não há consentimento do morador.","A casa é protegida, mas essa proteção não serve para esconder um crime em andamento."],
["pode entrar somente se obtiver, mesmo de madrugada, autorização judicial por telefone.","Não se exige autorização judicial nesses casos. Além disso, ordem judicial é cumprida durante o dia."],
["pode entrar apenas com o consentimento da vítima, já que o proprietário se opõe.","A exceção não depende de consentimento de ninguém: basta o flagrante ou a necessidade de socorro."]],
base:"Regra: ninguém entra na casa sem o morador deixar. Há quatro saídas: flagrante delito, desastre, prestar socorro (a qualquer hora) e ordem judicial (só de dia).",
ex:"Incêndio às 3h: entra. Gritos de agressão às 3h: entra. Mandado de busca às 3h: espera o dia.",
dica:"Grave: “DE DIA, só o juiz tem relógio”. As outras três exceções valem 24 horas."});

Q({id:"n04",t:"esp-con:3",v:true,f:"Constituição Federal, art. 14, §1º",
e:"Numa mesma casa vivem: Ana, de 17 anos; Bruno, de 18 anos, alfabetizado; Carlos, de 45 anos, analfabeto; Dona Elza, de 72 anos; e Fábio, de 69 anos, alfabetizado. Todos são brasileiros e nenhum presta serviço militar. Para quais deles o voto é obrigatório?",
o:[["Bruno e Fábio.","Bruno tem 18 e Fábio tem 69: ambos estão entre 18 e 70 anos e são alfabetizados."],
["Ana, Bruno e Fábio.","Ana tem 17. Entre 16 e 18 anos o voto é facultativo."],
["Bruno, apenas.","Fábio tem 69. O voto só se torna facultativo para quem é maior de 70."],
["Bruno, Carlos e Fábio.","Carlos é analfabeto, e para ele o voto é facultativo em qualquer idade."],
["Bruno, Elza e Fábio.","Elza tem 72, mais de 70: para ela é facultativo."]],
base:"O voto é obrigatório para quem tem de 18 a 70 anos. É facultativo (vota se quiser) para três grupos: analfabetos, maiores de 70 e quem tem 16 ou 17.",
ex:"Um avô de 75 anos pode ficar em casa no dia da eleição sem precisar justificar. Um homem de 69 anos ainda precisa votar ou justificar.",
dica:"Não confunda 70 (voto) com outras idades de 60 ou 65 que aparecem em outras leis."});

Q({id:"n05",t:"esp-fed:1",v:true,f:"Lei 13.022/2014, art. 7º",
e:"Um Município com 200.000 habitantes mantém guarda municipal com 450 integrantes e pretende abrir concurso para ampliar o efetivo. Observado o limite da Lei nº 13.022/2014, o número máximo de guardas que ainda podem ser acrescidos é",
o:[["150.","A faixa é de 0,3%. 0,3% de 200.000 = 600. Como já há 450, cabem mais 150."],
["350.","Usou 0,4% (800), percentual de municípios com até 50 mil habitantes."],
["600.","600 é o total permitido. A pergunta quer quantos ainda podem entrar."],
["50.","Somou como se o teto fosse 500. O cálculo correto do teto é 600."],
["nenhum, pois o teto de 0,2% já foi ultrapassado.","0,2% vale só para municípios com mais de 500 mil habitantes."]],
base:"A lei limita o tamanho da guarda conforme a população: até 50 mil habitantes, 0,4%; acima de 50 mil e até 500 mil, 0,3%; acima de 500 mil, 0,2%.",
ex:"Para calcular 0,3% de 200.000: ache 1% (2.000) e multiplique por 0,3. Resultado: 600.",
dica:"Quanto maior a cidade, menor o percentual: 4, 3, 2. E leia se a pergunta quer o total ou quanto falta."});

Q({id:"n06",t:"esp-fed:1",v:true,f:"Lei 13.022/2014, arts. 2º e 5º",
e:"Ao patrulhar uma praça, guardas municipais surpreendem um homem depredando os equipamentos de uma unidade de saúde do Município. Ele é detido em flagrante. Nos termos do Estatuto Geral das Guardas Municipais, a equipe deve",
o:[["encaminhar o autor ao delegado de polícia, preservando o local do crime quando possível e sempre que necessário.","É competência da guarda encaminhar o autor do flagrante ao delegado e preservar o local."],
["lavrar o auto de prisão em flagrante e arbitrar a fiança na própria sede da guarda.","O auto de flagrante e a fiança são atos da autoridade policial, não da guarda."],
["instaurar inquérito para apurar o dano ao patrimônio municipal.","Inquérito é atribuição da polícia judiciária."],
["liberar o autor após o registro, já que a guarda não atua em infrações contra o patrimônio.","Proteger bens municipais é justamente a razão de existir da guarda."],
["apresentar o autor diretamente ao promotor de justiça.","A lei indica o delegado de polícia."]],
base:"A guarda protege bens, serviços e instalações do Município, de forma preventiva. Se pega alguém em flagrante, faz a entrega ao delegado. Ela não investiga e não julga.",
ex:"É como um vigia atento que flagra o estrago: segura o responsável, guarda o local e chama quem tem a função de registrar e apurar.",
dica:"Verbos da guarda: proteger, prevenir, colaborar, encaminhar. Se a alternativa disser “instaurar inquérito” ou “arbitrar fiança”, está errada."});

Q({id:"n07",t:"esp-fed:1",v:true,f:"Lei 13.022/2014, art. 13",
e:"Um Município paraense vai criar sua guarda municipal com 40 servidores, que utilizarão arma de fogo. Na comissão que redige o projeto de lei, surgem três propostas:\n\nI. Criar corregedoria, porque a guarda utilizará arma de fogo, ainda que o efetivo não passe de 50 servidores.\nII. Estruturar a ouvidoria de forma independente em relação à direção da guarda.\nIII. Permitir que o comandante da guarda retire o mandato do corregedor e do ouvidor por ato próprio, sem participação da Câmara Municipal.\n\nEstão de acordo com a Lei nº 13.022/2014 as propostas",
o:[["I e II, apenas.","I e II seguem o art. 13: guarda que usa arma de fogo precisa de corregedoria, qualquer que seja o efetivo, e a ouvidoria é independente da direção. A III contraria a regra da perda de mandato."],
["I, apenas.","A II também está certa: a ouvidoria precisa ser independente da direção da guarda para receber reclamações."],
["II, apenas.","A I também está certa: a corregedoria é exigida para guardas com efetivo superior a 50 servidores e também para as que utilizam arma de fogo. Basta uma das condições."],
["I e III, apenas.","A III está errada: a perda de mandato depende da maioria absoluta da Câmara."],
["I, II e III.","A III tira a proteção que o mandato dá a quem fiscaliza."]],
base:"A guarda tem dois tipos de controle. A corregedoria é interna e apura faltas. A ouvidoria é externa e independente, e recebe reclamações e sugestões.",
ex:"Se o comandante pudesse demitir o corregedor quando quisesse, quem teria coragem de apurar algo contra o comando? Por isso a decisão passa pela Câmara.",
dica:"Corregedoria: “mais de 50 ou armada”. Perda de mandato: maioria absoluta da Câmara."});

Q({id:"n08",t:"esp-pen:1",v:true,f:"Código Penal, arts. 23 a 25",
e:"Atacado por um cão que escapou sozinho de um quintal, sem ordem de ninguém, um homem arromba o portão da casa vizinha para se abrigar, causando prejuízo ao morador. Não havia outro meio de escapar. Quanto ao dano causado ao portão, o homem agiu em",
o:[["estado de necessidade.","Havia perigo atual, que ele não criou, e sacrificou um bem menor (o portão) para salvar um maior (sua integridade)."],
["legítima defesa.","Legítima defesa reage a uma AGRESSÃO humana injusta. O cão agiu sozinho e o portão não era do agressor."],
["estrito cumprimento de dever legal.","Ele não tinha nenhum dever imposto por lei para quebrar o portão."],
["exercício regular de direito.","Não existe um direito comum de arrombar portões. A justificativa é o perigo."],
["erro de tipo, que exclui o dolo.","Ele sabia o que fazia. A questão não é engano sobre os fatos, e sim uma causa que justifica o ato."]],
base:"Estado de necessidade: há um PERIGO e você sacrifica algo para se salvar. Legítima defesa: há uma AGRESSÃO injusta de alguém e você reage contra quem agride.",
ex:"Quebrar o vidro de um carro para fugir de um incêndio: necessidade. Empurrar quem tenta te bater: legítima defesa. Se o dono MANDASSE o cão atacar, o animal seria usado como arma e a reação seria legítima defesa.",
dica:"Animal que ataca sozinho: estado de necessidade. Animal mandado pelo dono: legítima defesa."});

Q({id:"n09",t:"esp-pen:1",v:true,f:"Código Penal, arts. 23, 24 e 25",
e:"Em uma aula do curso de formação da Guarda, o instrutor apresentou três casos, cada um com a conclusão de um aluno.\n\nI. Um homem repeliu uma agressão injusta, mas se excedeu na reação por descuido, sem intenção de exagerar. Conclusão: como não agiu com dolo, ele não responde pelo excesso.\nII. Um bombeiro em serviço abandonou uma vítima num incêndio para se proteger. Conclusão: ele pode alegar estado de necessidade, mesmo tendo o dever legal de enfrentar o perigo.\nIII. Durante a prática de crimes, um criminoso mantinha uma vítima como refém e ameaçava agredi-la; um agente de segurança pública repeliu esse risco de agressão, observados os requisitos da legítima defesa. Conclusão: o agente agiu em legítima defesa.\n\nEstá correta a conclusão do aluno em",
o:[["III, apenas.","O caso III é o do parágrafo único do art. 25. Nos casos I e II, o aluno inverteu a lei."],
["I e III, apenas.","A conclusão I está errada: o excesso é punido tanto na forma dolosa quanto na culposa. O descuido não livra o homem."],
["II e III, apenas.","A conclusão II está errada: quem tem o dever legal de enfrentar o perigo, como o bombeiro em serviço, não pode alegar estado de necessidade."],
["I, apenas.","Dizer que só se responde pelo excesso doloso restringe o que a lei não restringe."],
["I, II e III.","As conclusões I e II contrariam o texto do Código."]],
base:"Excludente de ilicitude torna o ato permitido. Mas a permissão tem limite: quem exagera responde pelo excesso, seja de propósito (dolo) ou por descuido (culpa).",
ex:"Bombeiro não pode deixar alguém no fogo dizendo que precisava se salvar: enfrentar o perigo é o dever dele. Já quem empurra um agressor, o agressor cai e ele continua batendo, passa a responder pelo exagero.",
dica:"Excesso = “doloso OU culposo”. Dever de enfrentar o perigo = não há estado de necessidade."});

Q({id:"n10",t:"esp-cpp:1",v:true,f:"Código de Processo Penal, arts. 10 e 17",
e:"Um indiciado foi preso em flagrante e permanece preso. No curso do inquérito, o delegado conclui que o fato investigado não constitui crime. Diante disso, a autoridade policial",
o:[["não pode mandar arquivar os autos; deve relatar o que apurou e enviar o inquérito pelas vias legais.","O art. 17 proíbe o delegado de arquivar. A decisão não é dele."],
["deve arquivar imediatamente o inquérito e soltar o preso.","O delegado não arquiva, mesmo convencido de que não houve crime."],
["pode arquivar os autos, desde que o faça dentro de 10 dias.","Os 10 dias são prazo para TERMINAR o inquérito, não para arquivar."],
["pode arquivar, se houver concordância da pessoa que se disse vítima.","A vontade da vítima não dá ao delegado esse poder."],
["deve manter o inquérito aberto por 30 dias antes de arquivá-lo.","30 dias é o prazo para indiciado solto, e continua sem permitir arquivamento policial."]],
base:"O delegado investiga e conta o que descobriu. Quem decide encerrar o caso está fora da polícia. Com o indiciado preso, o inquérito deve terminar em 10 dias; solto, em 30 (regra do CPP).",
ex:"O delegado é como quem monta o dossiê: pode escrever “não vejo crime aqui”, mas não pode guardar a pasta na gaveta por conta própria.",
dica:"Sempre que aparecer “o delegado mandou arquivar”, marque como errado. Leis específicas podem ter outros prazos; aqui é a regra do CPP."});

Q({id:"n11",t:"esp-fed:7",v:true,f:"Lei 11.340/2006, arts. 5º e 7º",
e:"Inconformado com o fim do namoro, um homem que nunca morou com a ex-namorada vai ao local de trabalho dela, toma e destrói seu computador e seus documentos pessoais. À luz da Lei Maria da Penha, é correto afirmar que",
o:[["há violência patrimonial abrangida pela lei, pois a relação íntima de afeto dispensa a coabitação.","O art. 5º alcança relações de afeto mesmo sem morar junto, e destruir bens e documentos é violência patrimonial."],
["a lei não se aplica, porque o casal nunca coabitou.","A própria lei diz que a relação íntima de afeto independe de coabitação."],
["a lei não se aplica, porque o namoro já havia terminado antes do fato.","O artigo fala em quem convive OU tenha convivido: relação passada também conta."],
["há apenas violência moral, pois não houve lesão corporal.","Moral é calúnia, difamação ou injúria. Aqui o alvo foram bens e documentos."],
["há violência física indireta, já que os bens pertenciam à vítima.","Violência física atinge o corpo ou a saúde."]],
base:"A lei protege a mulher na casa, na família e nas relações de afeto, atuais ou passadas. A violência tem várias formas, e não precisa haver agressão no corpo.",
ex:"Esconder o dinheiro, rasgar documentos ou quebrar o celular dela são formas de violência patrimonial.",
dica:"Patrimonial = coisas e documentos. Moral = honra (calúnia, difamação, injúria). Psicológica = controle, ameaça, humilhação."});

Q({id:"n12",t:"esp-fed:8",v:true,f:"Lei 13.869/2019, arts. 1º a 3º",
e:"Numa feira livre de Marabá, o guarda Rodrigo conduziu um comerciante à delegacia por entender que ele estava em flagrante. Mais tarde, o juiz avaliou os fatos e as provas de outra forma e concluiu que não havia crime. O comerciante procurou um advogado, que lhe deu três explicações:\n\nI. Para haver crime de abuso de autoridade, será preciso que Rodrigo tenha agido com a finalidade específica de prejudicar outrem ou de beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal.\nII. A simples divergência entre Rodrigo e o juiz na avaliação dos fatos e das provas não configura, por si só, abuso de autoridade.\nIII. Se houver crime, o Ministério Público só poderá processar Rodrigo se o comerciante oferecer representação.\n\nEstá correto o que o advogado explicou em",
o:[["I e II, apenas.","I e II repetem o art. 1º. A III erra o tipo de ação penal."],
["I, apenas.","A II também está certa: divergência na avaliação de fatos e provas não configura abuso."],
["II, apenas.","A I também está certa: sem a finalidade específica não há o crime."],
["II e III, apenas.","A III está errada: a ação é pública incondicionada, e o Ministério Público não depende da representação do comerciante."],
["I, II e III.","A III contradiz o art. 3º."]],
base:"Não basta errar. Para ser abuso, o agente precisa agir com uma má intenção prevista em lei. E o processo não depende de a vítima autorizar.",
ex:"Um guarda que interpreta uma norma de um jeito e depois um juiz entende de outro não cometeu abuso só por isso. Já reter alguém por birra pessoal preenche a intenção exigida, se a conduta estiver prevista como crime.",
dica:"Incondicionada: o Ministério Público age sozinho. Se ele perder o prazo, cabe ação privada subsidiária."});

const TXT="    Há quem imagine que a segurança de uma praça se mede pelo número de fardas visíveis. A experiência, porém, costuma desmentir essa conta. Uma praça iluminada, limpa e ocupada por feirantes, estudantes e aposentados intimida mais o vandalismo do que a ronda que passa, de hora em hora, por um espaço vazio. Isso não torna dispensável o agente público; apenas muda o que se espera dele. Em vez de somente reagir, cabe-lhe cultivar as condições em que a reação se torne rara.";
Q({id:"n13",t:"por:1",v:true,f:"Texto autoral",
e:TXT+"\n\nO texto acima foi afixado no mural da base da Guarda. Ao comentá-lo com a equipe, o guarda Márcio quer apresentar uma conclusão que o texto realmente permite inferir. Ele deve dizer que o autor",
o:[["considera que o agente continua necessário, mas com um papel voltado também à prevenção.","“Isso não torna dispensável o agente” mantém a necessidade; “cultivar as condições” indica prevenção."],
["defende a substituição das rondas por iluminação e limpeza.","O texto diz o contrário: o agente não se torna dispensável."],
["sustenta que o número de fardas visíveis é irrelevante em qualquer situação.","“Em qualquer situação” exagera. O autor só contesta que esse número, sozinho, meça a segurança."],
["atribui o vandalismo à presença de aposentados e estudantes nas praças.","Inverte a ideia: a presença dessas pessoas intimida o vandalismo."],
["entende que reagir às ocorrências deixou de ser função do agente.","“Em vez de somente reagir”: a palavra “somente” mostra que reagir continua, mas não basta."]],
base:"Inferir é concluir algo que o texto permite, mesmo sem dizer com as mesmas palavras. A alternativa certa nunca vai além do que está escrito.",
ex:"“Não apenas estudo à noite” permite concluir que estuda à noite E em outro horário. Não permite dizer que deixou de estudar à noite.",
dica:"Elimine exageros (“qualquer”, “nunca”, “substituir”) e inversões. Palavras pequenas como “somente” mudam tudo."});

Q({id:"n14",t:"por:1",v:true,f:"Texto autoral",
e:TXT+"\n\nAo estudar o texto acima, a guarda Beatriz fez uma anotação sobre o trecho “Em vez de somente reagir, cabe-lhe cultivar as condições em que a reação se torne rara”. Para acertar, ela deve registrar que o pronome “lhe” e a expressão “em vez de” indicam, respectivamente,",
o:[["retomada de “o agente público” e contraste entre duas formas de atuar.","“Cabe-lhe” = cabe a ele, o agente. “Em vez de” opõe só reagir a prevenir."],
["retomada de “o vandalismo” e relação de causa.","O vandalismo não tem a tarefa de cultivar condições."],
["retomada de “o agente público” e relação de condição.","O pronome está certo, mas não há condição do tipo “se”."],
["retomada de “o espaço vazio” e relação de finalidade.","O espaço não age. E não há ideia de “para que”."],
["antecipação de um termo posterior e relação de conclusão.","“Lhe” retoma algo já dito, e não há “portanto”."]],
base:"Pronomes evitam repetir palavras. Para achar quem é, volte no texto e pergunte: a quem cabe essa tarefa?",
ex:"“Falei com o inspetor e pedi-lhe ajuda”: lhe = ao inspetor.",
dica:"Teste trocando o pronome pelo nome: “cabe ao agente público cultivar”. Se fizer sentido, achou."});

Q({id:"n15",t:"por:7",v:true,f:"Gramática normativa (concordância verbal)",
e:"Ao revisar os relatórios do mês, o inspetor da Guarda separou cinco frases escritas por guardas diferentes. Apenas uma delas está inteiramente de acordo com a norma-padrão quanto à concordância verbal e pode seguir sem correção. Essa frase é:",
o:[["Devem existir soluções simples, mas pode haver outras ainda melhores.","“Existir” concorda com o sujeito (soluções devem existir). “Haver” no sentido de existir é impessoal, e passa isso ao auxiliar (pode haver)."],
["Devem haver soluções simples para problemas antigos.","“Haver” = existir fica no singular, inclusive o auxiliar: deve haver."],
["Tratam-se de ocorrências que exigem cautela.","“Trata-se de” tem sujeito indeterminado: fica no singular."],
["Já fazem três anos que a praça foi reformada.","“Fazer” indicando tempo é impessoal: já faz três anos."],
["Existe, naquele bairro, várias demandas sem resposta.","O sujeito é “várias demandas”: existem. A vírgula só atrapalha a visão."]],
base:"O verbo concorda com o sujeito. Alguns verbos não têm sujeito (são impessoais) e ficam sempre no singular: haver = existir, e fazer indicando tempo.",
ex:"Há dois carros. Deve haver dois carros. Existem dois carros. Devem existir dois carros.",
dica:"HAVER contagia o auxiliar (deve haver). EXISTIR não é impessoal (devem existir)."});

Q({id:"n16",t:"por:3",v:true,f:"Gramática normativa (crase)",
e:"Ao redigir uma comunicação interna, o guarda Felipe deixou lacunas para conferir depois o uso do acento indicativo de crase:\n\n“O relatório foi entregue ___ chefia ___ quinze horas, e desde então a equipe está disposta ___ esclarecer qualquer dúvida ___ respeito.”\n\nPara que o texto fique de acordo com a norma-padrão, Felipe deve preencher as lacunas, na ordem, com",
o:[["à, às, a, a","Entregue a + a chefia = à. Hora determinada = às. Antes de verbo não há crase. “A respeito” é locução com palavra masculina."],
["à, as, a, à","Falta o acento na hora, e “respeito” é masculino."],
["a, às, à, a","Há crase em “à chefia”, e não há antes do verbo “esclarecer”."],
["à, às, à, a","Antes de verbo nunca há crase."],
["à, às, a, à","“Respeito” é palavra masculina: não recebe o artigo “a”."]],
base:"Crase é a soma de duas letras “a”: a preposição que o verbo ou nome pede, mais o artigo feminino. Sem os dois, não há acento.",
ex:"Troque a palavra feminina por uma masculina. Se virar “ao”, há crase: entregue ao chefe, então entregue à chefia.",
dica:"Sem crase antes de verbo e de palavra masculina. Com crase em horas exatas: às 15h."});

Q({id:"n17",t:"mat:3",v:true,f:"Cálculo (regra de três composta)",
e:"Para concluir o levantamento das ocorrências do semestre na base da Guarda Municipal, 12 agentes trabalhando 8 horas por dia precisariam de 15 dias. Após 5 dias de trabalho nesse ritmo, 4 agentes foram remanejados para a ronda escolar, e os restantes passaram a trabalhar 10 horas por dia. Com o mesmo rendimento individual, o coordenador deve prever, para terminar o serviço, mais",
o:[["12 dias.","Total: 12×8×15 = 1.440 horas-agente. Feito: 12×8×5 = 480. Falta: 960. Nova equipe: 8×10 = 80 por dia. 960 ÷ 80 = 12."],
["8 dias.","Manteve 12 agentes com 10 horas (960 ÷ 120). Esqueceu os 4 que foram remanejados."],
["10 dias.","É o que faltaria se nada tivesse mudado (15 − 5)."],
["15 dias.","Manteve 8 horas com 8 agentes (960 ÷ 64). Esqueceu as 10 horas."],
["18 dias.","Dividiu o serviço TODO (1.440) por 80, sem descontar o que já foi feito."]],
base:"Transforme o serviço em uma quantidade única: horas-agente (um agente trabalhando uma hora). Calcule o total, tire o que já foi feito e divida pelo novo ritmo.",
ex:"Se 2 pessoas pintam um muro em 3 horas, o muro “vale” 6 horas de uma pessoa. Uma pessoa sozinha leva 6 horas.",
dica:"Questão em etapas: total, feito, falta, novo ritmo. Escreva os quatro números antes de dividir."});

Q({id:"n18",t:"mat:5",v:true,f:"Lógica proposicional",
e:"No quadro de avisos da base está escrito: “Se o agente está de plantão, então usa o colete.” Para registrar em relatório que essa regra foi descumprida, o supervisor precisa escrever a negação lógica da frase. Ele deve escrever:",
o:[["O agente está de plantão e não usa o colete.","Para mostrar que a regra foi quebrada: a condição aconteceu e o resultado não."],
["Se o agente não está de plantão, então não usa o colete.","Negar as duas partes não nega a frase. Fora do plantão a regra não diz nada."],
["Se o agente não usa o colete, então não está de plantão.","Isso é a contrapositiva: significa o MESMO que a frase original."],
["O agente não está de plantão ou usa o colete.","Também é equivalente à original, não a negação."],
["O agente não está de plantão e não usa o colete.","Sem plantão, a regra nem foi testada."]],
base:"Negar “se A, então B” é dizer “A aconteceu e B não”. A negação começa com “e”, nunca com “se”.",
ex:"Promessa: “se chover, levo guarda-chuva”. Só é mentira se chover e eu não levar.",
dica:"Regra do MANÉ: MAntém a primeira E NEga a segunda."});

Q({id:"n19",t:"inf:3",v:true,f:"Excel: funções SOMASE e CONT.SE",
e:"A guarda Ana controla, numa planilha do Excel, os atendimentos de quatro postos: as células B2, B3, B4 e B5 contêm, respectivamente, 40, 75, 60 e 90. Para o relatório mensal, ela digitou a fórmula\n\n=SOMASE(B2:B5;\">60\")/CONT.SE(B2:B5;\">=60\")\n\nO valor que aparecerá na célula é",
o:[["55.","SOMASE com “>60” soma 75 + 90 = 165 (o 60 fica fora). CONT.SE com “>=60” conta 75, 60 e 90 = 3. 165 ÷ 3 = 55."],
["75.","Somou também o 60 (225 ÷ 3). Mas “>60” não inclui o 60."],
["82,5.","Contou só dois valores (165 ÷ 2). O segundo critério inclui o 60."],
["66,25.","É a média dos quatro valores, ignorando os critérios."],
["3.","É apenas o resultado do CONT.SE."]],
base:"SOMASE soma só o que passa no teste. CONT.SE só conta quantos passam. O sinal = no critério decide se o número da fronteira entra.",
ex:"“Mais de 18 anos” (>18) deixa de fora quem tem 18. “18 ou mais” (>=18) inclui.",
dica:"Quando houver dois critérios na mesma fórmula, compare-os letra por letra."});

Q({id:"n20",t:"mar:10",v:false,f:"DOL Carajás; estudos da UFPA e UFU sobre Marabá",
e:"Para o aniversário de Marabá, uma turma de escola municipal montou um painel com três informações sobre a formação da cidade:\n\nI. A cidade teve origem no encontro dos rios Tocantins e Itacaiúnas.\nII. A Nova Marabá foi planejada na década de 1970, em razão das enchentes que atingiam o núcleo pioneiro.\nIII. O aniversário do município, comemorado em 5 de abril, remete ao ano de 1913.\n\nAo revisar o painel, a professora deve considerar correto o que está em",
o:[["I, II e III.","As três informações descrevem a história do município."],
["I, apenas.","II e III também estão corretas."],
["I e II, apenas.","A III também está certa: comemora-se em 5 de abril a data de 1913."],
["I e III, apenas.","A II também está certa: a Nova Marabá surgiu como resposta às cheias."],
["II e III, apenas.","A I é a informação mais básica: o encontro dos dois rios."]],
base:"A cidade nasceu na beira dos rios, o que facilitava o transporte, mas trazia enchentes. Por isso se planejou um novo núcleo em área mais alta.",
ex:"É como mudar a parte nova da casa para longe de onde sempre alaga, sem abandonar a antiga.",
dica:"Guarde a sequência: rios, 1913, enchentes, Nova Marabá (anos 1970)."});

// Lote 2: dias 1 a 7.
Q({id:"n21",t:"esp-con:2",v:true,f:"Constituição Federal, art. 5º, XVI",
e:"Moradores pretendem reunir-se, sem armas e de forma pacífica, na praça central, para protestar contra a falta de iluminação. Outro grupo já havia convocado, antes, um ato para o mesmo local e horário. Sobre o direito de reunião, é correto afirmar que os moradores",
o:[["não podem frustrar a reunião anteriormente convocada, e precisam apenas dar prévio aviso à autoridade para se reunir.","A Constituição exige aviso, não autorização, e protege quem convocou primeiro."],["dependem de autorização da autoridade competente.","A reunião independe de autorização."],["podem reunir-se sem qualquer comunicação, por se tratar de local público.","O prévio aviso à autoridade é exigido."],["têm preferência, por protestarem contra o poder público.","Não há preferência pelo assunto: vale quem convocou antes."],["só podem reunir-se em local fechado.","O direito é justamente de reunião em locais abertos ao público."]],
base:"Reunião em local público: pacífica, sem armas, sem autorização, com aviso prévio e sem atrapalhar quem marcou antes.",ex:"É como reservar mesa sem pagar taxa: você avisa; não pede permissão. Mas não toma a mesa de quem avisou antes.",dica:"Trocar “aviso” por “autorização” é a pegadinha clássica."});
Q({id:"n22",t:"esp-con:2",v:true,f:"Constituição Federal, art. 5º, XLII a XLIV",
e:"Em uma aula do curso de formação, o instrutor pediu que os guardas conferissem as anotações de um colega sobre três processos fictícios:\n\nI. Um homem foi denunciado pela prática de racismo cometida há muitos anos. Anotação: não cabe fiança, e o passar do tempo não faz o Estado perder o direito de puni-lo, pois o crime é inafiançável e imprescritível.\nII. Um homem foi denunciado por tortura. Anotação: segundo o art. 5º, o crime é imprescritível e insuscetível de graça ou anistia.\nIII. Integrantes de um grupo armado civil foram denunciados por ação contra a ordem constitucional e o Estado Democrático. Anotação: não cabe fiança, e o passar do tempo não faz o Estado perder o direito de puni-los, pois o crime é inafiançável e imprescritível.\n\nDe acordo com o art. 5º da Constituição, estão corretas as anotações",
o:[["I e III, apenas.","Só o racismo e a ação de grupos armados aparecem como imprescritíveis."],["I, apenas.","A anotação III também está certa."],["I e II, apenas.","A II erra: a tortura é inafiançável e sem graça ou anistia, mas a Constituição não a chama de imprescritível neste artigo."],["II e III, apenas.","A II está errada e a I está certa."],["I, II e III.","A anotação II trocou uma característica da tortura."]],
base:"Há dois pacotes. Imprescritíveis: racismo e grupos armados. Sem graça ou anistia: tortura, tráfico, terrorismo e hediondos. Todos são inafiançáveis.",ex:"Imprescritível quer dizer que o Estado não perde o direito de punir pelo passar do tempo.",dica:"Macete: RAção é imprescritível (RAcismo e AÇÃO de grupos armados)."});
Q({id:"n23",t:"esp-con:3",v:true,f:"Constituição Federal, art. 15",
e:"Um cidadão foi condenado criminalmente, com sentença transitada em julgado, e está cumprindo pena. Quanto aos seus direitos políticos, é correto afirmar que eles",
o:[["ficam suspensos enquanto durarem os efeitos da condenação.","É o que prevê o art. 15, III: suspensão temporária."],["são cassados definitivamente.","A Constituição proíbe a cassação de direitos políticos."],["permanecem integrais, pois a pena atinge apenas a liberdade.","A condenação definitiva atinge também os direitos políticos."],["são suspensos apenas se o crime for hediondo.","O texto não faz essa distinção."],["são perdidos até nova inscrição eleitoral autorizada por lei.","Não se trata de perda por tempo indefinido."]],
base:"Direitos políticos não podem ser cassados. Podem ficar suspensos (por um tempo) ou ser perdidos em casos previstos.",ex:"Terminados os efeitos da condenação, a pessoa volta a poder votar e ser votada.",dica:"Viu “cassação”? Desconfie na hora."});
Q({id:"n24",t:"esp-con:4",v:true,f:"Constituição Federal, art. 29",
e:"A Câmara Municipal de um município paraense recém-instalado vai votar a sua lei orgânica. O presidente da Câmara pede à assessoria que informe o rito exigido pela Constituição Federal. A resposta correta é que a lei orgânica deve ser",
o:[["votada em dois turnos, com intervalo mínimo de dez dias, e aprovada por dois terços dos membros da Câmara Municipal.","Reproduz o art. 29, caput."],["votada em turno único e aprovada por maioria absoluta.","São dois turnos e quórum de dois terços."],["enviada à Assembleia Legislativa do Estado, a quem cabe aprová-la.","Quem vota é a própria Câmara Municipal: autonomia do Município."],["votada em dois turnos, com intervalo de cinco dias, e aprovada por três quintos.","Mistura números de outras votações."],["decretada pelo Prefeito, depois de ouvida a Câmara.","Não é decreto do Executivo."]],
base:"A lei orgânica é a “pequena constituição” da cidade, feita pela Câmara com um quórum alto.",ex:"Numa Câmara de 21 vereadores, dois terços são 14.",dica:"2 turnos, 10 dias, 2/3. Os 3/5 são de emenda à Constituição Federal."});
Q({id:"n25",t:"esp-con:4",v:true,f:"Constituição Federal, art. 41",
e:"Aprovada em concurso para cargo efetivo, uma servidora completou dois anos de efetivo exercício. Segundo a Constituição, ela",
o:[["ainda não é estável, pois a estabilidade exige três anos de efetivo exercício.","O art. 41 fala em três anos."],["já é estável, pois passaram dois anos.","O prazo de dois anos era a regra antiga."],["é estável desde a posse, por ter sido concursada.","O concurso é necessário, mas não basta."],["só será estável após cinco anos.","Cinco anos não é o prazo do art. 41."],["nunca será estável, por ocupar cargo efetivo.","É justamente o cargo efetivo que permite a estabilidade."]],
base:"Estabilidade protege o servidor de ser demitido sem os procedimentos previstos. Vem com três anos, para quem é concursado em cargo efetivo.",ex:"Cargo em comissão, de livre nomeação, não gera estabilidade.",dica:"3 anos, cargo efetivo, concurso."});
Q({id:"n26",t:"esp-con:4",v:true,f:"Constituição Federal, art. 31",
e:"A Câmara Municipal vai julgar as contas do Prefeito, que vieram com parecer prévio do Tribunal de Contas. Para que esse parecer deixe de prevalecer, é necessária a decisão de",
o:[["dois terços dos membros da Câmara Municipal.","O art. 31, § 2º, exige dois terços."],["maioria simples dos presentes.","Quórum baixo demais para derrubar parecer técnico."],["maioria absoluta da Câmara.","A Constituição pede mais que isso."],["três quintos da Câmara.","Três quintos é de emenda constitucional."],["decreto do Governador.","O controle externo é da Câmara."]],
base:"Quem fiscaliza o Município por fora é a Câmara, com ajuda do Tribunal de Contas. O parecer técnico só cai com muitos votos.",ex:"Com 21 vereadores, são precisos 14 votos para afastar o parecer.",dica:"Também no art. 31: é proibido criar tribunal de contas municipal."});
Q({id:"n27",t:"esp-con:5",v:true,f:"Constituição Federal, art. 144, §§ 4º, 5º e 8º",
e:"Numa mesma manhã, em Marabá, surgem três demandas:\n\n( ) Apurar a autoria de um golpe aplicado contra um comerciante na semana anterior, no exercício de funções de polícia judiciária.\n( ) Proteger as instalações de uma escola municipal que vinha sendo alvo de depredações.\n( ) Fazer o policiamento ostensivo para preservar a ordem pública durante um evento de rua.\n\nRelacione cada demanda ao órgão que, pela Constituição, tem essa atribuição.\n\n1. Polícia militar\n2. Polícia civil\n3. Guarda municipal\n\nA sequência correta, de cima para baixo, é",
o:[["2, 3, 1.","Civil investiga o golpe, guarda protege a escola municipal, militar faz o policiamento ostensivo do evento."],["1, 3, 2.","Trocou militar e civil."],["2, 1, 3.","A proteção das instalações do Município, como a escola municipal, é da guarda."],["3, 2, 1.","A guarda não exerce polícia judiciária."],["1, 2, 3.","Seguiu a ordem da lista sem ler as demandas."]],
base:"Cada órgão tem um verbo: a militar patrulha ostensivamente, a civil investiga, a guarda protege o patrimônio e os serviços do Município.",ex:"Briga na rua: ostensivo. Descobrir o autor de um golpe: investigação. Vigiar o posto de saúde: guarda.",dica:"Em relacionar colunas, resolva primeiro a mais certa e elimine alternativas."});
Q({id:"n28",t:"esp-con:5",v:true,f:"Constituição Federal, art. 144, § 8º",
e:"Um município paraense com cerca de 30 mil habitantes não possui guarda municipal. Em sessão da Câmara, um vereador afirma que o prefeito está descumprindo a Constituição Federal. Sobre o caso, é correto afirmar que",
o:[["não há descumprimento, pois os Municípios poderão constituir guardas municipais para a proteção de seus bens, serviços e instalações, conforme a lei.","É o texto do § 8º: “poderão” indica que a criação é facultativa."],["há descumprimento, pois os Municípios deverão constituir guarda quando tiverem mais de vinte mil habitantes.","A criação é facultativa. Os 20 mil habitantes são do plano diretor."],["a solução seria o Estado ceder policiais civis, pois as guardas municipais são órgãos da polícia civil cedidos ao Município.","As guardas são instituições municipais."],["o descumprimento é do Governador, pois cabe ao Estado criar e manter as guardas municipais.","Quem constitui a guarda é o Município."],["há descumprimento, pois sem guarda ninguém fará a apuração das infrações penais municipais.","Apuração de infrações penais é da polícia judiciária, não da guarda."]],
base:"“Poderão” significa escolha. O Município decide se cria a guarda.",ex:"Uma cidade pequena pode não ter guarda e não descumpre a Constituição.",dica:"Poderão x deverão: uma palavra decide a questão."});
Q({id:"n29",t:"esp-con:6",v:true,f:"Constituição Federal, art. 182",
e:"Um terreno urbano permanece sem uso, em área incluída no plano diretor, e o dono não cumpre a exigência de aproveitá-lo. Pela Constituição, o Município pode aplicar, sucessivamente,",
o:[["parcelamento ou edificação compulsórios, IPTU progressivo no tempo e desapropriação com pagamento em títulos.","Essa é a ordem do § 4º."],["desapropriação imediata, IPTU progressivo e multa.","A desapropriação é o último passo."],["IPTU progressivo, confisco sem indenização e leilão.","Não há confisco."],["multa diária, prisão do proprietário e desapropriação.","Não existe prisão nesse caso."],["edificação compulsória, usucapião pelo Município e doação.","Usucapião não é sanção urbanística."]],
base:"O Município dá chances em escada: primeiro manda usar, depois o imposto vai aumentando, e só no fim desapropria.",ex:"É como um aviso, depois uma cobrança mais pesada, e por último a retomada com indenização em títulos.",dica:"A palavra “sucessivamente” indica que a ordem importa."});
Q({id:"n30",t:"esp-con:6",v:true,f:"Constituição Federal, art. 183",
e:"Joana ocupa, para morar com a família, há seis anos, sem interrupção nem oposição, uma área urbana particular de 220 m². Não é dona de outro imóvel. Com base na Constituição, ela",
o:[["pode adquirir o domínio, pois preenche os requisitos de área, tempo, moradia e ausência de outro imóvel.","220 m² é menor que 250 e seis anos passam dos cinco."],["não pode, pois são exigidos dez anos de posse.","A exigência é de cinco anos."],["não pode, pois a área máxima é de 200 m².","O limite é 250 m²."],["pode, ainda que a área fosse pública.","Imóveis públicos não são adquiridos por usucapião."],["só pode se pagar ao dono o valor do terreno.","Na usucapião não há pagamento."]],
base:"Usucapião é virar dono por usar, cuidar e morar por um tempo, sem ninguém contestar.",ex:"Se fosse um terreno da prefeitura, não valeria, por mais anos que passassem.",dica:"Guarde 250 e 5."});
Q({id:"n31",t:"esp-con:7",v:false,f:"Constituição Federal, art. 5º, § 3º",
e:"O Brasil assinou um tratado internacional sobre direitos humanos, e um grupo de parlamentares quer que ele passe a ter a mesma força de uma emenda constitucional. Para isso, o tratado deve ser aprovado",
o:[["em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros.","É o rito do § 3º."],["em sessão conjunta, em turno único, por maioria absoluta.","São duas Casas separadas, em dois turnos."],["apenas pelo Senado, por dois terços.","Precisa da Câmara e do Senado."],["por plebiscito, com maioria simples.","Não há consulta popular nesse rito."],["pelo Supremo Tribunal Federal, por maioria.","O STF não aprova tratados."]],
base:"Se o tratado passa pelo mesmo rito de uma emenda, ganha o mesmo peso dela.",ex:"A Convenção sobre os Direitos das Pessoas com Deficiência foi aprovada assim.",dica:"2 Casas, 2 turnos, 3/5."});
Q({id:"n32",t:"esp-con:7",v:false,f:"Teoria geral dos Direitos Humanos; DUDH (1948)",
e:"Na sala da base, três guardas comentam a notícia de que um preso foi agredido dentro de uma cela.\n\nFábio: “Os direitos humanos são universais e alcançam todas as pessoas, inclusive esse preso.”\nGisele: “Enquanto cumpre pena, o preso perde a proteção dos direitos humanos.”\nHélio: “A Declaração Universal dos Direitos Humanos, referência no assunto, foi proclamada em 1948.”\n\nEstá correto o que disseram",
o:[["Fábio e Hélio, apenas.","A fala de Gisele contraria a universalidade."],["Fábio, apenas.","Hélio também acertou: a Declaração Universal é de 1948."],["Gisele e Hélio, apenas.","Gisele errou e Fábio acertou."],["Fábio e Gisele, apenas.","Gisele errou."],["Fábio, Gisele e Hélio.","A fala de Gisele não se sustenta: a pena restringe a liberdade, não a dignidade."]],
base:"Direitos humanos acompanham a pessoa sempre, mesmo quando ela errou.",ex:"Quem está preso não sai quando quer, mas não pode ser torturado.",dica:"Para um agente de segurança, essa ideia aparece em casos práticos."});
Q({id:"n33",t:"por:2",v:true,f:"Teoria dos tipos e gêneros textuais",
e:"Ao assumir o turno, o guarda Davi encontrou colado na porta da base o aviso abaixo.\n\n“Antes de deixar o posto, confira as portas, registre as ocorrências no livro e entregue o rádio ao responsável pelo turno seguinte.”\n\nNum exercício do curso de redação, Davi precisa classificar esse aviso. Ele deve dizer que nele predomina a tipologia",
o:[["injuntiva, pois orienta o comportamento do leitor por meio de comandos.","“Confira”, “registre” e “entregue” são ordens."],["narrativa, pois apresenta ações em sequência.","Há sequência, mas nada é contado como fato ocorrido: são instruções."],["descritiva, pois caracteriza o posto de trabalho.","Não se diz como é o posto."],["dissertativa, pois defende uma opinião sobre segurança.","Não há tese nem argumentos."],["expositiva, pois explica o funcionamento do rádio.","Nada é explicado."]],
base:"Pergunte para que o texto serve: contar, mostrar, defender ou mandar fazer.",ex:"Manual, receita e regulamento usam muito o tipo injuntivo.",dica:"Verbos no imperativo entregam a resposta."});
Q({id:"n34",t:"por:2",v:true,f:"Teoria dos tipos e gêneros textuais",
e:"Na sala da base, a guarda Lúcia lê no jornal da cidade um texto sem assinatura que defende, com argumentos, a posição do próprio jornal sobre o fechamento de uma ponte. Para um trabalho do curso, ela deve identificar esse gênero textual como",
o:[["editorial.","Opinião do veículo, em geral sem assinatura."],["notícia.","A notícia informa o fato, sem defender posição."],["reportagem.","Aprofunda um tema, com apuração, mas não é a voz oficial do jornal."],["crônica.","Texto mais pessoal, a partir do cotidiano."],["carta do leitor.","É escrita e assinada pelo leitor."]],
base:"Gênero se reconhece por quem escreve, para quem e com que finalidade.",ex:"“A ponte foi fechada ontem” é notícia. “A prefeitura precisa agir” é opinião.",dica:"Sem assinatura + posição do jornal = editorial."});
Q({id:"n35",t:"por:3",v:true,f:"Acordo Ortográfico; regras de acentuação",
e:"Ao revisar o boletim informativo da Guarda, a servidora Carla encontrou cinco listas de palavras digitadas por colegas. Apenas uma delas tem todas as palavras grafadas corretamente, de acordo com o Acordo Ortográfico. Carla deve aprovar a lista",
o:[["ideia, herói, polícia, relatórios","“Ideia” perdeu o acento; “herói” mantém por ser oxítona; “polícia” e “relatórios” são paroxítonas terminadas em ditongo."],["idéia, herói, polícia, relatórios","“Ideia” não tem mais acento."],["ideia, heroi, polícia, relatórios","“Herói” continua acentuado."],["ideia, herói, policia, relatórios","“Polícia” (a instituição) tem acento."],["jibóia, herói, polícia, relatórios","“Jiboia” perdeu o acento."]],
base:"O acordo tirou o acento de ei e oi abertos só nas paroxítonas.",ex:"i-DEI-a (força no meio): sem acento. he-RÓI (força no fim): com acento.",dica:"Ache a sílaba forte antes de decidir."});
Q({id:"n36",t:"por:5",v:true,f:"Gramática normativa (classes de palavras)",
e:"Ao revisar um relatório de ocorrência, o inspetor leu a frase “O agente, embora cansado, falou baixo e manteve a calma”. Para explicar a um guarda recém-empossado a função das palavras “embora”, “cansado” e “baixo”, ele deve classificá-las, respectivamente, como",
o:[["conjunção, adjetivo e advérbio.","“Embora” liga com ideia de concessão; “cansado” qualifica o agente; “baixo” diz como falou."],["advérbio, adjetivo e adjetivo.","“Baixo” modifica o verbo, então é advérbio."],["preposição, verbo e advérbio.","“Cansado” aqui é qualidade do agente."],["conjunção, advérbio e adjetivo.","Trocou as duas últimas."],["pronome, adjetivo e advérbio.","“Embora” não substitui nome."]],
base:"Veja o que a palavra faz na frase: liga, qualifica ou modifica a ação.",ex:"Se o agente fosse uma agente, seria “cansada”, mas continuaria falando “baixo”. Advérbio não muda.",dica:"Teste do feminino ou plural para separar adjetivo de advérbio."});
Q({id:"n37",t:"por:5",v:true,f:"Gramática normativa (conjunções)",
e:"Ao revisar um relatório, o coordenador encontrou a frase “A equipe manteve a ronda, embora chovesse muito” e quer trocar o conectivo sem alterar o sentido. Ele deve reescrevê-la assim:",
o:[["A equipe manteve a ronda, ainda que chovesse muito.","“Ainda que” também indica concessão."],["A equipe manteve a ronda, porque chovia muito.","Vira causa."],["A equipe manteve a ronda, desde que chovesse muito.","Vira condição."],["A equipe manteve a ronda, para que chovesse muito.","Vira finalidade."],["A equipe manteve a ronda, portanto choveu muito.","Vira conclusão."]],
base:"Concessão é o “apesar disso”: há um obstáculo, mas a ação acontece.",ex:"Embora cansado, estudei. Ou seja: o cansaço não me impediu.",dica:"Concessivas: embora, ainda que, mesmo que, conquanto."});
Q({id:"n38",t:"mar:1",v:true,f:"FAPESPA, perfil de Marabá (seção 2.2)",
e:"Na rodoviária de Marabá, um turista pergunta ao guarda municipal de serviço quais municípios fazem divisa com Marabá, pois pretende visitá-los nos próximos dias. Uma resposta correta do guarda seria citar",
o:[["Itupiranga, São João do Araguaia e Parauapebas.","Aparecem nos limites norte, leste e sul."],["Altamira, Santarém e Itupiranga.","Santarém fica no oeste do Pará, longe dali."],["Tucuruí, Redenção e Castanhal.","Nenhum dos três está na lista de limites."],["Belém, Parauapebas e Jacundá.","Belém não faz divisa com Marabá."],["Xinguara, Altamira e Paragominas.","Nenhum dos três está na lista."]],
base:"Os vizinhos formam uma roda em volta do município. Guarde alguns de cada lado.",ex:"Norte: Itupiranga. Leste: São João do Araguaia. Sul: Parauapebas. Oeste: São Félix do Xingu.",dica:"Cidades grandes e famosas, mas distantes, costumam ser as alternativas falsas."});
Q({id:"n39",t:"mar:1",v:true,f:"FAPESPA, perfil de Marabá (seção 2.2)",
e:"Durante a ronda escolar, uma aluna da rede municipal de Marabá pede ajuda ao guarda para um trabalho de Geografia: ela precisa saber com qual município Marabá faz limite a oeste. O guarda deve responder que é",
o:[["São Félix do Xingu.","É o único apontado no limite oeste."],["Bom Jesus do Tocantins.","Fica a leste."],["Rondon do Pará.","Fica ao norte."],["Curionópolis.","Fica ao sul."],["São Domingos do Araguaia.","Fica a leste."]],
base:"Cada lado tem sua turma. No oeste, só São Félix do Xingu.",ex:"“Araguaia” no nome costuma indicar o lado leste ou sul.",dica:"Oeste = Xingu."});
Q({id:"n40",t:"mar:2",v:true,f:"FAPESPA, perfil de Marabá (seção 2.8)",
e:"Para a feira de ciências de uma escola municipal de Marabá, um grupo de alunos prepara uma maquete sobre a hidrografia do município. Para que a legenda esteja correta, ela deve informar que Marabá integra a bacia",
o:[["Tocantins-Araguaia, tendo como principais rios o Tocantins e o Itacaiúnas.","É a informação da FAPESPA."],["Amazônica, tendo como principal rio o Tapajós.","O Tapajós fica no oeste do Pará."],["do Xingu, tendo como principal rio o Iriri.","Não é a bacia indicada para Marabá."],["Tocantins-Araguaia, tendo como principais rios o Guamá e o Capim.","A bacia está certa, os rios não."],["do Atlântico Nordeste, tendo como principal rio o Gurupi.","Outra região."]],
base:"A cidade se desenvolveu no encontro do Itacaiúnas com o Tocantins.",ex:"Os rios servem para pesca, transporte e turismo.",dica:"Alternativa com metade certa e metade errada é comum."});
Q({id:"n41",t:"mar:2",v:true,f:"FAPESPA, perfil de Marabá (seções 2.4, 2.8 e 2.9)",
e:"Durante um passeio pela orla com um grupo de visitantes, um guarda municipal fez três afirmações sobre o meio físico de Marabá:\n\nI. O clima é equatorial úmido.\nII. A vegetação original é de floresta ombrófila, em formas aberta e densa.\nIII. Os rios Itacaiúnas e Tocantins são usados para pesca, transporte fluvial e turismo.\n\nEstá correto o que o guarda disse em",
o:[["I, II e III.","As três seguem o perfil municipal."],["I, apenas.","II e III também estão certas."],["I e III, apenas.","A II também está certa."],["II e III, apenas.","A I também está certa."],["III, apenas.","I e II também estão certas."]],
base:"Calor, muita chuva, floresta e rios importantes: o retrato da região.",ex:"“Ombrófila” quer dizer amiga da chuva.",dica:"Quando as três são plausíveis e você conhece todas, não invente erro."});
Q({id:"n42",t:"mar:10",v:true,f:"FAPESPA, perfil de Marabá (seção 1.1)",
e:"A Câmara Municipal de Marabá prepara uma sessão solene sobre a história da cidade, e o servidor responsável precisa redigir o convite com as datas corretas da criação e da instalação do município. Ele deve escrever que",
o:[["o município foi criado em fevereiro de 1913 e instalado em 5 de abril do mesmo ano.","Lei de 27 de fevereiro; instalação em 5 de abril."],["o município foi criado em 1923 e instalado em 1931.","1923 é quando a sede virou cidade."],["o município foi criado em 1895 e elevado a cidade em 1913.","1895 é a povoação."],["o município foi instalado em 1948, ao se separar de Itupiranga.","Foi Itupiranga que saiu de Marabá."],["o município foi criado em 1961, desmembrado de São João do Araguaia.","Em 1961 São João do Araguaia foi emancipado."]],
base:"São marcos diferentes: povoação, criação do município, instalação e título de cidade.",ex:"Povoação 1895 → criação e instalação 1913 → cidade 1923.",dica:"A banca gosta de trocar um marco pelo outro."});
