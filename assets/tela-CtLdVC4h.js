import{t as e}from"./carga-DB7Q1hpK.js";import{Jt as t,Mr as n,On as r,Rr as i,Tt as a,Z as o,_r as s,an as c,hr as l,kt as u,nn as d,rn as f,yn as p}from"./index-j-cRtnq5.js";import{n as m,r as h,t as g}from"./favoritos-e2JSkl8p.js";import{a as _,o as v}from"./catalogo-C5SkjWIx.js";import{t as y}from"./busca-TD-64RuZ.js";import"./dominio-BHLs5-Ji.js";var b=`Quando eu`,x=`note_jeova_favoritos`,S=`heart-handshake`;async function C(){return w(await p(`jeova_entende`).todos())}function w(e){return[...e].sort((e,t)=>E(e.grupo)-E(t.grupo)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var T=Object.keys(_);function E(e){let t=T.indexOf(e===``?v:e);return t===-1?T.length:t}function D(e){return e===``?_.emocoes??e:_[e]??e}function O(e){return`${b} ${e.tema.trim()}`}function k(e){return e===null?[]:a(e.versiculos).map(e=>({referencia:String(e?.referencia??``).trim(),texto:String(e?.texto??``).trim()})).filter(e=>e.referencia!==``&&e.texto!==``)}function A(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function j(e){let t=new Map;for(let n of e){let e=n.grupo===``?v:n.grupo,r=t.get(e);r===void 0?t.set(e,[n]):r.push(n)}return[...t].map(([e,t])=>({grupo:e,rotulo:D(e),temas:t}))}var M=`note_jeova_lidos`;function ee(){return c(M,{})}function N(e,t,n){let r=n?d(e,t,()=>({lidoEm:Date.now()})):Object.fromEntries(Object.entries(e).filter(([e])=>e!==String(t)));return f(M,r),r}function P(e,t){return t?.id!==void 0&&e[String(t.id)]!==void 0}var F=[],I=new Set,L={},R=``,z=new y(`not_jeova_entende`),B=new e(`jeova`,async()=>{F=await C(),I=h(x),L=ee()});function V(e){return F.find(t=>t.id===e)}function H(e){return m(`curado`,e.id)}function U(e){return I.has(H(e))}function W(e){I=g(x,I,H(e)),n()}function G(e,t){e.id!==void 0&&(L=N(L,e.id,t),n())}function K(e){return e.icone===``?S:e.icone}function q(e){let t=U(e);return s`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>i(`jeova/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${K(e)}></kk-icon>
          <span class="cartao__titulo">…${e.tema}</span>
        </span>
      </button>

      <div class="jeova__marcas">
        ${P(L,e)?s`<kk-icon
                class="jeova__marca"
                name="check"
                title=${r.jeova.lido}
              ></kk-icon>`:l}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?r.jeova.desfavoritar:r.jeova.favoritar}
          @click=${()=>W(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function J(e,t,n,r=!1){return s`
    <kk-details class="jeova__secao" name="jeova-grupos" ?open=${n}>
      <span
        slot="summary"
        class="jeova__grupo ${r?`jeova__grupo--favoritos`:``}"
      >${e}</span>
      <div class="cartoes cartoes--duas">${t.map(q)}</div>
    </kk-details>
  `}function Y(){return s`
    <div class="jeova__capa">
      <img class="jeova__mascote" src=${t()} alt="" width="80" height="96" />
      <p class="jeova__subtitulo">${r.jeova.subtitulo}</p>
    </div>
  `}function X(){if(F.length===0)return s`
      <div class="jeova">
        ${Y()}
        <p class="vazio">${B.emAndamento?r.app.carregando:r.jeova.vazio}</p>
      </div>
    `;let e=A(F,z.achados),t=R.trim()===``,i=j(e),a=t?F.filter(U):[];return s`
    <div class="jeova">
      ${Y()}

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${r.jeova.buscar}
          .value=${R}
          @kk-input=${e=>{R=e.target.value,z.buscar(R),n()}}
        ></kk-input>
      </div>

      ${e.length===0?s`<p class="vazio">${r.jeova.semResultado}</p>`:s`
            <p class="jeova__quando" lang="pt-BR">${b}…</p>
            <kk-accordion class="jeova__grupos">
              ${a.length===0?l:J(r.jeova.favoritos,a,!0,!0)}
              ${i.map((e,t)=>J(e.rotulo,e.temas,a.length===0&&t===0))}
            </kk-accordion>
          `}
    </div>
  `}function Z(e,t,n){return u(n)?l:s`
    <article class="jeova__bloco jeova__bloco--${e}">
      <h2 class="jeova__secao-titulo">${t}</h2>
      <div class="prosa">${o(n)}</div>
    </article>
  `}function Q(e){let t=k(e);return t.length===0?l:s`
    <article class="jeova__bloco jeova__bloco--versiculos">
      <h2 class="jeova__secao-titulo">${r.jeova.versiculos}</h2>
      ${t.map(e=>s`
          <blockquote class="jeova__versiculo" lang="pt-BR">
            <p>${e.texto}</p>
            <cite>${e.referencia}</cite>
          </blockquote>
        `)}
    </article>
  `}function te(e){let t=e.personagem_id===null||e.personagem_id===void 0;return u(e.exemplo)&&t?l:s`
    <article class="jeova__bloco jeova__bloco--exemplo">
      <h2 class="jeova__secao-titulo">${r.jeova.exemplo}</h2>
      ${u(e.exemplo)?l:s`<div class="prosa">${o(e.exemplo)}</div>`}
      ${t?l:s`
            <kk-button
              class="jeova__cartao"
              outline
              @click=${()=>i(`personagens/${e.personagem_id}`)}
            >
              <kk-icon slot="prefix" name="user-star"></kk-icon>${r.jeova.verCartao}
            </kk-button>
          `}
    </article>
  `}function ne(e){let t=P(L,e);return s`
    <div class="jeova__fim">
      ${t?s`
            <p class="jeova__lido"><kk-icon name="check"></kk-icon>${r.jeova.lido}</p>
            <kk-button variant="text" size="small" @click=${()=>G(e,!1)}>
              ${r.jeova.desmarcar}
            </kk-button>
          `:s`
            <kk-button variant="primary" @click=${()=>G(e,!0)}>
              <kk-icon slot="prefix" name="check"></kk-icon>${r.jeova.li}
            </kk-button>
          `}

      <div class="jeova__saidas">
        <kk-button @click=${()=>i(`jeova`)}>${r.jeova.outros}</kk-button>
        <kk-button @click=${()=>i(`home`)}>${r.jeova.inicio}</kk-button>
      </div>
    </div>
  `}function re(e){return s`
    <div class="jeova jeova--tema">
      <p class="jeova__grupo-aberto">${D(e.grupo)}</p>

      ${u(e.acolhida)?l:s`<div class="prosa jeova__acolhida">${o(e.acolhida)}</div>`}
      ${Q(e)}
      ${te(e)}
      ${Z(`passos`,r.jeova.passos,e.passos)}
      ${Z(`oracao`,r.jeova.oracao,e.oracao)}
      ${Z(`ajuda`,r.jeova.ajuda,e.ajuda)}

      ${e.link_jw===``?l:s`
            <p class="jeova__fonte">
              <kk-icon name="book"></kk-icon>
              <a href=${e.link_jw} target="_blank" rel="noopener">${r.jeova.lerMais}</a>
            </p>
          `}

      ${ne(e)}
    </div>
  `}function $(e){let t=Number(e.args[0]);return Number.isFinite(t)?V(t):void 0}var ie={titulo(e){let t=$(e);return t===void 0?void 0:O(t)},voltarPara(e){return $(e)===void 0?`home`:`jeova`},acoes(e){let t=$(e);if(t===void 0)return;let n=U(t);return s`
      <kk-icon-button
        name="star"
        variant=${n?`filled`:`outline`}
        label=${n?r.jeova.desfavoritar:r.jeova.favoritar}
        @click=${()=>W(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=B.falhou();if(t!==null)return t;let n=$(e);return n===void 0?X():re(n)}};export{ie as telaJeova};