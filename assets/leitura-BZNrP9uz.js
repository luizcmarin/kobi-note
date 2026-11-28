import{Mr as e,On as t,_r as n,hr as r,wn as i}from"./index-j-cRtnq5.js";import{a,i as o,n as s,r as c,s as l,t as u}from"./apresentacao-WLG3gnVE.js";function d(e){e?.scrollIntoView({behavior:`smooth`,block:`center`})}function f(e){e.querySelector(`:scope > .rodape-notas[data-montado]`)?.remove();let n=e.querySelectorAll(`.note-nota-ref[data-nota]`);if(n.length===0)return;let r=document.createElement(`div`);r.className=`rodape-notas`,r.dataset.montado=``;let i=document.createElement(`h3`);i.textContent=t.notas.titulo;let a=document.createElement(`ol`);r.append(i,a);for(let[e,r]of n.entries()){let n=r.getAttribute(`data-nota`)??``;r.textContent=String(e+1),r.href=`#`,r.title=n;let i=document.createElement(`li`);i.textContent=n;let o=document.createElement(`a`);o.className=`rodape-notas__voltar`,o.href=`#`,o.textContent=`↩`,o.setAttribute(`aria-label`,t.notas.voltar),o.addEventListener(`click`,e=>{e.preventDefault(),d(r)}),i.append(` `,o),a.append(i),r.addEventListener(`click`,e=>{e.preventDefault(),d(i)})}e.append(r)}var p=class{apresentando=!1;pausada=!1;nivel=2;falando=!1;falaPausada=!1;#e;abrir(){this.apresentando=!0,this.pausada=!1,e();let t=document.querySelector(`.apresentacao__rolagem`);t!==null&&(f(t),this.#e=s(t,()=>({ativo:this.apresentando,pausado:this.pausada,nivel:this.nivel})))}fechar(){this.apresentando=!1,this.pausada=!1,this.#e?.(),this.#e=void 0,this.calar()}ajustar(t){this.nivel=Math.min(3,Math.max(1,this.nivel+t)),e()}alternarPausa(){this.pausada=!this.pausada,e()}calar(){c(),this.falando=!1,this.falaPausada=!1}alternarFala(t){this.falando?this.falaPausada?(a(),this.falaPausada=!1):(o(),this.falaPausada=!0):(u(i(t),()=>{this.falando=!1,this.falaPausada=!1,e()}),this.falando=!0,this.falaPausada=!1),e()}botaoFala(e){if(!l())return r;let i=this.falando?this.falaPausada?`player-play`:`player-pause`:`volume`,a=this.falando?this.falaPausada?t.leitura.retomarLeitura:t.leitura.pausarLeitura:t.leitura.ler;return n`
      <kk-icon-button
        name=${i}
        label=${a}
        @click=${()=>this.alternarFala(e())}
      ></kk-icon-button>
    `}botaoApresentar(){return n`
      <kk-icon-button
        name="presentation"
        label=${t.leitura.apresentar}
        @click=${()=>this.abrir()}
      ></kk-icon-button>
    `}overlay(e,t){return this.apresentando?n`
      <div class="apresentacao">
        <div class="apresentacao__rolagem">${e}</div>
        ${this.controles(t)}
      </div>
    `:r}controles(r){return n`
      <div class="apresentacao__controles">
        <kk-icon-button
          name="minus"
          label=${t.leitura.maisDevagar}
          ?disabled=${this.nivel<=1}
          @click=${()=>this.ajustar(-1)}
        ></kk-icon-button>
        <span class="apresentacao__velocidade">${t.leitura.velocidade(this.nivel)}</span>
        <kk-icon-button
          name="plus"
          label=${t.leitura.maisRapido}
          ?disabled=${this.nivel>=3}
          @click=${()=>this.ajustar(1)}
        ></kk-icon-button>
        <kk-icon-button
          name=${this.pausada?`player-play`:`player-pause`}
          label=${this.pausada?t.leitura.continuar:t.leitura.pausar}
          @click=${()=>this.alternarPausa()}
        ></kk-icon-button>
        ${this.botaoFala(r)}
        <kk-icon-button
          name="x"
          label=${t.acoes.fechar}
          @click=${()=>{this.fechar(),e()}}
        ></kk-icon-button>
      </div>
    `}};export{f as n,p as t};