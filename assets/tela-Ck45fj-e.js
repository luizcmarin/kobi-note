import{t as e}from"./carga-w_HCzOtO.js";import{Ct as t,D as n,Dr as r,Gr as i,Gt as a,Hr as o,Jt as s,Kt as c,Pn as l,Tr as u,Un as d,mt as f}from"./index-BA1CMnt4.js";import{n as ee,r as p,t as m}from"./favoritos-CKlSgQl2.js";import{t as h}from"./catalogo-C5SkjWIx.js";import{t as g}from"./busca-BwawO00k.js";import{t as _}from"./rascunho--xyqgkAQ.js";import"./dominio-Xh2X_HB6.js";var v=`note_principios_favoritos`,y=`scale`;async function b(){return(await l(`principios`).todos()).sort((e,t)=>S(e.area)-S(t.area)||Number(e.ordem)-Number(t.ordem)||Number(e.id??0)-Number(t.id??0))}var x=Object.keys(h);function S(e){let t=x.indexOf(e);return t===-1?x.length:t}function C(e){return e===``?h.coracao??e:h[e]??e}function w(e){return e===null?[]:f(e.reflexoes)}var T={busca:``};function E(e,t){return t===null?e:e.filter(e=>t.has(Number(e.id)))}function D(e,t){let n=new Map;for(let t of e){let e=n.get(t.area);e===void 0?n.set(t.area,[t]):e.push(t)}return[...n].map(([e,n])=>({area:e,rotulo:C(e),principios:n,concluida:n.every(t)}))}var O=`note_principios_progresso`;function k(){return{lidos:{}}}function A(){return s(O,k())}function j(e){c(O,e)}function te(e,t){let n={...e,lidos:a(e.lidos,t,e=>({aberturas:(e?.aberturas??0)+1,lidoEm:Date.now()}))};return j(n),n}function M(e,t){return t?.id!==void 0&&e.lidos[String(t.id)]!==void 0}function N(e,t){return t.filter(t=>M(e,t)).length}function P(e){return`principios:${e}`}function F(){return t(`principios`)}function I(e,t){return t?.id!==void 0&&(e.get(t.id)??``).trim()!==``}var L=[],R=new Map,z=new Set,B=k(),V=T,H=new g(`not_principios`),U=-1,W=_({origem:`principios`,idDe:e=>e.id,chaveDe:e=>P(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${d.principios.titulo} — ${e.titulo}`,lembrete:()=>R}),G=new e(`principios`,async()=>{[L,R]=await Promise.all([b(),F()]),z=p(v),B=A()});function K(e){return L.find(t=>t.id===e)}function q(e){U!==e.id&&(U=e.id??-1,W.abrir(e.id===void 0?``:R.get(e.id)??``),G.terminou&&e.id!==void 0&&(B=te(B,e.id)))}function J(e){return ee(`curado`,e.id)}function Y(e){return z.has(J(e))}function X(e){z=m(v,z,J(e)),o()}function Z(e){return e.icone===``?y:e.icone}function ne(e){let t=Y(e);return r`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>i(`principios/${e.id??``}`)}>
        <span class="cartao__topo">
          <kk-icon class="cartao__icone" name=${Z(e)}></kk-icon>
          <span class="cartao__titulo">${e.titulo}</span>
        </span>
        ${e.referencia===``?u:r`<small class="principios__versos">${e.referencia}</small>`}
      </button>

      <div class="principios__marcas">
        ${M(B,e)?r`<kk-icon
                class="principios__marca principios__marca--lido"
                name="check"
                title=${d.principios.lido}
              ></kk-icon>`:u}
        ${I(R,e)?r`<kk-icon
                class="principios__marca"
                name="notes"
                title=${d.principios.comAnotacao}
              ></kk-icon>`:u}
        <kk-icon-button
          class="cartao__estrela"
          name="star"
          variant=${t?`filled`:`outline`}
          label=${t?d.principios.desfavoritar:d.principios.favoritar}
          @click=${()=>X(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function Q(e,t,n,i,a=!1){return r`
    <kk-details class="principios__secao" name="principios-areas" ?open=${n}>
      <span
        slot="summary"
        class="principios__area ${a?`principios__area--favoritos`:``} ${i?`principios__area--lida`:``}"
      >
        ${e}
        ${i?r`<kk-icon name="check" title=${d.principios.areaLida}></kk-icon>`:u}
      </span>
      <div class="cartoes cartoes--duas">${t.map(ne)}</div>
    </kk-details>
  `}function re(e){return Math.max(e.findIndex(e=>!e.concluida),0)}function ie(){if(L.length===0)return r`<kk-empty-state>${G.emAndamento?d.app.carregando:d.principios.vazio}</kk-empty-state>`;let e=E(L,H.achados),t=V.busca.trim()===``,n=e=>M(B,e),i=D(e,n),a=N(B,L),s=Math.round(a/L.length*100),c=t?L.filter(Y):[],l=re(i);return r`
    <div class="principios">
      <p class="principios__subtitulo">${d.principios.subtitulo}</p>

      <div class="principios__progresso" title=${d.principios.progresso}>
        <kk-progress-bar value=${s}></kk-progress-bar>
        <span class="principios__contagem">${a}/${L.length}</span>
      </div>

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${d.principios.buscar}
          .value=${V.busca}
          @kk-input=${e=>{V={...V,busca:e.target.value},H.buscar(V.busca),o()}}
        ></kk-input>
      </div>

      ${e.length===0?r`<kk-empty-state>${d.principios.semResultado}</kk-empty-state>`:r`
            <kk-accordion class="principios__areas">
              ${c.length===0?u:Q(d.principios.favoritos,c,!0,c.every(n),!0)}
              ${i.map((e,t)=>Q(e.rotulo,e.principios,c.length===0&&t===l,e.concluida))}
            </kk-accordion>
          `}
    </div>
  `}function ae(e){let t=w(e);return t.length===0?u:r`
    <ul class="principios__perguntas">
      ${t.map(e=>r`
          <li>
            <span>${e.pergunta}</span>
            ${e.nota===void 0||e.nota===``?u:r`<small>${e.nota}</small>`}
          </li>
        `)}
    </ul>
  `}function oe(e){return q(e),r`
    <div class="principios">
      <p class="principios__area-aberta">${C(e.area)}</p>

      <blockquote class="principios__frase">${e.principio}</blockquote>

      ${e.referencia===``?u:r`
            <p class="principios__base">
              <kk-icon name="book"></kk-icon>
              ${e.referencia}
            </p>
          `}

      ${e.explicacao===``?u:r`
            <article class="principios__bloco">
              <h2 class="principios__secao">${d.principios.porQue}</h2>
              <div class="kk-prosa">${n(e.explicacao)}</div>
            </article>
          `}

      ${e.pratica===``?u:r`
            <article class="principios__bloco principios__bloco--pratica">
              <h2 class="principios__secao">${d.principios.naPratica}</h2>
              <div class="kk-prosa">${n(e.pratica)}</div>
            </article>
          `}

      ${e.link_jw===``?u:r`
            <p class="principios__fonte">
              <a href=${e.link_jw} target="_blank" rel="noopener">
                ${d.principios.lerFonte}
              </a>
            </p>
          `}

      ${W.campo({item:e,id:`principios-reflexao`,rotulo:d.principios.paraRefletir,placeholder:d.principios.reflexaoPlaceholder,apoio:ae(e)})}

      <div class="principios__saidas">
        <kk-button variant="primary" @click=${()=>i(`principios`)}>
          ${d.principios.outros}
        </kk-button>
        <kk-button @click=${()=>i(`home`)}>${d.principios.inicio}</kk-button>
      </div>
    </div>
  `}function $(e){let t=Number(e.args[0]);return Number.isFinite(t)?K(t):void 0}var se={titulo(e){return $(e)?.titulo},voltarPara(e){return $(e)===void 0?`home`:`principios`},acoes(e){let t=$(e);if(t===void 0)return;let n=Y(t);return r`
      <kk-icon-button
        name="star"
        variant=${n?`filled`:`outline`}
        label=${n?d.principios.desfavoritar:d.principios.favoritar}
        @click=${()=>X(t)}
      ></kk-icon-button>
    `},conteudo(e){let t=G.falhou();if(t!==null)return t;let n=$(e);return n===void 0?(U=-1,ie()):oe(n)}};export{se as telaPrincipios};