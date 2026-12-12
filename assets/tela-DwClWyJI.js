import{$r as e,D as t,Dr as n,E as r,Gr as i,Hr as a,Jr as o,Kr as s,Qr as c,Rt as ee,Tr as l,Un as u,Ut as d,Xr as f,Yr as p,Zr as m,_ as te,b as ne,c as re,cr as h,d as ie,ei as ae,f as oe,g as se,h as ce,i as le,kr as g,l as ue,m as de,o as fe,p as _,qr as pe,r as me,s as he,t as ge,u as _e,zn as ve}from"./index-BA1CMnt4.js";import{C as v,S as ye,T as be,a as xe,b as y,c as Se,d as Ce,g as we,h as Te,i as Ee,l as De,n as b,o as Oe,r as ke,s as Ae,t as je,u as Me,v as Ne,w as Pe,x as Fe,y as Ie}from"./reflexao-RmLCVVr_.js";import{i as Le,n as x}from"./sorteio-pB_F0gl2.js";import"./dominio-Xh2X_HB6.js";import{t as Re}from"./carga-w_HCzOtO.js";import{r as ze,t as Be}from"./recordes-CJqXsPez.js";import{t as Ve}from"./leitura-BTTZRFlj.js";function S(e,r=``){return n`<div class="kk-prosa ${r}">${t(e)}</div>`}function He(e,t,n){return n===null?``:e===t?`certa`:e===n?`errada`:`apagada`}function C({alternativas:e,correta:t,escolhida:r},i){return n`
    <div class="nomedivino__alternativas">
      ${e.map(e=>n`
          <button
            class="nomedivino__alternativa"
            data-original=${e.original}
            data-tom=${He(e.original,t,r)}
            ?disabled=${r!==null}
            @click=${()=>i(e.original)}
          >
            ${e.texto}
          </button>
        `)}
    </div>
  `}function w(e,t,r){return n`
    <kk-alert open class="nomedivino__retorno" variant=${e?`success`:`warning`}>
      ${e?u.nomedivino.acertou:u.nomedivino.errou}
      ${t===``?l:n`<span class="nomedivino__referencia">— ${t}</span>`}
      ${r??l}
    </kk-alert>
  `}function T(e,t,r=u.nomedivino.passo){return n`
    <div class="nomedivino__passos">
      <span>${r(e,t)}</span>
      <kk-progress-bar value=${Math.round(e/Math.max(1,t)*100)}></kk-progress-bar>
    </div>
  `}function E(e,t,r=!0){return n`
    <div class="nomedivino__seguir">
      <kk-button variant=${r?`primary`:`default`} @click=${t}>
        ${e}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
      </kk-button>
    </div>
  `}function D(e,t,n=u.nomedivino.concluir){let r=e.rodada;return r?.numero===r?.total?E(n,()=>t(xe(e.acertos,r?.total??0))):E(u.nomedivino.proximo,e.proxima)}function Ue(e){return n`
    <span class="nomedivino__estrelas" role="img" aria-label=${u.nomedivino.estrelas(e)}>
      ${[1,2,3].map(t=>n`<kk-icon
            name="star"
            variant=${t<=e?`filled`:`outline`}
            data-acesa=${t<=e?`sim`:`nao`}
          ></kk-icon>`)}
    </span>
  `}function We(e=``){return n`<kk-icon
    class="nomedivino__selo ${e}"
    variant="filled"
    name="rosette-discount-check"
    label=${u.nomedivino.comSelo}
  ></kk-icon>`}function Ge(e,t){return e===``?l:n`<p class="nomedivino__fonte">
    <a href=${e} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${t===``?u.nomedivino.lerFonte:t}
    </a>
  </p>`}var Ke=new y;function qe(e){Ke.reiniciar(v(x(e.itens)))}function Je(e,t){let{rodada:r}=Ke;if(r===void 0)return n``;let{item:i,escolhida:a}=r,o=i.dados.alternativas[i.dados.correta]??``;return n`
    ${T(r.numero,r.total)}

    <div class="nomedivino__lados" data-abertos=${a===null?`nao`:`sim`}>
      <section class="nomedivino__lado nomedivino__luz">
        <h3>${i.titulo}</h3>
        ${S(i.texto)}
      </section>
      ${a===null?l:n`<section class="nomedivino__lado nomedivino__lado--hebraico nomedivino__luz">
              <h3>${o}</h3>
              ${S(i.dados.hebraico)}
            </section>`}
    </div>

    ${a===null?n`<p class="nomedivino__chamada">${u.nomedivino.citacoes.deOnde}</p>`:l}
    ${C(r,Ke.responder)}

    ${a===null?l:n`
          ${w(a===r.correta,i.referencia)}
          ${D(Ke,t)}
        `}
  `}var Ye={reiniciar:qe,desenhar:Je},O=new je(`nomedivino`,()=>u.modulos.nomedivino);function Xe(e){O.reiniciar(e.itens)}function Ze(e,t){let{indice:r}=O,i=e.itens[r];if(i===void 0)return n``;let a=e.itens.length,o=r===a-1;return n`
    ${T(r+1,a)}

    <article class="nomedivino__meditacao">
      <h2 class="nomedivino__meditacao-pergunta">${i.titulo}</h2>
      ${S(i.texto)}
      ${i.referencia===``?``:n`<p class="nomedivino__referencia-bloco">${i.referencia}</p>`}
    </article>

    ${O.rascunho.campo({item:i,id:`nomedivino-reflexao`,rotulo:u.nomedivino.conhecer.escreva,placeholder:u.nomedivino.conhecer.placeholder})}

    <div class="nomedivino__navegacao">
      <kk-button
        outline
        ?disabled=${r===0}
        @click=${()=>O.irPara(r-1)}
      >
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${u.nomedivino.anterior}
      </kk-button>
      ${o?E(u.nomedivino.concluir,()=>t(1)):E(u.nomedivino.proximo,()=>O.irPara(r+1))}
    </div>
  `}var Qe={reiniciar:Xe,desenhar:Ze},$e=e`
  :host {
    --kk-range-thumb-size: 20px;
    --kk-range-tooltip-offset: 10px;
    --kk-range-track-color-active: var(--kk-color-neutral-200);
    --kk-range-track-color-inactive: var(--kk-color-neutral-200);
    --kk-range-track-active-offset: 0%;
    --kk-range-track-height: 6px;

    display: block;
  }

  .range {
    position: relative;
  }

  .range__control {
    --kk-range-percent: 0%;
    -webkit-appearance: none;
    border-radius: 3px;
    width: 100%;
    height: var(--kk-range-track-height);
    background: transparent;
    line-height: var(--kk-input-height-medium);
    vertical-align: middle;
    margin: 0;

    background-image: linear-gradient(
      to right,
      var(--kk-range-track-color-inactive) 0%,
      var(--kk-range-track-color-inactive) min(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-active) min(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-active) max(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-inactive) max(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-inactive) 100%
    );
  }

  .range--rtl .range__control {
    background-image: linear-gradient(
      to left,
      var(--kk-range-track-color-inactive) 0%,
      var(--kk-range-track-color-inactive) min(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-active) min(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-active) max(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-inactive) max(var(--kk-range-percent), var(--kk-range-track-active-offset)),
      var(--kk-range-track-color-inactive) 100%
    );
  }

  /* Webkit */
  .range__control::-webkit-slider-runnable-track {
    width: 100%;
    height: var(--kk-range-track-height);
    border-radius: 3px;
    border: none;
  }

  .range__control::-webkit-slider-thumb {
    border: none;
    width: var(--kk-range-thumb-size);
    height: var(--kk-range-thumb-size);
    border-radius: 50%;
    background-color: var(--kk-color-primary-600);
    border: solid var(--kk-input-border-width) var(--kk-color-primary-600);
    -webkit-appearance: none;
    margin-top: calc(var(--kk-range-thumb-size) / -2 + var(--kk-range-track-height) / 2);
    cursor: pointer;
  }

  .range__control:enabled::-webkit-slider-thumb:hover {
    background-color: var(--kk-color-primary-500);
    border-color: var(--kk-color-primary-500);
  }

  .range__control:enabled:focus-visible::-webkit-slider-thumb {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .range__control:enabled::-webkit-slider-thumb:active {
    background-color: var(--kk-color-primary-500);
    border-color: var(--kk-color-primary-500);
    cursor: grabbing;
  }

  /* Firefox */
  .range__control::-moz-focus-outer {
    border: 0;
  }

  .range__control::-moz-range-progress {
    background-color: var(--kk-range-track-color-active);
    border-radius: 3px;
    height: var(--kk-range-track-height);
  }

  .range__control::-moz-range-track {
    width: 100%;
    height: var(--kk-range-track-height);
    background-color: var(--kk-range-track-color-inactive);
    border-radius: 3px;
    border: none;
  }

  .range__control::-moz-range-thumb {
    border: none;
    height: var(--kk-range-thumb-size);
    width: var(--kk-range-thumb-size);
    border-radius: 50%;
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) box-shadow;
    cursor: pointer;
  }

  .range__control:enabled::-moz-range-thumb:hover {
    background-color: var(--kk-color-primary-500);
    border-color: var(--kk-color-primary-500);
  }

  .range__control:enabled:focus-visible::-moz-range-thumb {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .range__control:enabled::-moz-range-thumb:active {
    background-color: var(--kk-color-primary-500);
    border-color: var(--kk-color-primary-500);
    cursor: grabbing;
  }

  /* States */
  .range__control:focus-visible {
    outline: none;
  }

  .range__control:disabled {
    opacity: 0.5;
  }

  .range__control:disabled::-webkit-slider-thumb {
    cursor: not-allowed;
  }

  .range__control:disabled::-moz-range-thumb {
    cursor: not-allowed;
  }

  /* A saída da dica */
  .range__tooltip {
    position: absolute;
    z-index: var(--kk-z-index-tooltip);
    left: 0;
    border-radius: var(--kk-tooltip-border-radius);
    background-color: var(--kk-tooltip-background-color);
    font-family: var(--kk-tooltip-font-family);
    font-size: var(--kk-tooltip-font-size);
    font-weight: var(--kk-tooltip-font-weight);
    line-height: var(--kk-tooltip-line-height);
    color: var(--kk-tooltip-color);
    opacity: 0;
    padding: var(--kk-tooltip-padding);
    transition: var(--kk-transition-fast) opacity;
    pointer-events: none;
  }

  .range__tooltip:after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    left: 50%;
    translate: calc(-1 * var(--kk-tooltip-arrow-size));
  }

  .range--tooltip-visible .range__tooltip {
    opacity: 1;
  }

  /* Dica em cima. */
  .range--tooltip-top .range__tooltip {
    top: calc(-1 * var(--kk-range-thumb-size) - var(--kk-range-tooltip-offset));
  }

  .range--tooltip-top .range__tooltip:after {
    border-top: var(--kk-tooltip-arrow-size) solid var(--kk-tooltip-background-color);
    border-left: var(--kk-tooltip-arrow-size) solid transparent;
    border-right: var(--kk-tooltip-arrow-size) solid transparent;
    top: 100%;
  }

  /* Dica embaixo. */
  .range--tooltip-bottom .range__tooltip {
    bottom: calc(-1 * var(--kk-range-thumb-size) - var(--kk-range-tooltip-offset));
  }

  .range--tooltip-bottom .range__tooltip:after {
    border-bottom: var(--kk-tooltip-arrow-size) solid var(--kk-tooltip-background-color);
    border-left: var(--kk-tooltip-arrow-size) solid transparent;
    border-right: var(--kk-tooltip-arrow-size) solid transparent;
    bottom: 100%;
  }

  /*
   * As marcas. A fileira encolhe meio polegar de cada lado, que é por onde o centro dele anda: assim a marca do
   * menor valor fica embaixo do polegar, e não embaixo da borda.
   */
  .range__marks {
    position: relative;
    margin-inline: calc(var(--kk-range-thumb-size) / 2);
    min-block-size: calc(var(--kk-spacing-x-small) + 1lh);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-x-small);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-text-muted);
  }

  .range__mark {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: calc(var(--_onde) * 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    translate: -50%;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  .range--rtl .range__mark {
    translate: 50%;
  }

  .range__mark::before {
    content: '';
    inline-size: var(--kk-panel-border-width);
    block-size: var(--kk-spacing-2x-small);
    background-color: var(--kk-color-neutral-400);
  }

  .range__mark--current {
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-primary-fg);
  }

  .range--disabled .range__marks {
    opacity: 0.5;
  }

  .range--disabled .range__mark {
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    .range__control,
    .range__tooltip {
      border: solid 1px transparent;
    }

    .range__control::-webkit-slider-thumb {
      border: solid 1px transparent;
    }

    .range__control::-moz-range-thumb {
      border: solid 1px transparent;
    }

    .range__tooltip:after {
      display: none;
    }
  }
`,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,k,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,A=class extends (St=de,xt=[ce(`.range__control`)],bt=[ce(`.range__tooltip`)],yt=[ie()],vt=[ie()],_t=[_()],gt=[_()],ht=[_({type:Number})],mt=[_()],pt=[_({attribute:`help-text`})],ft=[_({type:Boolean,reflect:!0})],dt=[_({type:Number})],ut=[_({type:Number})],lt=[_({type:Number})],ct=[_({type:Array})],st=[_()],ot=[_({attribute:!1})],at=[_({reflect:!0,converter:fe})],it=[_e()],rt=[oe({passive:!0})],nt=[ue(`value`,{waitUntilFirstUpdate:!0})],tt=[ue(`disabled`,{waitUntilFirstUpdate:!0})],et=[ue(`hasTooltip`,{waitUntilFirstUpdate:!0})],St){constructor(){super(...arguments),o(k,5,this),f(this,`validade`,new he(this,{interacaoEm:[`kk-input`]})),f(this,`hasSlotController`,new re(this,`help-text`,`label`)),f(this,`localize`,new ne(this)),f(this,`resizeObserver`),m(this,Ct,o(k,8,this)),o(k,11,this),m(this,wt,o(k,12,this)),o(k,15,this),m(this,Tt,o(k,16,this,!1)),o(k,19,this),m(this,Et,o(k,20,this,!1)),o(k,23,this),m(this,Dt,o(k,24,this,``)),o(k,27,this),m(this,Ot,o(k,28,this,``)),o(k,31,this),m(this,kt,o(k,32,this,0)),o(k,35,this),m(this,At,o(k,36,this,``)),o(k,39,this),m(this,jt,o(k,40,this,``)),o(k,43,this),m(this,Mt,o(k,44,this,!1)),o(k,47,this),m(this,Nt,o(k,48,this,0)),o(k,51,this),m(this,Pt,o(k,52,this,100)),o(k,55,this),m(this,Ft,o(k,56,this,1)),o(k,59,this),m(this,It,o(k,60,this,[])),o(k,63,this),m(this,Lt,o(k,64,this,`top`)),o(k,67,this),m(this,Rt,o(k,68,this,e=>e.toString())),o(k,71,this),m(this,zt,o(k,72,this,``)),o(k,75,this),f(this,`defaultValue`,o(k,76,this,0)),o(k,79,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this._internals.setFormValue(String(this.value)),this.updateValidity()}firstUpdated(){this._internals.setFormValue(String(this.value)),this.updateValidity()}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.syncRange()),this.value<this.min&&(this.value=this.min),this.value>this.max&&(this.value=this.max),this.updateComplete.then(()=>{this.syncRange(),this.resizeObserver.observe(this.input)})}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.unobserve(this.input)}handleChange(){this.emit(`kk-change`)}handleInput(){this.value=Number.parseFloat(this.input.value),this.emit(`kk-input`),this.syncRange()}irPara(e){if(this.disabled)return;let t=this.value;this.input.value=String(e),this.value=Number.parseFloat(this.input.value),this.value!==t&&(this.emit(`kk-input`),this.emit(`kk-change`),this.syncRange())}handleBlur(){this.hasFocus=!1,this.hasTooltip=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.hasTooltip=!0,this.emit(`kk-focus`)}handleThumbDragStart(){this.hasTooltip=!0}handleThumbDragEnd(){this.hasTooltip=!1}syncProgress(e){this.input.style.setProperty(`--kk-range-percent`,`${e*100}%`)}syncTooltip(e){if(this.output!==null){let t=this.input.offsetWidth,n=this.output.offsetWidth,r=getComputedStyle(this.input).getPropertyValue(`--kk-range-thumb-size`),i=this.localize.dir()===`rtl`,a=t*e;if(i){let i=`${t-a}px + ${e} * ${r}`;this.output.style.translate=`calc((${i} - ${n/2}px - ${r} / 2))`}else{let t=`${a}px - ${e} * ${r}`;this.output.style.translate=`calc(${t} - ${n/2}px + ${r} / 2)`}}}handleValueChange(){this.input.value=this.value.toString(),this.value=Number.parseFloat(this.input.value),this._internals.setFormValue(String(this.value)),this.updateValidity(),this.syncRange()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}syncRange(){let e=Math.max(0,(this.value-this.min)/(this.max-this.min));this.syncProgress(e),this.tooltip!==`none`&&this.hasTooltip&&this.updateComplete.then(()=>this.syncTooltip(e))}focus(e){this.input.focus(e)}blur(){this.input.blur()}stepUp(){this.input.stepUp(),this.value!==Number(this.input.value)&&(this.value=Number(this.input.value))}stepDown(){this.input.stepDown(),this.value!==Number(this.input.value)&&(this.value=Number(this.input.value))}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}renderMarcas(){let e=this.max-this.min,t=this.marks.filter(e=>e.value>=this.min&&e.value<=this.max);return t.length===0||e<=0?ae:c`
      <div part="marks" class="range__marks" aria-hidden="true">
        ${t.map(t=>c`
            <span
              part="mark"
              class=${te({range__mark:!0,"range__mark--current":t.value===this.value})}
              style=${ge({"--_onde":String((t.value-this.min)/e)})}
              @click=${()=>this.irPara(t.value)}
              >${t.label??ae}</span
            >
          `)}
      </div>
    `}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.marks.find(e=>e.value===this.value)?.label;return c`
      <div
        part="form-control"
        class=${te({"form-control":!0,"form-control--medium":!0,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${te({range:!0,"range--disabled":this.disabled,"range--focused":this.hasFocus,"range--rtl":this.localize.dir()===`rtl`,"range--tooltip-visible":this.hasTooltip,"range--tooltip-top":this.tooltip===`top`,"range--tooltip-bottom":this.tooltip===`bottom`})}
            @mousedown=${this.handleThumbDragStart}
            @mouseup=${this.handleThumbDragEnd}
            @touchstart=${this.handleThumbDragStart}
            @touchend=${this.handleThumbDragEnd}
          >
            <input
              part="input"
              id="input"
              class="range__control"
              title=${this.title}
              type="range"
              name=${d(this.name)}
              ?disabled=${this.disabled}
              min=${d(this.min)}
              max=${d(this.max)}
              step=${d(this.step)}
              .value=${le(this.value.toString())}
              aria-describedby="help-text"
              aria-valuetext=${d(i)}
              @change=${this.handleChange}
              @focus=${this.handleFocus}
              @input=${this.handleInput}
              @blur=${this.handleBlur}
            />
            ${this.tooltip!==`none`&&!this.disabled?c`
                  <output part="tooltip" class="range__tooltip">
                    ${typeof this.tooltipFormatter==`function`?this.tooltipFormatter(this.value):this.value}
                  </output>
                `:``}
            ${this.renderMarcas()}
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};k=pe(St),Ct=new WeakMap,wt=new WeakMap,Tt=new WeakMap,Et=new WeakMap,Dt=new WeakMap,Ot=new WeakMap,kt=new WeakMap,At=new WeakMap,jt=new WeakMap,Mt=new WeakMap,Nt=new WeakMap,Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap,Lt=new WeakMap,Rt=new WeakMap,zt=new WeakMap,p(k,4,`input`,xt,A,Ct),p(k,4,`output`,bt,A,wt),p(k,4,`hasFocus`,yt,A,Tt),p(k,4,`hasTooltip`,vt,A,Et),p(k,4,`title`,_t,A,Dt),p(k,4,`name`,gt,A,Ot),p(k,4,`value`,ht,A,kt),p(k,4,`label`,mt,A,At),p(k,4,`helpText`,pt,A,jt),p(k,4,`disabled`,ft,A,Mt),p(k,4,`min`,dt,A,Nt),p(k,4,`max`,ut,A,Pt),p(k,4,`step`,lt,A,Ft),p(k,4,`marks`,ct,A,It),p(k,4,`tooltip`,st,A,Lt),p(k,4,`tooltipFormatter`,ot,A,Rt),p(k,4,`form`,at,A,zt),p(k,1,`handleThumbDragStart`,rt,A),p(k,1,`handleValueChange`,nt,A),p(k,1,`handleDisabledChange`,tt,A),p(k,1,`syncRange`,et,A),p(k,5,`defaultValue`,it,A),s(k,A),f(A,`styles`,[se,me,$e]),f(A,`formAssociated`,!0),A.define(`kk-range`);var Bt=1e4,j=3e3,Vt=!1,M=0;function Ht(){j=3e3,Vt=!1,M=0}function Ut(e){return e.itens.find(e=>e.dados.estimar)??e.itens.reduce((e,t)=>t.dados.valor>e.dados.valor?t:e)}function Wt(e){let t=!ee();return n`
    <div class="nomedivino__grade" aria-hidden="true" data-animar=${t?`sim`:`nao`}>
      ${Array.from({length:De(e)},(e,t)=>n`<span style=${`--i: ${t}`}></span>`)}
    </div>
  `}function Gt(e,t){let r=Ut(e),i=e.itens.filter(e=>e!==r);if(!Vt)return n`
      <h2 class="nomedivino__contagem-pergunta">${r.titulo}</h2>
      <p class="nomedivino__chamada">${u.nomedivino.contagem.estime}</p>
      <output class="nomedivino__palpite">${h(j)}</output>
      <kk-range
        class="nomedivino__regua"
        min="0"
        max=${Bt}
        step="50"
        .value=${j}
        label=${u.nomedivino.contagem.seuPalpite}
        tooltip="none"
        @kk-input=${e=>{j=Number(e.target.value),a()}}
      ></kk-range>
      ${E(u.nomedivino.contagem.revelar,()=>{Vt=!0,a()})}
    `;let o=M===0?void 0:i[M-1],s=Math.abs(j-r.dados.valor);return n`
    <h2 class="nomedivino__contagem-numero">${h(r.dados.valor)}</h2>
    <p class="nomedivino__contagem-rotulo">${r.titulo}</p>
    <p class="nomedivino__contagem-palpite">
      ${u.nomedivino.contagem.voceDisse(h(j),h(s))}
    </p>

    ${Wt(r.dados.valor)}
    <p class="nomedivino__legenda">${u.nomedivino.contagem.legenda(h(10))}</p>

    ${M===0?S(r.texto):l}
    ${o===void 0?l:n`<article class="nomedivino__comparado">
            <h3>
              <span class="nomedivino__comparado-numero">${h(o.dados.valor)}</span>
              ${o.titulo}
            </h3>
            ${Wt(o.dados.valor)}
            ${S(o.texto)}
          </article>`}

    ${M<i.length?E(u.nomedivino.contagem.comparar,()=>{M+=1,a()}):E(u.nomedivino.concluir,()=>t(1))}
  `}var Kt={reiniciar:Ht,desenhar:Gt},qt={partes:[],capitulos:[],perguntas:[]},N=[],Jt=new Re(b,async()=>{let[e,t]=await Promise.all([ke(),ze(b)]);qt=Ae(e),N=t});function P(){return qt}function F(){return N}async function Yt(e,t){let n=await be(b,e,t);return n!==null&&(N=Be(N,n.recorde)),n}var I=new y;function Xt(){I.reiniciar(Le(P().perguntas,10).map(e=>({item:e,...e.escolha})))}function Zt(e,t){let{rodada:r}=I;if(r===void 0)return n``;let{item:i,escolhida:a}=r;return n`
    ${T(r.numero,r.total,u.nomedivino.desafio.pergunta)}
    <h2 class="nomedivino__enunciado">${i.titulo}</h2>

    ${C(r,I.responder)}

    ${a===null?l:n`
          ${w(a===r.correta,i.referencia)}
          ${D(I,t,u.nomedivino.desafio.verResultado)}
        `}
  `}var Qt={reiniciar:Xt,desenhar:Zt},$t=new ye;function en(e,t){let{aberta:r,lidas:i}=$t,a=e.itens.every(e=>i.has(e.id)),o=e.itens.find(e=>e.id===r);return n`
    <p class="nomedivino__chamada">${u.nomedivino.dossie.chamada}</p>
    <p class="nomedivino__conta">${u.nomedivino.dossie.conta(i.size,e.itens.length)}</p>

    <ul class="nomedivino__pastas">
      ${e.itens.map((e,t)=>n`<li>
          <button
            class="nomedivino__pasta"
            aria-expanded=${r===e.id?`true`:`false`}
            data-lida=${i.has(e.id)?`sim`:`nao`}
            @click=${()=>$t.abrir(e.id)}
          >
            <kk-icon name=${r===e.id?`folder-open`:`folder`}></kk-icon>
            <span class="nomedivino__pasta-numero">${t+1}</span>
            <span class="nomedivino__pasta-aba">${e.titulo}</span>
          </button>
        </li>`)}
    </ul>

    ${o===void 0?l:n`<article class="nomedivino__folha" aria-live="polite">
            <h2>${o.titulo}</h2>
            ${S(o.texto)}
            ${o.referencia===``?l:n`<p class="nomedivino__referencia-bloco">${o.referencia}</p>`}
          </article>`}

    ${a?E(u.nomedivino.concluir,()=>t(1)):l}
  `}var tn={reiniciar:()=>$t.reiniciar(),desenhar:en},L=!1,R=0;function nn(){L=!1,R=0}function rn(e,t){let{destaque:r,sentido:i}=e.abertura.dados,o=e.itens.length;return n`
    <div class="nomedivino__palavra" data-aberta=${L?`sim`:`nao`}>
      <span class="nomedivino__palavra-fechada">${r}</span>
      ${L?n`<span class="nomedivino__palavra-sentido">${i}</span>`:l}
    </div>

    ${L?n`
          <ol class="nomedivino__versiculos">
            ${e.itens.slice(0,R).map(e=>n`<li class="nomedivino__versiculo nomedivino__luz">
                <h3 class="nomedivino__versiculo-ref">${e.titulo}</h3>
                ${S(e.texto)}
              </li>`)}
          </ol>
          ${R<o?E(u.nomedivino.jah.outro(o-R),()=>{R+=1,a()}):E(u.nomedivino.concluir,()=>t(1))}
        `:n`<div class="nomedivino__seguir">
            <kk-button
              variant="primary"
              @click=${()=>{L=!0,R=1,a()}}
            >
              <kk-icon slot="prefix" name="sparkles"></kk-icon>${u.nomedivino.jah.abrir}
            </kk-button>
          </div>`}
  `}var an={reiniciar:nn,desenhar:rn},on={י:[`M44 34 H56 Q62 34 62 41 V64`],ה:[`M16 34 H78 Q86 34 86 43 V118`,`M28 66 V118`],ו:[`M40 34 H54 Q60 34 60 41 V118`]},z=0;function sn(){z=0}function cn(e,t){let r=on[e];return r===void 0?n`<span class="nomedivino__letra-texto" lang="he" dir="rtl">${e}</span>`:n`
    <svg class="nomedivino__letra-svg" viewBox="0 0 100 140" aria-hidden="true" focusable="false">
      ${r.map((e,n)=>g`<path
          d=${e}
          pathLength="1"
          style=${`--traco: ${n}; --letra: ${t}`}
        ></path>`)}
    </svg>
  `}function ln(e){if(z>=e.itens.length)return;z+=1;let t=e.itens[z-1];t!==void 0&&r(u.nomedivino.letras.anuncio(t.dados.nome,t.dados.consoante)),a()}function un(e,t){let r=e.itens.length,i=z===0?void 0:e.itens[z-1],a=z===r;return n`
    <div class="nomedivino__pergaminho" data-prontas=${a?`sim`:`nao`}>
      <div class="nomedivino__tetragrama" dir="rtl">
        ${e.itens.map((e,t)=>n`
            <span
              class="nomedivino__letra"
              data-escrita=${t<z?`sim`:`nao`}
              aria-hidden=${t<z?`false`:`true`}
            >
              ${t<z?cn(e.dados.letra,t):l}
            </span>
          `)}
      </div>
      ${a?n`<p class="nomedivino__consoantes" dir="ltr">
              ${e.itens.map(e=>e.dados.consoante).join(``)}
            </p>`:l}
    </div>

    ${i===void 0?n`<p class="nomedivino__chamada">${u.nomedivino.letras.comecar}</p>`:n`
          <article class="nomedivino__ficha-letra">
            <header>
              <span class="nomedivino__letra-pequena" lang="he" dir="rtl">${i.dados.letra}</span>
              <span class="nomedivino__letra-nome">${i.dados.nome}</span>
              <span class="nomedivino__letra-som">${u.nomedivino.letras.consoante(i.dados.consoante)}</span>
            </header>
            ${S(i.texto)}
          </article>
        `}

    ${a?E(u.nomedivino.concluir,()=>t(1)):n`<div class="nomedivino__seguir">
            <kk-button variant="primary" @click=${()=>ln(e)}>
              <kk-icon slot="prefix" name="writing"></kk-icon>
              ${z===0?u.nomedivino.letras.primeira:u.nomedivino.letras.proxima}
            </kk-button>
          </div>`}
  `}var dn={reiniciar:sn,desenhar:un},fn=5,pn=new y,B=new Set,mn=!1;function hn(e){return x(e).slice(0,fn).map(t=>{let n=x([...new Set(e.map(e=>e.dados.lingua))].filter(e=>e!==t.dados.lingua)).slice(0,2);return{item:t,alternativas:[t.dados.lingua,...n],correta:0}})}function gn(e){B=new Set,pn.reiniciar(hn(e.itens)),mn=!1}function _n(e){let t=e.itens.every(e=>B.has(e.id));return n`
    <p class="nomedivino__chamada">${u.nomedivino.linguas.chamada}</p>
    <ul class="nomedivino__mosaico">
      ${e.itens.map(e=>{let t=B.has(e.id);return n`<li>
          <button
            class="nomedivino__ladrilho"
            aria-pressed=${t?`true`:`false`}
            @click=${()=>{B=new Set([...B,e.id]),a()}}
          >
            <span class="nomedivino__ladrilho-forma" dir="auto">${e.titulo}</span>
            <span class="nomedivino__ladrilho-lingua">${t?e.dados.lingua:`?`}</span>
          </button>
        </li>`})}
    </ul>
    ${t?E(u.nomedivino.linguas.desafiar,()=>{mn=!0,a()}):n`<p class="nomedivino__conta">${u.nomedivino.linguas.faltam(e.itens.length-B.size)}</p>`}
  `}function vn(e){let{rodada:t}=pn;if(t===void 0)return n``;let{item:r,escolhida:i}=t;return n`
    ${T(t.numero,t.total)}
    <p class="nomedivino__chamada">${u.nomedivino.linguas.qualLingua}</p>
    <p class="nomedivino__forma-parada nomedivino__luz" dir="auto">${r.titulo}</p>

    ${C(t,pn.responder)}

    ${i===null?l:n`
          ${w(i===t.correta,``)}
          ${D(pn,e)}
        `}
  `}function yn(e,t){return mn?vn(t):_n(e)}var bn={reiniciar:gn,desenhar:yn};function xn(e,t,n,r,i=!1){let a=Math.max(2,Math.round((t-e)/14)),o=`M${e} ${n}`;for(let i=1;i<=a;i++){let s=e+(t-e)*i/a,c=(r*7+i*13)%5-2;o+=` Q${s-(t-e)/a/2} ${n+c} ${s} ${n}`}return g`<path class="nomedivino__escrita" d=${o} data-alvo=${i?`sim`:`nao`}></path>`}function V(e,t,n,r,i){return Array.from({length:e},(a,o)=>{let[s,c]=r(o);return xn(s,c,t+o*n,o+e,i.includes(o))})}var Sn={"pedra-moabita":{largura:200,altura:260,alvo:{x:20,y:140,l:160,a:12},corpo:()=>g`
      <path class="nomedivino__pedra" d="M18 252 V70 Q18 14 100 12 Q182 14 182 70 V252 Z"></path>
      ${V(34,40,6.2,e=>e<4?[44-e*6,156+e*6]:[26,174],[17])}
    `},caverna:{largura:220,altura:200,alvo:{x:58,y:104,l:104,a:16},corpo:()=>g`
      <path class="nomedivino__rocha" d="M6 196 V90 Q14 18 110 12 Q206 18 214 90 V196 Z"></path>
      <path class="nomedivino__sombra" d="M40 196 V120 Q46 70 110 66 Q174 70 180 120 V196 Z"></path>
      <rect class="nomedivino__placa-pedra" x="50" y="84" width="120" height="56" rx="4"></rect>
      ${V(3,96,16,()=>[60,160],[1])}
    `},"carta-laquis":{largura:200,altura:200,alvo:{x:30,y:62,l:140,a:30},corpo:()=>g`
      <path class="nomedivino__caco" d="M22 34 L74 14 L150 22 L186 70 L176 150 L120 190 L46 180 L12 118 Z"></path>
      ${V(9,48,15,e=>[30+e%3*3,168-(e>6?30:0)],[1,2])}
    `},"ostraco-arade":{largura:200,altura:180,alvo:{x:34,y:40,l:132,a:14},corpo:()=>g`
      <path class="nomedivino__caco" d="M30 24 L116 10 L184 46 L178 128 L110 172 L28 150 L14 80 Z"></path>
      ${V(7,47,16,e=>[36+(e===6?20:0),164-(e===0?4:0)],[0,6])}
    `},"peca-de-prata":{largura:220,altura:160,alvo:{x:70,y:70,l:90,a:20},corpo:()=>g`
      <path class="nomedivino__prata" d="M24 40 H190 Q206 40 206 56 V112 Q206 128 190 128 H24 Z"></path>
      <ellipse class="nomedivino__prata-rolo" cx="26" cy="84" rx="14" ry="46"></ellipse>
      ${V(5,58,14,()=>[56,188],[2])}
    `},"papiro-fouad":{largura:200,altura:220,alvo:{x:88,y:96,l:40,a:16},corpo:()=>g`
      <path class="nomedivino__papiro" d="M20 22 L60 14 L92 26 L140 12 L182 30 L176 92 L188 150 L170 206 L110 196 L70 210 L24 190 L30 130 L14 80 Z"></path>
      ${V(10,42,16,e=>[32+e%2*6,166-e%3*8],[])}
      <rect class="nomedivino__lugar-do-nome" x="94" y="98" width="28" height="12" rx="2" data-alvo="sim"></rect>
    `},"rolo-qumran":{largura:260,altura:180,alvo:{x:150,y:74,l:30,a:14},corpo:()=>g`
      <rect class="nomedivino__rolo" x="30" y="20" width="200" height="140" rx="6"></rect>
      <rect class="nomedivino__rolo-vara" x="14" y="12" width="18" height="156" rx="8"></rect>
      <rect class="nomedivino__rolo-vara" x="228" y="12" width="18" height="156" rx="8"></rect>
      ${V(8,38,15,()=>[44,124],[])}
      ${V(8,38,15,()=>[138,218],[])}
      <rect class="nomedivino__lugar-do-nome" x="152" y="76" width="26" height="10" rx="2" data-alvo="sim"></rect>
    `}},H=null,U=new Set,W=null;function Cn(){H=null,U=new Set,W=null}var wn=26;function Tn(e,t,n){let{alvo:r}=e,i=Math.max(r.x,Math.min(t,r.x+r.l)),a=Math.max(r.y,Math.min(n,r.y+r.a));return(t-i)**2+(n-a)**2<=(wn*.6)**2}function En(e,t,n){let r=e.currentTarget.getBoundingClientRect();if(r.width===0||r.height===0)return;let i=(e.clientX-r.left)/r.width*n.largura,o=(e.clientY-r.top)/r.height*n.altura;W={x:i,y:o},!U.has(t.id)&&Tn(n,i,o)&&Dn(t.id),a()}function Dn(e){U=new Set([...U,e]),a()}function On(e){let t=Sn[e.dados.desenho],r=U.has(e.id),{alvo:i}=t;return n`
    <h2 class="nomedivino__peca-titulo">${e.titulo}</h2>
    <p class="nomedivino__peca-quando">${e.dados.quando}</p>

    <div class="nomedivino__vitrine" data-achada=${r?`sim`:`nao`}>
      <svg
        class="nomedivino__desenho"
        viewBox=${`0 0 ${t.largura} ${t.altura}`}
        role="img"
        aria-label=${e.titulo}
        @pointermove=${n=>En(n,e,t)}
        @pointerdown=${n=>En(n,e,t)}
      >
        ${t.corpo()}
        <rect
          class="nomedivino__alvo"
          x=${i.x-4}
          y=${i.y-4}
          width=${i.l+8}
          height=${i.a+8}
          rx="6"
        ></rect>
        ${W===null||r?l:g`<circle class="nomedivino__lupa" cx=${W.x} cy=${W.y} r=${wn}></circle>`}
      </svg>
    </div>

    ${r?n`<article class="nomedivino__peca-ficha">${S(e.texto)}</article>`:n`
          <p class="nomedivino__chamada">${u.nomedivino.museu.procure}</p>
          <div class="nomedivino__seguir">
            <kk-button outline @click=${()=>Dn(e.id)}>
              <kk-icon slot="prefix" name="zoom-in"></kk-icon>${u.nomedivino.museu.mostrar}
            </kk-button>
          </div>
        `}

    <div class="nomedivino__navegacao">
      <kk-button
        outline
        @click=${()=>{H=null,W=null,a()}}
      >
        <kk-icon slot="prefix" name="building-bank"></kk-icon>${u.nomedivino.museu.voltar}
      </kk-button>
    </div>
  `}function kn(e,t){let r=U.size===e.itens.length;return n`
    <p class="nomedivino__chamada">${u.nomedivino.museu.chamada}</p>
    <p class="nomedivino__conta">${u.nomedivino.museu.conta(U.size,e.itens.length)}</p>

    <ul class="nomedivino__galeria">
      ${e.itens.map(e=>{let t=Sn[e.dados.desenho];return n`<li>
          <button
            class="nomedivino__peca"
            data-vista=${U.has(e.id)?`sim`:`nao`}
            @click=${()=>{H=e.id,W=null,a()}}
          >
            <svg viewBox=${`0 0 ${t.largura} ${t.altura}`} aria-hidden="true" focusable="false">
              ${t.corpo()}
            </svg>
            <span class="nomedivino__peca-nome">${e.titulo}</span>
            <span class="nomedivino__peca-quando">${e.dados.quando}</span>
          </button>
        </li>`})}
    </ul>

    ${r?E(u.nomedivino.concluir,()=>t(1)):l}
  `}function An(e,t){let n=H===null?void 0:e.itens.find(e=>e.id===H);return n===void 0?kn(e,t):On(n)}var jn={reiniciar:Cn,desenhar:An},G=new Fe;function Mn(e){G.reiniciar(e.itens)}function Nn(e,t){let{mesa:r,escolhido:i,feitos:a,erros:o}=G;return n`
    <p class="nomedivino__chamada">${u.nomedivino.nomes.chamada}</p>
    <p class="nomedivino__conta">${u.nomedivino.nomes.conta(a.size,r.length,o)}</p>

    <div class="nomedivino__pares">
      <ul class="nomedivino__coluna" aria-label=${u.nomedivino.nomes.nomes}>
        ${r.map(e=>n`<li>
            <button
              class="nomedivino__par"
              aria-pressed=${i===e.id?`true`:`false`}
              data-feito=${a.has(e.id)?`sim`:`nao`}
              ?disabled=${a.has(e.id)}
              @click=${()=>G.escolher(e.id)}
            >
              ${e.titulo}
            </button>
          </li>`)}
      </ul>
      <ul class="nomedivino__coluna" aria-label=${u.nomedivino.nomes.significados}>
        ${G.pares.map(e=>n`<li>
            <button
              class="nomedivino__par nomedivino__par--significado"
              data-feito=${a.has(e.id)?`sim`:`nao`}
              data-errado=${G.errado===e.id?`sim`:`nao`}
              ?disabled=${a.has(e.id)||i===null}
              @click=${()=>G.parear(e.id)}
            >
              ${e.dados.significado}
            </button>
          </li>`)}
      </ul>
    </div>

    ${G.pronta?n`
          <ul class="nomedivino__pares-feitos">
            ${r.map(e=>n`<li class="nomedivino__luz">
                <strong>${e.titulo}</strong> — ${e.dados.significado}
                ${e.link===``?``:n`<a href=${e.link} target="_blank" rel="noopener">${u.nomedivino.lerFonte}</a>`}
              </li>`)}
          </ul>
          ${E(u.nomedivino.concluir,()=>t(Oe(o)))}
        `:``}
  `}var Pn={reiniciar:Mn,desenhar:Nn},K=`quadro`,Fn=0,q=new Set;function In(){K=`quadro`,Fn=0,q=new Set}function Ln(e,t){return e.itens.filter(e=>e.dados.etapa===t)}function Rn(e){let t=e.itens.filter(e=>e.dados.etapa===`sabemos`||e.dados.etapa===`nao-sabemos`),r=t.slice(0,Fn),i=e=>r.filter(t=>t.dados.etapa===e);return n`
    <div class="nomedivino__quadro-duplo">
      ${[`sabemos`,`nao-sabemos`].map(e=>n`
          <section class="nomedivino__coluna-quadro" data-lado=${e}>
            <h2>
              <kk-icon name=${e===`sabemos`?`circle-check`:`help-circle`}></kk-icon>
              ${e===`sabemos`?u.nomedivino.pronuncia.sabemos:u.nomedivino.pronuncia.naoSabemos}
            </h2>
            <ul>
              ${i(e).map(e=>n`<li class="nomedivino__ficha-quadro">
                  <strong>${e.titulo}</strong>
                  ${S(e.texto)}
                </li>`)}
            </ul>
          </section>
        `)}
    </div>
    ${Fn<t.length?E(u.nomedivino.pronuncia.proximaFicha,()=>{Fn+=1,a()}):E(u.nomedivino.proximo,()=>{K=`cartas`,a()})}
  `}function zn(e){let t=Ln(e,`jesus`),r=t.every(e=>q.has(e.id));return n`
    <p class="nomedivino__chamada">${u.nomedivino.pronuncia.vireAsCartas}</p>
    <ul class="nomedivino__cartas">
      ${t.map(e=>{let t=q.has(e.id);return n`<li>
          <button
            class="nomedivino__carta"
            data-virada=${t?`sim`:`nao`}
            aria-pressed=${t?`true`:`false`}
            @click=${()=>{q=new Set([...q,e.id]),a()}}
          >
            <span class="nomedivino__carta-frente">${e.dados.lingua}</span>
            <span class="nomedivino__carta-verso">
              <strong>${e.titulo}</strong>
              <small>${e.dados.lingua}</small>
            </span>
          </button>
        </li>`})}
    </ul>
    ${r?n`
          ${t.map(e=>e.texto===``?l:S(e.texto))}
          ${E(u.nomedivino.proximo,()=>{K=`conclusao`,a()})}
        `:l}
  `}function Bn(e,t){return n`
    ${Ln(e,`conclusao`).map(e=>n`<blockquote class="nomedivino__citacao">
        <p class="nomedivino__citacao-titulo">${e.titulo}</p>
        ${S(e.texto)}
        ${e.referencia===``?l:n`<footer>${e.referencia}</footer>`}
      </blockquote>`)}
    ${E(u.nomedivino.concluir,()=>t(1))}
  `}function Vn(e,t){return K===`cartas`&&Ln(e,`jesus`).length===0&&(K=`conclusao`),K===`quadro`?Rn(e):K===`cartas`?zn(e):Bn(e,t)}var Hn={reiniciar:In,desenhar:Vn},J=new y;function Un(e){J.reiniciar(v(x(e.itens)))}function Wn(e,t){let{rodada:r}=J;if(r===void 0)return n``;let{item:i,escolhida:a}=r;return n`
    ${T(r.numero,r.total)}

    <figure class="nomedivino__balao nomedivino__luz">
      ${S(i.texto)}
      <figcaption>${a===null?u.nomedivino.quemDisse.quem:i.referencia}</figcaption>
    </figure>

    ${C(r,J.responder)}

    ${a===null?l:n`
          ${w(a===r.correta,``)}
          ${D(J,t)}
        `}
  `}var Gn={reiniciar:Un,desenhar:Wn},Y=new Ve;function Kn(){Y.fechar()}function qn(e){return e.itens.map(e=>`<h3>${e.titulo}</h3>${e.texto}`).join(``)}function Jn(e){return n`${e.itens.map(e=>n`<section class="nomedivino__leitura-bloco">
      <h3>${e.titulo}</h3>
      ${S(e.texto)}
      ${e.referencia===``?``:n`<p class="nomedivino__referencia-bloco">${e.referencia}</p>`}
    </section>`)}`}function Yn(e,t){return n`
    <div class="nomedivino__leitura-controles">
      ${Y.botaoApresentar()} ${Y.botaoFala(()=>qn(e))}
    </div>

    <div class="nomedivino__leitura">${Jn(e)}</div>

    ${Y.overlay(n`<div class="nomedivino__leitura">${Jn(e)}</div>`,()=>qn(e))}

    ${E(u.nomedivino.santificado.terminei,()=>{Y.fechar(),t(1)})}
  `}function Xn(){Y.fechar()}var Zn={reiniciar:Kn,desenhar:Yn},Qn=new Ie(e=>e.dados.ano);function $n(e){Qn.reiniciar(e.itens)}function er(e,t){return t?n`<li class="nomedivino__aqui">
    <button @click=${()=>Qn.por(e)}>
      <kk-icon name="arrow-bar-to-down"></kk-icon>${u.nomedivino.seculos.aqui}
    </button>
  </li>`:l}function tr(e,t){let{daVez:r,linha:i,erros:a,ultimo:o}=Qn,s=r!==void 0;return n`
    ${s?n`
          <p class="nomedivino__chamada">${u.nomedivino.seculos.chamada}</p>
          <article class="nomedivino__marco nomedivino__marco--davez">
            <strong>${r.titulo}</strong>
          </article>
        `:l}

    ${o===null?l:n`<kk-alert open class="nomedivino__retorno" variant=${o.certo?`success`:`warning`}>
            ${o.certo?u.nomedivino.acertou:u.nomedivino.seculos.foiPara(o.item.dados.quando)}
          </kk-alert>`}

    <ol class="nomedivino__linha">
      ${er(0,s)}
      ${i.map((e,t)=>n`
          <li
            class="nomedivino__marco"
            data-recente=${o?.item.id===e.id?o.certo?`certo`:`errado`:`nao`}
          >
            <span class="nomedivino__marco-quando">${e.dados.quando}</span>
            <strong>${e.titulo}</strong>
            ${s?l:S(e.texto)}
          </li>
          ${er(t+1,s)}
        `)}
    </ol>

    ${s?l:E(u.nomedivino.concluir,()=>t(Oe(a)))}
  `}var nr={reiniciar:$n,desenhar:tr},X=0,Z=new Set;function rr(){X=0,Z=new Set}function ir(e){Z=new Set([...Z,e]),a()}function ar(e){X=e,a()}function or(e,t){let r=e.itens.length,i=e.itens[X];if(i===void 0)return n``;let a=Z.has(X),o=X===r-1;return n`
    <ol class="nomedivino__fio" aria-label=${u.nomedivino.passo(X+1,r)}>
      ${e.itens.map((e,t)=>n`<li
          data-aceso=${Z.has(t)?`sim`:`nao`}
          data-atual=${t===X?`sim`:`nao`}
        ></li>`)}
    </ol>

    <article class="nomedivino__quadro" data-revelado=${a?`sim`:`nao`}>
      <h2 class="nomedivino__quadro-titulo">${i.titulo}</h2>
      ${a?n`<div class="nomedivino__quadro-texto">
              ${S(i.texto)}
              ${i.referencia===``?``:n`<p class="nomedivino__referencia-bloco">${i.referencia}</p>`}
            </div>`:n`<kk-button class="nomedivino__revelar" @click=${()=>ir(X)}>
              <kk-icon slot="prefix" name="eye"></kk-icon>${u.nomedivino.revelar}
            </kk-button>`}
    </article>

    <div class="nomedivino__navegacao">
      <kk-button outline ?disabled=${X===0} @click=${()=>ar(X-1)}>
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${u.nomedivino.anterior}
      </kk-button>
      ${a?o?E(u.nomedivino.concluir,()=>t(1)):E(u.nomedivino.proximo,()=>ar(X+1)):n``}
    </div>
  `}var sr={reiniciar:rr,desenhar:or},cr=new Ne;function lr(e,t){let r=e.itens.length,i=cr.atual,a=e.itens[i];if(a===void 0)return n``;let o=i===r-1,s=e=>cr.irPara(e,r,u.nomedivino.passo);return n`
    <ol class="nomedivino__barras" aria-hidden="true">
      ${e.itens.map((e,t)=>n`<li data-estado=${t<i?`lida`:t===i?`atual`:`depois`}></li>`)}
    </ol>

    <article
      class="nomedivino__pagina"
      @click=${e=>cr.tocar(e,r,u.nomedivino.passo)}
    >
      <h2 class="nomedivino__pagina-titulo">${a.titulo}</h2>
      ${S(a.texto)}
      ${a.referencia===``?``:n`<p class="nomedivino__referencia-bloco">${a.referencia}</p>`}
    </article>

    <div class="nomedivino__navegacao">
      <kk-button outline ?disabled=${i===0} @click=${()=>s(i-1)}>
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${u.nomedivino.anterior}
      </kk-button>
      ${o?n`<kk-button variant="primary" @click=${()=>t(1)}>
              ${u.nomedivino.concluir}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`:n`<kk-button variant="primary" @click=${()=>s(i+1)}>
              ${u.nomedivino.virar}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
    </div>
  `}var ur={reiniciar:()=>cr.reiniciar(),desenhar:lr},dr=new y;function fr(e){dr.reiniciar(v(e.itens))}function pr(e,t){let{rodada:r}=dr;if(r===void 0)return n``;let{item:i,escolhida:a}=r;return n`
    ${T(r.numero,r.total)}

    <div class="nomedivino__placa">
      <span class="nomedivino__placa-rotulo">${u.nomedivino.titulos.placa}</span>
      <span class="nomedivino__placa-nome">${e.abertura.dados.destaque}</span>
    </div>

    <div class="nomedivino__titulo-carta" data-respondida=${a===null?`nao`:`sim`}>
      <span class="nomedivino__titulo-palavra">${i.titulo}</span>
    </div>

    <p class="nomedivino__chamada">${u.nomedivino.titulos.pergunta}</p>
    ${C(r,dr.responder)}

    ${a===null?l:n`
          ${w(a===r.correta,i.referencia)}
          ${S(i.texto)}
          ${D(dr,t)}
        `}
  `}var mr={reiniciar:fr,desenhar:pr},Q=new y;function hr(e){Q.reiniciar(v(x(e.itens)))}function gr(e,t){let{rodada:r}=Q;if(r===void 0)return n``;let{item:i,escolhida:a}=r,{antes:o,depois:s}=Ee(ve(i.texto),i.dados.lacuna);return n`
    ${T(r.numero,r.total)}

    <blockquote class="nomedivino__lacunado">
      <p>
        ${o}<span class="nomedivino__lacuna" data-cheia=${a===null?`nao`:`sim`}
          >${a===null?u.nomedivino.versiculos.vazio:i.dados.lacuna}</span
        >${s}
      </p>
      <footer>${a===null?``:i.titulo}</footer>
    </blockquote>

    ${C(r,Q.responder)}

    ${a===null?l:n`
          ${w(a===r.correta,i.referencia)}
          ${D(Q,t)}
        `}
  `}var _r={letras:dn,significado:sr,titulos:mr,jah:an,contagem:Kt,"quem-disse":Gn,nomes:Pn,versiculos:{reiniciar:hr,desenhar:gr},museu:jn,sumiu:ur,pronuncia:Hn,seculos:nr,citacoes:Ye,dossie:tn,linguas:bn,conhecer:Qe,santificado:Zn,desafio:Qt},$=Pe({reiniciar:e=>_r[e.chave].reiniciar(e),largar:Xn,temEstrelas:e=>e.ficha.estrelas,gravar:(e,t)=>Yt(e.chave,t),anuncio:()=>u.nomedivino.fim.seloAnuncio});function vr(e){let t=e.args[0];if(t!==void 0)return P().capitulos.find(e=>e.chave===t)}function yr(e){let t=Se(F(),e.chave);return t===0?n`<span class="nomedivino__novo">${u.nomedivino.trilha.aFazer}</span>`:e.ficha.estrelas?Ue(t):We()}function br(e){let t=Se(F(),e.chave)>0;return n`
    <li>
      <button
        class="nomedivino__capitulo"
        data-capitulo=${e.chave}
        data-feito=${t?`sim`:`nao`}
        @click=${()=>i(`${b}/${e.chave}`)}
      >
        <span class="nomedivino__medalha" aria-hidden="true">
          <kk-icon name=${e.ficha.icone}></kk-icon>
          <span class="nomedivino__numero">${e.numero}</span>
        </span>
        <span class="nomedivino__capitulo-texto">
          <span class="nomedivino__capitulo-titulo">${e.abertura.titulo}</span>
          <span class="nomedivino__capitulo-resumo">${e.abertura.dados.resumo}</span>
        </span>
        <span class="nomedivino__capitulo-estado">${yr(e)}</span>
      </button>
    </li>
  `}function xr(e){return n`
    <section class="nomedivino__parte" data-parte=${e.chave}>
      <header class="nomedivino__parte-topo">
        <span class="nomedivino__parte-numero" aria-hidden="true">${Te(e.numero)}</span>
        <h2 class="nomedivino__parte-titulo">
          ${e.titulo}
        </h2>
      </header>
      <blockquote class="nomedivino__parte-versiculo">
        ${S(e.texto)}
        ${e.referencia===``?l:n`<footer>${e.referencia}</footer>`}
      </blockquote>
      <ol class="nomedivino__capitulos">${e.capitulos.map(br)}</ol>
    </section>
  `}function Sr(){let e=P();if(e.capitulos.length===0)return n`<kk-empty-state>${u.nomedivino.vazio}</kk-empty-state>`;let t=F(),r=Ce(e,t),a=Me(e,t),o=e.capitulos.length;return n`
    <p class="nomedivino__subtitulo">${u.nomedivino.subtitulo}</p>
    <div class="nomedivino__progresso">
      <kk-progress-bar value=${Math.round(r/o*100)}></kk-progress-bar>
      <span>${u.nomedivino.trilha.conta(r,o)}</span>
    </div>

    ${a===null?n`<p class="nomedivino__completa">${We()}${u.nomedivino.trilha.completa}</p>`:n`<kk-button
            variant="primary"
            class="nomedivino__continuar"
            @click=${()=>i(`${b}/${a.chave}`)}
          >
            <kk-icon slot="prefix" name="player-play"></kk-icon>
            ${r===0?u.nomedivino.trilha.comecar:u.nomedivino.trilha.continuar}
          </kk-button>`}

    ${e.partes.map(xr)}
  `}function Cr(e){return n`
    <div class="nomedivino__cabecalho">
      <kk-icon name=${e.ficha.icone}></kk-icon>
      <span>${u.nomedivino.capitulo(e.numero)}</span>
    </div>
  `}function wr(e){let t=Se(F(),e.chave);return n`
    ${Cr(e)}
    <h2 class="nomedivino__titulo">${e.abertura.titulo}</h2>
    ${S(e.abertura.texto,`nomedivino__abertura`)}
    ${e.abertura.referencia===``?l:n`<p class="nomedivino__referencia-bloco">${e.abertura.referencia}</p>`}
    ${Ge(e.abertura.link,e.abertura.obra)}

    <div class="nomedivino__seguir">
      <kk-button variant="primary" @click=${()=>$.comecar(e)}>
        <kk-icon slot="prefix" name=${t>0?`rotate`:`player-play`}></kk-icon>
        ${t>0?u.nomedivino.deNovo:u.nomedivino.comecar}
      </kk-button>
    </div>
  `}function Tr(e){let t=$.gravacao();if(t.estado===`gravando`)return n`<div class="carregando"><kk-spinner></kk-spinner></div>`;if(t.estado===`falhou`)return n`<kk-alert open variant="danger">${u.nomedivino.fim.seloFalhou}</kk-alert>`;let{partida:r}=t,i=r.bateu&&r.anterior>0&&e.ficha.estrelas;return n`
    <div class="nomedivino__conquista">
      ${We(`nomedivino__selo--acende`)}
      <strong>
        ${r.anterior===0?u.nomedivino.fim.seloNovo:u.nomedivino.fim.seloJaTinha}
      </strong>
      ${i?n`<span>${u.nomedivino.fim.maisEstrelas}</span>`:l}
    </div>
  `}function Er(e){let t=$.ganhas(),r=we(P(),e.chave),a=e.chave===`desafio`&&t===3;return n`
    ${Cr(e)}
    <h2 class="nomedivino__titulo">${e.abertura.titulo}</h2>

    ${Tr(e)}
    ${e.ficha.estrelas?n`<div class="nomedivino__fim-estrelas">${Ue(t)}</div>`:l}
    ${a?n`<p class="nomedivino__completa">${u.nomedivino.fim.trilhaCompleta}</p>`:l}

    ${e.abertura.dados.fecho===``?l:S(e.abertura.dados.fecho,e.chave===`desafio`?`nomedivino__fecho nomedivino__fecho--final`:`nomedivino__fecho`)}

    <div class="jogo__controles">
      ${r===null?l:n`<kk-button variant="primary" @click=${()=>i(`${b}/${r.chave}`)}>
              ${u.nomedivino.fim.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
      <kk-button outline @click=${()=>$.comecar(e)}>
        <kk-icon slot="prefix" name="rotate"></kk-icon>${u.nomedivino.deNovo}
      </kk-button>
      <kk-button outline @click=${()=>i(b)}>
        <kk-icon slot="prefix" name="route"></kk-icon>${u.nomedivino.fim.trilha}
      </kk-button>
    </div>
  `}function Dr(e){if($.atual()===`abertura`)return wr(e);if($.atual()===`fim`)return Er(e);let t=_r[e.chave];return n`
    ${Cr(e)}
    ${t.desenhar(e,t=>$.terminar(e,t))}
  `}var Or={titulo(e){return vr(e)?.abertura.titulo},voltarPara(e){return e.args.length===0?`home`:b},conteudo(e){let t=Jt.espera();if(t!==null)return t;$.recomecarAoEntrar(e);let n=vr(e);return n===void 0?Sr():Dr(n)}};export{Or as telaNomeDivino};