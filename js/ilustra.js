// Ilustrações das páginas do Material: desenhos simples em SVG, feitos para este caderno.
// Cada página da aula ganha o desenho cujo tema mais combina com o título e o começo do texto.
// As cores vêm das variáveis do tema (dia e noite), então os desenhos acompanham o modo noite.
const Ilustra=(()=>{
  const D={
  predio:'<path class="b" d="M36 60 100 24l64 36Z"/><path class="w" d="M44 60h112v8H44Z"/><path d="M58 68v44M79 68v44M100 68v44M121 68v44M142 68v44"/><path class="w" d="M34 112h132v12H34Z"/><path d="M100 24V6"/><path class="d" d="M100 6h20l-5 6 5 6h-20Z"/>',
  balanca:'<path d="M100 26v88M74 122h52"/><path class="w" d="M84 114h32v8H84Z"/><path d="M46 40h108M46 40 30 82M46 40l16 42M154 40l-16 42M154 40l16 42"/><circle class="b" cx="100" cy="24" r="6"/><path class="b" d="M26 82h40a20 12 0 0 1-40 0Z"/><path class="b" d="M134 82h40a20 12 0 0 1-40 0Z"/>',
  livro:'<path class="w" d="M100 34C80 24 52 24 28 30v84c24-6 52-6 72 4Z"/><path class="w" d="M100 34c20-10 48-10 72-4v84c-24-6-52-6-72 4Z"/><path d="M100 34v84M42 48h42M42 60h44M42 72h36M42 84h42M42 96h30"/><text class="tx" x="136" y="94" font-size="50" text-anchor="middle">§</text>',
  escudo:'<path class="a" d="M100 14l50 16v38c0 28-22 46-50 58-28-12-50-30-50-58V30Z"/><path class="b" d="m100 42 8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2Z"/>',
  poderes:'<path d="M14 114h172"/><path class="b" d="M24 52h44v62H24Z"/><path class="e" d="M78 36h44v78H78Z"/><path class="g" d="M132 52h44v62h-44Z"/><text class="tx" x="46" y="92" font-size="30" text-anchor="middle">L</text><text class="tx" x="100" y="84" font-size="30" text-anchor="middle">E</text><text class="tx" x="154" y="92" font-size="30" text-anchor="middle">J</text>',
  urna:'<path class="b" d="M86 64 90 18h30l-4 46"/><path class="sc" d="m96 38 6 6 10-12"/><path class="w" d="M46 62h108v60H46Z"/><path d="M80 62h40"/><text class="tx" x="100" y="102" font-size="26" text-anchor="middle">voto</text>',
  pessoas:'<circle class="b" cx="62" cy="52" r="14"/><path class="b" d="M36 120c0-32 52-32 52 0Z"/><circle class="e" cx="138" cy="52" r="14"/><path class="e" d="M112 120c0-32 52-32 52 0Z"/><circle class="g" cx="100" cy="42" r="16"/><path class="g" d="M70 122c0-40 60-40 60 0Z"/>',
  mapa:'<path class="g" d="m28 30 42-10 60 14 42-10v86l-42 10-60-14-42 10Z"/><path d="M70 20v86M130 34v86"/><path class="sa" d="M32 84c26-10 44 10 74-4s46-16 62-8" stroke-dasharray="6 6"/><path class="d" d="M112 72C98 54 98 34 112 32c14 2 14 22 0 40Z"/><circle class="w" cx="112" cy="46" r="5"/>',
  rio:'<circle class="b" cx="160" cy="32" r="13"/><path d="M100 72V34"/><path class="w" d="M100 36l28 32h-28Z"/><path class="b" d="M66 72h68l-10 14H76Z"/><path class="sa" d="M14 96q14-9 28 0t28 0 28 0 28 0 28 0 28 0M30 112q14-9 28 0t28 0 28 0 28 0 28 0M50 128q14-9 28 0t28 0 28 0 28 0"/>',
  arvore:'<path class="m" d="M92 122V74h16v48Z"/><path class="g" d="M58 76c-20-4-18-30 2-32 0-20 28-26 38-14 12-14 40-6 38 14 22 2 22 30 2 32Z"/><path d="M44 122h112"/><circle class="m" cx="76" cy="58" r="4"/><circle class="m" cx="118" cy="48" r="4"/><circle class="m" cx="124" cy="66" r="4"/>',
  clima:'<circle class="b" cx="70" cy="50" r="20"/><path d="M70 18v-8M38 50h-8M102 50h8M48 28l-6-6M92 28l6-6M48 72l-6 6"/><path class="w" d="M88 94c-14 0-14-20 2-20 2-16 28-20 36-6 18-6 32 10 20 26Z"/><path class="sa" d="m100 104-4 12M120 104l-4 12M140 104l-4 12"/>',
  algemas:'<circle class="w" cx="64" cy="80" r="28"/><circle cx="64" cy="80" r="18"/><circle class="w" cx="136" cy="80" r="28"/><circle cx="136" cy="80" r="18"/><path class="b" d="M80 52h12v14H80ZM108 52h12v14h-12Z"/><path d="M92 58q8-10 16 0"/>',
  lupa:'<path d="m112 88 40 38" stroke-width="12"/><circle class="w" cx="86" cy="62" r="36"/><path class="sa" d="M70 74c-4-22 30-28 34-8M78 80c-2-16 20-18 20-4 0 6-2 12-8 16M88 68c2 8-2 16-8 20M62 62c2-14 16-20 28-18"/>',
  casa:'<path class="w" d="M52 64h96v58H52Z"/><path class="d" d="M34 68 100 20l66 48Z"/><path class="b" d="M88 88h24v34H88Z"/><circle cx="106" cy="106" r="2"/><path class="a" d="M62 78h18v16H62ZM120 78h18v16h-18Z"/><path d="M40 122h120"/>',
  alvo:'<circle class="w" cx="96" cy="72" r="48"/><circle class="d" cx="96" cy="72" r="34"/><circle class="w" cx="96" cy="72" r="20"/><circle class="d" cx="96" cy="72" r="8"/><path d="m98 70 52-46"/><path class="b" d="m150 24 2-14 10 10Z"/>',
  documento:'<path class="w" d="M54 14h74l20 20v92H54Z"/><path d="M128 14v20h20M68 46h60M68 58h64M68 70h52M68 82h60"/><circle class="sd" cx="124" cy="106" r="14"/><path class="sd" d="M116 106h16M124 98v16"/><path class="sa" d="M64 108c8-10 12 6 20-4s10 4 18-2"/>',
  moeda:'<path class="g" d="M24 34h112v60H24Z"/><circle class="w" cx="80" cy="64" r="18"/><text class="tx" x="80" y="72" font-size="22" text-anchor="middle">R$</text><path class="b" d="M126 116v-8a26 9 0 0 1 52 0v8a26 9 0 0 1-52 0Z"/><path class="b" d="M126 100v-8a26 9 0 0 1 52 0v8a26 9 0 0 1-52 0Z"/><ellipse class="b" cx="152" cy="92" rx="26" ry="9"/>',
  alerta:'<path class="b" d="M100 16 172 122H28Z"/><path d="M100 50v38" stroke-width="9"/><circle class="t" cx="100" cy="104" r="6"/>',
  lampada:'<path class="b" d="M100 16c-28 0-42 26-30 48 6 10 12 16 12 28h36c0-12 6-18 12-28 12-22-2-48-30-48Z"/><path d="M84 100h32M86 110h28M92 120h16M50 28l-10-6M150 28l10-6M42 60H30M158 60h12"/><path d="m90 70 5-12 5 12 5-12 5 12"/>',
  alfinete:'<path class="b" d="M46 28h108v70l-24 26H46Z"/><path class="w" d="M154 98h-24v26"/><path d="M62 58h74M62 74h62M62 90h50"/><circle class="d" cx="100" cy="28" r="10"/>',
  prancheta:'<path class="m" d="M50 20h100v108H50Z"/><path class="w" d="M60 32h80v86H60Z"/><path class="w" d="M80 14h40v14H80Z"/><path class="sc" d="m68 52 5 5 9-10M68 74l5 5 9-10M68 96l5 5 9-10"/><path d="M90 52h40M90 74h40M90 96h32"/>',
  calendario:'<path class="w" d="M42 30h116v94H42Z"/><path class="d" d="M42 30h116v22H42Z"/><path d="M70 20v18M130 20v18M58 70h10M82 70h10M106 70h10M130 70h10M58 88h10M82 88h10M106 88h10M130 88h10M58 106h10M82 106h10"/><circle class="sd" cx="111" cy="106" r="11"/>',
  crianca:'<path class="e" d="m130 14 28 28-28 28-28-28Z"/><path d="M130 14v56M102 42h56"/><path d="M130 70q-6 10 0 18t0 18"/><path class="b" d="m124 84 12 4-12 4ZM124 100l12 4-12 4Z"/><path d="M130 70 70 98" stroke-dasharray="3 5"/><circle class="b" cx="62" cy="88" r="10"/><path d="M62 98v20M62 104l-12 8M62 104l10-8M62 118l-9 12M62 118l9 12"/>',
  maos:'<path class="e" d="M36 82c16 18 38 32 64 34 26-2 48-16 64-34l8 8c-16 24-42 38-72 38s-56-14-72-38Z"/><path class="d" d="M100 58c-12-18-36-12-30 8 4 12 30 26 30 26s26-14 30-26c6-20-18-26-30-8Z"/>',
  megafone:'<path class="b" d="m60 58 70-30v84L60 82Z"/><path class="w" d="M38 56h22v28H38Z"/><path d="m70 84 6 26h12l-4-24"/><path class="sa" d="M146 48q12 22 0 44M160 36q18 34 0 68"/>',
  hierarquia:'<path class="a" d="M78 14h44v26H78Z"/><path d="M100 40v14M48 54h104M48 54v14M100 54v14M152 54v14M100 92v12M76 104h48M76 104v8M124 104v8"/><path class="b" d="M28 68h40v24H28ZM80 68h40v24H80ZM132 68h40v24h-40Z"/><path class="g" d="M58 112h36v18H58ZM106 112h36v18h-36Z"/>',
  drogas:'<g transform="rotate(-35 100 70)"><path class="w" d="M76 56h48a14 14 0 0 1 0 28H76a14 14 0 0 1 0-28Z"/><path class="e" d="M100 56h24a14 14 0 0 1 0 28h-24Z"/></g><circle class="sd" cx="100" cy="70" r="50" stroke-width="7"/><path class="sd" d="m65 35 70 70" stroke-width="7"/>',
  letras:'<text class="tx mao" x="80" y="100" font-size="80" text-anchor="middle">Aa</text><g transform="rotate(32 152 70)"><path class="b" d="M144 22h16v70h-16Z"/><path class="w" d="m144 92 8 18 8-18Z"/><path class="d" d="M144 14h16v8h-16Z"/></g><path class="sd" d="M34 116c30 6 64 6 96 0"/>',
  balao:'<path class="w" d="M40 18h80a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H70L50 92V74H40a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10Z"/><path d="M46 36h66M46 50h52"/><path class="b" d="M100 64h62a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10h-6v16l-18-16h-38a10 10 0 0 1-10-10V74a10 10 0 0 1 10-10Z"/><text class="tx mao" x="131" y="100" font-size="34" text-anchor="middle">?!</text>',
  conta:'<path class="w" d="M28 22h144v92H28Z"/><path d="M60 114l-8 16M140 114l8 16"/><text class="tx mao" x="100" y="62" font-size="30" text-anchor="middle">2x + 3 = 11</text><text class="tx mao d" x="100" y="98" font-size="30" text-anchor="middle">x = 4</text>',
  geometria:'<path class="b" d="M28 120h62L28 50Z"/><path d="M28 110h10v10"/><path class="e" d="M104 72h48v48h-48Z"/><circle class="g" cx="150" cy="42" r="22"/><path d="M150 42h22" stroke-dasharray="3 4"/>',
  grafico:'<path d="M34 18v104h144"/><path class="b" d="M50 82h22v40H50Z"/><path class="a" d="M82 58h22v64H82Z"/><path class="g" d="M114 72h22v50h-22Z"/><path class="e" d="M146 40h22v82h-22Z"/><path class="sd" d="m60 70 34-24 34 14 32-32"/>',
  logica:'<circle class="b op" cx="80" cy="66" r="40"/><circle class="e op" cx="120" cy="66" r="40"/><text class="tx" x="100" y="74" font-size="24" text-anchor="middle">∧</text><text class="tx mao" x="34" y="130" font-size="30">V</text><text class="tx mao d" x="156" y="130" font-size="30">F</text>',
  computador:'<path class="w" d="M38 18h124v80H38Z"/><path class="a" d="M48 28h104v60H48Z"/><path class="w" d="M58 38h30v20H58ZM96 38h30v20H96Z"/><path d="M90 98l-4 16h28l-4-16"/><path class="w" d="M42 116h116v12H42Z"/>',
  chip:'<path class="a" d="M62 32h76v76H62Z"/><path class="b" d="M82 52h36v36H82Z"/><path d="M76 32V20M92 32V20M108 32V20M124 32V20M76 108v12M92 108v12M108 108v12M124 108v12M62 46H50M62 62H50M62 78H50M62 94H50M138 46h12M138 62h12M138 78h12M138 94h12"/>',
  rede:'<path class="w" d="M62 74c-20 0-20-28 2-28 2-22 34-28 46-10 18-12 44 0 40 20 18 2 18 18 0 18Z"/><path d="M100 74v18M50 92h100M50 92v12M100 92v12M150 92v12"/><path class="b" d="M38 104h24v18H38ZM88 104h24v18H88ZM138 104h24v18h-24Z"/>',
  cadeado:'<path d="M72 64V44a28 28 0 0 1 56 0v20" stroke-width="9"/><path class="b" d="M56 62h88v62H56Z"/><circle class="t" cx="100" cy="88" r="8"/><path d="M100 92v16" stroke-width="6"/>',
  reuniao:'<path class="w" d="M38 16h124v84H38Z"/><path class="b" d="M46 24h52v36H46Z"/><path class="g" d="M102 24h52v36h-52Z"/><path class="e" d="M46 64h52v30H46Z"/><path class="a" d="M102 64h52v30h-52Z"/><circle class="w" cx="72" cy="38" r="6"/><circle class="w" cx="128" cy="38" r="6"/><circle class="w" cx="72" cy="76" r="6"/><circle class="w" cx="128" cy="76" r="6"/><path class="w" d="M26 100h148l-10 14H36Z"/>',
  estrada:'<path d="M8 24h184"/><path class="f" d="M84 24h32l64 100H20Z"/><path class="sw" d="M100 30v92" stroke-dasharray="12 10"/><path class="g" d="M30 24c0-14 18-14 18 0ZM160 24c0-12 16-12 16 0Z"/>',
  fabrica:'<path class="w" d="M24 122V72l32 16V72l32 16V72l32 16v34Z"/><path class="d" d="M128 40h16v82h-16ZM152 56h14v66h-14Z"/><path class="sf" d="M136 34c-8-8 4-14-2-22M159 50c-8-8 4-14-2-22"/><path class="b" d="M36 98h14v12H36ZM68 98h14v12H68ZM100 98h14v12h-14Z"/><path d="M14 122h172"/>',
  pergaminho:'<path class="b" d="M54 30h92v84H54Z"/><path class="m" d="M44 22h112a7 7 0 0 1 0 14H44a7 7 0 0 1 0-14ZM44 108h112a7 7 0 0 1 0 14H44a7 7 0 0 1 0-14Z"/><path d="M66 52h68M66 66h60M66 80h68M66 94h44"/><path class="w" d="M146 96c18-30 28-56 26-70-16 10-28 34-32 74Z"/>',
  oca:'<circle class="b" cx="160" cy="30" r="12"/><path class="m" d="M30 120c0-70 140-70 140 0Z"/><path d="M50 120c2-38 22-54 50-58M150 120c-2-38-22-54-50-58M100 62v58M40 96h120"/><path class="t" d="M88 120v-16a12 12 0 0 1 24 0v16Z"/>',
  camera:'<path class="w" d="m74 44 8-14h36l8 14"/><path class="w" d="M36 44h128v76H36Z"/><circle class="a" cx="100" cy="82" r="26"/><circle class="w" cx="100" cy="82" r="12"/><path class="b" d="M140 54h14v10h-14Z"/>',
  mascaras:'<path class="a" d="M100 46c12-6 44-6 62 0 0 46-14 70-32 70s-30-24-30-70Z"/><path d="M112 66q6 6 12 0M136 66q6 6 12 0M116 98q14-12 30 0"/><path class="b" d="M38 32c20-6 52-6 66 2 0 46-14 70-32 70S38 78 38 32Z"/><path d="M52 52q6-6 12 0M78 52q6-6 12 0M56 76q16 14 30 0"/>',
  bandeira:'<path d="M58 18v110M40 128h36"/><path class="b" d="M58 24c30-10 50 14 92 2v50c-42 12-62-12-92-2Z"/><circle class="a" cx="104" cy="50" r="10"/>',
  igualdade:'<circle class="m" cx="64" cy="44" r="14"/><path class="m" d="M40 120c0-34 48-34 48 0Z"/><circle class="b" cx="136" cy="44" r="14"/><path class="b" d="M112 120c0-34 48-34 48 0Z"/><path d="M84 92q16 10 32 0"/><path class="d" d="M100 34c-6-9-18-6-15 4 2 6 15 13 15 13s13-7 15-13c3-10-9-13-15-4Z"/>',
  saude:'<path class="d" d="M80 28h28v26h26v28h-26v26H80V82H54V54h26Z"/><path class="b" d="M154 18h18v108h-18Z"/><path d="M154 32h9M154 46h5M154 60h9M154 74h5M154 88h9M154 102h5M154 116h9"/>',
  cronometro:'<path class="b" d="M92 16h16v14H92Z"/><path d="m134 42 8-8"/><circle class="w" cx="100" cy="76" r="44"/><path d="M100 40v8M136 76h-8M100 112v-8M64 76h8"/><path class="sd" d="m100 76 20-26"/><circle class="t" cx="100" cy="76" r="4"/>',
  martelo:'<g transform="rotate(-30 100 56)"><path class="m" d="M70 40h60v30H70Z"/><path class="b" d="M62 34h12v42H62ZM126 34h12v42h-12Z"/><path class="m" d="M96 70h8v58h-8Z"/></g><path class="m" d="M30 112h84v14H30Z"/>',
  evidencia:'<path class="w" d="M60 28h80v96H60Z"/><path class="d" d="M60 28h80v12H60Z"/><path class="b" d="M70 50h60v28H70Z"/><path d="M78 60h44M78 70h30"/><path class="sa" d="M86 104c0-14 28-14 28 0M93 108c0-7 14-7 14 0"/>',
  globo:'<circle class="a" cx="100" cy="66" r="48"/><ellipse cx="100" cy="66" rx="20" ry="48"/><path d="M52 66h96M58 42h84M58 90h84M100 114v12M78 128h44"/>'
  };
  // Palavras de cada tema (sem acento). Termo terminado em $ vale só como palavra inteira.
  const T={
  predio:"prefeit municipio administracao orgao estado$ ente$ entes governo camara vereador federac secretar servidor autarqu descentraliz desconcentr centraliz",
  balanca:"justica principio igualdade direito legalidade moralidade isonomia regime ilicitude excludente legitima convalidac anulac revogac",
  livro:"lei$ leis$ constitui artigo codigo estatuto decreto norma codificac fonte titulo emenda capitulo",
  escudo:"guarda guardas seguranca$ policia protec patrulh susp$ pnspds prerrogativ",
  poderes:"poderes separacao legislativo executivo judiciario",
  urna:"voto eleitor eleic alistament elegib inelegib plebiscito politic sufragio soberania",
  pessoas:"povo populac censo pessoas cidad sociais social$ habitantes formou urbana$",
  mapa:"localiza limite vizinh territor bairro onde$ dividid nucleo folhas relevo",
  rio:"rio$ rios$ hidrograf bacia cheia enchent praia tocantins araguaia itacaiunas pontal agua",
  arvore:"vegetac floresta ambient protegid castanh natureza ecoturismo solo",
  clima:"clima chuv seca$ estac",
  algemas:"prisao prisoes preso flagrante cautelar cautelares fianca preventiva domiciliar cela liberdade$",
  lupa:"inquerito investiga prova provas pericia perito corpo diligenc indicio laudo exame valorac elementos",
  casa:"domicil casa inviolab mandado domestic imovel usucapiao moradia plano$ diretor desapropriac",
  alvo:"arma$ armas porte tiro disparo desarmamento sinarm cacs$ calibre treinamento municao",
  documento:"document certid falsific falsidade registro certificado requeriment oficio oficiais edital formulario identidade sinal",
  moeda:"moeda dinheiro patrimon furto roubo extorsao peculato corrupc concussao tribut juros lucro prejuizo bolsa gratificac adicionais orcamento financeir indeniz apropriac estelionato receptac descaminho contrabando vista$ parcelado comercial",
  alerta:"pegadinha armadilha cuidado banca vedac proib inaptid elimin impossivel erro$ confunda",
  calendario:"prazo prazos tempo anterioridade mandato jornada ferias licenc prescric linha estagio idade idades calendario quando$ depois$ antes$",
  crianca:"crianca criancas adolescent eca$ vulnerav tutelar infracional socioeducativ",
  maos:"maria penha feminicid mulher mulheres violencia protetivas vitima vicaricid dignidade estupro sexual",
  megafone:"ouvidor ouvidoria reclamac denunc participac comunicac publicidade acionad",
  hierarquia:"hierarq comando chefia chefias carreira promoc cargo cargos composic estrutura superintend pelot quadro provimento posse secretario disciplina corregedor substitut",
  drogas:"droga drogas entorpecent trafico usuario sisnad",
  letras:"palavra palavras ortograf acentu crase hifen silab prefixo sufixo radica derivac classes substantiv adjetiv pronome pronomes verbo verbos adverb preposic conjunc concordanc regencia colocac enclise proclise mesoclise sujeito predicado oracao periodo virgula pontuac vozes letras",
  balao:"leitura ler$ interpret texto textos textual sentido semantic coesao pressupost subentend inferir sinonim denotac conotac expressoes linguagem generos",
  conta:"equac sistemas bhaskara fracoes razao proporc rateio porcentag percentual divisao soma calcul enunciado",
  geometria:"perimetro area$ triangulo pitagoras circul circunfer quadrilater escala trapezio postes faixas",
  grafico:"tabela grafic media mediana moda dispersao desvio frequenc indicador estatist ocorrencias variacao estimativ numero$ cresceu",
  logica:"proposic conectivos tabela-verdade negac equivalenc conjuntos diagrama sequenc contagem logic condicional",
  computador:"hardware software firmware windows trabalho$ iniciar tarefas explorador pasta pastas lixeira atalho atalhos office word excel powerpoint planilha impress periferic arquivo arquivos extens copiar slide",
  chip:"processador cpu$ ucp$ memoria memorias ram$ rom$ cache placa armazenamento hd$ ssd$ unidades medida$",
  rede:"internet rede redes ip$ dns$ url$ dominio protocolo intranet extranet nuvem navegador buscador site cookies historico download correio web sincroniz",
  cadeado:"senha senhas autentic malware virus golpe golpes ataque criptograf assinatura https backup privativ anonima pilares seguranca$",
  reuniao:"reuniao teams meet zoom videoconfer on-line",
  estrada:"estrada estradas rodovia ferrovia transamazonica belem-brasilia chega pin$ caminho",
  fabrica:"siderurg carvao industri minera carajas pelada tucurui garimpo diamante diamantes economia",
  pergaminho:"historia origem expedic burgo caucho caucheiros fundac emancipac ciclos oligarq guerrilha ditadura primeiras seculo",
  oca:"indigena indigenas povos aldeia",
  camera:"turismo turist praias evento eventos negocios",
  mascaras:"cultura cultural patrimonio imaterial festa arte",
  bandeira:"simbolo simbolos bandeira hino brasao identidade",
  igualdade:"racis racial preconceit discrimin injuria raca etnia religiao",
  saude:"saude medica medico exames imc peso altura clinic odontolog junta gestante atestado tatuag",
  cronometro:"aptidao fisica tentativa",
  martelo:"juiz juizes stf$ stj$ decis jurisprud audiencia sentenc condenac pena penas julg acao$ crime crimes homicid lesao ameaca desacato resistencia desobed",
  evidencia:"custodia vestigio lacre lacres coleta local$ etapas apreensao busca",
  globo:"internacion tratado tratados declaracao universal pacto interamerican mundial estrangeir dimensoes geracoes"
  };
  const tira=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const RE={};
  for(const k in T)RE[k]=new RegExp("(?:^|[^a-z0-9])(?:"+T[k].split(" ").map(w=>w.endsWith("$")?w.slice(0,-1)+"(?![a-z0-9])":w).join("|")+")","g");
  // Temas preferidos de cada matéria (desempate e reserva) e, nas matérias que não são de Direito, os únicos temas que cabem.
  const PREF={"esp-adm":["predio","balanca","livro"],"esp-con":["livro","balanca","predio"],"esp-pen":["martelo","balanca","alerta"],"esp-cpp":["lupa","martelo","evidencia"],
    "esp-mun":["escudo","hierarquia","livro"],"esp-fed":["escudo","livro","martelo"],"por":["letras","balao","livro"],"mat":["conta","grafico","geometria"],
    "inf":["computador","rede","chip"],"mar":["mapa","rio","pergaminho"]};
  const SO={por:"letras balao livro documento alerta logica megafone",mat:"conta geometria grafico logica moeda calendario",
    inf:"computador chip rede cadeado reuniao documento grafico conta camera megafone alerta",
    mar:"mapa rio arvore clima pessoas grafico predio moeda camera mascaras bandeira pergaminho oca estrada fabrica casa urna livro documento calendario poderes hierarquia alerta"};
  const conta=(re,s)=>{re.lastIndex=0;let n=0;while(re.exec(s))n++;return n};
  // evita: o desenho da página anterior, para não repetir em seguida.
  function escolhe(materia,titulo,texto,evita){
    const t=tira(titulo), x=tira(String(texto||"").slice(0,500)), pref=PREF[materia]||[], so=SO[materia]&&SO[materia].split(" ");
    const nota=Object.keys(T).filter(k=>(!so||so.includes(k))&&k!==evita).map(k=>[k,conta(RE[k],t)*3+Math.min(conta(RE[k],x),4)+(pref.includes(k)?1.5-pref.indexOf(k)*.3:0)]).sort((a,b)=>b[1]-a[1]);
    if(nota.length&&nota[0][1]>=1)return nota[0][0];
    return pref.find(k=>k!==evita)||"livro";
  }
  const svg=k=>`<figure class="es-fig" aria-hidden="true"><svg viewBox="0 0 200 140" focusable="false">${D[k]||D.livro}</svg></figure>`;
  return {escolhe,svg,nomes:Object.keys(D)};
})();
