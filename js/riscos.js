// Riscos: escrever e grifar com a caneta em cima do texto de qualquer página do caderno.
// Cada traço fica preso ao bloco de texto mais próximo (parágrafo, item, título), em medidas relativas a ele,
// para continuar no lugar quando a página muda de largura. Guardado em S.riscos[página]={em,d,t:[traços]};
// a nuvem fica com a versão mais recente de cada página. Questões são da vez: não ficam guardadas (voltam limpas).
const Riscos=(()=>{
  const PREF="gmm-riscos-pref", BL="h1,h2,h3,p,li,.alt,.carimbo,.numeros,.fileira,.chips,.mm-centro,.data";
  const CORES={caneta:"Azul",errado:"Vermelha",certo:"Verde",tinta:"Preta",grifo:"Amarela",fucsia:"Rosa fúcsia",cana:"Verde cana"};
  let pref={on:false,viu:false,f:"p",cor:{p:"caneta",m:"grifo"},dedo:false};
  try{Object.assign(pref,JSON.parse(localStorage.getItem(PREF)||"{}"))}catch(e){}
  const guardaPref=()=>{try{localStorage.setItem(PREF,JSON.stringify(pref))}catch(e){}};
  const folha=document.querySelector(".folha-viva"), alvo=document.getElementById("tela");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.id="riscos";svg.setAttribute("aria-hidden","true");folha.append(svg);
  let pag="", daVez=[], desfaz=[], blocos=[], visiveis=[], cur=null, remapear=true, quadro=0, pendente=null, avisou=false;

  /* ---------- dados ---------- */
  function lista(){
    if(!pag)return daVez;
    const r=S.riscos&&S.riscos[pag];
    return r&&Array.isArray(r.t)&&!(pag==="hoje"&&r.d!==iso())?r.t:[];
  }
  function troca(t){
    if(!pag){daVez=t;return}
    if(!S.riscos)S.riscos={};
    S.riscos[pag]={em:Date.now(),d:iso(),t};
    clearTimeout(pendente);pendente=setTimeout(gravar,700);
  }
  function gravar(){
    clearTimeout(pendente);pendente=null;salvar();
    if(semGravar&&!avisou){avisou=true;Guia.diz("Este aparelho não está conseguindo guardar os riscos. Eles podem sumir quando o caderno fechar.")}
  }
  const muda=t=>{desfaz.push(lista());if(desfaz.length>100)desfaz.shift();troca(t)};

  /* ---------- blocos de texto ---------- */
  const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
  function mapear(){
    const vez={};blocos=[];
    alvo.querySelectorAll(BL).forEach(el=>{
      if(el.querySelector(BL)||el.closest(".acoes"))return;
      const c=["rot","meta","rabisco","numeros","data"].find(x=>el.classList.contains(x)); // texto que muda sozinho
      let k;
      if(c)k="."+c;else{let e=el;if(el.querySelector(".meta,.marcador")){e=el.cloneNode(true);e.querySelectorAll(".meta,.marcador").forEach(x=>x.remove())}k=hash(e.textContent.replace(/\s+/g," ").trim())}
      vez[k]=(vez[k]||0)+1;blocos.push({el,k:k+"#"+vez[k]});
    });
  }
  // Posição dentro da folha sem contar as animações (offset ignora transform).
  function caixa(el){
    const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return null;
    let x=0,y=0;for(let e=el;e&&e!==folha;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}
    return {x,y,w,h};
  }

  /* ---------- desenho ---------- */
  function caminho(p){
    const f=v=>v.toFixed(1), n=p.length;let d=`M${f(p[0])} ${f(p[1])}`;
    for(let i=2;i<n-2;i+=2)d+=`Q${f(p[i])} ${f(p[i+1])} ${f((p[i]+p[i+2])/2)} ${f((p[i+1]+p[i+3])/2)}`;
    return d+`L${f(p[n-2])} ${f(p[n-1])}`;
  }
  function traco(p,t){
    const e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d",caminho(p));
    e.style.stroke=`var(--${CORES[t.c]?t.c:"caneta"})`;e.style.strokeWidth=t.w;if(t.m)e.setAttribute("class","grifo");svg.append(e);return e;
  }
  function pintar(re){if(re!==false)remapear=true;if(!quadro)quadro=requestAnimationFrame(()=>{quadro=0;desenhar()})}
  function desenhar(){
    svg.textContent="";visiveis=[];const l=lista();
    if(l.length){
      if(remapear){mapear();remapear=false}
      const por={};blocos.forEach(b=>por[b.k]=b.el);
      const cx={};
      l.forEach(t=>{
        if(!t||!Array.isArray(t.p)||!por[t.k])return;
        const c=t.k in cx?cx[t.k]:cx[t.k]=caixa(por[t.k]);if(!c)return;
        const p=t.p.map((v,i)=>i%2?c.y+v*c.h/1e4:c.x+v*c.w/1e4);visiveis.push({t,p,el:traco(p,t)});
      });
    }
    if(cur&&cur.el)svg.append(cur.el);
  }
  function guardarTraco(a){
    const b=a.p,p=[b[0],b[1]];
    for(let i=2;i<b.length-2;i+=2){const n=p.length;if(Math.hypot(b[i]-p[n-2],b[i+1]-p[n-1])>=1.8)p.push(b[i],b[i+1])}
    p.push(b[b.length-2],b[b.length-1]);
    const xs=p.filter((_,i)=>!(i%2)),ys=p.filter((_,i)=>i%2), cx=(Math.min(...xs)+Math.max(...xs))/2, cy=(Math.min(...ys)+Math.max(...ys))/2;
    mapear();remapear=false;let m=null,md=1e9;
    blocos.forEach(b=>{const c=caixa(b.el);if(!c)return;const d=Math.hypot(Math.max(c.x-cx,0,cx-c.x-c.w),Math.max(c.y-cy,0,cy-c.y-c.h));if(d<md){md=d;m={c,k:b.k}}});
    if(!m)return;
    const t={k:m.k,c:a.c,w:a.w,p:p.map((v,i)=>Math.round(i%2?(v-m.c.y)/m.c.h*1e4:(v-m.c.x)/m.c.w*1e4))};if(a.m)t.m=1;
    muda([...lista(),t]);
  }
  function dist(x,y,p,i){const dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,((x-p[i])*dx+(y-p[i+1])*dy)/l)):0;return Math.hypot(x-p[i]-u*dx,y-p[i+1]-u*dy)}
  function apagarEm(x,y,a){
    visiveis=visiveis.filter(v=>{for(let i=0;i<v.p.length-2;i+=2)if(dist(x,y,v.p,i)<9+v.t.w/2){a.fora.add(v.t);v.el.remove();return false}return true});
  }
  function voltar(){if(!desfaz.length)return;troca(desfaz.pop());pintar();ui()}

  /* ---------- caneta ---------- */
  // Caneta e mouse riscam; o dedo rola a página. Toque curto num botão ou link continua sendo toque.
  const dedos=new Map();let engole=0,longe;
  const pt=e=>{const r=folha.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  function largar(){if(cur&&cur.el)cur.el.remove();const volta=cur&&cur.fora.size;cur=null;if(volta)pintar()}
  document.addEventListener("pointerdown",e=>{
    engole=0;
    const dedo=e.pointerType==="touch";
    if(!folha.contains(e.target)||e.target.closest("textarea,input,.chaves"))return;
    if(!pref.on){if(e.pointerType!=="pen"||pref.viu)return;ligar(true)} // a primeira vez que a caneta encosta, liga sozinho
    if(dedo){if(!pref.dedo||(cur&&cur.tipo!=="touch"))return;dedos.set(e.pointerId,e.clientY);if(dedos.size>1){largar();return}}
    if(cur||(e.button!==0&&e.button!==5))return;
    const f=e.button===5||(e.buttons&32)?"b":pref.f, [x,y]=pt(e);
    cur={id:e.pointerId,tipo:e.pointerType,alvo:e.target,t0:Date.now(),x,y,mv:0,p:[x,y],f,c:pref.cor[f]||"caneta",m:f==="m",w:f==="m"?20:2.6,fora:new Set(),som:0,n:0,el:null};
    if(!dedo)e.preventDefault();
    try{folha.setPointerCapture(e.pointerId)}catch(x){}
  });
  document.addEventListener("pointermove",e=>{
    if(pref.on&&e.pointerType==="pen"&&!e.buttons){const h=document.documentElement;h.classList.add("caneta-perto");clearTimeout(longe);longe=setTimeout(()=>h.classList.remove("caneta-perto"),1500)}
    if(dedos.size>1&&dedos.has(e.pointerId)){scrollBy(0,(dedos.get(e.pointerId)-e.clientY)/dedos.size);dedos.set(e.pointerId,e.clientY);return}
    const a=cur;if(!a||e.pointerId!==a.id)return;
    let l=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!l.length)l=[e];
    l.forEach(v=>{const[x,y]=pt(v);a.mv=Math.max(a.mv,Math.hypot(x-a.x,y-a.y));a.p.push(x,y);if(v.pressure){a.som+=v.pressure;a.n++}if(a.f==="b"&&a.mv>=5)apagarEm(x,y,a)});
    if(a.f==="b"||a.mv<5)return;
    if(!a.m&&a.tipo==="pen"&&a.n)a.w=Math.round((1.5+2.6*a.som/a.n)*10)/10;
    if(!a.el)a.el=traco(a.p,a);else{a.el.setAttribute("d",caminho(a.p));a.el.style.strokeWidth=a.w}
  });
  function soltar(e){
    dedos.delete(e.pointerId);
    const a=cur;if(!a||e.pointerId!==a.id)return;
    engole=Date.now();cur=null;if(a.el)a.el.remove();
    if(a.mv<5){
      if(e.type==="pointercancel")return;
      const b=a.alvo.closest("button,a,summary");
      if(b){if(Date.now()-a.t0<700)b.click();return}
      if(a.f==="b")apagarEm(a.x,a.y,a);
      else if(a.f==="p"){a.p=[a.x,a.y,a.x+.6,a.y+.6];guardarTraco(a)} // pingo do i
    }else if(a.f!=="b")guardarTraco(a);
    if(a.fora.size)muda(lista().filter(t=>!a.fora.has(t)));
    pintar(false);ui();
  }
  document.addEventListener("pointerup",soltar);document.addEventListener("pointercancel",soltar);
  // O clique que o navegador manda depois do traço é ignorado (o toque curto já clicou acima).
  document.addEventListener("click",e=>{if(e.isTrusted&&e.detail>0&&Date.now()-engole<400&&folha.contains(e.target)&&!e.target.closest("textarea")){e.preventDefault();e.stopPropagation()}},true);
  // No iPad, é isto que impede a página de rolar enquanto a caneta risca.
  ["touchstart","touchmove"].forEach(n=>document.addEventListener(n,e=>{if(cur&&e.cancelable)e.preventDefault()},{passive:false}));
  document.addEventListener("dragstart",e=>{if(pref.on&&folha.contains(e.target))e.preventDefault()});
  document.addEventListener("contextmenu",e=>{if(cur)e.preventDefault()});
  document.addEventListener("keydown",e=>{if(pref.on&&(e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==="z"&&!/TEXTAREA|INPUT/.test(e.target.tagName)&&!(window.Bloco&&Bloco.aberto)){e.preventDefault();voltar()}});

  /* ---------- barra ---------- */
  const barra=document.createElement("div");barra.id="r-barra";barra.setAttribute("role","toolbar");barra.setAttribute("aria-label","Riscar a página");
  barra.innerHTML=`<button type="button" class="b-bt" data-a="liga"></button><span class="r-mais">
    <button type="button" class="b-bt" data-f="p">Caneta</button><button type="button" class="b-bt" data-f="m">Marca-texto</button><button type="button" class="b-bt" data-f="b">⌫ Borracha</button>
    ${Object.keys(CORES).map(c=>`<button type="button" class="b-cor" data-cor="${c}" style="--c:var(--${c})" aria-label="Cor ${CORES[c].toLowerCase()}" title="${CORES[c]}"></button>`).join("")}
    <button type="button" class="b-bt" data-a="volta" aria-label="Desfazer" title="Desfazer">↶</button><button type="button" class="b-bt" data-a="limpa" title="Apagar os riscos desta página">Limpar</button><button type="button" class="b-bt" data-a="dedo" title="Riscar também com o dedo">✋ Dedo</button></span>`;
  document.body.append(barra);
  const q=a=>barra.querySelector(`[data-a="${a}"]`);
  function ligar(v){pref.on=v;pref.viu=true;guardaPref();ui()}
  function ui(){
    const h=document.documentElement;h.classList.toggle("riscando",pref.on);h.classList.toggle("risca-dedo",pref.on&&pref.dedo);
    q("liga").textContent=pref.on?"✕ Parar":"✎ Riscar";q("liga").setAttribute("aria-pressed",String(pref.on));barra.querySelector(".r-mais").hidden=!pref.on;
    q("dedo").setAttribute("aria-pressed",String(pref.dedo));q("volta").disabled=!desfaz.length;
    barra.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.f===pref.f)));
    barra.querySelectorAll("[data-cor]").forEach(b=>b.setAttribute("aria-pressed",String(pref.f!=="b"&&pref.cor[pref.f]===b.dataset.cor)));
  }
  q("liga").onclick=()=>{ligar(!pref.on);if(pref.on)Guia.diz("Risca com a caneta em cima do texto; o dedo continua rolando a página. Se a caneta só rolar, liga o ✋ Dedo.")};
  q("volta").onclick=voltar;
  q("dedo").onclick=()=>{pref.dedo=!pref.dedo;guardaPref();ui();if(pref.dedo)Guia.diz("Agora um dedo risca e dois dedos rolam a página.")};
  q("limpa").onclick=()=>{const vis=new Set(visiveis.map(v=>v.t));if(!vis.size)return;muda(lista().filter(t=>!vis.has(t)));pintar();ui();Guia.diz("Página limpa. Se foi sem querer, toca em ↶.")};
  barra.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{pref.f=b.dataset.f;guardaPref();ui()});
  barra.querySelectorAll("[data-cor]").forEach(b=>b.onclick=()=>{if(pref.f==="b")pref.f="p";pref.cor[pref.f]=b.dataset.cor;guardaPref();ui()});

  /* ---------- páginas ---------- */
  // Chamada por mostra() a cada tela. p="" é tela de passagem (questão, fim): os riscos valem só enquanto ela está aberta.
  function pagina(p){largar();dedos.clear();pag=p;daVez=[];desfaz=[];pintar();ui()}
  new MutationObserver(ms=>{if(ms.some(m=>m.target.id!=="relogio"))pintar()}).observe(alvo,{childList:true,subtree:true});
  if(window.ResizeObserver)new ResizeObserver(()=>pintar(false)).observe(alvo);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>pintar(false));
  const salvaJa=()=>{if(pendente)gravar()};
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")salvaJa()});addEventListener("pagehide",salvaJa);
  ui();
  return {pagina,atualiza:()=>pintar(false)};
})();
window.Riscos=Riscos; // app.js e nuvem.js procuram por window.Riscos
