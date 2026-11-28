import{At as e,Ln as t,Mr as n,On as r,Rr as i,Z as a,_r as o,hr as s,kr as c,n as l,q as u,wn as d}from"./index-j-cRtnq5.js";import{n as f}from"./carga-DB7Q1hpK.js";import{n as p,r as ee,t as m}from"./favoritos-e2JSkl8p.js";import{t as h}from"./compartilhar-DY4RdbEx.js";import{t as g}from"./dialogo-Bu_Ag0iW.js";import{t as _}from"./leitura-BZNrP9uz.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./dados-Tn8zMtgD.js";var w=400,T=1200,E=[],D=[],O=``,k=``,A=new Set,j=!1,M=null,N=!1,P=null,F,I,L=new _;function R(e,t){return p(t?`local`:`curado`,e.id)}function z(e,t){return A.has(R(e,t))}function B(e,t){A=m(b,A,R(e,t)),n()}async function V(){let e=await y(O,k);E=e.itens,D=e.categorias,n()}async function H(e,t){N=t,M=await v(e,t)??null,M===null&&i(`receitas`)}async function U(e,t){if(e===null){P={id:null,local:!0,titulo:``,categoria:C[0]??``,ingredientes:``,instrucoes:``,status:``},n();return}let r=await v(e,t);r===void 0?i(`receitas`):(P={id:r.id??null,local:t,titulo:r.titulo,categoria:r.categoria||(C[0]??``),ingredientes:r.ingredientes,instrucoes:r.instrucoes,status:``},n())}var W=new f(`receitas`,async e=>{L.fechar(),j||=(A=ee(b),!0);let[t,n]=e.args,r=Number.parseInt(n??``,10);t===void 0?(M=null,P=null,await V()):t===`nova`?(M=null,await U(null,!0)):t===`editar`?(M=null,await U(r,!0)):t===`editar-curada`?(M=null,await U(r,!1)):t===`local`?(P=null,await H(r,!0)):(P=null,await H(Number.parseInt(t,10),!1))});function G(e){let[t]=e.args;return t===`nova`||t===`editar`||t===`editar-curada`}function K(e){O=e,clearTimeout(F),F=setTimeout(()=>void V(),w)}function q(e){k=k===e?``:e,V()}function J(t){let n=z(t,t.local);return o`
    <div class="cartao cartao--com-acao" ?data-favorito=${n}>
      <button
        class="cartao__alvo"
        @click=${()=>i(t.local?`receitas/local/${t.id??``}`:`receitas/${t.id??``}`)}
      >
        <span class="cartao__topo">
          <span class="cartao__emoji" aria-hidden="true">${e(t.categoria)}</span>
          <span class="cartao__titulo">${t.titulo||r.acervo.semTitulo}</span>
          ${t.local?o`<kk-badge variant="success" pill>${r.acervo.meu}</kk-badge>`:s}
        </span>
      </button>

      <kk-icon-button
        class="cartao__estrela"
        name="star"
        variant=${n?`filled`:`outline`}
        label=${n?r.receitas.desfavoritar:r.receitas.favoritar}
        @click=${()=>B(t,t.local)}
      ></kk-icon-button>
    </div>
  `}function Y(){return o`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${r.receitas.buscar}
        .value=${O}
        @kk-input=${e=>K(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${D.length===0?s:o`
          <div class="chips">
            <button class="chip" ?data-ativo=${k===``} @click=${()=>q(``)}>
              ${r.receitas.todas}
            </button>
            ${D.map(t=>o`
                <button
                  class="chip chip--emoji"
                  ?data-ativo=${k===t}
                  title=${t}
                  @click=${()=>q(t)}
                >
                  ${e(t)}
                </button>
              `)}
          </div>
        `}

    ${E.length===0?o`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="chef-hat"></kk-icon>
            <p>${r.receitas.vazio}</p>
          </div>
        `:o`<div class="cartoes">${E.map(e=>J(e))}</div>`}
  `}function X(e){return`${e.titulo}. ${r.receitas.ingredientes}. ${d(e.ingredientes)}. ${r.receitas.preparo}. ${d(e.instrucoes)}`}function Z(t){return o`
    ${t.categoria===``?s:o`<p class="receita__categoria" aria-hidden="true">${e(t.categoria)}</p>`}

    <h2 class="secao">${r.receitas.ingredientes}</h2>
    <div class="prosa prosa--linhas">${a(l(t.ingredientes))}</div>

    <h2 class="secao">${r.receitas.preparo}</h2>
    <div class="prosa prosa--linhas">${a(l(t.instrucoes))}</div>
  `}function Q(e){return o`
    ${Z(e)}
    ${L.overlay(o`
          <h1>${e.titulo}</h1>
          ${Z(e)}
        `,()=>X(e))}
  `}async function te(){let e=M?.id;e!==void 0&&await g({titulo:r.receitas.excluir,texto:r.acervo.excluirTexto,rotuloConfirmar:r.acoes.excluir,variante:`danger`})&&(await S(e,N),u(r.receitas.excluida),i(`receitas`))}function $(){P!==null&&(P={...P,status:r.acervo.salvando},n(),clearTimeout(I),I=setTimeout(()=>void ne(),T))}async function ne(){if(P===null)return;if(P.titulo.trim()===``){P={...P,status:r.acervo.informeTitulo},n();return}let e=Date.now(),i={...P.id===null?{}:await v(P.id,P.local)??{},titulo:P.titulo,categoria:P.categoria,ingredientes:P.ingredientes,instrucoes:P.instrucoes,data_atualizacao:e,...P.id===null?{publicar:0,data_criacao:e}:{id:P.id}},a=await x(i,P.local);P.id===null&&(P={...P,id:a},history.replaceState(null,``,`#/receitas/editar/${a}`)),P={...P,status:r.acervo.salvoAs(t(e))},n()}function re(t){let n=n=>t.categoria===n||e(t.categoria)===n;return o`
    <div class="editor">
      <kk-input
        class="editor__titulo"
        placeholder=${r.receitas.tituloPlaceholder}
        .value=${t.titulo}
        @kk-input=${e=>{P={...t,titulo:e.target.value},$()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${t.status}</span>
      </div>

      <h2 class="secao">${r.receitas.categoria}</h2>
      <div class="chips">
        ${C.map(e=>o`
            <button
              class="chip chip--emoji"
              ?data-ativo=${n(e)}
              @click=${()=>{P={...t,categoria:e},$()}}
            >
              ${e}
            </button>
          `)}
      </div>

      <h2 class="secao">${r.receitas.ingredientes}</h2>
      <kk-textarea
        rows="8"
        resize="auto"
        placeholder=${r.receitas.ingredientesPlaceholder}
        .value=${t.ingredientes}
        @kk-input=${e=>{P={...t,ingredientes:e.target.value},$()}}
      ></kk-textarea>

      <h2 class="secao">${r.receitas.preparo}</h2>
      <kk-textarea
        rows="10"
        resize="auto"
        placeholder=${r.receitas.preparoPlaceholder}
        .value=${t.instrucoes}
        @kk-input=${e=>{P={...t,instrucoes:e.target.value},$()}}
      ></kk-textarea>
    </div>
  `}function ie(e){let t=z(e,N),n=N?`receitas/editar/`:`receitas/editar-curada/`;return o`
    <kk-icon-button
      name="star"
      variant=${t?`filled`:`outline`}
      label=${t?r.receitas.desfavoritar:r.receitas.favoritar}
      @click=${()=>B(e,N)}
    ></kk-icon-button>
    ${L.botaoApresentar()}
    ${L.botaoFala(()=>X(e))}
    <kk-icon-button
      name="share"
      label=${r.leitura.compartilhar}
      @click=${()=>void h(e.titulo,X(e))}
    ></kk-icon-button>
    <kk-icon-button
      name="pencil"
      label=${r.acoes.editar}
      @click=${()=>i(`${n}${e.id??``}`)}
    ></kk-icon-button>
    <kk-icon-button
      name="trash"
      label=${r.receitas.excluir}
      @click=${()=>void te()}
    ></kk-icon-button>
  `}var ae={voltarPara(e){return e.args.length===0?`home`:`receitas`},titulo(e){let[t]=e.args;if(t!==void 0){if(G(e)){let e=P?.titulo.trim()??``;return e===``?r.receitas.novaTitulo:e}return M?.titulo}},acoes(e){let[t]=e.args;if(t===void 0)return o`
        <kk-icon-button
          name="plus"
          label=${r.receitas.nova}
          @click=${()=>i(`receitas/nova`)}
        ></kk-icon-button>
      `;if(!G(e))return M===null?void 0:ie(M)},conteudo(e){let t=W.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?Y():G(e)?P===null?c():re(P):M===null?c():Q(M)}};export{ae as telaReceitas};