// Estudo: todas as aulas do caderno por matéria, para ler quando quiser (#estudo, #estudo/pen, #estudo/pen:3).
// As mesmas aulas continuam nos dias do plano. A marca de lido (S.lido) vale nos dois lugares:
// "Li e entendi" no plano marca a aula como lida aqui, e o que for marcado aqui aparece no plano.
// S.lido[t] = [1 ou 0, quando]; na nuvem fica a marca mais recente dos dois lados, como na lei seca.
if(typeof FALAS!=="undefined"&&!FALAS.estudo)FALAS.estudo=["Aqui ficam todas as aulas, por matéria. Lê na ordem que quiser.","Leu uma aula fora do plano? Marca como lida, que o plano fica sabendo.","Bom pra reler um tópico antes das questões."];
const lida=t=>!!(S.lido&&S.lido[t]&&S.lido[t][0]);
function marcaLido(t,v){if(!S.lido)S.lido={};S.lido[t]=[v?1:0,Date.now()];salvar()}
const topicosDe=d=>d.topicos.map((_,i)=>d.id+":"+(i+1)).filter(t=>AULAS[t]);
function estudo(arg){
  esTecla=null;
  if(arg&&arg.indexOf(":")>0){const[t,n]=arg.split("@");if(AULAS[t])return estudoAula(t,+n||0)}
  if(arg&&disc(arg)&&topicosDe(disc(arg)).length)return estudoMateria(arg);
  const ds=DISCIPLINAS.filter(d=>topicosDe(d).length), todas=ds.flatMap(topicosDe), n=todas.filter(lida).length;
  Guia.diz(Guia.fala("estudo"),[],true);
  mostra(`<h1>Material de estudo</h1><p>Todas as aulas do caderno, separadas por matéria, para ler quando quiser. O plano continua trazendo cada aula no dia dela. O que você marcar como lido aqui ou no plano conta nos dois lugares.</p>
  <p class="c2p-av"><b class="marcador c2p">2 provas</b> A aula também cai na prova de ${COMUM.outra}. Com <b class="marcador c2p parte">2 provas: parte</b>, só um pedaço dela cai, e a aula diz qual. São ${todas.filter(nasDuas).length} das ${todas.length} aulas.</p>
  <p class="meta">${n} de ${todas.length} aulas lidas</p>
  <ul class="lista es-lista">${ds.map(d=>{const ts=topicosDe(d),k=ts.filter(lida).length;return `<li><a href="#estudo/${d.id}">${esc(d.nome)}</a><span class="meta">${k===ts.length?"✓ ":""}${k} de ${ts.length} lidas</span></li>`}).join("")}</ul>`);
}
function estudoMateria(id){
  const d=disc(id), ts=topicosDe(d);
  mostra(`<p class="rot"><a href="#estudo">← todas as matérias</a></p><h1>${esc(d.nome)}</h1><p class="meta">${ts.filter(lida).length} de ${ts.length} aulas lidas</p>
  <ul class="lista es-lista">${ts.map(t=>`<li><span class="es-n">${t.split(":")[1]}.</span><a href="#estudo/${t}">${esc(nomeTopico(t))}${marca2(t)}</a><span class="meta">${lida(t)?"✓ lida":esPags()[t]?"parou na pág. "+esPags()[t]:""}</span></li>`).join("")}</ul>`);
}
// Aula em páginas: cada seção do texto é uma página, com um desenho; depois exemplo e "guarda isso",
// as pegadinhas (de 3 em 3) e o resumo. Todas as páginas ficam na tela e só a atual aparece, para os riscos
// da caneta ficarem presos aos mesmos parágrafos do plano. A página atual fica no endereço (#estudo/esp-adm:1@3)
// e guardada no aparelho, para reabrir a aula onde parou.
const ES_PAG="gmm-es-pag";
const esPags=()=>{try{return JSON.parse(localStorage.getItem(ES_PAG)||"{}")}catch(e){return {}}};
function esGuardaPag(t,n){const m=esPags();if(n)m[t]=n;else delete m[t];try{localStorage.setItem(ES_PAG,JSON.stringify(m))}catch(e){}}
function paginasAula(t){
  const a=AULAS[t], mat=t.split(":")[0], li=v=>(v||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  const link=u=>/^https:\/\/[^\s"<>]+$/.test(u||"")?` · <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">ver prova</a>`:"";
  const pg=[], usados=[];
  const tem=typeof Ilustra!=="undefined", fig=(ti,x)=>{if(!tem)return "";const k=Ilustra.escolhe(mat,ti,x,usados[usados.length-1]);usados.push(k);return Ilustra.svg(k)}, so=k=>tem?Ilustra.svg(k):"";
  const mapa=ti=>typeof MapaMaraba!=="undefined"?MapaMaraba.figura(t,ti):""; // aulas de bairros: o mapa da cidade no lugar do desenho
  a.p.forEach(([ti,x])=>pg.push(`<h2>${esc(ti)}</h2>${mapa(ti)||fig(ti,x)}<p>${esc(x)}</p>`));
  if(a.ex||(a.r&&a.r.length))pg.push(so("lampada")+(a.ex?`<section class="nota verde"><h3>Exemplo</h3><p>${esc(a.ex)}</p></section>`:"")+(a.r&&a.r.length?`<section class="nota"><h3>Guarda isso</h3><ul style="padding-left:20px">${li(a.r)}</ul></section>`:""));
  const peg=a.peg||[], por=peg.length<=4?4:3;
  for(let i=0;i<peg.length;i+=por){const n=Math.ceil(peg.length/por), k=i/por+1;
    pg.push(so("alerta")+`<section class="nota rosa peg"><h3>Pegadinhas da banca${n>1?` <span class="meta">${k} de ${n}</span>`:""}</h3><ol start="${i+1}">${peg.slice(i,i+por).map(g=>`<li><p>${esc(g.t)}</p><p class="fonte">Fonte: ${esc(g.f)}${link(g.u)}</p></li>`).join("")}</ol></section>`)}
  if(a.res&&a.res.length)pg.push(so("prancheta")+`<section class="resumo"><h3>Resumo</h3><ul>${li(a.res)}</ul>${a.chave?`<div class="chave"><span class="rotulo">Ponto-chave</span><p>${esc(a.chave)}</p></div>`:""}</section>`);
  return pg;
}
function estudoAula(t,pedida){
  const d=disc(t.split(":")[0]), ts=topicosDe(d), i=ts.indexOf(t), ant=ts[i-1], prox=ts[i+1];
  const pg=paginasAula(t), N=pg.length;
  let atual=Math.min(Math.max(1,pedida||esPags()[t]||1),N);
  const fimBotoes=()=>`<button class="botao${lida(t)?" sec":" forte"}" id="es-lido">${lida(t)?"✓ Lida · desmarcar":"Marcar como lida"}</button>${prox?`<a class="botao sec" href="#estudo/${prox}">Próxima aula →</a>`:`<a class="botao sec" href="#estudo/${d.id}">Voltar às aulas</a>`}`;
  const pontos=()=>pg.map((_,k)=>`<button type="button" class="es-ponto" data-p="${k+1}" aria-label="Ir para a página ${k+1}"></button>`).join("");
  mostra(`<p class="rot"><a href="#estudo/${d.id}">← ${esc(d.nome)}</a> · aula ${i+1} de ${ts.length}</p><h1>${esc(nomeTopico(t))}</h1>${aviso2(t)}${typeof LeiSeca!=="undefined"&&LeiSeca.linkAula?LeiSeca.linkAula(t):""}
  <div class="acoes es-topo"><button type="button" class="botao mini sec" data-ir="-1" aria-label="Página anterior">‹</button><span class="es-num" aria-live="polite"></span><button type="button" class="botao mini sec" data-ir="1" aria-label="Próxima página">›</button></div>
  <div class="es-livro">${pg.map((h,k)=>`<section class="es-pg" data-pg="${k+1}"${k+1===atual?"":" hidden"}>${h}${k===N-1?`<div class="acoes" id="es-acoes">${fimBotoes()}</div>`:""}</section>`).join("")}</div>
  <div class="acoes es-pag"><button type="button" class="botao sec" data-ir="-1">← Voltar página</button><span class="es-pontos">${pontos()}</span><button type="button" class="botao forte" data-ir="1">Avançar página →</button></div>
  <p class="es-nav">${ant?`<a href="#estudo/${ant}">← ${esc(nomeTopico(ant))}</a>`:""}${prox?`<a href="#estudo/${prox}">${esc(nomeTopico(prox))} →</a>`:""}</p>`);
  const ligaLido=()=>{const b=$("#es-lido");if(b)b.onclick=()=>{marcaLido(t,!lida(t));$("#es-acoes").innerHTML=fimBotoes();ligaLido()}};ligaLido();
  function marca(){
    tela.querySelectorAll(".es-num").forEach(e=>e.textContent=`página ${atual} de ${N}`);
    tela.querySelectorAll(".es-ponto").forEach(b=>b.setAttribute("aria-current",String(+b.dataset.p===atual)));
    tela.querySelectorAll('[data-ir="-1"]').forEach(b=>{b.disabled=atual===1&&!ant;b.textContent=b.classList.contains("mini")?"‹":(atual===1&&ant?"← Aula anterior":"← Voltar página")});
    tela.querySelectorAll('[data-ir="1"]').forEach(b=>{b.disabled=atual===N&&!prox;b.textContent=b.classList.contains("mini")?"›":(atual===N&&prox?"Próxima aula →":"Avançar página →")});
    try{history.replaceState(null,"",location.pathname+location.search+"#estudo/"+t+(atual>1?"@"+atual:""))}catch(e){}
    esGuardaPag(t,atual>1&&atual<N?atual:0);
  }
  function vai(n){
    if(n<1){if(ant)location.hash="#estudo/"+ant+"@"+paginasAula(ant).length;return}
    if(n>N){if(prox)location.hash="#estudo/"+prox+"@1";return}
    if(n===atual)return;
    const dir=n>atual?1:-1, velha=tela.querySelector(`.es-pg[data-pg="${atual}"]`), nova=tela.querySelector(`.es-pg[data-pg="${n}"]`);
    esVirar(dir);velha.hidden=true;nova.hidden=false;atual=n;marca();
    const topo=tela.querySelector("h1").getBoundingClientRect().top+scrollY-12;if(scrollY>topo)scrollTo(0,topo);
    FX.escrever(nova);FX.aoRolar([...nova.querySelectorAll(".nota")]);
    if(window.Riscos)Riscos.atualiza();
  }
  tela.querySelectorAll("[data-ir]").forEach(b=>b.onclick=()=>vai(atual+ +b.dataset.ir));
  tela.querySelectorAll(".es-ponto").forEach(b=>b.onclick=()=>vai(+b.dataset.p));
  esTecla=vai.bind(null);esAtual=()=>atual;
  marca();FX.aoRolar([...tela.querySelector(`.es-pg[data-pg="${atual}"]`).querySelectorAll(".nota")]);
}
// Virada de página na vertical: a folha sobe por cima (avançar) ou desce de volta (voltar).
function esVirar(dir){
  if(!FX.ligado)return;
  const r=document.querySelector(".folha-viva").getBoundingClientRect(), p=document.createElement("div");
  p.className="volta-pag vert";const topo=Math.max(r.top,0);
  Object.assign(p.style,{left:r.left+"px",top:topo+"px",width:r.width+"px",height:(innerHeight-topo)+"px"});
  document.getElementById("fx").append(p);
  const q=dir>0?[{transform:"rotateX(0)",opacity:1},{transform:"rotateX(70deg)",opacity:1,offset:.6},{transform:"rotateX(110deg)",opacity:0}]
               :[{transform:"rotateX(110deg)",opacity:0},{transform:"rotateX(70deg)",opacity:1,offset:.4},{transform:"rotateX(0)",opacity:0}];
  const a=p.animate(q,{duration:650,easing:"cubic-bezier(.5,.05,.3,1)",fill:"forwards"});
  a.finished.then(()=>p.remove(),()=>p.remove());
}
// Setas do teclado viram a página da aula aberta.
let esTecla=null, esAtual=()=>0;
addEventListener("keydown",e=>{
  if(!esTecla||!/^#estudo\/[^/]*:/.test(location.hash)||e.ctrlKey||e.metaKey||e.altKey||/TEXTAREA|INPUT|SELECT/.test(e.target.tagName)||document.querySelector("dialog[open]")||(window.Bloco&&Bloco.aberto))return;
  if(e.key==="ArrowRight"){e.preventDefault();esTecla(esAtual()+1)}else if(e.key==="ArrowLeft"){e.preventDefault();esTecla(esAtual()-1)}
});
