import{Dt as e,Ln as t,Mr as n,On as r,Rr as i,Z as a,_r as o,hr as s,kr as c,kt as l,n as u,q as d,vn as f,wn as p,wt as m,yn as h}from"./index-j-cRtnq5.js";import{n as g}from"./carga-DB7Q1hpK.js";import{n as _,t as v}from"./editor-DfIyASid.js";import{t as y}from"./compartilhar-DY4RdbEx.js";import{t as b}from"./dialogo-Bu_Ag0iW.js";import{t as x}from"./leitura-BZNrP9uz.js";var S=()=>h(`guias`),C=()=>h(`guias_local`);async function w(t){let[n,r,i]=await Promise.all([S().todos(),C().todos(),f(`not_guias`,`not_guias_local`,t)]);return e(m(n,r,i))}function T(e,t){return(t?C():S()).obter(e)}function E(e){return C().salvar(e)}function D(e){return C().excluir(e)}function O(e){return(e?.texto??``).replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i,``)}var k=400,A=1200,j=[],M=``,N=null,P=!1,F=null,I,L,R=new x;async function z(){j=await w(M),n()}async function B(e,t){P=t,N=await T(e,t)??null,N===null&&i(`guias`)}async function V(e){if(e===null)F={id:null,titulo:``,texto:``,status:``};else{let t=await T(e,!0);if(t===void 0){i(`guias`);return}F={id:t.id??null,titulo:t.titulo,texto:t.texto,status:``}}n(),v(F.texto)}var H=new g(`guias`,async e=>{R.fechar();let[t,n]=e.args;t===void 0?(N=null,F=null,await z()):t===`nova`?(N=null,await V(null)):t===`editar`?(N=null,await V(Number.parseInt(n??``,10))):t===`local`?(F=null,await B(Number.parseInt(n??``,10),!0)):(F=null,await B(Number.parseInt(t,10),!1))});function U(e){M=e,clearTimeout(I),I=setTimeout(()=>void z(),k)}function W(e){let t=_(e.texto,180);return o`
    <button
      class="cartao"
      @click=${()=>i(e.local?`guias/local/${e.id??``}`:`guias/${e.id??``}`)}
    >
      <span class="cartao__topo">
        <kk-icon class="cartao__icone" name="map-2"></kk-icon>
        <span class="cartao__titulo">${e.titulo||r.acervo.semTitulo}</span>
        ${e.local?o`<kk-badge variant="success" pill>${r.acervo.meu}</kk-badge>`:s}
      </span>

      ${t===``?s:o`<span class="cartao__previa">${t}</span>`}
    </button>
  `}function G(){return o`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${r.guias.buscar}
        .value=${M}
        @kk-input=${e=>U(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${j.length===0?o`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="map-2"></kk-icon>
            <p>${r.guias.vazio}</p>
          </div>
        `:o`<div class="cartoes">${j.map(e=>W(e))}</div>`}
  `}function K(e){return`${e.titulo}. ${O(e)}`}function q(e){return o`<div class="prosa">${a(u(O(e)))}</div>`}function J(e){return o`
    ${q(e)}
    ${R.overlay(o`
          <h1>${e.titulo}</h1>
          ${q(e)}
        `,()=>K(e))}
  `}async function Y(){let e=N?.id;e!==void 0&&P&&await b({titulo:r.guias.excluir,texto:r.acervo.excluirTexto,rotuloConfirmar:r.acoes.excluir,variante:`danger`})&&(await D(e),d(r.guias.excluida),i(`guias`))}function X(){F!==null&&(F={...F,status:r.acervo.salvando},n(),clearTimeout(L),L=setTimeout(()=>void Z(),A))}async function Z(){if(F===null)return;if(F.titulo.trim()===``||l(F.texto)){F={...F,status:r.acervo.tituloEConteudo},n();return}let e=Date.now(),i=await E({titulo:F.titulo,texto:F.texto,publicar:0,data_atualizacao:e,...F.id===null?{data_criacao:e}:{id:F.id}});F.id===null&&(F={...F,id:i},history.replaceState(null,``,`#/guias/editar/${i}`)),F={...F,status:r.acervo.salvoAs(t(e))},n()}function Q(e){return o`
    <div class="editor editor--cheio">
      <kk-input
        class="editor__titulo"
        placeholder=${r.guias.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{F={...e,titulo:t.target.value},X()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{F={...e,texto:t.detail.value},X()}}
      ></kk-editor>
    </div>
  `}function $(e){return o`
    ${R.botaoApresentar()}
    ${R.botaoFala(()=>K(e))}
    <kk-icon-button
      name="share"
      label=${r.leitura.compartilhar}
      @click=${()=>void y(e.titulo,p(O(e)))}
    ></kk-icon-button>
    ${P?o`
          <kk-icon-button
            name="pencil"
            label=${r.acoes.editar}
            @click=${()=>i(`guias/editar/${e.id??``}`)}
          ></kk-icon-button>
          <kk-icon-button
            name="trash"
            label=${r.guias.excluir}
            @click=${()=>void Y()}
          ></kk-icon-button>
        `:s}
  `}var ee={voltarPara(e){return e.args.length===0?`home`:`guias`},titulo(e){let[t]=e.args;if(t!==void 0){if(t===`nova`||t===`editar`){let e=F?.titulo.trim()??``;return e===``?r.guias.novaTitulo:e}return N?.titulo}},acoes(e){let[t]=e.args;if(t===void 0)return o`
        <kk-icon-button
          name="plus"
          label=${r.guias.nova}
          @click=${()=>i(`guias/nova`)}
        ></kk-icon-button>
      `;if(t!==`nova`&&t!==`editar`)return N===null?void 0:$(N)},conteudo(e){let t=H.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?G():n===`nova`||n===`editar`?F===null?c():Q(F):N===null?c():J(N)}};export{ee as telaGuias};