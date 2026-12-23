// Bloco de notas à mão livre: o lápis do canto abre uma folha pautada para escrever com a caneta (ou o dedo).
// Os traços ficam em S.bloco (aparelho e, com login, nuvem). Página lógica de 1000 x 1400, ajustada à tela.
const Bloco=(()=>{
  const LARG=1000, ALT=1400, PAUTA=50, MARGEM=110, MAX_FOLHAS=30;
  const CORES=["--tinta","--caneta","--errado","--certo"], NOMES_COR=["Preta","Azul","Vermelha","Verde"];
  const TAM=[2.6,4.2,7.5], TAM_BORRACHA=[16,30,56], NOMES_TAM=["Fina","Média","Grossa"];
  const PREF="gmm-bloco-pref";
  let raiz,area,folha,tela,ctx,k=1,dpr=1,aberto=false;
  let folhas=[],atual=0,traco=null,ponteiro=null,pendente=null,aviso=null;
  let pref={cor:1,tam:1,borracha:false,soCaneta:false};
  const desfazer={},refazer={}; // por folha: listas de estados (arrays de traços)
  try{Object.assign(pref,JSON.parse(localStorage.getItem(PREF)||"{}"))}catch(e){}
  const guardaPref=()=>{try{localStorage.setItem(PREF,JSON.stringify(pref))}catch(e){}};

  /* ---------- dados ---------- */
  function carregar(){
    const b=S.bloco&&Array.isArray(S.bloco.f)?S.bloco:null;
    folhas=b?b.f.map(f=>({em:f&&+f.em||0,t:f&&Array.isArray(f.t)?f.t.filter(valido):[]})):[];
    if(!folhas.length)folhas=[{em:0,t:[]}];
    atual=b?Math.min(Math.max(+b.i||0,0),folhas.length-1):0;
  }
  const valido=t=>t&&Array.isArray(t.p)&&t.p.length>=2;
  function gravar(){
    clearTimeout(pendente);pendente=null;
    S.bloco={v:1,em:Date.now(),i:atual,f:folhas.map(f=>({em:f.em,t:f.t}))};
    S.em=Date.now();let ok=true;
    try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch(e){ok=false}
    if(window.Nuvem)Nuvem.mudou();
    if(!ok)avisa("O aparelho está sem espaço: esta anotação pode não ficar salva aqui. Apague folhas antigas com Limpar.",7000);
  }
  const agendar=()=>{clearTimeout(pendente);pendente=setTimeout(gravar,900)};
  const mudouFolha=()=>{folhas[atual].em=Date.now();refazer[atual]=[];agendar();pinta()};
  function guardaDesfazer(){const l=desfazer[atual]||(desfazer[atual]=[]);l.push(folhas[atual].t.slice());if(l.length>200)l.shift()}

  /* ---------- montar ---------- */
  function montar(){
    raiz=document.createElement("div");raiz.id="bloco";raiz.hidden=true;raiz.setAttribute("role","dialog");raiz.setAttribute("aria-label","Bloco de notas");
    const cores=CORES.map((c,i)=>`<button type="button" class="b-cor" data-cor="${i}" style="--c:var(${c})" aria-label="Caneta ${NOMES_COR[i]}" title="Caneta ${NOMES_COR[i]}"></button>`).join("");
    raiz.innerHTML=`<div class="b-barra">
      <button type="button" class="b-bt" data-a="fechar" title="Fechar o bloco">✕ Fechar</button>
      <span class="b-grupo">${cores}</span>
      <span class="b-grupo"><button type="button" class="b-bt" data-a="tam" title="Espessura">Média</button><button type="button" class="b-bt" data-a="borracha" aria-pressed="false" title="Borracha">⌫ Borracha</button></span>
      <span class="b-grupo"><button type="button" class="b-bt" data-a="desfazer" title="Desfazer" aria-label="Desfazer">↶</button><button type="button" class="b-bt" data-a="refazer" title="Refazer" aria-label="Refazer">↷</button><button type="button" class="b-bt" data-a="limpar" title="Limpar esta folha">Limpar</button></span>
      <span class="b-grupo"><button type="button" class="b-bt" data-a="ant" aria-label="Folha anterior" title="Folha anterior">‹</button><span class="b-num" aria-live="polite"></span><button type="button" class="b-bt" data-a="prox" aria-label="Próxima folha" title="Próxima folha">›</button><button type="button" class="b-bt" data-a="nova" title="Nova folha">+ Folha</button></span>
      <span class="b-grupo"><button type="button" class="b-bt" data-a="dedo" aria-pressed="false" title="Escrever também com o dedo">✋ Dedo</button><button type="button" class="b-bt" data-a="guia" title="Ver o recado do guia">💬</button></span>
    </div>
    <div class="b-area"><div class="b-folha"><canvas aria-label="Folha para escrever à mão"></canvas></div><p class="b-aviso" hidden></p></div>`;
    document.body.append(raiz);
    area=raiz.querySelector(".b-area");folha=raiz.querySelector(".b-folha");tela=raiz.querySelector("canvas");ctx=tela.getContext("2d");
    aviso=raiz.querySelector(".b-aviso");
    raiz.querySelectorAll("[data-cor]").forEach(b=>b.onclick=()=>{pref.cor=+b.dataset.cor;pref.borracha=false;guardaPref();pinta()});
    const acoes={fechar,tam:()=>{pref.tam=(pref.tam+1)%TAM.length;guardaPref();pinta()},borracha:()=>{pref.borracha=!pref.borracha;guardaPref();pinta()},
      desfazer:volta,refazer:avanca,limpar,ant:()=>vai(atual-1),prox:()=>vai(atual+1),nova,
      dedo:()=>{pref.soCaneta=!pref.soCaneta;guardaPref();pinta();avisa(pref.soCaneta?"Só a caneta escreve agora. A mão pode encostar na tela.":"O dedo também escreve agora.")},
      guia:()=>{fechar();if(typeof Guia!=="undefined")Guia.abre()}};
    raiz.querySelectorAll("[data-a]").forEach(b=>b.onclick=acoes[b.dataset.a]);
    // Nada de rolar, dar zoom ou abrir a lupa do iOS enquanto escreve.
    const trava=e=>{if(e.cancelable)e.preventDefault()};
    tela.addEventListener("touchstart",trava,{passive:false});tela.addEventListener("touchmove",trava,{passive:false});
    raiz.addEventListener("touchmove",trava,{passive:false});
    raiz.addEventListener("gesturestart",trava);
    tela.addEventListener("pointerdown",desce);tela.addEventListener("pointermove",mexe);
    tela.addEventListener("pointerup",sobe);tela.addEventListener("pointercancel",sobe);tela.addEventListener("lostpointercapture",sobe);
    tela.addEventListener("contextmenu",trava);
    addEventListener("resize",()=>{if(aberto)requestAnimationFrame(medir)});
    addEventListener("keydown",e=>{if(aberto&&e.key==="Escape")fechar()});
    const salvaJa=()=>{if(pendente)gravar()};
    document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")salvaJa()});
    addEventListener("pagehide",salvaJa);
  }

  /* ---------- abrir, fechar, medir ---------- */
  function abrir(){
    if(!raiz)montar();
    if(typeof Guia!=="undefined")Guia.recolhe();
    carregar();
    raiz.hidden=false;aberto=true;document.documentElement.classList.add("com-bloco");
    medir();pinta();
  }
  function fechar(){
    if(!aberto)return;
    if(traco)termina();
    if(pendente)gravar();
    raiz.hidden=true;aberto=false;document.documentElement.classList.remove("com-bloco");
  }
  function medir(){
    const r=area.getBoundingClientRect(), pad=12;
    const w=Math.max(120,r.width-pad*2), h=Math.max(160,r.height-pad*2);
    k=Math.min(w/LARG,h/ALT);
    const cw=Math.floor(LARG*k), ch=Math.floor(ALT*k);
    dpr=Math.min(window.devicePixelRatio||1,3);
    folha.style.width=cw+"px";folha.style.height=ch+"px";
    folha.style.backgroundSize=`100% ${PAUTA*k}px, 100% 100%`;
    folha.style.setProperty("--bm",MARGEM*k+"px");
    tela.width=Math.round(cw*dpr);tela.height=Math.round(ch*dpr);
    tela.style.width=cw+"px";tela.style.height=ch+"px";
    desenhaTudo();
  }

  /* ---------- desenho ---------- */
  // mesmas cores de estilo.css (--tinta, --caneta, --errado, --certo), de dia e de noite
  const PALETA={dia:["#1d2233","#2340b8","#b93a27","#1f7a45"],noite:["#ebe7da","#93a6ff","#ff8f76","#74cf97"]};
  const corDe=i=>(PALETA[document.documentElement.dataset.tema==="noite"?"noite":"dia"][i]||PALETA.dia[0]);
  const largura=(t,j)=>{const base=t.e?TAM_BORRACHA[t.w]||30:TAM[t.w]||4.2;if(!t.f)return base;const f=t.f[j];return base*(.45+.11*(f==null?5:f))};
  function estilo(t){
    ctx.globalCompositeOperation=t.e?"destination-out":"source-over";
    ctx.strokeStyle=ctx.fillStyle=t.e?"#000":corDe(t.c||0);ctx.lineCap=ctx.lineJoin="round";
  }
  const pt=(t,j)=>[t.p[2*j],t.p[2*j+1]];
  const meio=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  // Segmento j: 0 = início até o meio do 1º trecho; 1..n-2 = curva pelo ponto j; n-1 = fim (só quando o traço termina).
  function segmento(t,j,fim){
    const n=t.p.length/2;
    if(n===1){if(!fim)return;const[x,y]=pt(t,0);ctx.beginPath();ctx.arc(x,y,largura(t,0)/2,0,Math.PI*2);ctx.fill();return}
    ctx.lineWidth=largura(t,j);ctx.beginPath();
    if(j===0){const a=pt(t,0),m=meio(a,pt(t,1));ctx.moveTo(a[0],a[1]);ctx.lineTo(m[0],m[1])}
    else if(j===n-1){const m=meio(pt(t,n-2),pt(t,n-1)),b=pt(t,n-1);ctx.moveTo(m[0],m[1]);ctx.lineTo(b[0],b[1])}
    else{const a=meio(pt(t,j-1),pt(t,j)),c=pt(t,j),b=meio(pt(t,j),pt(t,j+1));ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(c[0],c[1],b[0],b[1])}
    ctx.stroke();
  }
  function desenhaTraco(t){
    estilo(t);const n=t.p.length/2;
    if(n===1||(n===2&&t.p[0]===t.p[2]&&t.p[1]===t.p[3])){const[x,y]=pt(t,0);ctx.beginPath();ctx.arc(x,y,largura(t,0)/2,0,Math.PI*2);ctx.fill();return} // pingo
    for(let j=0;j<n;j++)segmento(t,j,true);
  }
  function desenhaTudo(){
    if(!ctx)return;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,tela.width,tela.height);
    ctx.setTransform(k*dpr,0,0,k*dpr,0,0);
    (folhas[atual]?folhas[atual].t:[]).forEach(desenhaTraco);
    if(traco)desenhaTraco(traco);
    ctx.globalCompositeOperation="source-over";
  }

  /* ---------- caneta ---------- */
  function ponto(e){const r=tela.getBoundingClientRect();return[Math.round((e.clientX-r.left)/k*10)/10,Math.round((e.clientY-r.top)/k*10)/10]}
  const forca=e=>Math.max(0,Math.min(10,Math.round((e.pressure||.5)*10)));
  function desce(e){
    if(e.pointerType==="mouse"&&e.button!==0)return;
    if(e.pointerType==="pen"&&!pref.soCaneta){pref.soCaneta=true;guardaPref();pinta();avisa("Caneta reconhecida: agora só ela escreve, e a mão pode encostar na tela. Toque em ✋ Dedo para o dedo escrever também.",6000)}
    if(e.pointerType==="touch"&&pref.soCaneta)return;
    if(traco)return; // um traço por vez (o segundo dedo ou a palma não riscam)
    e.preventDefault();
    try{tela.setPointerCapture(e.pointerId)}catch(x){}
    ponteiro=e.pointerId;
    const borr=pref.borracha||(e.buttons&32)>0;
    const[x,y]=ponto(e);
    traco={c:pref.cor,w:pref.tam,p:[x,y]};if(borr)traco.e=1;
    if(e.pointerType==="pen")traco.f=[forca(e)];
    estilo(traco);segmento(traco,0,false);
  }
  function mexe(e){
    if(!traco||e.pointerId!==ponteiro)return;
    e.preventDefault();
    const lista=e.getCoalescedEvents?e.getCoalescedEvents():null;
    (lista&&lista.length?lista:[e]).forEach(ev=>{
      const[x,y]=ponto(ev),n=traco.p.length/2,ux=traco.p[2*n-2],uy=traco.p[2*n-1];
      if((x-ux)*(x-ux)+(y-uy)*(y-uy)<1)return; // ponto colado no anterior não acrescenta nada
      traco.p.push(x,y);if(traco.f)traco.f.push(forca(ev));
      estilo(traco);const m=traco.p.length/2;
      if(m===2)segmento(traco,0,false);else segmento(traco,m-2,false);
    });
  }
  function sobe(e){if(!traco||(e&&e.pointerId!==ponteiro))return;termina()}
  function termina(){
    const t=traco;traco=null;ponteiro=null;
    const n=t.p.length/2;estilo(t);
    if(n===1)segmento(t,0,true);else segmento(t,n-1,true);
    ctx.globalCompositeOperation="source-over";
    if(n===1)t.p.push(t.p[0],t.p[1]),t.f&&t.f.push(t.f[0]); // ponto: guarda como traço mínimo
    guardaDesfazer();folhas[atual].t.push(t);mudouFolha();
  }

  /* ---------- ações ---------- */
  function volta(){const l=desfazer[atual];if(!l||!l.length)return;(refazer[atual]||(refazer[atual]=[])).push(folhas[atual].t);folhas[atual].t=l.pop();folhas[atual].em=Date.now();agendar();desenhaTudo();pinta()}
  function avanca(){const l=refazer[atual];if(!l||!l.length)return;guardaDesfazer();folhas[atual].t=l.pop();folhas[atual].em=Date.now();agendar();desenhaTudo();pinta()}
  function limpar(){if(!folhas[atual].t.length)return;guardaDesfazer();folhas[atual].t=[];mudouFolha();desenhaTudo();avisa("Folha limpa. Se foi sem querer, toque em ↶ para trazer de volta.")}
  function vai(i){if(i<0||i>=folhas.length||i===atual)return;if(traco)termina();atual=i;agendar();desenhaTudo();pinta()}
  function nova(){
    const vazia=folhas.findIndex(f=>!f.t.length);
    if(vazia>=0){vai(vazia);return}
    if(folhas.length>=MAX_FOLHAS){avisa(`O bloco já tem ${MAX_FOLHAS} folhas. Limpe uma antiga para reaproveitar.`);return}
    folhas.push({em:Date.now(),t:[]});vai(folhas.length-1);
  }
  function pinta(){
    if(!raiz)return;
    raiz.querySelectorAll("[data-cor]").forEach(b=>b.setAttribute("aria-pressed",String(!pref.borracha&&+b.dataset.cor===pref.cor)));
    const q=a=>raiz.querySelector(`[data-a="${a}"]`);
    q("tam").textContent=NOMES_TAM[pref.tam]||"Média";
    q("borracha").setAttribute("aria-pressed",String(!!pref.borracha));
    q("dedo").setAttribute("aria-pressed",String(!pref.soCaneta));
    q("dedo").title=pref.soCaneta?"Só a caneta escreve. Toque para o dedo escrever também.":"O dedo também escreve. Toque para só a caneta escrever.";
    q("desfazer").disabled=!(desfazer[atual]&&desfazer[atual].length);
    q("refazer").disabled=!(refazer[atual]&&refazer[atual].length);
    q("limpar").disabled=!folhas[atual].t.length;
    q("ant").disabled=atual===0;q("prox").disabled=atual>=folhas.length-1;
    raiz.querySelector(".b-num").textContent=`Folha ${atual+1} de ${folhas.length}`;
    tela.style.cursor=pref.borracha?"cell":"crosshair";
  }
  let tAviso;
  function avisa(txt,ms=3500){if(!aviso)return;aviso.textContent=txt;aviso.hidden=false;clearTimeout(tAviso);tAviso=setTimeout(()=>aviso.hidden=true,ms)}
  // A nuvem trouxe folhas mais novas (escritas em outro aparelho): troca só essas, com o bloco aberto.
  function atualiza(){
    if(!aberto||traco)return;
    const b=S.bloco;if(!b||!Array.isArray(b.f))return;
    let mudou=false;
    b.f.forEach((f,i)=>{if(!f)return;const meu=folhas[i];if(!meu||(+f.em||0)>meu.em){folhas[i]={em:+f.em||0,t:Array.isArray(f.t)?f.t.filter(valido):[]};desfazer[i]=[];refazer[i]=[];mudou=true}});
    if(mudou){desenhaTudo();pinta()}
  }

  return {abrir,fechar,atualiza,get aberto(){return aberto}};
})();
window.Bloco=Bloco; // nuvem.js, guia.js e app.js procuram por window.Bloco
