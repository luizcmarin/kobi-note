import{t as e}from"./carga-w_HCzOtO.js";import{Ct as t,D as n,Dr as r,Gr as i,Gt as a,Hr as o,Jt as s,Kt as c,Pn as l,Tr as u,Un as d}from"./index-BA1CMnt4.js";import{n as f,r as ee,t as p}from"./favoritos-CKlSgQl2.js";import{r as m}from"./catalogo-C5SkjWIx.js";import{t as h}from"./busca-BwawO00k.js";import{t as g}from"./lentes-Bd7GJU5V.js";import{t as _}from"./rascunho--xyqgkAQ.js";import"./dominio-Xh2X_HB6.js";var v=`note_faq_favoritos`,y=`message-question`;async function b(){return(await l(`faq`).todos()).sort((e,t)=>S(e.categoria)-S(t.categoria)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var x=Object.keys(m);function S(e){let t=x.indexOf(e);return t===-1?x.length:t}function C(e){return e===``?m.crencas??e:m[e]??e}var w={busca:``};function T(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function E(e,t){let n=new Map;for(let t of e){let e=n.get(t.categoria);e===void 0?n.set(t.categoria,[t]):e.push(t)}return[...n].map(([e,n])=>({categoria:e,rotulo:C(e),perguntas:n,concluida:n.every(t)}))}var D=`note_faq_progresso`;function O(){return{respondidos:{}}}function k(){return s(D,O())}function A(e){c(D,e)}function te(e,t){let n={...e,respondidos:a(e.respondidos,t,e=>({tentativas:(e?.tentativas??0)+1,respondidoEm:Date.now()}))};return A(n),n}function j(e,t){return t?.id!==void 0&&e.respondidos[String(t.id)]!==void 0}function ne(e,t){return t.filter(t=>j(e,t)).length}function re(e){return`faq:${e}`}function M(){return t(`faq`)}function N(e,t,n){return n?.id!==void 0&&j(e,n)&&(t.get(n.id)??``).trim()!==``}function P(e,t){return t?.id!==void 0&&(e.get(t.id)??``).trim()!==``}var F=[],I=new Map,L=new Set,R=O(),z=w,B=new h(`not_faq`),V=_({origem:`faq`,idDe:e=>e.id,chaveDe:e=>re(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${d.faq.titulo} — ${e.titulo}`,lembrete:()=>I}),H=new e(`faq`,async()=>{[F,I]=await Promise.all([b(),M()]),L=ee(v),R=k()});function U(e){return F.find(t=>t.id===e)}var W=g({aoAbrir:e=>V.abrir(I.get(e.id??0)??``),registrar:e=>{R=te(R,e)},revelacao:Z,frases:()=>d.faq,classes:{raiz:`faq`,enunciado:`faq__bloco faq__bloco--impulso`,lentes:`faq__lentes`,lente:`faq__lente`,ativa:`faq__lente--ativa`,acerto:`faq__feedback faq__feedback--ok`,erro:`faq__feedback faq__feedback--erro`,bloco:`faq__bloco`,secao:`faq__secao-titulo`,exemplos:`faq__exemplos`}});function G(e){return f(`curado`,e.id)}function K(e){return L.has(G(e))}function q(e){L=p(v,L,G(e)),o()}function J(e){return e.icone===``?y:e.icone}function Y(e){return N(R,I,e)}function ie(e){let t=K(e);return r`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>i(`faq/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${J(e)}></kk-icon>
          <span class="cartao__titulo">${e.titulo}</span>
        </span>
      </button>

      <div class="faq__marcas">
        ${j(R,e)?r`<kk-icon
                class="faq__marca faq__marca--respondida"
                name="check"
                title=${d.faq.respondida}
              ></kk-icon>`:u}
        ${P(I,e)?r`<kk-icon
                class="faq__marca"
                name="notes"
                title=${d.faq.seloPalavras}
              ></kk-icon>`:u}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?d.faq.desfavoritar:d.faq.favoritar}
          @click=${()=>q(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function X(e,t,n,i,a=!1){return r`
    <kk-details class="faq__secao" name="faq-categorias" ?open=${n}>
      <span
        slot="summary"
        class="faq__categoria ${a?`faq__categoria--favoritos`:``} ${i?`faq__categoria--respondida`:``}"
      >
        ${e}
        ${i?r`<kk-icon name="check" title=${d.faq.categoriaConcluida}></kk-icon>`:u}
      </span>
      <div class="cartoes cartoes--duas">${t.map(ie)}</div>
    </kk-details>
  `}function ae(e){return Math.max(e.findIndex(e=>!e.concluida),0)}function oe(){if(F.length===0)return r`<kk-empty-state>${H.emAndamento?d.app.carregando:d.faq.vazio}</kk-empty-state>`;let e=T(F,B.achados),t=z.busca.trim()===``,n=e=>j(R,e),i=E(e,n),a=ne(R,F),s=Math.round(a/F.length*100),c=t?F.filter(K):[],l=ae(i);return r`
    <div class="faq">
      <p class="faq__subtitulo">${d.faq.subtitulo}</p>

      <div class="faq__progresso" title=${d.faq.progresso}>
        <kk-progress-bar value=${s}></kk-progress-bar>
        <span class="faq__contagem">${a}/${F.length}</span>
      </div>

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${d.faq.buscar}
          .value=${z.busca}
          @kk-input=${e=>{z={...z,busca:e.target.value},B.buscar(z.busca),o()}}
        ></kk-input>
      </div>

      ${e.length===0?r`<kk-empty-state>${d.faq.semResultado}</kk-empty-state>`:r`
            <kk-accordion class="faq__categorias">
              ${c.length===0?u:X(d.faq.favoritos,c,!0,c.every(n),!0)}
              ${i.map((e,t)=>X(e.rotulo,e.perguntas,c.length===0&&t===l,e.concluida))}
            </kk-accordion>
          `}
    </div>
  `}function se(e){return r`
    <div class="faq">
      <p class="faq__categoria-aberta">${C(e.categoria)}</p>

      <article class="faq__bloco">
        <h2 class="faq__secao-titulo">${d.faq.cenario}</h2>
        <div class="kk-prosa">${n(e.cenario)}</div>
      </article>

      <article class="faq__bloco faq__bloco--impulso">
        <h2 class="faq__secao-titulo">${d.faq.impulso}</h2>
        <div class="kk-prosa">${n(e.impulso)}</div>
      </article>

      <p class="faq__dica">${d.faq.preparoDica}</p>

      <kk-button variant="primary" @click=${()=>i(`faq/${e.id}/lente`)}>
        ${d.faq.comecar}
      </kk-button>
    </div>
  `}function ce(e){return W.tela(e,r`
      <h2 class="faq__secao-titulo">${d.faq.impulso}</h2>
      <div class="kk-prosa">${n(e.impulso)}</div>
      <p class="faq__enunciado">${d.faq.enunciado}</p>
    `)}function Z(e){return r`
    <div class="faq__final">
      ${Y(e)?r`<p class="faq__selo-feito"><kk-icon name="notes"></kk-icon>${d.faq.seloFeito}</p>`:u}

      <article class="faq__bloco faq__bloco--sucesso">
        <h2 class="faq__secao-titulo">${d.faq.aResposta}</h2>
        <div class="kk-prosa">${n(e.resposta)}</div>
        ${e.referencia===``?u:r`<p class="faq__base"><kk-icon name="book"></kk-icon>${e.referencia}</p>`}
        ${e.link_jw===``?u:r`
              <p class="faq__fonte">
                <a href=${e.link_jw} target="_blank" rel="noopener">${d.faq.lerArtigo}</a>
              </p>
            `}
      </article>

      ${W.exemplos(e)}

      ${V.campo({item:e,id:`faq-preparo`,rotulo:d.faq.paraPreparar,placeholder:d.faq.respostaPlaceholder,apoio:e.preparo===``?u:r`<p class="rascunho__apoio">${e.preparo}</p>`})}

      <div class="faq__saidas">
        <kk-button variant="primary" @click=${()=>i(`faq`)}>${d.faq.outras}</kk-button>
        <kk-button @click=${()=>i(`home`)}>${d.faq.inicio}</kk-button>
      </div>
    </div>
  `}function Q(e){let t=Number(e.args[0]);return Number.isFinite(t)?U(t):void 0}function $(e){return e.args[1]===`lente`}var le={titulo(e){return Q(e)?.titulo},voltarPara(e){let t=Q(e);return t===void 0?`home`:$(e)?`faq/${t.id}`:`faq`},acoes(e){let t=Q(e);if(t===void 0)return;let n=K(t);return r`
      <kk-icon-button
        name="star"
        variant=${n?`filled`:`outline`}
        label=${n?d.faq.desfavoritar:d.faq.favoritar}
        @click=${()=>q(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=H.falhou();if(t!==null)return t;let n=Q(e);return n===void 0?(W.largar(),oe()):$(e)?ce(n):(W.largar(),se(n))}};export{le as telaFaq};