// Tópicos do Anexo II do Edital 01/2026. Pesos e número de questões conforme o edital.
const DISCIPLINAS = [
 {id:"esp-adm", nome:"Direito Administrativo", grupo:"esp", topicos:["Estado, Governo e Administração Pública","Direito Administrativo: conceito, fontes e princípios","Ato administrativo"]},
 {id:"esp-con", nome:"Constitucional e Direitos Humanos", grupo:"esp", topicos:["Princípios fundamentais (arts. 1º a 4º)","Direitos e garantias (arts. 5º a 11)","Direitos políticos (arts. 14 a 16)","Organização do Estado (arts. 18 a 31 e 37 a 41)","Segurança pública (art. 144)","Política urbana (arts. 182 e 183)","Direitos Humanos"]},
 {id:"esp-pen", nome:"Direito Penal", grupo:"esp", topicos:["Do crime (arts. 13 a 25)","Contra a pessoa e o patrimônio (arts. 121 a 183)","Dignidade sexual (arts. 213 a 218-C)","Fé pública (arts. 289 a 311)","Contra a administração (arts. 312 a 337-A)"]},
 {id:"esp-cpp", nome:"Processo Penal", grupo:"esp", topicos:["Inquérito policial (arts. 4º a 23)","Prova (arts. 155 a 157)","Corpo de delito e cadeia de custódia (arts. 158 a 184)","Busca e apreensão (arts. 240 a 250)","Prisão e cautelares (arts. 282 a 310)"]},
 {id:"esp-mun", nome:"Leis municipais de Marabá", grupo:"esp", topicos:["Lei 17.361/2009 (cria a Guarda) e Lei 18.220/2023","Lei 17.384/2009","Lei 17.431/2010 (Estatuto da Guarda) e Lei 18.362/2024","Lei 17.811/2017 (Ouvidoria e Corregedoria)","Lei 18.163/2022","Lei 18.165/2022 (vagas para mulheres)","Decretos 776/2010 e 626/2026 (perfil e requisitos)"]},
 {id:"esp-fed", nome:"Legislação federal", grupo:"esp", topicos:["Lei 13.022/2014 (Guardas Municipais)","Lei 11.343/2006 (Drogas)","Lei 7.716/1989 (preconceito)","Lei 8.069/1990 (ECA)","Lei 10.826/2003 (Desarmamento)","Decreto 11.615/2023 (armas)","Lei 11.340/2006 (Maria da Penha)","Lei 13.869/2019 (abuso de autoridade)","Lei 13.675/2018 (segurança pública)"]},
 {id:"por", nome:"Língua Portuguesa", grupo:"por", topicos:["Leitura e interpretação","Gêneros e tipos textuais","Ortografia, acentuação e crase","Estrutura e formação de palavras","Classes de palavras","Sintaxe","Concordância","Regência","Colocação pronominal","Semântica e figuras de linguagem"]},
 {id:"mat", nome:"Matemática e Raciocínio Lógico", grupo:"mat", topicos:["Equações e sistemas","Perímetro e área","Matemática comercial e financeira","Tabelas e gráficos","Raciocínio lógico"]},
 {id:"inf", nome:"Noções de Informática", grupo:"inf", topicos:["Hardware","Windows","Word, PowerPoint, Excel e impressão","Ferramentas de reunião on-line","Internet, intranet e nuvem","Navegadores","Segurança da informação","Extensões e tipos de arquivos"]},
 {id:"mar", nome:"Conhecimentos de Marabá", grupo:"mar", topicos:["Localização e limites","Hidrografia","População","Política, administração, economia e cultura","Turismo","Patrimônio cultural","Clima e vegetação","Ocupação geográfica","Bairros","História"]}
];
const GRUPOS = {esp:{nome:"Específicos",q:15,pts:60}, por:{nome:"Português",q:5,pts:10}, mat:{nome:"Matemática",q:5,pts:5}, inf:{nome:"Informática",q:5,pts:5}, mar:{nome:"Marabá",q:10,pts:20}};

// Plano provisório: cada dia lista tópicos "disciplina:posição" (a partir de 1).
// mar:4 aparece em vários dias porque concentra as questões da Lei Orgânica (até 15 novas por dia).
const PLANO = [
 ["esp-con:1","por:1"],["esp-con:2","mar:2"],["esp-con:3","por:3"],["esp-con:4","mar:10"],["esp-con:5","esp-con:6","por:2"],["esp-con:7","mar:1"],["REVISAO","por:5"],
 ["esp-pen:1","mar:9"],["esp-pen:2","por:6"],["esp-pen:3","mar:3"],["esp-pen:4","esp-pen:5"],["esp-cpp:1","por:7"],["esp-cpp:2","esp-cpp:3","mar:4"],["esp-cpp:4","esp-cpp:5"],
 ["esp-fed:1","mar:5"],["esp-fed:2","por:8"],["esp-fed:3","esp-fed:4","mar:6"],["esp-fed:5","esp-fed:6"],["esp-fed:7","por:9"],["esp-fed:8","esp-fed:9","mar:7"],["esp-adm:1","esp-adm:2","por:10"],["esp-adm:3","mar:8"],
 ["esp-mun:1","esp-mun:2","inf:1","mat:1","mar:4"],["esp-mun:3","inf:2","inf:3","mar:4"],["esp-mun:4","esp-mun:5","mat:2","inf:4","mar:4"],["esp-mun:6","esp-mun:7","mat:3","inf:5","mar:4"],["por:4","mat:4","inf:6","mar:4"],["mat:5","inf:7","inf:8"],
 ["SIMULADO"],["REVISAO"],["REVISAO"],["SIMULADO"],["REVISAO"],["REVISAO"],["SIMULADO"],["REVISAO"],["SIMULADO"],["REVISAO"],["REVISAO"]
];
