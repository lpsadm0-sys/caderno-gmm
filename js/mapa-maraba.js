// Mapa de Marabá para as aulas de bairros (aba Material). Desenho esquemático feito para o caderno:
// o contorno dos rios Tocantins e Itacaiúnas e o traçado das rodovias e da ferrovia foram tirados do
// OpenStreetMap (dados © colaboradores do OpenStreetMap, licença ODbL); a posição dos núcleos foi conferida
// no mesmo mapa. Os núcleos aparecem como pontos, sem limites, porque o Plano Diretor não traz os limites em texto.
// MapaMaraba.svg(destaque): destaque = "todos", "pioneira", "nova", "cidade", "saofelix" ou "industrial".
const MapaMaraba=(()=>{
  const AGUA="M1116 490.5 L1100 483.5 L1087 481.5 L1073 482.5 L1062 475.5 L1055 477.5 L1052 474.5 L1050 475.5 L1045 470.5 L1026 468.5 L1016 468.5 L1005 471.5 L1003.5 475 L1006.5 479 L1003 481.5 L995 479.5 L985 482.5 L973 482.5 L969 480.5 L956 480.5 L943 483.5 L922 483.5 L917 481.5 L904 482.5 L895 480.5 L894.5 479 L909 478.5 L910.5 476 L908.5 471 L906 469.5 L879 462.5 L870 462.5 L852 455.5 L850 456.5 L848.5 459 L849.5 461 L856.5 467 L860.5 474 L872.5 481 L868 481.5 L861.5 477 L851 464.5 L843 459.5 L830.5 448 L829.5 442 L811 423.5 L795.5 413 L832 356.5 L846 366.5 L877 383.5 L915 391.5 L929 390.5 L978 393.5 L998 390.5 L1014 390.5 L1036 385.5 L1046 380.5 L1051 380.5 L1055 377.5 L1062 376.5 L1071 371.5 L1074 367.5 L1078 369.5 L1080 368.5 L1081 363.5 L1097 353.5 L1098 351.5 L1101 351.5 L1105.5 346 L1108 338.5 L1114 336.5 L1119 332.5 L1132 329.5 L1153 319.5 L1165 307.5 L1168 307.5 L1173.5 296 L1172.5 294 L1189.5 273 L1194.5 262 L1199 257.5 L1199.5 470 L1193 472.5 L1183 473.5 L1177 476.5 L1168 476.5 L1160 479.5 L1141 481.5 L1116 490.5Z M537 602.5 L518 602.5 L500 600.5 L469 591.5 L459 590.5 L456 588.5 L435 588.5 L400 594.5 L399.5 549 L403 551.5 L407 551.5 L424 547.5 L449 535.5 L463 524.5 L499.5 489 L502.5 481 L500 477.5 L497 476.5 L474 494.5 L454 501.5 L439 515.5 L430 521.5 L421 531.5 L409 538.5 L400 547.5 L399.5 495 L424 482.5 L429 476.5 L436 471.5 L481 447.5 L484 443.5 L506.5 425 L515.5 412 L517.5 402 L531 386.5 L545 377.5 L566 368.5 L575 361.5 L580 354.5 L588 349.5 L610 338.5 L618 337.5 L636 324.5 L646 321.5 L650 316.5 L653 316.5 L665 304.5 L668 308.5 L672 309.5 L690 301.5 L695 296.5 L705 290.5 L721 288.5 L737 291.5 L777 305.5 L794 313.5 L801 319.5 L818.5 338 L774 404.5 L768 400.5 L759 399.5 L752 395.5 L725 395.5 L718 397.5 L716 396.5 L696 401.5 L690 405.5 L680 407.5 L633 424.5 L626 430.5 L618 434.5 L606 449.5 L604 450.5 L601 448.5 L596 453.5 L588.5 457 L578.5 482 L567 495.5 L562 496.5 L555 501.5 L542 507.5 L541 506.5 L536 510.5 L528 513.5 L498 542.5 L493 542.5 L490.5 546 L490.5 550 L488 552.5 L477 561.5 L452 576.5 L450.5 579 L454 582.5 L466 582.5 L476 584.5 L485 588.5 L512 594.5 L513 593.5 L546 595.5 L549.5 592 L548.5 590 L551 589.5 L550.5 592 L554 595.5 L563.5 595 L562 600.5 L543 600.5 L537 602.5Z M788 411.5 L783 410.5 L780.5 408 L781.5 406 L823 344.5 L827.5 351 L825.5 355 L788 411.5Z M426 879.5 L423 879.5 L421.5 877 L421.5 864 L423 862.5 L426 862.5 L433 869.5 L437.5 866 L439.5 862 L437.5 857 L440 853.5 L446 854.5 L450 851.5 L456 851.5 L459 853.5 L470 843.5 L474 843.5 L482 839.5 L483.5 837 L473 826.5 L457 817.5 L438 813.5 L417 806.5 L400 803.5 L400 797.5 L448 808.5 L463 813.5 L475 820.5 L499 839.5 L515 847.5 L523 849.5 L535 848.5 L557 838.5 L564.5 833 L569.5 825 L571.5 813 L577.5 798 L586 783.5 L591 781.5 L612 764.5 L620 761.5 L649 742.5 L660 739.5 L678 729.5 L693.5 714 L700.5 702 L720.5 680 L731.5 665 L730.5 656 L723 646.5 L720 646.5 L716.5 643 L716.5 637 L709 634.5 L701.5 625 L695 622.5 L694.5 619 L691.5 617 L690.5 614 L685 610.5 L666 606.5 L655 608.5 L643 614.5 L620 614.5 L587 605.5 L582 600.5 L571 600.5 L572 593.5 L590 594.5 L597 598.5 L611 601.5 L626 607.5 L633 607.5 L639 603.5 L652 598.5 L673 597.5 L684 601.5 L692.5 608 L691.5 610 L693 612.5 L698 612.5 L718 628.5 L736.5 649 L739.5 656 L739.5 665 L735.5 675 L717.5 693 L707.5 709 L698.5 720 L689 730.5 L675 740.5 L640 756.5 L624 768.5 L601 781.5 L588.5 794 L581.5 804 L578.5 811 L577.5 824 L575.5 830 L573.5 834 L562 844.5 L550 850.5 L509 860.5 L502 858.5 L492 848.5 L486 847.5 L483 843.5 L480 842.5 L470 846.5 L461 855.5 L451 853.5 L443 857.5 L440.5 866 L435 871.5 L429 869.5 L425.5 871 L423.5 876 L426 879.5Z";
  const VIAS={br230:"M400 695 L480 703 L520 670 L555 625 L565 590 L580 565 L680 563 L775 610 L805 625 L830 630 L1000 680 L1140 705 L1200 722",pa150:"M805 625 L800 600 L790 560 L775 490 L770 440 L775 415 L835 325 L830 295 L815 260 L812 240 L820 200",br155:"M805 625 L800 640 L805 700 L800 750 L810 800 L812 880",ferro:"M660 880 L700 810 L760 710 L800 650 L822 600 L825 560 L795 500 L790 430 L850 320 L880 265 L910 245 L1000 200"};
  const NUC=[
    {id:"pioneira",nome:"Marabá Pioneira",x:515,y:578,lx:505,ly:532,a:"middle",sub:"Velha Marabá · pontal dos rios"},
    {id:"nova",nome:"Nova Marabá",x:700,y:520,lx:712,ly:510,a:"start",sub:"folhas numeradas"},
    {id:"cidade",nome:"Cidade Nova",x:612,y:690,lx:624,ly:700,a:"start",sub:"além do Itacaiúnas"},
    {id:"saofelix",nome:"São Félix",x:810,y:278,lx:796,ly:290,a:"end",sub:"outra margem do Tocantins"}
  ];
  function svg(dest){
    dest=dest||"todos";
    const on=id=>dest==="todos"||dest===id;
    const via=(k,c)=>`<path class="mm-via ${c}${dest==="industrial"&&(k==="br230"||k==="br155")?" on":""}" d="${VIAS[k]}"/>`;
    const nuc=NUC.map(n=>`<g class="mm-nuc${on(n.id)?" on":""}"><circle cx="${n.x}" cy="${n.y}" r="${on(n.id)?9:6}"/><text x="${n.lx}" y="${n.ly}" text-anchor="${n.a}" class="mm-n">${n.nome}</text>${on(n.id)&&dest!=="todos"?`<text x="${n.lx}" y="${n.ly+22}" text-anchor="${n.a}" class="mm-s">${n.sub}</text>`:""}</g>`).join("");
    const mn=on("saofelix");
    return `<svg class="mm-mapa" viewBox="400 200 800 680" role="img" aria-label="Mapa esquemático de Marabá com os rios Tocantins e Itacaiúnas, as rodovias e os núcleos urbanos">
<rect x="400" y="200" width="800" height="680" class="mm-terra"/>
<path class="mm-agua" fill-rule="evenodd" d="${AGUA}"/>
<path class="mm-ferro-b" d="${VIAS.ferro}"/><path class="mm-ferro" d="${VIAS.ferro}"/>
${via("br155","")}${via("pa150","")}${via("br230","")}
<text class="mm-rio" transform="translate(640 400) rotate(-22)">Rio Tocantins</text>
<text class="mm-rio" transform="translate(1035 440) rotate(-6)">Rio Tocantins</text>
<text class="mm-rio" transform="translate(628 790) rotate(-40)">Rio Itacaiúnas</text>
<text class="mm-rod" transform="translate(1010 676) rotate(10)">BR-230 (Transamazônica)</text>
<text class="mm-rod" x="822" y="845">BR-155</text>
<text class="mm-rod" x="460" y="690">BR-230</text>
<text class="mm-fer" transform="translate(690 856) rotate(-58)">Ferrovia Carajás</text>
<text class="mm-pt" x="852" y="372">ponte rodoferroviária</text>
<g class="mm-aero"><circle cx="493" cy="662" r="4"/><text x="486" y="650" text-anchor="end">aeroporto</text></g>
<g class="mm-mn${mn?" on":""}"><text x="806" y="219" text-anchor="end">↑ Morada Nova</text><text x="806" y="240" text-anchor="end" class="mm-s">a uns 11 km, pela PA-150</text></g>
${nuc}
${dest==="industrial"?`<g class="mm-nota"><rect x="830" y="752" width="362" height="78" rx="6"/><text x="842" y="782">Distrito Industrial: às margens da</text><text x="842" y="812">antiga PA-150 (BR-155) e da BR-230</text></g>`:""}
<g class="mm-norte" transform="translate(1160 262)"><path d="M0 -26 L9 6 L0 0 L-9 6Z"/><text y="24" text-anchor="middle">N</text></g>
<g class="mm-escala" transform="translate(420 852)"><path d="M0 0 H96.7"/><path d="M0 -5 V5 M96.7 -5 V5"/><text x="48" y="-9" text-anchor="middle">2 km</text></g>
</svg>`;
  }
  // Páginas que levam o mapa: tópico -> {título da seção: destaque}.
  const PAGINAS={
    "mar:9":{"Como a cidade é dividida":"todos","Marabá Pioneira":"pioneira","Nova Marabá e as folhas":"nova","Cidade Nova":"cidade","São Félix e Morada Nova":"saofelix","Distrito Industrial e regras de ocupação":"industrial"},
    "mar:8":{"A cidade em núcleos":"todos"}
  };
  const LEGENDA="Mapa esquemático: rios, rodovias e ferrovia redesenhados a partir do OpenStreetMap; os pontos mostram onde fica cada núcleo, sem os limites exatos. Dados © colaboradores do OpenStreetMap (ODbL).";
  function figura(t,titulo){
    const d=PAGINAS[t]&&PAGINAS[t][titulo]; if(!d)return "";
    return `<figure class="es-mapa" data-dest="${d}"><button type="button" class="mm-abre" aria-label="Ver o mapa maior">${svg(d)}<span class="mm-lupa" aria-hidden="true">⤢ toque para ampliar</span></button><figcaption>${LEGENDA}</figcaption></figure>`;
  }
  // Toque no mapa abre uma versão grande (o iPad permite ampliar com dois dedos).
  document.addEventListener("click",e=>{
    const b=e.target.closest&&e.target.closest(".mm-abre");if(!b)return;
    const d=document.createElement("dialog");d.className="mm-grande";
    d.innerHTML=`<div class="mm-rolo">${svg(b.closest(".es-mapa").dataset.dest)}</div><p class="mm-leg">${LEGENDA}</p><div class="acoes"><button type="button" class="botao forte">Fechar</button></div>`;
    document.body.append(d);d.querySelector(".acoes button").onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();
  });
  return {svg,figura,PAGINAS};
})();
