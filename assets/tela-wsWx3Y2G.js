import{t as e}from"./carga-w_HCzOtO.js";import{D as t,Dr as n,Gr as r,Gt as i,Hr as a,Jt as o,Kt as s,Lt as c,Pn as ee,Tr as l,Un as u,mt as d,vt as f}from"./index-BA1CMnt4.js";import{n as p,r as m,t as h}from"./favoritos-CKlSgQl2.js";import{a as g,o as _}from"./catalogo-C5SkjWIx.js";import{t as v}from"./busca-BwawO00k.js";import"./dominio-Xh2X_HB6.js";var y=`Quando eu`,b=`note_jeova_favoritos`,x=`heart-handshake`;async function S(){return C(await ee(`jeova_entende`).todos())}function C(e){return[...e].sort((e,t)=>T(e.grupo)-T(t.grupo)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var w=Object.keys(g);function T(e){let t=w.indexOf(e===``?_:e);return t===-1?w.length:t}function E(e){return e===``?g.emocoes??e:g[e]??e}function D(e){return`${y} ${e.tema.trim()}`}function O(e){return e===null?[]:d(e.versiculos).map(e=>({referencia:String(e?.referencia??``).trim(),texto:String(e?.texto??``).trim()})).filter(e=>e.referencia!==``&&e.texto!==``)}function k(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function A(e){let t=new Map;for(let n of e){let e=n.grupo===``?_:n.grupo,r=t.get(e);r===void 0?t.set(e,[n]):r.push(n)}return[...t].map(([e,t])=>({grupo:e,rotulo:E(e),temas:t}))}var j=`note_jeova_lidos`;function M(){return o(j,{})}function N(e,t,n){let r=n?i(e,t,()=>({lidoEm:Date.now()})):Object.fromEntries(Object.entries(e).filter(([e])=>e!==String(t)));return s(j,r),r}function P(e,t){return t?.id!==void 0&&e[String(t.id)]!==void 0}var F=[],I=new Set,L={},R=``,z=new v(`not_jeova_entende`),B=new e(`jeova`,async()=>{F=await S(),I=m(b),L=M()});function V(e){return F.find(t=>t.id===e)}function H(e){return p(`curado`,e.id)}function U(e){return I.has(H(e))}function W(e){I=h(b,I,H(e)),a()}function G(e,t){e.id!==void 0&&(L=N(L,e.id,t),a())}function K(e){return e.icone===``?x:e.icone}function q(e){let t=U(e);return n`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>r(`jeova/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${K(e)}></kk-icon>
          <span class="cartao__titulo">…${e.tema}</span>
        </span>
      </button>

      <div class="jeova__marcas">
        ${P(L,e)?n`<kk-icon
                class="jeova__marca"
                name="check"
                title=${u.jeova.lido}
              ></kk-icon>`:l}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?u.jeova.desfavoritar:u.jeova.favoritar}
          @click=${()=>W(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function J(e,t,r,i=!1){return n`
    <kk-details class="jeova__secao" name="jeova-grupos" ?open=${r}>
      <span
        slot="summary"
        class="jeova__grupo ${i?`jeova__grupo--favoritos`:``}"
      >${e}</span>
      <div class="cartoes cartoes--duas">${t.map(q)}</div>
    </kk-details>
  `}function Y(){return n`
    <div class="jeova__capa">
      <img class="jeova__mascote" src=${c()} alt="" width="80" height="96" />
      <p class="jeova__subtitulo">${u.jeova.subtitulo}</p>
    </div>
  `}function X(){if(F.length===0)return n`
      <div class="jeova">
        ${Y()}
        <kk-empty-state>${B.emAndamento?u.app.carregando:u.jeova.vazio}</kk-empty-state>
      </div>
    `;let e=k(F,z.achados),t=R.trim()===``,r=A(e),i=t?F.filter(U):[];return n`
    <div class="jeova">
      ${Y()}

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${u.jeova.buscar}
          .value=${R}
          @kk-input=${e=>{R=e.target.value,z.buscar(R),a()}}
        ></kk-input>
      </div>

      ${e.length===0?n`<kk-empty-state>${u.jeova.semResultado}</kk-empty-state>`:n`
            <p class="jeova__quando" lang="pt-BR">${y}…</p>
            <kk-accordion class="jeova__grupos">
              ${i.length===0?l:J(u.jeova.favoritos,i,!0,!0)}
              ${r.map((e,t)=>J(e.rotulo,e.temas,i.length===0&&t===0))}
            </kk-accordion>
          `}
    </div>
  `}function Z(e,r,i){return f(i)?l:n`
    <article class="jeova__bloco jeova__bloco--${e}">
      <h2 class="jeova__secao-titulo">${r}</h2>
      <div class="kk-prosa">${t(i)}</div>
    </article>
  `}function Q(e){let t=O(e);return t.length===0?l:n`
    <article class="jeova__bloco jeova__bloco--versiculos">
      <h2 class="jeova__secao-titulo">${u.jeova.versiculos}</h2>
      ${t.map(e=>n`
          <blockquote class="jeova__versiculo" lang="pt-BR">
            <p>${e.texto}</p>
            <cite>${e.referencia}</cite>
          </blockquote>
        `)}
    </article>
  `}function te(e){let i=e.personagem_id===null||e.personagem_id===void 0;return f(e.exemplo)&&i?l:n`
    <article class="jeova__bloco jeova__bloco--exemplo">
      <h2 class="jeova__secao-titulo">${u.jeova.exemplo}</h2>
      ${f(e.exemplo)?l:n`<div class="kk-prosa">${t(e.exemplo)}</div>`}
      ${i?l:n`
            <kk-button
              class="jeova__cartao"
              outline
              @click=${()=>r(`personagens/${e.personagem_id}`)}
            >
              <kk-icon slot="prefix" name="user-star"></kk-icon>${u.jeova.verCartao}
            </kk-button>
          `}
    </article>
  `}function ne(e){let t=P(L,e);return n`
    <div class="jeova__fim">
      ${t?n`
            <p class="jeova__lido"><kk-icon name="check"></kk-icon>${u.jeova.lido}</p>
            <kk-button variant="text" size="small" @click=${()=>G(e,!1)}>
              ${u.jeova.desmarcar}
            </kk-button>
          `:n`
            <kk-button variant="primary" @click=${()=>G(e,!0)}>
              <kk-icon slot="prefix" name="check"></kk-icon>${u.jeova.li}
            </kk-button>
          `}

      <div class="jeova__saidas">
        <kk-button @click=${()=>r(`jeova`)}>${u.jeova.outros}</kk-button>
        <kk-button @click=${()=>r(`home`)}>${u.jeova.inicio}</kk-button>
      </div>
    </div>
  `}function re(e){return n`
    <div class="jeova jeova--tema">
      <p class="jeova__grupo-aberto">${E(e.grupo)}</p>

      ${f(e.acolhida)?l:n`<div class="kk-prosa jeova__acolhida">${t(e.acolhida)}</div>`}
      ${Q(e)}
      ${te(e)}
      ${Z(`passos`,u.jeova.passos,e.passos)}
      ${Z(`oracao`,u.jeova.oracao,e.oracao)}
      ${Z(`ajuda`,u.jeova.ajuda,e.ajuda)}

      ${e.link_jw===``?l:n`
            <p class="jeova__fonte">
              <kk-icon name="book"></kk-icon>
              <a href=${e.link_jw} target="_blank" rel="noopener">${u.jeova.lerMais}</a>
            </p>
          `}

      ${ne(e)}
    </div>
  `}function $(e){let t=Number(e.args[0]);return Number.isFinite(t)?V(t):void 0}var ie={titulo(e){let t=$(e);return t===void 0?void 0:D(t)},voltarPara(e){return $(e)===void 0?`home`:`jeova`},acoes(e){let t=$(e);if(t===void 0)return;let r=U(t);return n`
      <kk-icon-button
        name="star"
        variant=${r?`filled`:`outline`}
        label=${r?u.jeova.desfavoritar:u.jeova.favoritar}
        @click=${()=>W(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=B.falhou();if(t!==null)return t;let n=$(e);return n===void 0?X():re(n)}};export{ie as telaJeova};