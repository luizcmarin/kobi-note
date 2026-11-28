import{Mr as e,On as t,_r as n,hr as r}from"./index-j-cRtnq5.js";import{m as i}from"./dados-DgEzKUt6.js";var a=[1,2,3];function o(e,t){return new Map(e.map((e,n)=>[e,t[n]===e]))}function s(e,t){return e.size===t&&[...e.values()].every(Boolean)}function c(e){return e===null?0:[...e.values()].filter(e=>!e).length}var l=class{decorrido=0;desde=null;tique;semTempo=!1;comecar(e){this.pausar(),this.decorrido=0,this.semTempo=e,this.andar()}andar(){this.desde===null&&(this.desde=Date.now(),clearInterval(this.tique),this.semTempo||(this.tique=setInterval(e,1e3)))}pausar(){this.desde!==null&&(this.decorrido+=Date.now()-this.desde),this.desde=null,clearInterval(this.tique),this.tique=void 0}corrido(){return this.decorrido+(this.desde===null?0:Date.now()-this.desde)}};function u(e,t){return e.semTempo?r:n`<kk-badge pill variant="primary" class=${t}>
    <kk-icon name="clock"></kk-icon>${i(Math.floor(e.corrido()/1e3))}
  </kk-badge>`}function d(e,r){return n`
    <h2 class="secao">${t.atividades.nivel}</h2>
    <div class="chips">
      ${a.map(i=>n`
          <button class="chip" ?data-ativo=${e===i} @click=${()=>r(i)}>
            ${t.atividades.niveis[i]}
          </button>
        `)}
    </div>
  `}function f(e){return e===void 0||Number(e.partidas)===0?t.atividades.semRecorde:t.atividades.recorde(i(Math.round(Number(e.melhor_ms)/1e3)),Number(e.partidas))}function p(e,t){return n`<p class="discreto ${t}">
    <kk-icon name="trophy"></kk-icon>${e}
  </p>`}function m(e,i,a){return e?.bateu===!0?n`<kk-alert variant="success" open class="${i}__novo-recorde">
      <kk-icon slot="icon" name="trophy"></kk-icon>${t.atividades.novoRecorde}
    </kk-alert>`:e===null||a===null?r:n`<p class="discreto ${i}__resumo">${a}</p>`}export{u as a,o as c,p as i,c as l,m as n,f as o,d as r,a as s,l as t,s as u};