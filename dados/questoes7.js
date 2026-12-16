// Lote base: Matemática e Raciocínio Lógico, Informática.
Q({id:"ma01",t:"mat:1",v:true,f:"Cálculo (equação do 2º grau)",
e:"O quadrado de um número positivo, diminuído do quíntuplo desse número, é igual a 14. Esse número é",
o:[["7.","x² − 5x − 14 = 0 tem raízes 7 e −2. Como é positivo, vale 7."],["2.","2² − 5·2 = −6, não 14."],["5.","5² − 5·5 = 0."],["14.","14² − 70 = 126."],["−2.","É raiz, mas o enunciado pede número positivo."]],
base:"Monte a equação a partir das palavras, resolva e confira a condição do enunciado.",ex:"Δ = 25 + 56 = 81; √81 = 9; x = (5 ± 9) ÷ 2 → 7 ou −2.",dica:"Sempre teste a resposta no enunciado: 49 − 35 = 14. Conferido."});
Q({id:"ma02",t:"mat:1",v:true,f:"Cálculo (sistema de equações)",
e:"Para um evento, foram vendidos 50 ingressos, uns de inteira, a R$ 20,00, e outros de meia, a R$ 10,00, arrecadando-se R$ 700,00. O número de ingressos de inteira vendidos foi",
o:[["20.","i + m = 50 e 20i + 10m = 700. Substituindo: 10i = 200, i = 20."],["30.","É o número de meias."],["25.","Metade de 50 daria 750 reais."],["35.","Daria 850 reais."],["15.","Daria 650 reais."]],
base:"Duas informações (quantidade e valor) viram duas equações.",ex:"Conferência: 20 inteiras = 400; 30 meias = 300; total 700.",dica:"Truque rápido: se todos fossem meia, daria 500. Cada inteira acrescenta 10. Faltam 200: 20 inteiras."});
Q({id:"ma03",t:"mat:1",v:true,f:"Cálculo (equação do 1º grau com frações)",
e:"Um servidor gasta 1/3 do salário com aluguel e 1/4 com alimentação, e ainda lhe restam R$ 1.250,00. O salário dele é",
o:[["R$ 3.000,00.","1/3 + 1/4 = 7/12. Restam 5/12 = 1.250, então 1/12 = 250 e o salário é 3.000."],["R$ 2.500,00.","Sobrariam 1.041,67."],["R$ 3.600,00.","Sobrariam 1.500."],["R$ 1.800,00.","Sobrariam 750."],["R$ 2.400,00.","Sobrariam 1.000."]],
base:"Some as frações gastas, descubra a fração que sobra e use regra de três.",ex:"Conferência: 1.000 (aluguel) + 750 (comida) + 1.250 = 3.000.",dica:"Fração que sobra = 1 − frações gastas."});
Q({id:"ma04",t:"mat:2",v:true,f:"Cálculo (área)",
e:"Uma quadra retangular mede 30 m por 20 m e será contornada externamente por uma calçada de 2 m de largura. A área da calçada é",
o:[["216 m².","Área externa: 34 × 24 = 816. Menos a quadra: 600. Calçada: 216."],["200 m².","Esqueceu os quatro cantos de 2 × 2."],["100 m².","É o perímetro da quadra."],["816 m².","É a área total com a quadra."],["600 m².","É a área da quadra."]],
base:"Área de faixa em volta = área do retângulo grande − área do retângulo de dentro.",ex:"Cada lado cresce 2 m de cada ponta: 30 + 4 e 20 + 4.",dica:"Desenhe. A conta ‘perímetro × largura’ esquece os cantos."});
Q({id:"ma05",t:"mat:2",v:true,f:"Cálculo (área e perímetro)",
e:"Um terreno quadrado tem 64 m² de área e será cercado com três voltas de arame. A quantidade de arame necessária é",
o:[["96 m.","Lado = 8 m, perímetro = 32 m, três voltas = 96 m."],["32 m.","É uma volta só."],["64 m.","É a área, não o perímetro."],["192 m.","Seriam seis voltas."],["24 m.","São três lados de 8 m."]],
base:"Da área do quadrado se tira o lado (raiz quadrada). Do lado se tira o perímetro (4 lados).",ex:"Área 100 m² → lado 10 m → perímetro 40 m.",dica:"Não confunda m² (área) com m (comprimento)."});
Q({id:"ma06",t:"mat:2",v:true,f:"Cálculo (área do círculo)",
e:"Uma praça circular tem raio de 10 m. Considerando π = 3,14, sua área é",
o:[["314 m².","A = π · r² = 3,14 · 100 = 314."],["31,4 m².","Esqueceu de elevar o raio ao quadrado."],["62,8 m².","É o comprimento da circunferência (2πr), em metros."],["628 m².","Usou o diâmetro no lugar do raio sem ajustar."],["100 m².","É apenas r²."]],
base:"Área do círculo: π vezes o raio ao quadrado. Comprimento da borda: 2 vezes π vezes o raio.",ex:"Raio 5 → área 78,5 m²; comprimento 31,4 m.",dica:"Se a questão der o diâmetro, divida por 2 antes."});
Q({id:"ma07",t:"mat:3",v:true,f:"Cálculo (porcentagem)",
e:"Um produto custava R$ 500,00. Sofreu aumento de 20% e, depois, desconto de 20% sobre o novo preço. O preço final é",
o:[["R$ 480,00.","500 × 1,2 = 600; 600 × 0,8 = 480."],["R$ 500,00.","Aumento e desconto de mesma taxa não se anulam."],["R$ 520,00.","Não corresponde ao cálculo."],["R$ 400,00.","É 20% a menos do preço original."],["R$ 460,00.","Não corresponde ao cálculo."]],
base:"Porcentagens sucessivas se multiplicam: 1,20 × 0,80 = 0,96. O preço final é 96% do inicial.",ex:"Por isso um aumento de 50% seguido de desconto de 50% deixa o preço em 75%.",dica:"Use fatores: aumento de x% = 1 + x/100; desconto de x% = 1 − x/100."});
Q({id:"ma08",t:"mat:3",v:true,f:"Cálculo (regra de três inversa)",
e:"Seis guardas fazem a vistoria de um conjunto de prédios em 8 horas. Mantido o mesmo ritmo, quatro guardas fariam a mesma vistoria em",
o:[["12 horas.","Menos gente, mais tempo: 6 × 8 = 48 horas-agente; 48 ÷ 4 = 12."],["5 h 20 min.","Tratou como direta (menos gente, menos tempo)."],["10 horas.","Não corresponde ao cálculo."],["16 horas.","Seria com 3 guardas."],["6 horas.","Seria com 8 guardas."]],
base:"Grandezas inversamente proporcionais: quando uma diminui, a outra aumenta na mesma proporção.",ex:"Metade das pessoas, dobro do tempo.",dica:"Pergunte: se tiver menos gente, demora mais ou menos? Mais: é inversa."});
Q({id:"ma09",t:"mat:3",v:true,f:"Cálculo (juros simples)",
e:"Aplicou-se um capital de R$ 1.500,00 a juros simples de 2% ao mês, durante 8 meses. O montante ao final é",
o:[["R$ 1.740,00.","J = 1.500 × 0,02 × 8 = 240. M = 1.500 + 240."],["R$ 240,00.","São só os juros."],["R$ 1.620,00.","Seriam 4 meses."],["R$ 1.800,00.","Seriam 10 meses."],["R$ 1.530,00.","É só um mês."]],
base:"Juros simples: J = C × i × t. Montante = capital + juros.",ex:"A taxa e o tempo precisam estar na mesma unidade (mês com mês).",dica:"A banca adora perguntar o montante e colocar os juros como alternativa."});
Q({id:"ma10",t:"mat:3",v:true,f:"Cálculo (divisão proporcional)",
e:"Uma verba de R$ 9.000,00 será dividida entre três bairros em partes diretamente proporcionais a 2, 3 e 4. A maior parte será de",
o:[["R$ 4.000,00.","Total de partes: 9. Cada parte: 1.000. Maior: 4 × 1.000."],["R$ 3.000,00.","É a parte do meio."],["R$ 4.500,00.","Seria metade do total."],["R$ 3.600,00.","Não corresponde ao cálculo."],["R$ 2.000,00.","É a menor parte."]],
base:"Some os números da proporção, divida o total por essa soma e multiplique por cada número.",ex:"Conferência: 2.000 + 3.000 + 4.000 = 9.000.",dica:"Inversamente proporcional é outra conta: use os inversos (1/2, 1/3, 1/4)."});
const TAB_OC="Número de ocorrências atendidas pela Guarda Municipal em um bairro:\n\nJaneiro: 40\nFevereiro: 25\nMarço: 35\nAbril: 50";
Q({id:"ma11",t:"mat:4",v:true,f:"Cálculo (leitura de tabela)",
e:TAB_OC+"\n\nDe fevereiro para abril, o número de ocorrências aumentou",
o:[["100%.","De 25 para 50: aumentou 25, que é 100% de 25."],["25%.","25 é o aumento absoluto, não o percentual."],["50%.","50% de 25 seria 12,5."],["200%.","Triplicaria, chegando a 75."],["75%.","Não corresponde ao cálculo."]],
base:"Variação percentual = (novo − antigo) ÷ antigo × 100.",ex:"De 40 para 50: (10 ÷ 40) = 25%.",dica:"A base é sempre o valor ANTIGO."});
Q({id:"ma12",t:"mat:4",v:true,f:"Cálculo (média)",
e:TAB_OC+"\n\nA média mensal de ocorrências no período foi",
o:[["37,5.","(40 + 25 + 35 + 50) ÷ 4 = 150 ÷ 4."],["35.","É o valor de março."],["40.","É o valor de janeiro."],["150.","É o total, não a média."],["37.","Arredondou sem necessidade."]],
base:"Média aritmética: soma tudo e divide pela quantidade de valores.",ex:"Notas 6, 7 e 8: média 7.",dica:"A mediana seria a média dos dois valores centrais em ordem (35 e 40): 37,5. Aqui coincidem."});
Q({id:"ma13",t:"mat:5",v:true,f:"Lógica proposicional (equivalência)",
e:"É logicamente equivalente à proposição “Se chove, então a ronda atrasa”:",
o:[["Se a ronda não atrasa, então não chove.","É a contrapositiva: inverte e nega as duas partes."],["Se a ronda atrasa, então chove.","É a recíproca, que não é equivalente."],["Se não chove, então a ronda não atrasa.","É a inversa, que não é equivalente."],["Chove e a ronda não atrasa.","É a negação."],["Não chove e a ronda atrasa.","Não é equivalente."]],
base:"‘Se A, então B’ equivale a ‘se não B, então não A’ e a ‘não A ou B’.",ex:"‘Se é guarda, usa farda’ = ‘se não usa farda, não é guarda’.",dica:"Contrapositiva: troca de lugar e nega as duas."});
Q({id:"ma14",t:"mat:5",v:true,f:"Lógica (negação de quantificador)",
e:"A negação da afirmação “Todos os guardas estão de plantão” é",
o:[["Algum guarda não está de plantão.","Para negar ‘todos’, basta um que não esteja."],["Nenhum guarda está de plantão.","É o contrário extremo, não a negação."],["Todos os guardas não estão de plantão.","Equivale a ‘nenhum’."],["Algum guarda está de plantão.","Não contradiz a frase original."],["Pelo menos um guarda está de plantão.","Não contradiz."]],
base:"Negar é mostrar que a frase é falsa. Para derrubar ‘todos’, um contraexemplo basta.",ex:"‘Todo mundo veio’ é falso se ao menos uma pessoa faltou.",dica:"Todo ↔ algum... não. Nenhum ↔ algum."});
Q({id:"ma15",t:"mat:5",v:true,f:"Raciocínio lógico (sequência)",
e:"Na sequência 2, 6, 12, 20, 30, …, o próximo termo é",
o:[["42.","As diferenças são 4, 6, 8, 10; a próxima é 12: 30 + 12 = 42."],["40.","Somou 10 de novo."],["36.","Não segue o padrão."],["44.","Somou 14."],["48.","Não segue o padrão."]],
base:"Em sequências, olhe primeiro a diferença entre os termos.",ex:"Outra leitura: 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42.",dica:"Se as diferenças não forem iguais, veja se elas formam outra sequência."});
Q({id:"ma16",t:"mat:5",v:true,f:"Lógica proposicional (tabela-verdade)",
e:"Sabe-se que é verdadeira a proposição “João é guarda” e falsa a proposição “Maria é médica”. É verdadeira a proposição:",
o:[["João é guarda ou Maria é médica.","Na disjunção, basta uma ser verdadeira."],["João é guarda e Maria é médica.","Na conjunção, as duas precisam ser verdadeiras."],["Se João é guarda, então Maria é médica.","V → F é falso."],["João é guarda se, e somente se, Maria é médica.","Bicondicional com valores diferentes é falsa."],["João não é guarda.","Nega uma verdade."]],
base:"‘E’ só é verdade se tudo for verdade. ‘Ou’ só é falso se tudo for falso. ‘Se… então’ só é falso quando V leva a F.",ex:"‘Estudo ou trabalho’ é verdade se eu só trabalho.",dica:"Grave: o condicional é falso só na Vera Fischer (V → F)."});

Q({id:"in01",t:"inf:1",v:false,f:"Noções de hardware",
e:"O tipo de memória do computador que é volátil, perdendo seu conteúdo quando o equipamento é desligado, e que armazena temporariamente os programas em execução, é a",
o:[["memória RAM.","Memória principal de trabalho, volátil."],["memória ROM.","É não volátil e guarda instruções básicas de inicialização."],["unidade SSD.","É armazenamento permanente."],["unidade de disco rígido (HD).","É armazenamento permanente."],["memória flash de um pendrive.","É não volátil."]],
base:"RAM é a mesa de trabalho: rápida, mas tudo sai dela ao desligar. HD e SSD são o armário: guardam de vez.",ex:"Se a energia cai antes de salvar o documento, o que estava só na RAM se perde.",dica:"Volátil = RAM. ROM = Read Only (só leitura)."});
Q({id:"in02",t:"inf:1",v:false,f:"Noções de hardware (periféricos)",
e:"É exemplo de periférico de entrada e saída:",
o:[["a impressora multifuncional com scanner.","Imprime (saída) e digitaliza (entrada)."],["o teclado.","Apenas entrada."],["o monitor sem toque.","Apenas saída."],["o mouse.","Apenas entrada."],["a caixa de som.","Apenas saída."]],
base:"Entrada: manda dados para o computador. Saída: mostra ou entrega dados. Entrada e saída: faz as duas coisas.",ex:"Tela touchscreen também é de entrada e saída.",dica:"Pense no sentido da informação: entrando, saindo ou nos dois."});
Q({id:"in03",t:"inf:2",v:false,f:"Atalhos do Windows",
e:"Um agente precisa sair rapidamente do posto e deixar o computador protegido, sem fechar os programas abertos. No Windows, o atalho adequado é",
o:[["tecla do Windows + L.","Bloqueia a sessão; para voltar é preciso a senha."],["tecla do Windows + D.","Mostra a área de trabalho, sem bloquear."],["tecla do Windows + E.","Abre o Explorador de Arquivos."],["Alt + F4.","Fecha a janela ativa."],["Ctrl + Shift + Esc.","Abre o Gerenciador de Tarefas."]],
base:"Bloquear a tela é hábito de segurança: ninguém usa seu acesso enquanto você está fora.",ex:"Win+L = Lock (trancar).",dica:"Alt+Tab alterna janelas; Win+D mostra a área de trabalho."});
Q({id:"in04",t:"inf:2",v:false,f:"Windows (Lixeira)",
e:"Sobre a exclusão de arquivos no Windows, analise as afirmativas.\n\nI. Arquivos excluídos com a tecla Delete, de uma unidade local, em regra vão para a Lixeira.\nII. Arquivos excluídos com Shift + Delete não passam pela Lixeira.\nIII. Arquivos enviados para a Lixeira não podem mais ser recuperados.\n\nEstá correto o que se afirma em",
o:[["I e II, apenas.","Da Lixeira é possível restaurar."],["I, apenas.","A II também está certa."],["II, apenas.","A I também está certa."],["I e III, apenas.","A III está errada."],["I, II e III.","A III está errada."]],
base:"A Lixeira é uma ‘caixa de segurança’: o arquivo fica lá até você esvaziar ou restaurar.",ex:"Arquivos de pendrive ou de rede costumam ser apagados direto, sem Lixeira.",dica:"Shift + Delete = exclusão definitiva (pede confirmação)."});
Q({id:"in05",t:"inf:2",v:false,f:"Windows (Explorador de Arquivos)",
e:"No Explorador de Arquivos do Windows, ao arrastar um arquivo com o mouse de uma pasta para outra pasta na mesma unidade, sem usar teclas, o arquivo é",
o:[["movido.","Na mesma unidade, arrastar move."],["copiado.","Copia quando se arrasta para outra unidade."],["excluído.","Não há exclusão."],["compactado.","Não há compactação."],["renomeado.","O nome se mantém."]],
base:"O comportamento padrão de arrastar depende do destino: mesma unidade move, outra unidade copia.",ex:"Do C: para um pendrive: copia. De uma pasta do C: para outra do C: move.",dica:"Segurando Ctrl, copia; segurando Shift, move."});
Q({id:"in06",t:"inf:3",v:false,f:"Atalhos do Microsoft Word em português",
e:"No Microsoft Word em português, os atalhos para aplicar negrito, itálico e sublinhado ao texto selecionado são, respectivamente,",
o:[["Ctrl + N, Ctrl + I e Ctrl + S.","Na versão em português: N de negrito, I de itálico, S de sublinhado."],["Ctrl + B, Ctrl + I e Ctrl + U.","São os atalhos da versão em inglês."],["Ctrl + N, Ctrl + S e Ctrl + I.","Trocou itálico e sublinhado."],["Ctrl + G, Ctrl + I e Ctrl + S.","Ctrl + G não aplica negrito."],["Ctrl + B, Ctrl + T e Ctrl + S.","Ctrl + B salva e Ctrl + T seleciona tudo."]],
base:"No Word em português, muitos atalhos seguem a inicial da palavra em português.",ex:"Ctrl + B salva (‘Baixar’ é um macete), Ctrl + P imprime, Ctrl + T seleciona tudo.",dica:"FADESP costuma cobrar a versão em português. Leia o enunciado."});
Q({id:"in07",t:"inf:3",v:true,f:"Excel (referências relativas e absolutas)",
e:"Na célula C1 de uma planilha do Excel está a fórmula =A1*$B$1. Ao copiar essa célula para C3, a fórmula em C3 será",
o:[["=A3*$B$1","A1 é relativa e anda duas linhas; $B$1 é absoluta e fica fixa."],["=A1*$B$1","A referência relativa muda ao copiar."],["=A3*$B$3","O cifrão trava a linha 1."],["=C3*$B$1","A coluna A não mudou, pois a cópia foi na mesma coluna."],["=A3*B3","A referência absoluta não perde os cifrões."]],
base:"O cifrão ($) trava o que vem depois dele: $B$1 trava coluna e linha.",ex:"Usar $ é útil para uma taxa fixa numa célula, aplicada a várias linhas.",dica:"A$1 trava só a linha; $A1 trava só a coluna."});
Q({id:"in08",t:"inf:3",v:true,f:"Excel (função SE)",
e:"No Excel, a célula A1 contém o valor 60. O resultado da fórmula =SE(A1>=60;\"Aprovado\";\"Reprovado\") é",
o:[["Aprovado","60 é maior ou igual a 60: o teste é verdadeiro."],["Reprovado","Só seria se o valor fosse menor que 60."],["60","A função devolve um dos textos, não o número."],["VERDADEIRO","A função devolve o texto da condição verdadeira."],["#VALOR!","A fórmula está correta."]],
base:"SE(teste; se verdadeiro; se falso). Ela devolve o segundo ou o terceiro argumento.",ex:"=SE(B2>100;\"Acima\";\"Normal\").",dica:"Olhe o sinal: > deixa o 60 de fora; >= inclui."});
Q({id:"in09",t:"inf:3",v:false,f:"Atalhos do PowerPoint",
e:"No Microsoft PowerPoint, a tecla F5 e a combinação Shift + F5 iniciam a apresentação, respectivamente,",
o:[["a partir do primeiro slide e a partir do slide atual.","F5 começa do início; Shift + F5, do slide selecionado."],["a partir do slide atual e a partir do primeiro slide.","Inverteu."],["no modo de anotações e no modo de classificação.","Não são essas funções."],["a partir do último slide e a partir do primeiro.","Não é essa a função."],["sem som e com som.","Não é essa a função."]],
base:"Esses atalhos economizam tempo em reuniões e treinamentos.",ex:"Durante a apresentação, Esc encerra e as setas avançam.",dica:"Shift + F5 = ‘de onde estou’."});
Q({id:"in10",t:"inf:4",v:false,f:"Ferramentas de reunião on-line",
e:"Sobre ferramentas de reunião on-line, assinale a alternativa INCORRETA.",
o:[["O Google Meet é um produto da Microsoft integrado ao Office.","O Meet é do Google; o Teams é da Microsoft."],["O Microsoft Teams permite reuniões, chat e compartilhamento de arquivos.","Correta."],["O Zoom permite compartilhar a tela durante a reunião.","Correta."],["O Google Meet pode ser acessado pelo navegador.","Correta."],["Essas ferramentas permitem reuniões com várias pessoas ao mesmo tempo.","Correta."]],
base:"Reuniões on-line usam áudio, vídeo, chat e tela compartilhada. Cada ferramenta pertence a uma empresa.",ex:"Teams (Microsoft), Meet (Google), Zoom (Zoom). Skype e Hangouts foram descontinuados.",dica:"Questão ‘INCORRETA’: procure a única falsa."});
Q({id:"in11",t:"inf:5",v:false,f:"Conceitos de internet, intranet e extranet",
e:"Uma prefeitura mantém um portal interno, acessível apenas aos servidores, com escalas, normas e formulários, usando as mesmas tecnologias da internet. Parte desse portal é liberada, com login, para empresas parceiras. Esses ambientes são, respectivamente,",
o:[["intranet e extranet.","Rede interna com tecnologias da web: intranet. Acesso controlado a parceiros externos: extranet."],["internet e intranet.","O portal não é aberto ao público."],["extranet e intranet.","Inverteu."],["internet e extranet.","O primeiro ambiente é restrito."],["rede social e intranet.","Não é rede social."]],
base:"Internet é aberta a todos. Intranet é a ‘internet de casa’, só para quem é de dentro. Extranet abre parte da intranet para quem é de fora, mas autorizado.",ex:"Um fornecedor que acessa o sistema de pedidos da empresa usa a extranet.",dica:"Intra = dentro. Extra = fora (mas com permissão)."});
Q({id:"in12",t:"inf:5",v:false,f:"Computação em nuvem (modelos de serviço)",
e:"Usar um serviço de e-mail pelo navegador, sem instalar nada e sem se preocupar com servidores, é exemplo do modelo de computação em nuvem denominado",
o:[["SaaS (Software como Serviço).","O usuário usa o programa pronto pela internet."],["IaaS (Infraestrutura como Serviço).","Oferece máquinas e redes virtuais para quem vai montar sistemas."],["PaaS (Plataforma como Serviço).","Oferece ambiente para desenvolvedores criarem aplicações."],["P2P (ponto a ponto).","É arquitetura de rede, não modelo de nuvem."],["LAN (rede local).","É tipo de rede."]],
base:"Na nuvem, alguém cuida da estrutura e você usa pela internet. O modelo diz até onde vai a sua parte.",ex:"Gmail, Google Docs e Office on-line são SaaS. Google Drive e OneDrive são armazenamento em nuvem.",dica:"SaaS = Software pronto. IaaS = Infraestrutura. PaaS = Plataforma para programar."});
Q({id:"in13",t:"inf:5",v:false,f:"Operadores de busca do Google",
e:"Para pesquisar no Google apenas páginas do site planalto.gov.br que contenham a expressão exata guarda municipal, deve-se digitar:",
o:[["\"guarda municipal\" site:planalto.gov.br","Aspas buscam a expressão exata; site: limita o domínio."],["guarda municipal -planalto.gov.br","O sinal de menos exclui termos."],["guarda + municipal + planalto","Não restringe ao site nem à expressão exata."],["site:\"guarda municipal\" planalto.gov.br","O operador site: recebe o domínio, não a expressão."],["*guarda municipal* planalto","O asterisco é curinga, não restringe o site."]],
base:"Operadores refinam a busca: aspas para frase exata, site: para um domínio, menos para excluir.",ex:"\"abuso de autoridade\" site:gov.br filetype:pdf busca PDFs oficiais.",dica:"Não há espaço entre site: e o domínio."});
Q({id:"in14",t:"inf:6",v:false,f:"Atalhos de navegadores",
e:"Nos navegadores Google Chrome e Mozilla Firefox, para Windows, os atalhos que abrem, respectivamente, uma janela anônima e uma janela privativa são",
o:[["Ctrl + Shift + N e Ctrl + Shift + P.","Chrome usa N; Firefox usa P."],["Ctrl + Shift + P e Ctrl + Shift + N.","Inverteu."],["Ctrl + N e Ctrl + P.","Esses abrem nova janela comum e imprimir."],["Ctrl + T e Ctrl + Shift + T.","Nova guia e reabrir guia fechada."],["Ctrl + H e Ctrl + J.","Histórico e downloads."]],
base:"Os dois navegadores têm modo que não guarda histórico local, mas com atalhos diferentes.",ex:"Ctrl + Shift + T reabre a última guia fechada nos dois.",dica:"Chrome: aNônima (N). Firefox: Privativa (P)."});
Q({id:"in15",t:"inf:6",v:false,f:"Navegação anônima ou privativa",
e:"Sobre a navegação anônima ou privativa, é correto afirmar que ela",
o:[["não salva no computador o histórico e os cookies da sessão após o fechamento, mas não impede que o provedor ou a rede vejam os sites acessados.","O modo protege o que fica no aparelho, não o tráfego."],["torna o usuário invisível na internet.","Os sites e a rede ainda veem o acesso."],["impede a instalação de vírus.","Não é antivírus."],["apaga os arquivos baixados ao final.","Os downloads permanecem."],["criptografa todo o tráfego como uma VPN.","Não é VPN."]],
base:"Anônima é ‘não deixar rastro na própria máquina’, não ‘ficar invisível’.",ex:"Útil para entrar no seu e-mail em um computador compartilhado.",dica:"Downloads e favoritos criados ficam salvos."});
Q({id:"in16",t:"inf:7",v:false,f:"Cartilha de Segurança para Internet (CERT.br)",
e:"Um servidor recebe e-mail que imita o banco, com logotipo e urgência, pedindo que clique num link e confirme sua senha. Trata-se de",
o:[["phishing.","Mensagem falsa que tenta ‘pescar’ dados pessoais."],["firewall.","É proteção, não golpe."],["backup.","É cópia de segurança."],["spam legítimo de marketing.","O objetivo é roubar dados."],["atualização de segurança.","Bancos não pedem senha por link."]],
base:"Golpistas imitam empresas conhecidas e criam urgência para a vítima agir sem pensar.",ex:"Sinais: erros de português, endereço estranho, pedido de senha ou código.",dica:"Na dúvida, acesse o site digitando o endereço, nunca pelo link."});
Q({id:"in17",t:"inf:7",v:false,f:"Cartilha de Segurança para Internet (CERT.br)",
e:"Relacione os códigos maliciosos às características.\n\n1. Vírus\n2. Worm\n3. Cavalo de troia\n\n( ) Propaga-se sozinho pela rede, explorando vulnerabilidades, sem depender de outro arquivo.\n( ) Disfarça-se de programa útil para enganar o usuário e executar ações maliciosas.\n( ) Infecta outros arquivos e depende da execução do arquivo hospedeiro para agir.\n\nA sequência correta, de cima para baixo, é",
o:[["2, 3, 1.","Worm se espalha sozinho; troia se disfarça; vírus depende de hospedeiro."],["1, 3, 2.","O vírus precisa de hospedeiro; quem se espalha sozinho é o worm."],["2, 1, 3.","Disfarce é do cavalo de troia."],["3, 2, 1.","Trocou tudo."],["1, 2, 3.","Seguiu a ordem sem ler."]],
base:"Cada praga tem um jeito de agir. Saber diferenciar ajuda a entender as defesas.",ex:"Um ‘jogo grátis’ que rouba senhas é cavalo de troia.",dica:"Worm = minhoca que rasteja sozinha pela rede."});
Q({id:"in18",t:"inf:7",v:false,f:"Boas práticas de segurança da informação",
e:"Um site exibe o cadeado e o endereço começa com https://. Isso indica que",
o:[["a comunicação entre o navegador e o site é criptografada, o que não garante, por si só, que o site seja confiável.","Golpistas também usam https."],["o site é oficial do governo.","O cadeado não indica quem é o dono."],["o site nunca terá vírus.","Não é garantia."],["o site foi verificado pela polícia.","Não existe essa verificação."],["a senha digitada não será armazenada pelo site.","O site recebe a senha normalmente."]],
base:"O cadeado protege o ‘caminho’ dos dados. Não diz se quem está do outro lado é honesto.",ex:"Um site falso de banco pode ter cadeado.",dica:"Confira sempre o endereço exato (bancodobrasil.com.br x bancodobrasil-seguro.com)."});
Q({id:"in19",t:"inf:7",v:false,f:"Boas práticas de segurança da informação",
e:"A autenticação em dois fatores (ou verificação em duas etapas) aumenta a segurança de uma conta porque",
o:[["exige, além da senha, outro elemento, como um código enviado ao celular ou gerado por aplicativo.","Mesmo que a senha vaze, falta o segundo fator."],["dispensa o uso de senha.","A senha continua sendo usada."],["obriga a trocar a senha a cada dois dias.","Não é isso."],["impede que o usuário esqueça a senha.","Não tem essa função."],["torna a conta pública para dois usuários.","Não tem relação."]],
base:"Fatores são: algo que você sabe (senha), algo que você tem (celular) e algo que você é (digital).",ex:"Nunca repasse o código recebido por SMS a ninguém, nem a ‘atendentes’.",dica:"Dois fatores do mesmo tipo (duas senhas) não contam como dois fatores."});
Q({id:"in20",t:"inf:8",v:false,f:"Tipos e extensões de arquivos",
e:"Relacione a extensão ao tipo de arquivo.\n\n1. .xlsx\n2. .pdf\n3. .zip\n\n( ) Arquivo compactado.\n( ) Planilha do Excel.\n( ) Documento portátil, que mantém a formatação em qualquer computador.\n\nA sequência correta, de cima para baixo, é",
o:[["3, 1, 2.","zip compacta; xlsx é planilha; pdf é documento portátil."],["1, 3, 2.","xlsx não é compactado (para o usuário)."],["2, 1, 3.","pdf não é compactado."],["3, 2, 1.","Trocou planilha e pdf."],["1, 2, 3.","Seguiu a ordem sem ler."]],
base:"A extensão é o ‘sobrenome’ do arquivo e diz qual programa o abre.",ex:".docx (Word), .pptx (PowerPoint), .jpg e .png (imagem), .mp4 (vídeo), .exe (programa).",dica:"Cuidado com .exe recebido por e-mail: é programa executável."});
Q({id:"in21",t:"inf:8",v:false,f:"Tipos e extensões de arquivos",
e:"Um arquivo de texto simples, com dados separados por vírgula ou ponto e vírgula, que pode ser aberto no Excel como tabela, tem normalmente a extensão",
o:[[".csv",".csv = comma-separated values (valores separados por vírgula)."],[".docx","É documento do Word."],[".mp3","É áudio."],[".exe","É programa."],[".pptx","É apresentação."]],
base:"CSV é um formato simples de troca de dados entre sistemas.",ex:"Sistemas de ocorrência costumam exportar relatórios em CSV para abrir no Excel.",dica:".txt é texto puro sem estrutura de tabela."});
Q({id:"in22",t:"inf:5",v:false,f:"Correio eletrônico",
e:"Ao enviar um e-mail, o servidor inclui um colega no campo Cco (cópia oculta). Isso significa que",
o:[["o colega receberá a mensagem, mas os demais destinatários não saberão disso.","Cco esconde esse destinatário dos outros."],["o colega não receberá a mensagem.","Ele recebe normalmente."],["todos os destinatários verão o endereço do colega.","Isso é o Cc."],["a mensagem será criptografada.","Cco não criptografa."],["o colega só poderá ler após autorização.","Não existe essa regra."]],
base:"Para: destinatário principal. Cc: cópia visível. Cco: cópia escondida.",ex:"Usar Cco em mensagem para muitas pessoas protege os endereços delas.",dica:"Quem está em Cco não vê os outros Cco."});
