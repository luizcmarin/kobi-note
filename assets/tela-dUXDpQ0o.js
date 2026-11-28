import{$ as e,Br as t,F as n,Fr as r,H as i,Hr as a,Mn as o,Mr as s,Nr as c,On as l,P as ee,Pr as te,Q as ne,Rr as u,Un as re,Ur as ie,V as d,Vr as f,Wr as p,Z as ae,_ as oe,_r as m,et as se,gr as ce,h as le,hr as h,m as g,t as _,v,y as ue,yn as y,z as de,zr as fe}from"./index-j-cRtnq5.js";import{t as pe}from"./carga-DB7Q1hpK.js";import{t as me}from"./busca-TD-64RuZ.js";import{n as he,u as ge}from"./dados-Mjw59r4O.js";import"./dominio-BHLs5-Ji.js";function b(e){return e<0?e+1:e}function _e(e){return Number.isInteger(e)&&e!==0}function ve(e,t){return e.medida===`epoca`||t.medida===`epoca`||e.ano_inicio===e.ano_fim||t.ano_inicio===t.ano_fim}var ye={juda:`Judá e Judeia`,israel:`Israel e Samaria`,galileia:`Galileia`,alem_jordao:`Além do Jordão`,fenicia:`Fenícia`,sinai:`Sinai e o deserto`,egito:`Egito`,mesopotamia:`Mesopotâmia`,babilonia:`Babilônia`,persia:`Pérsia e Média`,siria:`Síria`,asia_menor:`Ásia Menor`,grecia:`Grécia e Macedônia`,italia:`Itália`,ilhas:`Ilhas do Mediterrâneo`,outra:`Outra região`};function be(e){return{ano:Math.abs(e),antes:e<0}}function x(e){return _e(e.ano_inicio)&&_e(e.ano_fim)&&b(e.ano_fim)>=b(e.ano_inicio)}function S(e){let t=b(e.ano_inicio);return{de:t,ate:Math.max(b(e.ano_fim),t+1)}}function xe(e){let{de:t,ate:n}=S(e);return n-t}function Se(e,t){let n=S(e),r=S(t);return Math.max(0,Math.min(n.ate,r.ate)-Math.max(n.de,r.de))}function Ce(e,t){let n=S(e),r=S(t);return Math.max(0,Math.max(n.de,r.de)-Math.min(n.ate,r.ate))}function we(e,t){if(!x(e))return[];let n=[];for(let r of t){if(r===e||e.id!==void 0&&r.id===e.id||!x(r))continue;let t=Se(e,r);t>0&&n.push({vida:r,anos:t})}return n.sort((e,t)=>t.anos-e.anos||b(e.vida.ano_inicio)-b(t.vida.ano_inicio))}function Te(e){return[...e].sort((e,t)=>b(e.ano_inicio)-b(t.ano_inicio)||b(e.ano_fim)-b(t.ano_fim))}function Ee(e,t,n){let r=new Map(n.map(e=>[Number(e.id),e]));return t.filter(t=>Number(t.vida_id)===e).sort((e,t)=>Number(e.ordem)-Number(t.ordem)).flatMap(e=>{let t=r.get(Number(e.lugar_id));return t===void 0?[]:[{lugar:t,ligacao:e}]})}function De(e,t,n){let r=new Map(n.map(e=>[Number(e.id),e])),i=new Set,a=[];for(let n of[...t].sort((e,t)=>Number(e.ordem)-Number(t.ordem))){if(Number(n.lugar_id)!==e)continue;let t=Number(n.vida_id),o=r.get(t);o===void 0||i.has(t)||(i.add(t),a.push({vida:o,ligacao:n}))}return a.sort((e,t)=>b(e.vida.ano_inicio)-b(t.vida.ano_inicio))}function Oe(e){let t=e.map(()=>0),n=e.map((e,t)=>({indice:t,de:e.de,ate:Math.max(e.ate,e.de)})).sort((e,t)=>e.de-t.de||t.ate-e.ate||e.indice-t.indice),r=0;for(;n.length>0;){let e=n.splice(0,1)[0];for(;e!==void 0;){t[e.indice]=r;let i=ke(e.ate,n);e=i===-1?void 0:n.splice(i,1)[0]}r++}return{faixas:t,total:Math.max(r,1)}}function ke(e,t){let n=-1,r=1/0;for(let[i,a]of t.entries()){let t=a.de-e-1;t>=0&&t<r&&(n=i,r=t)}return n}var Ae=te`
  :host {
    --kk-gantt-day-width: 1.75rem;
    --kk-gantt-year-width: 0.5rem;
    --kk-gantt-label-width: 14rem;
    --kk-gantt-row-height: 2.25rem;

    display: block;
  }

  /*
   * A rolagem é horizontal e é DAQUI, e a coluna dos rótulos fica parada: é o que
   * deixa ler de quem é a barra de novembro sem voltar ao começo.
   */
  /* A unidade do eixo: o dia, ou o ano na escala de anos. Tudo o que mede usa esta. */
  .gantt {
    --gantt-unidade: var(--kk-gantt-day-width);

    position: relative;
    overflow-x: auto;
    border: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-panel-background-color);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    color: var(--kk-color-neutral-700);
  }

  :host([scale='year']) .gantt {
    --gantt-unidade: var(--kk-gantt-year-width);
  }

  .gantt--vazio {
    padding: var(--kk-spacing-medium);
  }

  .gantt__vazio {
    margin: 0;
    color: var(--kk-color-neutral-500);
  }

  .gantt__grade {
    position: relative;
    inline-size: calc(var(--kk-gantt-label-width) + var(--gantt-dias) * var(--gantt-unidade));
    min-inline-size: 100%;
  }

  .gantt__cabecalho,
  .gantt__linha {
    display: grid;
    grid-template-columns: var(--kk-gantt-label-width) 1fr;
  }

  .gantt__cabecalho {
    block-size: var(--kk-gantt-row-height);
    border-block-end: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
  }

  /* A coluna parada: o canto da régua, o rótulo de cada linha e o de cada grupo. */
  .gantt__canto,
  .gantt__rotulo,
  .gantt__grupo span {
    position: sticky;
    inset-inline-start: 0;
    z-index: 2;
    background-color: var(--kk-panel-background-color);
  }

  .gantt__canto,
  .gantt__rotulo {
    border-inline-end: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
  }

  .gantt__meses,
  .gantt__trilho {
    position: relative;
  }

  .gantt__mes {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--de) * var(--gantt-unidade));
    inline-size: calc(var(--dias) * var(--gantt-unidade));
    display: flex;
    align-items: center;
    padding-inline: var(--kk-spacing-x-small);
    overflow: hidden;
    white-space: nowrap;
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-600);
  }

  /* As divisas de mês e a linha de hoje atravessam todas as linhas, por cima do fundo e por baixo das barras. */
  .gantt__divisa,
  .gantt__hoje {
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(var(--kk-gantt-label-width) + var(--de) * var(--gantt-unidade));
    border-inline-start: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
    pointer-events: none;
  }

  .gantt__hoje {
    inset-inline-start: calc(var(--kk-gantt-label-width) + (var(--de) + 0.5) * var(--gantt-unidade));
    z-index: 1;
    border-inline-start: calc(2 * var(--kk-panel-border-width)) solid var(--kk-color-danger-600);
  }

  .gantt__linhas {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .gantt__linha {
    block-size: var(--kk-gantt-row-height);
  }

  .gantt__linha + .gantt__linha,
  .gantt__grupo + .gantt__linha {
    border-block-start: var(--kk-panel-border-width) solid var(--kk-surface-subtle);
  }

  .gantt__rotulo {
    display: flex;
    align-items: center;
    padding-inline: var(--kk-spacing-small);
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .gantt__grupo {
    display: flex;
    align-items: center;
    block-size: var(--kk-gantt-row-height);
    border-block-start: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
    background-color: var(--kk-surface-subtle);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-800);
  }

  .gantt__grupo span {
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-surface-subtle);
  }

  .gantt__barra {
    --cor: var(--kk-color-primary-600);

    all: unset;
    position: absolute;
    inset-block: var(--kk-spacing-x-small);
    inset-inline-start: calc(var(--de) * var(--gantt-unidade) + var(--kk-spacing-3x-small));
    inline-size: calc(var(--dias) * var(--gantt-unidade) - 2 * var(--kk-spacing-3x-small));
    /* Afastado para ver séculos, um ano tem fração de pixel: a barra de um ano não some. */
    min-inline-size: var(--kk-spacing-2x-small);
    z-index: 1;
    border-radius: var(--kk-border-radius-small);
    background-color: var(--cor);
    cursor: pointer;
  }

  /*
   * A faixa de incerteza: a cor da barra, apagando para fora dela — o começo antes da
   * melhor estimativa, o fim depois. Fica atrás da barra e não recebe clique. A direção do
   * degradê não é lógica no CSS: no árabe o rumo se inverte pela classe.
   */
  .gantt__incerteza {
    position: absolute;
    inset-block: var(--kk-spacing-x-small);
    inset-inline-start: calc(var(--de) * var(--gantt-unidade));
    inline-size: calc(var(--dias) * var(--gantt-unidade));
    border-radius: var(--kk-border-radius-small);
    background-image: linear-gradient(var(--gantt-rumo), var(--cor), transparent);
    opacity: 0.45;
    pointer-events: none;
  }

  .gantt__incerteza--antes,
  .gantt--rtl .gantt__incerteza--depois {
    --gantt-rumo: to left;
  }

  .gantt__incerteza--depois,
  .gantt--rtl .gantt__incerteza--antes {
    --gantt-rumo: to right;
  }

  .gantt__barra:hover {
    filter: brightness(1.1);
  }

  /* O nome do item dentro da barra, quando a linha é de uma lane. */
  .gantt__texto {
    display: block;
    padding-inline: var(--kk-spacing-2x-small);
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: var(--kk-font-size-x-small);
    line-height: calc(var(--kk-gantt-row-height) - 2 * var(--kk-spacing-x-small));
    color: var(--kk-color-neutral-0);
  }

  /* Entre as sub-linhas de uma lane, a divisa some: é a mesma linha. */
  .gantt__linha--continua + .gantt__linha {
    border-block-start-color: transparent;
  }

  .gantt__barra:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* O marco é um losango centrado no dia dele, e não uma barra de um dia. */
  .gantt__barra--marco {
    inset-block: auto;
    inset-block-start: 50%;
    inset-inline-start: calc((var(--de) + 0.5) * var(--gantt-unidade));
    inline-size: calc(var(--kk-gantt-row-height) / 2.5);
    block-size: calc(var(--kk-gantt-row-height) / 2.5);
    border-radius: var(--kk-border-radius-small);
    translate: -50% -50%;
    rotate: 45deg;
  }

  .gantt__barra--primary {
    --cor: var(--kk-color-primary-600);
  }

  .gantt__barra--success {
    --cor: var(--kk-color-success-600);
  }

  .gantt__barra--warning {
    --cor: var(--kk-color-warning-600);
  }

  .gantt__barra--danger {
    --cor: var(--kk-color-danger-600);
  }

  .gantt__barra--neutral {
    --cor: var(--kk-color-neutral-500);
  }

  @media (forced-colors: active) {
    .gantt__barra {
      background-color: ButtonText;
    }

    .gantt__hoje {
      border-inline-start-color: Highlight;
    }

    .gantt__incerteza {
      background-image: none;
      border: dashed var(--kk-panel-border-width) ButtonText;
    }
  }
`;function C(e){return e===void 0||!Number.isFinite(e)||e<=0?0:Math.round(e)}var w=864e5,je=4,Me=[1,5,10,25,50,100,250,500,1e3];function Ne(e){if(!/^-?\d+$/.test(e.trim()))return NaN;let t=Number(e);return i(t)?n(t):NaN}function T(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(t===null)return NaN;let[n,r,i]=[Number(t[1]),Number(t[2]),Number(t[3])],a=Date.UTC(n,r-1,i),o=new Date(a);return o.getUTCFullYear()===n&&o.getUTCMonth()===r-1&&o.getUTCDate()===i?a/w:NaN}function Pe(){let e=new Date;return Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/w}function E(e){let t=new Date(e*w);return new Date(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())}var D,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,O,k,A,j,M,N,P,F,I,L,R,z,B=class extends (O=le,Ue=[g({attribute:!1})],He=[g({attribute:!1})],Ve=[g()],Be=[g()],ze=[g()],Re=[g()],Le=[g()],Ie=[g({reflect:!0})],Fe=[g({type:Number})],D=[g({attribute:!1})],O){constructor(){super(...arguments),ie(this,`localize`,new ue(this)),p(this,A,f(k,8,this,[])),f(k,11,this),p(this,j,f(k,12,this,[])),f(k,15,this),p(this,M,f(k,16,this,``)),f(k,19,this),p(this,N,f(k,20,this,``)),f(k,23,this),p(this,P,f(k,24,this,``)),f(k,27,this),p(this,F,f(k,28,this,``)),f(k,31,this),p(this,I,f(k,32,this,``)),f(k,35,this),p(this,L,f(k,36,this,`day`)),f(k,39,this),p(this,R,f(k,40,this,0)),f(k,43,this),p(this,z,f(k,44,this)),f(k,47,this)}get emAnos(){return this.scale===`year`}unidade(e){return this.emAnos?Ne(e):T(e)}medir(){let e=[];for(let t of this.items){let n=this.unidade(t.start);if(Number.isNaN(n))continue;let r=t.milestone===!0?n:this.unidade(t.end??t.start),i=Number.isNaN(r)?n:r,[a,o]=[Math.min(n,i),Math.max(n,i)];e.push({item:t,de:a,ate:this.emAnos?Math.max(o-1,a):o,antes:t.milestone===!0?0:C(t.startUncertainty),depois:t.milestone===!0?0:C(t.endUncertainty)})}return e}linhas(e){let t=new Set(this.groups.map(e=>e.id)),n=[];for(let t of this.groups){let r=e.filter(e=>e.item.group===t.id);r.length!==0&&n.push({grupo:t},...this.trilhos(r))}return n.push(...this.trilhos(e.filter(e=>e.item.group===void 0||!t.has(e.item.group)))),n}trilhos(e){let t=new Map,n=[];for(let r of e){let e=r.item.lane;if(e===void 0||e===``){n.push(r);continue}let i=t.get(e);i===void 0?(t.set(e,[r]),n.push(e)):i.push(r)}let r=[];for(let e of n){if(typeof e!=`string`){r.push({rotulo:e.item.label,itens:[e],raia:!1,continua:!1});continue}let n=t.get(e)??[],{faixas:i,total:a}=Oe(n.map(e=>({de:e.de-e.antes,ate:e.ate+e.depois})));for(let t=0;t<a;t++)r.push({rotulo:t===0?e:``,itens:n.filter((e,n)=>i[n]===t),raia:!0,continua:t<a-1})}return r}barra(e,t,n){let i=e.item.milestone===!0;return c`
      ${this.incerteza(e,`antes`,t)}
      <button
        part="bar"
        type="button"
        class=${v({gantt__barra:!0,"gantt__barra--marco":i,[`gantt__barra--${e.item.variant??`primary`}`]:!0})}
        style=${_({"--de":String(e.de-t),"--dias":String(e.ate-e.de+1)})}
        aria-label=${this.descrever(e)}
        title=${this.descrever(e)}
        @click=${()=>this.selecionar(e.item.id)}
      >${n&&!i?c`<span class="gantt__texto" aria-hidden="true">${e.item.label}</span>`:r}</button>
      ${this.incerteza(e,`depois`,t)}
    `}intervalo(e){if(e.length===0)return;let t=e.map(e=>e.de-e.antes),n=e.map(e=>e.ate+e.depois),r=this.unidade(this.start),i=this.unidade(this.end);Number.isNaN(r)||t.push(r),Number.isNaN(i)||n.push(i);let a=Math.min(...t)-1,o=Math.max(...n)+1;return{primeiro:a,dias:Math.max(o-a+1,7)}}meses(e,t){let n=[],r=e;for(;r<e+t;){let i=new Date(r*w),a=Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+1,1)/w,o=Math.min(a,e+t),s=o-r>=Math.min(je,t/2),c=!n.some(e=>e.rotulo!==``)||i.getUTCMonth()===0;n.push({de:r-e,dias:o-r,rotulo:s?de(c?this.localize.escrita().mesCurtoEAno(i.getUTCFullYear(),i.getUTCMonth()+1):this.localize.escrita().mesCurto(i.getUTCMonth()+1)):``}),r=o}return n}passo(e){return this.tick>0?Math.trunc(this.tick):Me.find(t=>e/t<=20)??1e3}escreverAno(e){return this.formatYear?.(e)??String(e)}anos(e,t){let n=this.passo(t),r=e+t,i=[];for(let t=e;t<r;t++)d(t)%n===0&&i.push(t);let a=i[0]===e?i:[e,...i];return a.map((t,n)=>({de:t-e,dias:(a[n+1]??r)-t,rotulo:i.includes(t)?this.escreverAno(d(t)):``}))}descrever(e){if(this.emAnos){let t=this.escreverAno(d(e.de));return e.ate===e.de?`${e.item.label}: ${t}`:`${e.item.label}: ${t} \u2013 ${this.escreverAno(d(e.ate+1))}`}let t=this.localize.escrita(),n=t.comMes(ee(E(e.de)));return e.ate===e.de?`${e.item.label}: ${n}`:`${e.item.label}: ${n} \u2013 ${t.comMes(ee(E(e.ate)))}`}incerteza(e,t,n){let i=e[t];if(i===0)return r;let a=t===`antes`?e.de-i:e.ate+1;return c`<span
      part="uncertainty"
      class=${v({gantt__incerteza:!0,[`gantt__incerteza--${t}`]:!0,[`gantt__barra--${e.item.variant??`primary`}`]:!0})}
      aria-hidden="true"
      style=${_({"--de":String(a-n),"--dias":String(i)})}
    ></span>`}selecionar(e){this.emit(`kk-gantt-select`,{detail:{id:e}})}render(){let e=this.medir(),t=this.intervalo(e);if(t===void 0)return c`
        <div part="base" class="gantt gantt--vazio" role="group" aria-label=${this.label||r}>
          <p part="placeholder" class="gantt__vazio">${this.placeholder}</p>
        </div>
      `;let{primeiro:n,dias:i}=t,a=this.today===``?Pe():T(this.today),o=!this.emAnos&&!Number.isNaN(a)&&a>=n&&a<n+i,s=this.emAnos?this.anos(n,i):this.meses(n,i);return c`
      <div
        part="base"
        class=${v({gantt:!0,"gantt--rtl":this.localize.dir()===`rtl`})}
        role="group"
        aria-label=${this.label||r}
      >
        <div class="gantt__grade" style=${_({"--gantt-dias":String(i)})}>
          <div class="gantt__cabecalho" aria-hidden="true">
            <span class="gantt__canto"></span>
            <span class="gantt__meses">
              ${s.map(e=>c`
                  <span
                    class="gantt__mes"
                    style=${_({"--de":String(e.de),"--dias":String(e.dias)})}
                    >${e.rotulo}</span
                  >
                `)}
            </span>
          </div>

          ${s.slice(1).map(e=>c`
              <span
                class="gantt__divisa"
                aria-hidden="true"
                style=${_({"--de":String(e.de)})}
              ></span>
            `)}

          <ul class="gantt__linhas" role="list">
            ${this.linhas(e).map(e=>`grupo`in e?c`<li part="group" class="gantt__grupo"><span>${e.grupo.label}</span></li>`:c`
                    <li
                      part="row"
                      class=${v({gantt__linha:!0,"gantt__linha--continua":e.continua})}
                    >
                      <span part="label" class="gantt__rotulo" title=${e.rotulo||r}>${e.rotulo}</span>
                      <span class="gantt__trilho">
                        ${e.itens.map(t=>this.barra(t,n,e.raia))}
                      </span>
                    </li>
                  `)}
          </ul>

          ${o?c`
                  <span
                    part="today"
                    class="gantt__hoje"
                    title=${this.localize.term(`ganttToday`)}
                    style=${_({"--de":String(a-n)})}
                  ></span>
                `:r}
        </div>
      </div>
    `}};k=t(O),A=new WeakMap,j=new WeakMap,M=new WeakMap,N=new WeakMap,P=new WeakMap,F=new WeakMap,I=new WeakMap,L=new WeakMap,R=new WeakMap,z=new WeakMap,a(k,4,`items`,Ue,B,A),a(k,4,`groups`,He,B,j),a(k,4,`start`,Ve,B,M),a(k,4,`end`,Be,B,N),a(k,4,`today`,ze,B,P),a(k,4,`label`,Re,B,F),a(k,4,`placeholder`,Le,B,I),a(k,4,`scale`,Ie,B,L),a(k,4,`tick`,Fe,B,R),a(k,4,`formatYear`,D,B,z),fe(k,B),ie(B,`styles`,[oe,Ae]),B.define(`kk-gantt`);var We=`important`,Ge=` !`+We,V=ne(class extends e{constructor(e){if(super(e),e.type!==se.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Ge);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?We:``):n[e]=r}}return ce}}),Ke=[`vida`,`reinado`,`atividade`,`epoca`];function H(e){return Ke.includes(e.medida)?e.medida:`vida`}var qe={vida:`primary`,reinado:`warning`,atividade:`success`,epoca:`neutral`};function Je(e){return Te(e.map(e=>({...e,ano_inicio:Number(e.ano_inicio),ano_fim:Number(e.ano_fim),personagem_id:e.personagem_id===null||Number(e.personagem_id)<=0?null:Number(e.personagem_id)})).filter(e=>e.id!==void 0&&x(e)))}var Ye={medidas:{vida:!0,reinado:!0,atividade:!0,epoca:!0},busca:``};function Xe(e,t,n){return e.filter(e=>t.medidas[H(e)]&&(n===null||n.has(Number(e.id))))}function Ze(e){let t=new Set(e.map(e=>e.periodo));return he.filter(e=>t.has(e)).map(e=>({id:e,label:ge(e)}))}function Qe(e){let t=Math.min(Math.max(Math.round(xe(e)*.15),5),30);return{antes:e.inicio_precisao===`cerca`||e.inicio_precisao===`antes`?t:0,depois:e.fim_precisao===`cerca`||e.fim_precisao===`depois`?t:0}}function $e(e){return e.map(e=>{let{antes:t,depois:n}=Qe(e);return{id:String(e.id),label:e.nome,start:String(e.ano_inicio),end:String(e.ano_fim),group:e.periodo,variant:qe[H(e)],...t>0?{startUncertainty:t}:{},...n>0?{endUncertainty:n}:{}}})}var U=[{largura:`0.1px`,passo:500},{largura:`0.4px`,passo:100},{largura:`1.5px`,passo:50},{largura:`4px`,passo:25},{largura:`10px`,passo:10}];function et(e){return Math.min(Math.max(Math.trunc(e),0),U.length-1)}function W(e){let t=be(e);return l.vidas.ano(re(t.ano),t.antes)}function tt(e,t){return l.vidas.comPrecisao(W(e),t)}function G(e){let t=H(e),n=tt(e.ano_inicio,e.inicio_precisao);return e.ano_inicio===e.ano_fim?l.vidas.em[t](n):l.vidas.de[t](n,tt(e.ano_fim,e.fim_precisao))}function nt(e){return H(e)===`epoca`?``:l.vidas.anos(xe(e))}function rt(e){return l.vidas.categorias[e]??e}function K(e){return l.vidas.regioes[e]??e}function it(e){return l.vidas.papeis[e]??e}function at(e,t,n){return ve(e,t)?l.vidas.mesmaEpoca:l.vidas.emComum(n)}function ot(e){let t=Object.keys(ye),n=e=>{let n=t.indexOf(e);return n<0?t.length:n},r=new Map;for(let t of e){let e=r.get(t.lugar.regiao);e===void 0?r.set(t.lugar.regiao,[t]):e.push(t)}return[...r.entries()].sort(([e],[t])=>n(e)-n(t)).map(([e,t])=>({regiao:e,itens:t}))}function st(e){if(e.length===0)return 0;let t=e.map(e=>b(e.ano_inicio)),n=e.map(e=>b(e.ano_fim));return Math.max(...n)-Math.min(...t)}async function ct(){let[e,t,n]=await Promise.all([y(`vidas`).todos(),y(`lugares`).todos(),y(`vidas_lugares`).todos()]);return{vidas:Je(e),lugares:t,ligacoes:n.map(e=>({...e,vida_id:Number(e.vida_id),lugar_id:Number(e.lugar_id),ordem:Number(e.ordem)}))}}var q=[],J=[],Y=[],X=Ye,Z=2,lt=new me(`not_vidas`),Q=new pe(`vidas`,async()=>{({vidas:q,lugares:J,ligacoes:Y}=await ct())});function ut(e){return q.find(t=>Number(t.id)===e)}function dt(e){return J.find(t=>Number(t.id)===e)}function $(e){let[t,n]=e.args;if(t===void 0)return{tipo:`linha`};if(t===`lugares`)return{tipo:`lugares`};if(t===`lugar`){let e=dt(Number(n));return e===void 0?{tipo:`lugares`}:{tipo:`lugar`,lugar:e}}let r=ut(Number(t));if(r===void 0)return{tipo:`linha`};let i=n===void 0?void 0:ut(Number(n));return i===void 0||i===r?{tipo:`ficha`,vida:r}:{tipo:`comparar`,a:r,b:i}}function ft(e,t){return e===``?h:m`<p class="vidas__fonte">
    <a href=${e} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${t===``?l.vidas.lerFonte:t}
    </a>
  </p>`}function pt(e,t){return m`
    <li>
      <button
        class="vidas__item"
        data-medida=${H(e)}
        data-vida=${String(e.id)}
        @click=${()=>u(`vidas/${e.id}`)}
      >
        <span class="vidas__marca" aria-hidden="true"></span>
        <span class="vidas__item-nome">${e.nome}</span>
        <span class="vidas__item-tempo">${G(e)}</span>
        ${t===``?h:m`<span class="vidas__item-detalhe">${t}</span>`}
      </button>
    </li>
  `}function mt(e){let t=Math.max(st(e),10);return`${Math.min(Math.max(320/t,.1),12)}px`}function ht(e,t){return m`
    <kk-gantt
      class="vidas__linha vidas__linha--curta"
      scale="year"
      label=${t}
      style=${V({"--kk-gantt-year-width":mt(e)})}
      .formatYear=${W}
      .items=${$e(e)}
      @kk-gantt-select=${e=>u(`vidas/${e.detail.id}`)}
    ></kk-gantt>
  `}function gt(e){return m`
    <div class="chips vidas__abas">
      <button class="chip" ?data-ativo=${e===`linha`} @click=${()=>u(`vidas`)}>
        <kk-icon name="timeline"></kk-icon>${l.vidas.aLinha}
      </button>
      <button
        class="chip"
        ?data-ativo=${e===`lugares`}
        @click=${()=>u(`vidas/lugares`)}
      >
        <kk-icon name="map-pins"></kk-icon>${l.vidas.osLugares}
      </button>
    </div>
  `}function _t(e){X={...X,medidas:{...X.medidas,[e]:!X.medidas[e]}},s()}function vt(e){Z=et(Z+e),s()}function yt(){let e=Xe(q,X,lt.achados),t=U[Z]??U[2];return m`
    <p class="intro">${l.vidas.intro}</p>
    ${gt(`linha`)}

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${l.vidas.buscar}
        .value=${X.busca}
        @kk-input=${e=>{X={...X,busca:e.target.value},lt.buscar(X.busca),s()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    <div class="chips vidas__chips">
      ${Ke.map(e=>m`
          <button
            class="chip"
            data-medida=${e}
            ?data-ativo=${X.medidas[e]}
            @click=${()=>_t(e)}
          >
            <span class="vidas__marca" aria-hidden="true"></span>${l.vidas.medidas[e]}
          </button>
        `)}
      <span class="vidas__zoom">
        <kk-icon-button
          name="zoom-out"
          label=${l.vidas.afastar}
          ?disabled=${Z===0}
          @click=${()=>vt(-1)}
        ></kk-icon-button>
        <kk-icon-button
          name="zoom-in"
          label=${l.vidas.aproximar}
          ?disabled=${Z===U.length-1}
          @click=${()=>vt(1)}
        ></kk-icon-button>
      </span>
    </div>

    ${e.length===0?m`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="timeline"></kk-icon>
            <p>${q.length===0?l.vidas.vazio:l.vidas.semResultado}</p>
          </div>
        `:m`
          <kk-gantt
            class="vidas__linha"
            scale="year"
            label=${l.vidas.rotuloDaLinha}
            .tick=${t?.passo??0}
            style=${V({"--kk-gantt-year-width":t?.largura??`1px`})}
            .formatYear=${W}
            .groups=${Ze(e)}
            .items=${$e(e)}
            @kk-gantt-select=${e=>u(`vidas/${e.detail.id}`)}
          ></kk-gantt>
          <p class="vidas__conta">${l.vidas.pessoas(e.length)}</p>
        `}
  `}function bt(e){let t=we(e,q),n=Ee(Number(e.id),Y,J),r=q.filter(t=>t!==e);return m`
    <div class="vidas__ficha" data-medida=${H(e)}>
      <p class="vidas__categoria">
        <span class="vidas__marca" aria-hidden="true"></span>
        ${rt(e.categoria)} · ${ge(e.periodo)}
      </p>
      <p class="vidas__intervalo">
        ${G(e)}
        ${nt(e)===``?h:m`<span class="vidas__duracao">(${nt(e)})</span>`}
      </p>
      ${e.resumo===``?h:m`<div class="prosa vidas__resumo">${ae(e.resumo)}</div>`}
      ${e.referencia===``?h:m`<p class="vidas__referencia">${e.referencia}</p>`}
      ${ft(e.link_fonte,e.obra_fonte)}
      ${e.personagem_id===null?h:m`
            <kk-button
              class="vidas__cartao"
              outline
              @click=${()=>u(`personagens/${e.personagem_id}`)}
            >
              <kk-icon slot="prefix" name="user-star"></kk-icon>${l.vidas.verCartao}
            </kk-button>
          `}
    </div>

    <section class="vidas__secao">
      <h2>${l.vidas.compararCom}</h2>
      <kk-select
        class="vidas__comparar-com"
        placeholder=${l.vidas.escolhaUmaPessoa}
        @kk-change=${t=>{let n=String(t.target.value??``);n!==``&&u(`vidas/${e.id}/${n}`)}}
      >
        ${r.map(e=>m`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
    </section>

    <section class="vidas__secao">
      <h2>${l.vidas.contemporaneos} <small>${t.length}</small></h2>
      ${t.length===0?m`<p class="vidas__nada">${l.vidas.semContemporaneos}</p>`:m`<ul class="vidas__lista">
            ${t.map(({vida:t,anos:n})=>pt(t,at(e,t,n)))}
          </ul>`}
    </section>

    <section class="vidas__secao">
      <h2>${l.vidas.lugares}</h2>
      ${n.length===0?m`<p class="vidas__nada">${l.vidas.semLugares}</p>`:ot(n).map(({regiao:e,itens:t})=>m`
                <h3 class="vidas__regiao">${K(e)}</h3>
                <ul class="vidas__lista">
                  ${t.map(({lugar:e,ligacao:t})=>m`
                      <li>
                        <button
                          class="vidas__item vidas__item--lugar"
                          data-lugar=${String(e.id)}
                          @click=${()=>u(`vidas/lugar/${e.id}`)}
                        >
                          <kk-icon name="map-pin"></kk-icon>
                          <span class="vidas__item-nome">${e.nome}</span>
                          <span class="vidas__item-tempo">${it(t.papel)}</span>
                          ${t.referencia===``?h:m`<span class="vidas__item-detalhe">${t.referencia}</span>`}
                        </button>
                      </li>
                    `)}
                </ul>
              `)}
    </section>
  `}function xt(e){return m`
    <button
      class="vidas__lado"
      data-medida=${H(e)}
      @click=${()=>u(`vidas/${e.id}`)}
    >
      <span class="vidas__lado-nome">${e.nome}</span>
      <span class="vidas__lado-categoria">${rt(e.categoria)}</span>
      <span class="vidas__lado-tempo">${G(e)}</span>
    </button>
  `}function St(e,t){let n=Se(e,t),r=Ce(e,t),i=n>0?at(e,t,n):r===0?l.vidas.emSequencia:l.vidas.separados(r);return m`
    <div class="vidas__comparador">${xt(e)}${xt(t)}</div>
    <kk-alert open class="vidas__veredito" variant=${n>0?`success`:`neutral`}>
      <kk-icon slot="icon" name=${n>0?`arrows-left-right`:`arrows-split`}></kk-icon>
      ${n>0?l.vidas.cruzaram:l.vidas.naoCruzaram} — ${i}
    </kk-alert>
    ${ht([e,t],`${e.nome} × ${t.nome}`)}
  `}function Ct(){let e=J.map(e=>({lugar:e,pessoas:De(Number(e.id),Y,q).length})).filter(e=>e.pessoas>0);return m`
    <p class="intro">${l.vidas.introDosLugares}</p>
    ${gt(`lugares`)}
    ${e.length===0?m`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="map-pins"></kk-icon>
            <p>${l.vidas.semLugaresNoAcervo}</p>
          </div>
        `:ot(e).map(({regiao:e,itens:t})=>m`
              <h2 class="vidas__regiao">${K(e)}</h2>
              <ul class="vidas__lista vidas__lista--lugares">
                ${[...t].sort((e,t)=>o(`pt-BR`,e.lugar.nome,t.lugar.nome)).map(({lugar:e,pessoas:t})=>m`
                      <li>
                        <button
                          class="vidas__item vidas__item--lugar"
                          data-lugar=${String(e.id)}
                          @click=${()=>u(`vidas/lugar/${e.id}`)}
                        >
                          <kk-icon name="map-pin"></kk-icon>
                          <span class="vidas__item-nome">${e.nome}</span>
                          <span class="vidas__item-tempo">${l.vidas.pessoas(t)}</span>
                        </button>
                      </li>
                    `)}
              </ul>
            `)}
  `}function wt(e){let t=De(Number(e.id),Y,q);return m`
    <p class="vidas__categoria">
      <kk-icon name="map-pin"></kk-icon>${K(e.regiao)}
    </p>
    ${e.referencia===``?h:m`<p class="vidas__referencia">${e.referencia}</p>`}
    ${ft(e.link_fonte,e.obra_fonte)}

    <section class="vidas__secao">
      <h2>${l.vidas.quemEsteveAqui} <small>${t.length}</small></h2>
      ${t.length===0?m`<p class="vidas__nada">${l.vidas.ninguemAqui}</p>`:m`
            ${ht(t.map(({vida:e})=>e),e.nome)}
            <ul class="vidas__lista">
              ${t.map(({vida:e,ligacao:t})=>pt(e,it(t.papel)))}
            </ul>
          `}
    </section>
  `}var Tt={titulo(e){if(!Q.terminou)return;let t=$(e);switch(t.tipo){case`linha`:return;case`lugares`:return l.vidas.osLugares;case`lugar`:return t.lugar.nome;case`ficha`:return t.vida.nome;case`comparar`:return`${t.a.nome} × ${t.b.nome}`}},voltarPara(e){if(!Q.terminou)return`home`;let t=$(e);switch(t.tipo){case`linha`:return`home`;case`lugares`:case`ficha`:return`vidas`;case`lugar`:return`vidas/lugares`;case`comparar`:return`vidas/${t.a.id}`}},conteudo(e){let t=Q.espera();if(t!==null)return t;let n=$(e);switch(n.tipo){case`linha`:return yt();case`lugares`:return Ct();case`lugar`:return wt(n.lugar);case`ficha`:return bt(n.vida);case`comparar`:return St(n.a,n.b)}}};export{Tt as telaVidas};