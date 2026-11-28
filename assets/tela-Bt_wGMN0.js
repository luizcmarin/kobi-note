import{t as e}from"./carga-DB7Q1hpK.js";import{Mr as t,On as n,Pt as r,Rr as i,Tt as a,Z as o,_r as s,an as c,hr as l,nn as u,rn as d,yn as f}from"./index-j-cRtnq5.js";import{n as ee,r as te,t as ne}from"./favoritos-e2JSkl8p.js";import{r as p}from"./catalogo-C5SkjWIx.js";import{t as m}from"./busca-TD-64RuZ.js";import{t as h}from"./rascunho-X8xoVXxp.js";import"./dominio-BHLs5-Ji.js";var g=`note_faq_favoritos`,re=`message-question`;async function ie(){return(await f(`faq`).todos()).sort((e,t)=>v(e.categoria)-v(t.categoria)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var _=Object.keys(p);function v(e){let t=_.indexOf(e);return t===-1?_.length:t}function y(e){return e===``?p.crencas??e:p[e]??e}function b(e){return e===null?[]:a(e.lentes)}function x(e){return e===null?[]:a(e.exemplos)}function S(e,t){return e===null||t===null||t===``?!1:t===e.correta&&b(e).some(e=>e.id===t)}function C(e){return e!==null&&b(e).some(t=>t.id===e.correta)}function w(e,t){return(b(e).find(e=>e.id===t)?.resposta??``).trim()}var T={busca:``};function E(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function D(e,t){let n=new Map;for(let t of e){let e=n.get(t.categoria);e===void 0?n.set(t.categoria,[t]):e.push(t)}return[...n].map(([e,n])=>({categoria:e,rotulo:y(e),perguntas:n,concluida:n.every(t)}))}var O=`note_faq_progresso`;function k(){return{respondidos:{}}}function ae(){return c(O,k())}function oe(e){d(O,e)}function se(e,t){let n={...e,respondidos:u(e.respondidos,t,e=>({tentativas:(e?.tentativas??0)+1,respondidoEm:Date.now()}))};return oe(n),n}function A(e,t){return t?.id!==void 0&&e.respondidos[String(t.id)]!==void 0}function ce(e,t){return t.filter(t=>A(e,t)).length}function le(e){return`faq:${e}`}function ue(){return r(`faq`)}function de(e,t,n){return n?.id!==void 0&&A(e,n)&&(t.get(n.id)??``).trim()!==``}function fe(e,t){return t?.id!==void 0&&(e.get(t.id)??``).trim()!==``}var j=[],M=new Map,N=new Set,P=k(),F=T,I=new m(`not_faq`),L=-1,R=null,z=!1,B=!1,V=``,H=``,U=h({origem:`faq`,idDe:e=>e.id,chaveDe:e=>le(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${n.faq.titulo} — ${e.titulo}`,lembrete:()=>M}),W=new e(`faq`,async()=>{[j,M]=await Promise.all([ie(),ue()]),N=te(g),P=ae()});function pe(e){return j.find(t=>t.id===e)}function me(e){L!==e.id&&(L=e.id??-1,R=null,z=!1,B=!1,V=``,H=``,U.abrir(e.id===void 0?``:M.get(e.id)??``))}function he(e){z||R===null||(S(e,R)?(z=!0,H=`ok`,V=w(e,R)||n.faq.acerto,G(e)):(H=`erro`,V=w(e,R)||n.faq.erro),t())}function G(e){B||e.id===void 0||(P=se(P,e.id),B=!0)}function K(e){return ee(`curado`,e.id)}function q(e){return N.has(K(e))}function J(e){N=ne(g,N,K(e)),t()}function ge(e){return e.icone===``?re:e.icone}function _e(e){return de(P,M,e)}function ve(e){let t=q(e);return s`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>i(`faq/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${ge(e)}></kk-icon>
          <span class="cartao__titulo">${e.titulo}</span>
        </span>
      </button>

      <div class="faq__marcas">
        ${A(P,e)?s`<kk-icon
                class="faq__marca faq__marca--respondida"
                name="check"
                title=${n.faq.respondida}
              ></kk-icon>`:l}
        ${fe(M,e)?s`<kk-icon
                class="faq__marca"
                name="notes"
                title=${n.faq.seloPalavras}
              ></kk-icon>`:l}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?n.faq.desfavoritar:n.faq.favoritar}
          @click=${()=>J(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function Y(e,t,r,i,a=!1){return s`
    <kk-details class="faq__secao" name="faq-categorias" ?open=${r}>
      <span
        slot="summary"
        class="faq__categoria ${a?`faq__categoria--favoritos`:``} ${i?`faq__categoria--respondida`:``}"
      >
        ${e}
        ${i?s`<kk-icon name="check" title=${n.faq.categoriaConcluida}></kk-icon>`:l}
      </span>
      <div class="cartoes cartoes--duas">${t.map(ve)}</div>
    </kk-details>
  `}function ye(e){return Math.max(e.findIndex(e=>!e.concluida),0)}function X(){if(j.length===0)return s`<p class="vazio">${W.emAndamento?n.app.carregando:n.faq.vazio}</p>`;let e=E(j,I.achados),r=F.busca.trim()===``,i=e=>A(P,e),a=D(e,i),o=ce(P,j),c=Math.round(o/j.length*100),u=r?j.filter(q):[],d=ye(a);return s`
    <div class="faq">
      <p class="faq__subtitulo">${n.faq.subtitulo}</p>

      <div class="faq__progresso" title=${n.faq.progresso}>
        <kk-progress-bar value=${c}></kk-progress-bar>
        <span class="faq__contagem">${o}/${j.length}</span>
      </div>

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${n.faq.buscar}
          .value=${F.busca}
          @kk-input=${e=>{F={...F,busca:e.target.value},I.buscar(F.busca),t()}}
        ></kk-input>
      </div>

      ${e.length===0?s`<p class="vazio">${n.faq.semResultado}</p>`:s`
            <kk-accordion class="faq__categorias">
              ${u.length===0?l:Y(n.faq.favoritos,u,!0,u.every(i),!0)}
              ${a.map((e,t)=>Y(e.rotulo,e.perguntas,u.length===0&&t===d,e.concluida))}
            </kk-accordion>
          `}
    </div>
  `}function be(e){return s`
    <div class="faq">
      <p class="faq__categoria-aberta">${y(e.categoria)}</p>

      <article class="faq__bloco">
        <h2 class="faq__secao-titulo">${n.faq.cenario}</h2>
        <div class="prosa">${o(e.cenario)}</div>
      </article>

      <article class="faq__bloco faq__bloco--impulso">
        <h2 class="faq__secao-titulo">${n.faq.impulso}</h2>
        <div class="prosa">${o(e.impulso)}</div>
      </article>

      <p class="faq__dica">${n.faq.preparoDica}</p>

      <kk-button variant="primary" @click=${()=>i(`faq/${e.id}/lente`)}>
        ${n.faq.comecar}
      </kk-button>
    </div>
  `}function xe(e){let n=b(e);return s`
    <div class="faq__lentes">
      ${n.map(e=>s`
          <button
            class="faq__lente ${R===e.id?`faq__lente--ativa`:``}"
            ?disabled=${z}
            @click=${()=>{R=e.id,V=``,H=``,t()}}
          >
            <strong>${e.rotulo}</strong>
            ${e.nota===void 0||e.nota===``?l:s`<small>${e.nota}</small>`}
          </button>
        `)}
    </div>
  `}function Se(e){return me(e),C(e)?s`
    <div class="faq">
      <article class="faq__bloco faq__bloco--impulso">
        <h2 class="faq__secao-titulo">${n.faq.impulso}</h2>
        <div class="prosa">${o(e.impulso)}</div>
        <p class="faq__enunciado">${n.faq.enunciado}</p>

        ${xe(e)}

        ${V===``?l:s`<p class="faq__feedback faq__feedback--${H}">${V}</p>`}

        ${z?l:s`
              <kk-button
                variant="primary"
                ?disabled=${R===null}
                @click=${()=>he(e)}
              >${n.faq.conferir}</kk-button>
            `}
      </article>

      ${z?Z(e):l}
    </div>
  `:(B||G(e),s`<div class="faq">${Z(e)}</div>`)}function Ce(e){let t=x(e);return t.length===0?l:s`
    <article class="faq__bloco">
      <h2 class="faq__secao-titulo">${n.faq.exemplos}</h2>
      <ul class="faq__exemplos">
        ${t.map(e=>s`
            <li>
              <strong>${e.nome}</strong>
              ${e.nota===void 0||e.nota===``?l:s`<span>${e.nota}</span>`}
            </li>
          `)}
      </ul>
    </article>
  `}function Z(e){return s`
    <div class="faq__final">
      ${_e(e)?s`<p class="faq__selo-feito"><kk-icon name="notes"></kk-icon>${n.faq.seloFeito}</p>`:l}

      <article class="faq__bloco faq__bloco--sucesso">
        <h2 class="faq__secao-titulo">${n.faq.aResposta}</h2>
        <div class="prosa">${o(e.resposta)}</div>
        ${e.referencia===``?l:s`<p class="faq__base"><kk-icon name="book"></kk-icon>${e.referencia}</p>`}
        ${e.link_jw===``?l:s`
              <p class="faq__fonte">
                <a href=${e.link_jw} target="_blank" rel="noopener">${n.faq.lerArtigo}</a>
              </p>
            `}
      </article>

      ${Ce(e)}

      ${U.campo({item:e,id:`faq-preparo`,rotulo:n.faq.paraPreparar,placeholder:n.faq.respostaPlaceholder,apoio:e.preparo===``?l:s`<p class="rascunho__apoio">${e.preparo}</p>`})}

      <div class="faq__saidas">
        <kk-button variant="primary" @click=${()=>i(`faq`)}>${n.faq.outras}</kk-button>
        <kk-button @click=${()=>i(`home`)}>${n.faq.inicio}</kk-button>
      </div>
    </div>
  `}function Q(e){let t=Number(e.args[0]);return Number.isFinite(t)?pe(t):void 0}function $(e){return e.args[1]===`lente`}var we={titulo(e){return Q(e)?.titulo},voltarPara(e){let t=Q(e);return t===void 0?`home`:$(e)?`faq/${t.id}`:`faq`},acoes(e){let t=Q(e);if(t===void 0)return;let r=q(t);return s`
      <kk-icon-button
        name="star"
        variant=${r?`filled`:`outline`}
        label=${r?n.faq.desfavoritar:n.faq.favoritar}
        @click=${()=>J(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=W.falhou();if(t!==null)return t;let n=Q(e);return n===void 0?(L=-1,X()):$(e)?Se(n):(L=-1,be(n))}};export{we as telaFaq};