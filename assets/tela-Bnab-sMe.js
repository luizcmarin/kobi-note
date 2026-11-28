import{t as e}from"./carga-DB7Q1hpK.js";import{Mr as t,On as n,Pt as r,Rr as i,Tt as a,Z as o,_r as s,an as c,hr as l,nn as u,rn as d,yn as f}from"./index-j-cRtnq5.js";import{n as ee,r as p,t as m}from"./favoritos-e2JSkl8p.js";import{t as h}from"./catalogo-C5SkjWIx.js";import{t as g}from"./busca-TD-64RuZ.js";import{t as _}from"./rascunho-X8xoVXxp.js";import"./dominio-BHLs5-Ji.js";var v=`note_principios_favoritos`,y=`scale`;async function b(){return(await f(`principios`).todos()).sort((e,t)=>S(e.area)-S(t.area)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var x=Object.keys(h);function S(e){let t=x.indexOf(e);return t===-1?x.length:t}function C(e){return e===``?h.coracao??e:h[e]??e}function w(e){return e===null?[]:a(e.reflexoes)}var T={busca:``};function E(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function D(e,t){let n=new Map;for(let t of e){let e=n.get(t.area);e===void 0?n.set(t.area,[t]):e.push(t)}return[...n].map(([e,n])=>({area:e,rotulo:C(e),principios:n,concluida:n.every(t)}))}var O=`note_principios_progresso`;function k(){return{lidos:{}}}function A(){return c(O,k())}function j(e){d(O,e)}function te(e,t){let n={...e,lidos:u(e.lidos,t,e=>({aberturas:(e?.aberturas??0)+1,lidoEm:Date.now()}))};return j(n),n}function M(e,t){return t?.id!==void 0&&e.lidos[String(t.id)]!==void 0}function N(e,t){return t.filter(t=>M(e,t)).length}function P(e){return`principios:${e}`}function F(){return r(`principios`)}function I(e,t){return t?.id!==void 0&&(e.get(t.id)??``).trim()!==``}var L=[],R=new Map,z=new Set,B=k(),V=T,H=new g(`not_principios`),U=-1,W=_({origem:`principios`,idDe:e=>e.id,chaveDe:e=>P(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${n.principios.titulo} — ${e.titulo}`,lembrete:()=>R}),G=new e(`principios`,async()=>{[L,R]=await Promise.all([b(),F()]),z=p(v),B=A()});function K(e){return L.find(t=>t.id===e)}function q(e){U!==e.id&&(U=e.id??-1,W.abrir(e.id===void 0?``:R.get(e.id)??``),G.terminou&&e.id!==void 0&&(B=te(B,e.id)))}function J(e){return ee(`curado`,e.id)}function Y(e){return z.has(J(e))}function X(e){z=m(v,z,J(e)),t()}function Z(e){return e.icone===``?y:e.icone}function ne(e){let t=Y(e);return s`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>i(`principios/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${Z(e)}></kk-icon>
          <span class="cartao__titulo">${e.titulo}</span>
        </span>
        ${e.referencia===``?l:s`<small class="principios__versos">${e.referencia}</small>`}
      </button>

      <div class="principios__marcas">
        ${M(B,e)?s`<kk-icon
                class="principios__marca principios__marca--lido"
                name="check"
                title=${n.principios.lido}
              ></kk-icon>`:l}
        ${I(R,e)?s`<kk-icon
                class="principios__marca"
                name="notes"
                title=${n.principios.comAnotacao}
              ></kk-icon>`:l}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?n.principios.desfavoritar:n.principios.favoritar}
          @click=${()=>X(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function Q(e,t,r,i,a=!1){return s`
    <kk-details class="principios__secao" name="principios-areas" ?open=${r}>
      <span
        slot="summary"
        class="principios__area ${a?`principios__area--favoritos`:``} ${i?`principios__area--lida`:``}"
      >
        ${e}
        ${i?s`<kk-icon name="check" title=${n.principios.areaLida}></kk-icon>`:l}
      </span>
      <div class="cartoes cartoes--duas">${t.map(ne)}</div>
    </kk-details>
  `}function re(e){return Math.max(e.findIndex(e=>!e.concluida),0)}function ie(){if(L.length===0)return s`<p class="vazio">${G.emAndamento?n.app.carregando:n.principios.vazio}</p>`;let e=E(L,H.achados),r=V.busca.trim()===``,i=e=>M(B,e),a=D(e,i),o=N(B,L),c=Math.round(o/L.length*100),u=r?L.filter(Y):[],d=re(a);return s`
    <div class="principios">
      <p class="principios__subtitulo">${n.principios.subtitulo}</p>

      <div class="principios__progresso" title=${n.principios.progresso}>
        <kk-progress-bar value=${c}></kk-progress-bar>
        <span class="principios__contagem">${o}/${L.length}</span>
      </div>

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${n.principios.buscar}
          .value=${V.busca}
          @kk-input=${e=>{V={...V,busca:e.target.value},H.buscar(V.busca),t()}}
        ></kk-input>
      </div>

      ${e.length===0?s`<p class="vazio">${n.principios.semResultado}</p>`:s`
            <kk-accordion class="principios__areas">
              ${u.length===0?l:Q(n.principios.favoritos,u,!0,u.every(i),!0)}
              ${a.map((e,t)=>Q(e.rotulo,e.principios,u.length===0&&t===d,e.concluida))}
            </kk-accordion>
          `}
    </div>
  `}function ae(e){let t=w(e);return t.length===0?l:s`
    <ul class="principios__perguntas">
      ${t.map(e=>s`
          <li>
            <span>${e.pergunta}</span>
            ${e.nota===void 0||e.nota===``?l:s`<small>${e.nota}</small>`}
          </li>
        `)}
    </ul>
  `}function oe(e){return q(e),s`
    <div class="principios">
      <p class="principios__area-aberta">${C(e.area)}</p>

      <blockquote class="principios__frase">${e.principio}</blockquote>

      ${e.referencia===``?l:s`
            <p class="principios__base">
              <kk-icon name="book"></kk-icon>
              ${e.referencia}
            </p>
          `}

      ${e.explicacao===``?l:s`
            <article class="principios__bloco">
              <h2 class="principios__secao">${n.principios.porQue}</h2>
              <div class="prosa">${o(e.explicacao)}</div>
            </article>
          `}

      ${e.pratica===``?l:s`
            <article class="principios__bloco principios__bloco--pratica">
              <h2 class="principios__secao">${n.principios.naPratica}</h2>
              <div class="prosa">${o(e.pratica)}</div>
            </article>
          `}

      ${e.link_jw===``?l:s`
            <p class="principios__fonte">
              <a href=${e.link_jw} target="_blank" rel="noopener">
                ${n.principios.lerFonte}
              </a>
            </p>
          `}

      ${W.campo({item:e,id:`principios-reflexao`,rotulo:n.principios.paraRefletir,placeholder:n.principios.reflexaoPlaceholder,apoio:ae(e)})}

      <div class="principios__saidas">
        <kk-button variant="primary" @click=${()=>i(`principios`)}>
          ${n.principios.outros}
        </kk-button>
        <kk-button @click=${()=>i(`home`)}>${n.principios.inicio}</kk-button>
      </div>
    </div>
  `}function $(e){let t=Number(e.args[0]);return Number.isFinite(t)?K(t):void 0}var se={titulo(e){return $(e)?.titulo},voltarPara(e){return $(e)===void 0?`home`:`principios`},acoes(e){let t=$(e);if(t===void 0)return;let r=Y(t);return s`
      <kk-icon-button
        name="star"
        variant=${r?`filled`:`outline`}
        label=${r?n.principios.desfavoritar:n.principios.favoritar}
        @click=${()=>X(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=G.falhou();if(t!==null)return t;let n=$(e);return n===void 0?(U=-1,ie()):oe(n)}};export{se as telaPrincipios};