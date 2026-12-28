# Caderno GMM

Caderno de estudos para a Guarda Municipal de Marabá (FADESP, Edital 01/2026). Site estático: HTML, CSS e JavaScript.

Abra `index.html` direto no navegador (funciona offline) ou use a versão publicada no GitHub Pages.

Cópia pessoal do caderno, com o bloco das leis municipais de Marabá completo (Leis 17.361/2009, 17.384/2009, 17.431/2010, 17.811/2017, 18.163/2022, 18.165/2022, 18.220/2023 e 18.362/2024).

## Mapas mentais

A aba **Mapas** tem um mapa mental por matéria, feito a partir das aulas do caderno: cada tópico vira um ramo com o essencial e o ponto-chave, e tocar no nome do tópico abre a aula. Os dados ficam em `dados/mapas.js` e o desenho em `js/mapas.js` (só HTML e CSS, sem biblioteca). `mapas-mentais.pdf` é a versão para imprimir em A4.

## Aulas das duas provas

A marca **2 provas** mostra as aulas que também caem no concurso da Guarda de Imperatriz, pelos dois editais de 2026. Aparece na aba Material, no plano, no roteiro do dia e no alto da aula. Quando está escrito **2 provas: parte**, só um pedaço da aula cai nas duas, e a aula diz qual. A lista fica em `dados/comum.js`.

## Tela acesa

O botão **Tela acesa** no cabeçalho impede que o iPad ou o celular apague e bloqueie a tela sozinho enquanto o caderno está aberto (vem ligado). A tela só bloqueia quando você aperta o botão de bloquear do aparelho, sai do caderno ou desliga a opção. A escolha fica salva só no aparelho. Usa a Screen Wake Lock API e, onde ela não funciona (app na tela de início antes do iOS 18.4, arquivo aberto direto no aparelho), um vídeo mudo e invisível em repetição (`js/telaacesa.js`). O Safari só liga depois do primeiro toque na página.

## Progresso online (Supabase)

Com `js/config.js` vazio, o caderno salva só no aparelho (localStorage). Preenchido, aparece o botão **☁ Entrar** no topo: com e-mail e senha, o progresso é salvo na nuvem e somado entre aparelhos. O aparelho continua guardando uma cópia, então funciona sem internet e sincroniza quando a conexão volta.

1. No Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/progresso.sql` e rode (uma vez só; serve para este caderno e para o caderno-gmi).
2. Em **Project Settings > API Keys**, copie a **Publishable key** (ou a `anon` key, na aba de chaves antigas). O endereço do projeto (`https://xxxx.supabase.co`) aparece no botão **Connect**, no topo do painel, ou em **Project Settings > Data API**.
3. No GitHub, edite `js/config.js` e cole o endereço em `url` e a chave em `chave`. Nunca use a secret key nem a `service_role`.
4. Em **Authentication > URL Configuration**: Site URL `https://lpsadm0-sys.github.io/caderno-gmm/` e, em Redirect URLs, adicione `https://lpsadm0-sys.github.io/**`. Assim os links de confirmação e de senha nova voltam para o caderno.

O código da sincronização está em `js/nuvem.js`. Cada conta grava uma linha por caderno na tabela `progresso`, e só o dono lê e grava a própria linha.

## Bloco de notas à mão livre

O lápis amarelo do canto abre um bloco pautado em tela cheia para escrever com a caneta (Apple Pencil) ou com o dedo (`js/bloco.js`). Tem 4 cores, 3 espessuras, borracha, desfazer e refazer, limpar a folha e até 30 folhas. Quando o iPad reconhece a caneta, só ela risca e a mão pode encostar na tela; o botão **✋ Dedo** volta a deixar o dedo escrever. O que você escreve fica salvo no aparelho e, com login, vai para a nuvem junto com o progresso (campo `bloco`, sem mudar a tabela). Se dois aparelhos escreverem, cada folha fica com a versão mais recente. O recado do guia continua aparecendo sozinho; para revê-lo, toque em **💬** no bloco. Para fechar um recado, toque nele.

## Riscar em cima do texto

O botão **✎ Riscar**, no canto de baixo à esquerda, deixa escrever e grifar com a caneta em cima do texto de qualquer página (`js/riscos.js`). Liga sozinho na primeira vez que a caneta encosta. A caneta risca, o dedo rola a página e um toque curto num botão continua funcionando. Tem caneta, marca-texto, borracha, cinco cores, desfazer e limpar; com **✋ Dedo**, um dedo risca e dois rolam. Os riscos ficam presos ao parágrafo e são salvos junto com o progresso (campo `riscos`, sem mudar a tabela). A mesma aula mostra os mesmos riscos no plano e no Material. Nas questões eles valem só naquela vez, para não entregar a resposta na revisão; na página Hoje, só no dia.

## Material em páginas

Na aba **Material**, cada aula é lida em páginas na vertical: cada seção do texto é uma página com um desenho do tema, depois vêm o exemplo e o "guarda isso", as pegadinhas (de 3 em 3) e o resumo com o ponto-chave e o botão **Marcar como lida**. Os botões **← Voltar página** e **Avançar página →** (e as setas ‹ › no topo, os pontinhos e as setas do teclado) trocam de página; na primeira e na última página eles levam à aula anterior e à próxima. A página atual fica no endereço (`#estudo/esp-adm:1@3`) e o caderno lembra onde você parou em cada aula (só no aparelho). Os desenhos estão em `js/ilustra.js` (SVG feitos para o caderno, escolhidos pelo título e pelo começo do texto de cada página). Os riscos da caneta continuam presos aos mesmos parágrafos do plano, e **Limpar** apaga só os riscos da página que está na tela.

O marca-texto e a caneta têm também as cores **rosa fúcsia** e **verde cana**.
