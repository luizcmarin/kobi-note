import{C as e,D as t,Dr as n,Gr as r,Hr as i,Qn as a,Tr as o,Un as s,Ur as c,Vr as l,Wr as u,n as d,zr as f}from"./index-BA1CMnt4.js";import{n as p}from"./carga-w_HCzOtO.js";import{t as m}from"./foco-C3cOM4U_.js";import{n as h}from"./ref-CDuiUamX.js";import{n as g,t as _}from"./editor-CwuOr6Xn.js";import{i as v,t as y}from"./dialogo-F3NtWnQE.js";import{t as b}from"./leitura-BTTZRFlj.js";import{_ as ee,c as x,d as S,f as C,g as w,i as te,m as T,n as E,o as ne,p as re,s as ie,u as D}from"./dados-DH7NwXwo.js";var O=400,k=1200,A=[],j=[],M=[],N=te,P=null,F,I,L=!1,R=new b;function z(e){return A.find(t=>t.chave===e)?.rotulo??e}function B(e){return A.find(t=>t.chave===e)?.conteudo}async function V(){M=await D(N),i()}async function H(e,t){if(R.fechar(),e===null){let e=B(t);P={id:null,titulo:``,conteudo:e??``,tipoModelo:e===void 0?E:t,pastaId:null,fixada:!1,arquivada:!1,status:``}}else{let t=await T(e);if(t===void 0){r(`anotacoes`);return}P={id:t.id??null,titulo:t.titulo,conteudo:t.conteudo,tipoModelo:t.tipo_modelo,pastaId:t.pasta_id,fixada:t.esta_fixada===1,arquivada:t.esta_arquivada===1,status:``}}i(),_(P.conteudo)}var U=new p(`anotacoes`,async e=>{await Z(),[A,j]=await Promise.all([S(),C()]);let t=e.args[0];t===void 0?(P=null,await V()):t===`nova`?await H(null,e.args[1]??`LIVRE`):await H(Number.parseInt(t,10),E)});c(`anotacoes`,()=>{Z(),U.esquecer()}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&Z()});function W(e){N={...N,busca:e},clearTimeout(F),F=setTimeout(()=>void V(),O)}function G(e){N={...N,...e},V()}async function K(){let e=await v({titulo:s.pasta.nova,texto:s.pasta.novaTexto,placeholder:s.pasta.placeholder,rotuloConfirmar:s.acoes.criar,erroVazio:s.pasta.erroVazio});e!==null&&(await ne(e),j=await C(),i())}async function q(e){let t=await v({titulo:s.pasta.renomear,valor:e.nome,placeholder:s.pasta.placeholder,rotuloConfirmar:s.acoes.renomear,erroVazio:s.pasta.erroVazio});t!==null&&t!==e.nome&&(await w(e,t),j=await C(),await V())}async function J(e){await y({titulo:s.pasta.excluir,texto:s.pasta.excluirTexto,rotuloConfirmar:s.acoes.excluir,variante:`danger`})&&(await x(e),j=await C(),N.pastaId===e&&(N={...N,pastaId:null}),P?.pastaId===e&&(P={...P,pastaId:null}),await V())}function Y(e){let t=g(e.conteudo,150);return n`
    <button
      class="cartao"
      ?data-fixada=${e.esta_fixada===1}
      @click=${()=>r(`anotacoes/${e.id??``}`)}
    >
      <span class="cartao__topo">
        ${e.esta_fixada===1?n`<kk-icon class="cartao__pino" name="pin" variant="filled"></kk-icon>`:o}
        <span class="cartao__titulo">${e.titulo||s.anotacoes.semTitulo}</span>
      </span>

      ${t===``?o:n`<span class="cartao__previa">${t}</span>`}

      <span class="cartao__rodape">
        ${e.tipo_modelo===`LIVRE`?o:n`<kk-badge variant="neutral" pill>${z(e.tipo_modelo)}</kk-badge>`}
        <span class="cartao__data">${a(e.data_modificacao)}</span>
      </span>
    </button>
  `}function ae(){let e=j.find(e=>e.id===N.pastaId);return n`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${s.anotacoes.buscar}
        .value=${N.busca}
        @kk-input=${e=>W(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>

      <kk-select
        .value=${N.modeloChave}
        placeholder=${s.anotacoes.todosModelos}
        @kk-change=${e=>G({modeloChave:e.target.value})}
      >
        <kk-option value="">${s.anotacoes.todosModelos}</kk-option>
        ${A.map(e=>n`<kk-option value=${e.chave}>${e.rotulo}</kk-option>`)}
      </kk-select>
    </div>

    <div class="chips">
      <button
        class="chip"
        ?data-ativo=${N.pastaId===null&&!N.arquivadas}
        @click=${()=>G({pastaId:null,arquivadas:!1})}
      >
        ${s.anotacoes.todas}
      </button>

      ${j.map(e=>n`
          <button
            class="chip"
            ?data-ativo=${N.pastaId===e.id}
            @click=${()=>G({pastaId:e.id??null,arquivadas:!1})}
          >
            ${e.nome}
          </button>
        `)}

      <button
        class="chip"
        ?data-ativo=${N.arquivadas}
        @click=${()=>G({arquivadas:!0,pastaId:null})}
      >
        <kk-icon name="archive"></kk-icon>${s.anotacoes.arquivadas}
      </button>

      <button class="chip" title=${s.pasta.nova} @click=${()=>void K()}>
        <kk-icon name="folder-plus"></kk-icon>
      </button>
    </div>

    ${e===void 0?o:n`
          <div class="pasta-acoes">
            <span class="pasta-acoes__nome">
              <kk-icon name="folder"></kk-icon>${e.nome}
            </span>
            <kk-button size="small" @click=${()=>void q(e)}>
              <kk-icon slot="prefix" name="pencil"></kk-icon>${s.acoes.renomear}
            </kk-button>
            <kk-button
              size="small"
              variant="danger"
              outline
              @click=${()=>void J(e.id??0)}
            >
              <kk-icon slot="prefix" name="trash"></kk-icon>${s.acoes.excluir}
            </kk-button>
          </div>
        `}

    ${M.length===0?n`
          <kk-empty-state icon="notes">
            ${N.arquivadas?s.anotacoes.semArquivadas:s.anotacoes.semAnotacoes}
          </kk-empty-state>
        `:n`<div class="cartoes">${M.map(e=>Y(e))}</div>`}

    <kk-dialog
      label=${s.anotacoes.escolhaModelo}
      ?open=${L}
      @kk-after-hide=${e=>{e.target===e.currentTarget&&(L=!1)}}
    >
      <div class="modelos">
        ${A.map(e=>n`
            <button
              class="modelo"
              @click=${()=>{L=!1,r(`anotacoes/nova/${e.chave}`)}}
            >
              <kk-icon name=${e.chave===`LIVRE`?`file-text`:`template`}></kk-icon>
              <span>${e.rotulo}</span>
            </button>
          `)}
      </div>
    </kk-dialog>
  `}function X(){P!==null&&(P={...P,status:s.anotacoes.salvando},i(),clearTimeout(I),I=setTimeout(()=>{I=void 0,Q()},k))}async function Z(){I!==void 0&&(clearTimeout(I),I=void 0,await Q())}async function Q(){if(P===null)return;if(P.titulo.trim()===``){P={...P,status:s.anotacoes.informeTitulo},i();return}let e=Date.now(),t={titulo:P.titulo,conteudo:P.conteudo,tipo_modelo:P.tipoModelo,pasta_id:P.pastaId,esta_fixada:+!!P.fixada,esta_arquivada:+!!P.arquivada,data_modificacao:e,...P.id===null?{data_criacao:e}:{id:P.id}},n;try{n=await ee(t)}catch(e){console.error(`Anotações: a gravação falhou.`,e),P!==null&&(P={...P,status:l(e)}),i();return}if(P!==null){if(P.id===null){P={...P,id:n};let e=u();e.modulo===`anotacoes`&&e.args[0]===`nova`&&history.replaceState(null,``,`#/anotacoes/${n}`)}P={...P,status:s.anotacoes.salvoAs(a(e))},i()}}async function $(e){P!==null&&(P=e===`fixada`?{...P,fixada:!P.fixada}:{...P,arquivada:!P.arquivada},i(),P.id!==null&&await Q())}async function oe(){let t=P?.id;t!=null&&await y({titulo:s.anotacoes.excluir,texto:s.anotacoes.excluirTexto,rotuloConfirmar:s.acoes.excluir,variante:`danger`})&&(clearTimeout(I),I=void 0,await ie(t),e(s.anotacoes.excluida),r(`anotacoes`))}function se(e){return n`
    <div class="editor editor--cheio">
      <kk-input
        ${e.id===null?h(m):o}
        class="editor__titulo"
        placeholder=${s.anotacoes.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{P={...e,titulo:t.target.value},X()}}
      ></kk-input>

      <div class="chips">
        <button
          class="chip"
          ?data-ativo=${e.pastaId===null}
          @click=${()=>{P={...e,pastaId:null},X()}}
        >
          ${s.anotacoes.semPasta}
        </button>

        ${j.map(t=>n`
            <button
              class="chip"
              ?data-ativo=${e.pastaId===t.id}
              @click=${()=>{P={...e,pastaId:t.id??null},X()}}
            >
              ${t.nome}
            </button>
          `)}

        <button class="chip" title=${s.pasta.nova} @click=${()=>void K()}>
          <kk-icon name="folder-plus"></kk-icon>
        </button>
      </div>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{P={...e,conteudo:t.detail.value},X()}}
      ></kk-editor>
    </div>

    ${le(e)}
  `}function ce(e){return`${e.titulo}. ${e.conteudo}`}function le(e){return R.overlay(n`
      <h1>${e.titulo||s.anotacoes.semTitulo}</h1>
      <div class="kk-prosa">${t(d(e.conteudo))}</div>
    `,()=>ce(e))}function ue(){r(`anotacoes/nova/${re()}`)}function de(){return n`
    <kk-icon-button
      name="calendar-check"
      label=${s.anotacoes.reuniao}
      @click=${ue}
    ></kk-icon-button>
    <kk-icon-button
      name="plus"
      label=${s.anotacoes.nova}
      @click=${async()=>{A=await S(),L=!0,i()}}
    ></kk-icon-button>
  `}function fe(e){if(e.id!==null)return n`
    <kk-icon-button
      name="pin"
      variant=${e.fixada?`filled`:`outline`}
      label=${e.fixada?s.anotacoes.desafixar:s.anotacoes.fixar}
      @click=${()=>void $(`fixada`)}
    ></kk-icon-button>
    <kk-icon-button
      name="archive"
      variant=${e.arquivada?`filled`:`outline`}
      label=${e.arquivada?s.anotacoes.restaurar:s.anotacoes.arquivar}
      @click=${()=>void $(`arquivada`)}
    ></kk-icon-button>
    ${R.botaoApresentar()}
    <kk-icon-button
      name="trash"
      label=${s.anotacoes.excluir}
      @click=${()=>void oe()}
    ></kk-icon-button>
  `}var pe={voltarPara(e){return e.args.length===0?`home`:`anotacoes`},titulo(e){if(e.args.length===0)return;let t=P?.titulo.trim()??``;return t===``?s.anotacoes.nova:t},acoes(e){return e.args.length===0?de():P===null?void 0:fe(P)},conteudo(e){let t=U.falhou(e);return t===null?e.args.length===0?ae():P===null?f():se(P):t}};export{pe as telaAnotacoes};