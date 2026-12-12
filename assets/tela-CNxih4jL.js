import{D as e,Dr as t,Gr as n,Hr as r,Qn as i,Tr as a,Un as o,n as s,yt as c,zn as l,zr as u}from"./index-BA1CMnt4.js";import{n as d}from"./carga-w_HCzOtO.js";import{n as f,r as p,t as ee}from"./favoritos-CKlSgQl2.js";import{t as m}from"./compartilhar-C7L8Ko0o.js";import{r as h}from"./dialogo-F3NtWnQE.js";import{t as g}from"./leitura-BTTZRFlj.js";import{a as _,i as v,n as y,o as b,r as x,t as S}from"./dados-WLb73HMp.js";var C=400,w=1200,T=[],E=[],D=``,O=``,k=new Set,A=!1,j=null,M=!1,N=null,P,F,I=new g;function L(e,t){return f(t?`local`:`curado`,e.id)}function R(e,t){return k.has(L(e,t))}function z(e,t){k=ee(y,k,L(e,t)),r()}async function B(){let e=await v(D,O);T=e.itens,E=e.categorias,r()}async function V(e,t){M=t,j=await _(e,t)??null,j===null&&n(`receitas`)}async function H(e,t){if(e===null){N={id:null,local:!0,titulo:``,categoria:S[0]??``,ingredientes:``,instrucoes:``,status:``},r();return}let i=await _(e,t);i===void 0?n(`receitas`):(N={id:i.id??null,local:t,titulo:i.titulo,categoria:i.categoria||(S[0]??``),ingredientes:i.ingredientes,instrucoes:i.instrucoes,status:``},r())}var U=new d(`receitas`,async e=>{I.fechar(),A||=(k=p(y),!0);let[t,n]=e.args,r=Number.parseInt(n??``,10);t===void 0?(j=null,N=null,await B()):t===`nova`?(j=null,await H(null,!0)):t===`editar`?(j=null,await H(r,!0)):t===`editar-curada`?(j=null,await H(r,!1)):t===`local`?(N=null,await V(r,!0)):(N=null,await V(Number.parseInt(t,10),!1))});function W(e){let[t]=e.args;return t===`nova`||t===`editar`||t===`editar-curada`}function G(e){D=e,clearTimeout(P),P=setTimeout(()=>void B(),C)}function K(e){O=O===e?``:e,B()}function q(e){let r=R(e,e.local);return t`
    <div class="cartao cartao--com-acao" ?data-favorito=${r}>
      <button
        class="cartao__alvo"
        @click=${()=>n(e.local?`receitas/local/${e.id??``}`:`receitas/${e.id??``}`)}
      >
        <span class="cartao__topo">
          <span class="cartao__emoji" aria-hidden="true">${c(e.categoria)}</span>
          <span class="cartao__titulo">${e.titulo||o.acervo.semTitulo}</span>
          ${e.local?t`<kk-badge variant="success" pill>${o.acervo.meu}</kk-badge>`:a}
        </span>
      </button>

      <kk-icon-button
        class="cartao__estrela"
        name="star"
        variant=${r?`filled`:`outline`}
        label=${r?o.receitas.desfavoritar:o.receitas.favoritar}
        @click=${()=>z(e,e.local)}
      ></kk-icon-button>
    </div>
  `}function J(){return t`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${o.receitas.buscar}
        .value=${D}
        @kk-input=${e=>G(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${E.length===0?a:t`
          <div class="chips">
            <button class="chip" ?data-ativo=${O===``} @click=${()=>K(``)}>
              ${o.receitas.todas}
            </button>
            ${E.map(e=>t`
                <button
                  class="chip chip--emoji"
                  ?data-ativo=${O===e}
                  title=${e}
                  @click=${()=>K(e)}
                >
                  ${c(e)}
                </button>
              `)}
          </div>
        `}

    ${T.length===0?t`
          <kk-empty-state icon="chef-hat">
            ${o.receitas.vazio}
          </kk-empty-state>
        `:t`<div class="cartoes">${T.map(e=>q(e))}</div>`}
  `}function Y(e){return`${e.titulo}. ${o.receitas.ingredientes}. ${l(e.ingredientes)}. ${o.receitas.preparo}. ${l(e.instrucoes)}`}function X(n){return t`
    ${n.categoria===``?a:t`<p class="receita__categoria" aria-hidden="true">${c(n.categoria)}</p>`}

    <h2 class="secao">${o.receitas.ingredientes}</h2>
    <div class="kk-prosa prosa--linhas">${e(s(n.ingredientes))}</div>

    <h2 class="secao">${o.receitas.preparo}</h2>
    <div class="kk-prosa prosa--linhas">${e(s(n.instrucoes))}</div>
  `}function Z(e){return t`
    ${X(e)}
    ${I.overlay(t`
          <h1>${e.titulo}</h1>
          ${X(e)}
        `,()=>Y(e))}
  `}async function Q(){let e=j?.id;e!==void 0&&await h({titulo:o.receitas.excluir,operacao:()=>x(e,M),feito:o.receitas.excluida})&&n(`receitas`)}function $(){N!==null&&(N={...N,status:o.acervo.salvando},r(),clearTimeout(F),F=setTimeout(()=>void te(),w))}async function te(){if(N===null)return;if(N.titulo.trim()===``){N={...N,status:o.acervo.informeTitulo},r();return}let e=Date.now(),t={...N.id===null?{}:await _(N.id,N.local)??{},titulo:N.titulo,categoria:N.categoria,ingredientes:N.ingredientes,instrucoes:N.instrucoes,data_atualizacao:e,...N.id===null?{publicar:0,data_criacao:e}:{id:N.id}},n=await b(t,N.local);N.id===null&&(N={...N,id:n},history.replaceState(null,``,`#/receitas/editar/${n}`)),N={...N,status:o.acervo.salvoAs(i(e))},r()}function ne(e){let n=t=>e.categoria===t||c(e.categoria)===t;return t`
    <div class="editor">
      <kk-input
        class="editor__titulo"
        placeholder=${o.receitas.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{N={...e,titulo:t.target.value},$()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <h2 class="secao">${o.receitas.categoria}</h2>
      <div class="chips">
        ${S.map(r=>t`
            <button
              class="chip chip--emoji"
              ?data-ativo=${n(r)}
              @click=${()=>{N={...e,categoria:r},$()}}
            >
              ${r}
            </button>
          `)}
      </div>

      <h2 class="secao">${o.receitas.ingredientes}</h2>
      <kk-textarea
        rows="8"
        resize="auto"
        placeholder=${o.receitas.ingredientesPlaceholder}
        .value=${e.ingredientes}
        @kk-input=${t=>{N={...e,ingredientes:t.target.value},$()}}
      ></kk-textarea>

      <h2 class="secao">${o.receitas.preparo}</h2>
      <kk-textarea
        rows="10"
        resize="auto"
        placeholder=${o.receitas.preparoPlaceholder}
        .value=${e.instrucoes}
        @kk-input=${t=>{N={...e,instrucoes:t.target.value},$()}}
      ></kk-textarea>
    </div>
  `}function re(e){let r=R(e,M),i=M?`receitas/editar/`:`receitas/editar-curada/`;return t`
    <kk-icon-button
      name="star"
      variant=${r?`filled`:`outline`}
      label=${r?o.receitas.desfavoritar:o.receitas.favoritar}
      @click=${()=>z(e,M)}
    ></kk-icon-button>
    ${I.botaoApresentar()}
    ${I.botaoFala(()=>Y(e))}
    <kk-icon-button
      name="share"
      label=${o.leitura.compartilhar}
      @click=${()=>void m(e.titulo,Y(e))}
    ></kk-icon-button>
    <kk-icon-button
      name="pencil"
      label=${o.acoes.editar}
      @click=${()=>n(`${i}${e.id??``}`)}
    ></kk-icon-button>
    <kk-icon-button
      name="trash"
      label=${o.receitas.excluir}
      @click=${()=>void Q()}
    ></kk-icon-button>
  `}var ie={voltarPara(e){return e.args.length===0?`home`:`receitas`},titulo(e){let[t]=e.args;if(t!==void 0){if(W(e)){let e=N?.titulo.trim()??``;return e===``?o.receitas.novaTitulo:e}return j?.titulo}},acoes(e){let[r]=e.args;if(r===void 0)return t`
        <kk-icon-button
          name="plus"
          label=${o.receitas.nova}
          @click=${()=>n(`receitas/nova`)}
        ></kk-icon-button>
      `;if(!W(e))return j===null?void 0:re(j)},conteudo(e){let t=U.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?J():W(e)?N===null?u():ne(N):j===null?u():Z(j)}};export{ie as telaReceitas};