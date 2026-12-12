import{a as e,i as t,n,o as r,r as i,t as a}from"./chunk.RYOSMQ77-BVH5zUZC.js";import{Hr as o,Qr as s,Un as c,cn as l,ei as u}from"./index-BA1CMnt4.js";var d=class{apresentando=!1;pausada=!1;nivel=2;falando=!1;falaPausada=!1;#e;#t;constructor(e){this.#t=e}abrir(){this.apresentando=!0,this.pausada=!1,o();let e=document.querySelector(`.apresentacao__rolagem`);e!==null&&(this.#t.aoAbrir?.(e),this.#e=t(e,()=>({ativo:this.apresentando,pausado:this.pausada,nivel:this.nivel})))}fechar(){this.apresentando=!1,this.pausada=!1,this.#e?.(),this.#e=void 0,this.calar()}ajustar(e){this.nivel=Math.min(3,Math.max(1,this.nivel+e)),o()}alternarPausa(){this.pausada=!this.pausada,o()}calar(){e(),this.falando=!1,this.falaPausada=!1}alternarFala(e){this.falando?this.falaPausada?(i(),this.falaPausada=!1):(a(),this.falaPausada=!0):(n(l(e),()=>{this.falando=!1,this.falaPausada=!1,o()},this.#t.idioma?.()),this.falando=!0,this.falaPausada=!1),o()}botaoFala(e){if(!r())return u;let t=this.falando?this.falaPausada?`player-play`:`player-pause`:`volume`,n=this.falando?this.falaPausada?this.#t.frases().retomarLeitura:this.#t.frases().pausarLeitura:this.#t.frases().ler;return s`
      <kk-icon-button
        name=${t}
        label=${n}
        @click=${()=>this.alternarFala(e())}
      ></kk-icon-button>
    `}botaoApresentar(){return s`
      <kk-icon-button
        name="presentation"
        label=${this.#t.frases().apresentar}
        @click=${()=>this.abrir()}
      ></kk-icon-button>
    `}overlay(e,t){return this.apresentando?s`
      <div class="apresentacao">
        <div class="apresentacao__rolagem">${e}</div>
        ${this.controles(t)}
      </div>
    `:u}controles(e){return s`
      <div class="apresentacao__controles">
        <kk-icon-button
          name="minus"
          label=${this.#t.frases().maisDevagar}
          ?disabled=${this.nivel<=1}
          @click=${()=>this.ajustar(-1)}
        ></kk-icon-button>
        <span class="apresentacao__velocidade">${this.#t.frases().velocidade(this.nivel)}</span>
        <kk-icon-button
          name="plus"
          label=${this.#t.frases().maisRapido}
          ?disabled=${this.nivel>=3}
          @click=${()=>this.ajustar(1)}
        ></kk-icon-button>
        <kk-icon-button
          name=${this.pausada?`player-play`:`player-pause`}
          label=${this.pausada?this.#t.frases().continuar:this.#t.frases().pausar}
          @click=${()=>this.alternarPausa()}
        ></kk-icon-button>
        ${this.botaoFala(e)}
        <kk-icon-button
          name="x"
          label=${this.#t.frases().fechar}
          @click=${()=>{this.fechar(),o()}}
        ></kk-icon-button>
      </div>
    `}};function f(e){e?.scrollIntoView({behavior:`smooth`,block:`center`})}function p(e){e.querySelector(`:scope > .rodape-notas[data-montado]`)?.remove();let t=e.querySelectorAll(`.note-nota-ref[data-nota]`);if(t.length===0)return;let n=document.createElement(`div`);n.className=`rodape-notas`,n.dataset.montado=``;let r=document.createElement(`h3`);r.textContent=c.notas.titulo;let i=document.createElement(`ol`);n.append(r,i);for(let[e,n]of t.entries()){let t=n.getAttribute(`data-nota`)??``;n.textContent=String(e+1),n.href=`#`,n.title=t;let r=document.createElement(`li`);r.textContent=t;let a=document.createElement(`a`);a.className=`rodape-notas__voltar`,a.href=`#`,a.textContent=`↩`,a.setAttribute(`aria-label`,c.notas.voltar),a.addEventListener(`click`,e=>{e.preventDefault(),f(n)}),r.append(` `,a),i.append(r),n.addEventListener(`click`,e=>{e.preventDefault(),f(r)})}e.append(n)}var m=class extends d{constructor(){super({frases:()=>({...c.leitura,fechar:c.acoes.fechar}),aoAbrir:p})}};export{p as n,m as t};