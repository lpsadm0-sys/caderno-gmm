// Aulas que caem nas duas provas: Guarda de Marabá (Edital 01/2026, Anexo II) e Guarda de Imperatriz (Edital 001/2026, Anexo IV).
// Em dados/comum.js: 1 = a aula inteira vale para as duas; texto = só essa parte vale.
// A classe "marcador" deixa a marca fora da conta que prende os riscos da caneta ao parágrafo (js/riscos.js).
const nasDuas=t=>typeof COMUM!=="undefined"&&COMUM.aulas[t]||0;
const marca2=t=>{const c=nasDuas(t);return c?` <b class="marcador c2p${c===1?"":" parte"}" title="${c===1?"Cai nas duas provas":"Cai nas duas provas: "+esc(c)}">2 provas${c===1?"":": parte"}</b>`:""};
const aviso2=t=>{const c=nasDuas(t);return c?`<p class="c2p-av"><b class="marcador c2p${c===1?"":" parte"}">2 provas</b> ${c===1?`Esta aula também cai na prova de ${COMUM.outra}.`:`Desta aula, também cai na prova de ${COMUM.outra}: ${esc(c)}.`}</p>`:""};
