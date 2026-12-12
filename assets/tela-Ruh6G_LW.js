import{D as e,Dr as t,Gr as n,Hr as r,Nn as i,Pn as a,Qn as o,Tr as s,Un as c,gt as l,n as u,pt as d,vt as f,zn as p,zr as m}from"./index-BA1CMnt4.js";import{n as h}from"./carga-w_HCzOtO.js";import{n as g,t as _}from"./editor-CwuOr6Xn.js";import{t as v}from"./compartilhar-C7L8Ko0o.js";import{r as y}from"./dialogo-F3NtWnQE.js";import{t as b}from"./leitura-BTTZRFlj.js";var x=()=>a(`guias`),S=()=>a(`guias_local`);async function C(e){let[t,n,r]=await Promise.all([x().todos(),S().todos(),i(`not_guias`,`not_guias_local`,e)]);return l(d(t,n,r))}function w(e,t){return(t?S():x()).obter(e)}function T(e){return S().salvar(e)}function E(e){return S().excluir(e)}function D(e){return(e?.texto??``).replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i,``)}var O=400,k=1200,A=[],j=``,M=null,N=!1,P=null,F,I,L=new b;async function R(){A=await C(j),r()}async function z(e,t){N=t,M=await w(e,t)??null,M===null&&n(`guias`)}async function B(e){if(e===null)P={id:null,titulo:``,texto:``,status:``};else{let t=await w(e,!0);if(t===void 0){n(`guias`);return}P={id:t.id??null,titulo:t.titulo,texto:t.texto,status:``}}r(),_(P.texto)}var V=new h(`guias`,async e=>{L.fechar();let[t,n]=e.args;t===void 0?(M=null,P=null,await R()):t===`nova`?(M=null,await B(null)):t===`editar`?(M=null,await B(Number.parseInt(n??``,10))):t===`local`?(P=null,await z(Number.parseInt(n??``,10),!0)):(P=null,await z(Number.parseInt(t,10),!1))});function H(e){j=e,clearTimeout(F),F=setTimeout(()=>void R(),O)}function U(e){let r=g(e.texto,180);return t`
    <button
      class="cartao"
      @click=${()=>n(e.local?`guias/local/${e.id??``}`:`guias/${e.id??``}`)}
    >
      <span class="cartao__topo">
        <kk-icon class="cartao__icone" name="map-2"></kk-icon>
        <span class="cartao__titulo">${e.titulo||c.acervo.semTitulo}</span>
        ${e.local?t`<kk-badge variant="success" pill>${c.acervo.meu}</kk-badge>`:s}
      </span>

      ${r===``?s:t`<span class="cartao__previa">${r}</span>`}
    </button>
  `}function W(){return t`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${c.guias.buscar}
        .value=${j}
        @kk-input=${e=>H(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${A.length===0?t`
          <kk-empty-state icon="map-2">
            ${c.guias.vazio}
          </kk-empty-state>
        `:t`<div class="cartoes">${A.map(e=>U(e))}</div>`}
  `}function G(e){return`${e.titulo}. ${D(e)}`}function K(n){return t`<div class="kk-prosa">${e(u(D(n)))}</div>`}function q(e){return t`
    ${K(e)}
    ${L.overlay(t`
          <h1>${e.titulo}</h1>
          ${K(e)}
        `,()=>G(e))}
  `}async function J(){let e=M?.id;e!==void 0&&N&&await y({titulo:c.guias.excluir,operacao:()=>E(e),feito:c.guias.excluida})&&n(`guias`)}function Y(){P!==null&&(P={...P,status:c.acervo.salvando},r(),clearTimeout(I),I=setTimeout(()=>void X(),k))}async function X(){if(P===null)return;if(P.titulo.trim()===``||f(P.texto)){P={...P,status:c.acervo.tituloEConteudo},r();return}let e=Date.now(),t=await T({titulo:P.titulo,texto:P.texto,publicar:0,data_atualizacao:e,...P.id===null?{data_criacao:e}:{id:P.id}});P.id===null&&(P={...P,id:t},history.replaceState(null,``,`#/guias/editar/${t}`)),P={...P,status:c.acervo.salvoAs(o(e))},r()}function Z(e){return t`
    <div class="editor editor--cheio">
      <kk-input
        class="editor__titulo"
        placeholder=${c.guias.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{P={...e,titulo:t.target.value},Y()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{P={...e,texto:t.detail.value},Y()}}
      ></kk-editor>
    </div>
  `}function Q(e){return t`
    ${L.botaoApresentar()}
    ${L.botaoFala(()=>G(e))}
    <kk-icon-button
      name="share"
      label=${c.leitura.compartilhar}
      @click=${()=>void v(e.titulo,p(D(e)))}
    ></kk-icon-button>
    ${N?t`
          <kk-icon-button
            name="pencil"
            label=${c.acoes.editar}
            @click=${()=>n(`guias/editar/${e.id??``}`)}
          ></kk-icon-button>
          <kk-icon-button
            name="trash"
            label=${c.guias.excluir}
            @click=${()=>void J()}
          ></kk-icon-button>
        `:s}
  `}var $={voltarPara(e){return e.args.length===0?`home`:`guias`},titulo(e){let[t]=e.args;if(t!==void 0){if(t===`nova`||t===`editar`){let e=P?.titulo.trim()??``;return e===``?c.guias.novaTitulo:e}return M?.titulo}},acoes(e){let[r]=e.args;if(r===void 0)return t`
        <kk-icon-button
          name="plus"
          label=${c.guias.nova}
          @click=${()=>n(`guias/nova`)}
        ></kk-icon-button>
      `;if(r!==`nova`&&r!==`editar`)return M===null?void 0:Q(M)},conteudo(e){let t=V.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?W():n===`nova`||n===`editar`?P===null?m():Z(P):M===null?m():q(M)}};export{$ as telaGuias};