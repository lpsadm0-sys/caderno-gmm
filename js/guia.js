// Guia: escolhe falas sem repetir, escreve no bilhete e nos rabiscos.
const Guia=(()=>{
  let caixa,timer,sono,cheio="";
  const usadas={};
  function fala(k,v={}){
    const l=FALAS[k]||[""]; let u=usadas[k]||(usadas[k]=[]);
    if(u.length>=l.length)u.length=0;
    const livres=l.map((_,i)=>i).filter(i=>!u.includes(i)), i=livres[Math.floor(Math.random()*livres.length)];
    u.push(i); return l[i].replace(/\{(\w+)\}/g,(_,c)=>v[c]??"");
  }
  function montar(){
    caixa=document.createElement("aside");caixa.id="guia";
    caixa.innerHTML='<button class="lapis" aria-label="Abrir o bloco de notas" title="Bloco de notas">✎</button><div class="bilhete"><p class="texto" aria-live="polite" title="Toque para fechar o recado"></p><div class="resp"></div></div>';
    document.body.append(caixa);
    // O lápis abre o bloco de notas à mão livre; o recado do guia continua aparecendo sozinho e reabre pelo 💬 do bloco.
    caixa.querySelector(".lapis").onclick=()=>{if(window.Bloco)Bloco.abrir();else abre()};
    caixa.querySelector(".texto").onclick=termina;
  }
  function termina(){const t=caixa.querySelector(".texto");if(t.textContent!==cheio){clearInterval(timer);t.textContent=cheio}else recolhe()}
  function abre(){if(!caixa)montar();clearTimeout(sono);caixa.classList.remove("fechado");if(!caixa.querySelector(".texto").textContent)diz(fala("cutuca"))}
  // botoes: [[rótulo, função]]
  function diz(texto,botoes=[],recolhido){
    if(!caixa)montar(); clearInterval(timer); clearTimeout(sono); cheio=texto;
    sono=setTimeout(recolhe,botoes.length?14000:9000); // sai da frente do texto; o lápis reabre
    const t=caixa.querySelector(".texto"),r=caixa.querySelector(".resp");
    caixa.classList.toggle("fechado",!!recolhido); r.innerHTML="";
    botoes.forEach(([rot,fn])=>{const b=document.createElement("button");b.className="botao mini";b.textContent=rot;b.onclick=fn;r.append(b)});
    if(!FX.ligado){t.textContent=texto;return}
    let i=0;t.textContent="";timer=setInterval(()=>{t.textContent=texto.slice(0,++i);if(i>=texto.length)clearInterval(timer)},18);
    FX.anima(caixa.querySelector(".bilhete"),[{opacity:0,transform:"translateY(30px) rotate(5deg)"},{opacity:1,transform:"rotate(-1deg)"}],{duration:420,easing:"cubic-bezier(.34,1.5,.64,1)"});
  }
  const rabisco=(k,v)=>`<p class="rabisco">✎ ${fala(k,v)}</p>`;
  const recolhe=()=>caixa&&caixa.classList.add("fechado");
  if(document.body){montar();caixa.classList.add("fechado")} // o lápis fica sempre no canto, em todas as abas
  return {fala,diz,rabisco,recolhe,abre};
})();
