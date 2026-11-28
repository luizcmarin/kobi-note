import{Ir as e,Ln as t,Lr as n,Mr as r,On as i,Rr as a,Z as o,_r as s,hr as c,jr as l,kr as ee,n as u,q as d}from"./index-j-cRtnq5.js";import{n as f}from"./carga-DB7Q1hpK.js";import{t as p}from"./foco-C3cOM4U_.js";import{n as m}from"./ref-D57eWSjC.js";import{n as h,t as g}from"./editor-DfIyASid.js";import{r as _,t as v}from"./dialogo-Bu_Ag0iW.js";import{t as y}from"./leitura-BZNrP9uz.js";import{_ as b,c as x,d as S,f as C,g as w,i as T,m as E,n as D,o as O,p as te,s as ne,u as re}from"./dados-DsrdISt1.js";var ie=400,k=1200,A=[],j=[],M=[],N=T,P=null,F,I,L=!1,R=new y;function z(e){return A.find(t=>t.chave===e)?.rotulo??e}function B(e){return A.find(t=>t.chave===e)?.conteudo}async function V(){M=await re(N),r()}async function H(e,t){if(R.fechar(),e===null){let e=B(t);P={id:null,titulo:``,conteudo:e??``,tipoModelo:e===void 0?D:t,pastaId:null,fixada:!1,arquivada:!1,status:``}}else{let t=await E(e);if(t===void 0){a(`anotacoes`);return}P={id:t.id??null,titulo:t.titulo,conteudo:t.conteudo,tipoModelo:t.tipo_modelo,pastaId:t.pasta_id,fixada:t.esta_fixada===1,arquivada:t.esta_arquivada===1,status:``}}r(),g(P.conteudo)}var U=new f(`anotacoes`,async e=>{await X(),[A,j]=await Promise.all([S(),C()]);let t=e.args[0];t===void 0?(P=null,await V()):t===`nova`?await H(null,e.args[1]??`LIVRE`):await H(Number.parseInt(t,10),D)});e(`anotacoes`,()=>{X(),U.esquecer()}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&X()});function ae(e){N={...N,busca:e},clearTimeout(F),F=setTimeout(()=>void V(),ie)}function W(e){N={...N,...e},V()}async function G(){let e=await _({titulo:i.pasta.nova,texto:i.pasta.novaTexto,placeholder:i.pasta.placeholder,rotuloConfirmar:i.acoes.criar,erroVazio:i.pasta.erroVazio});e!==null&&(await O(e),j=await C(),r())}async function K(e){let t=await _({titulo:i.pasta.renomear,valor:e.nome,placeholder:i.pasta.placeholder,rotuloConfirmar:i.acoes.renomear,erroVazio:i.pasta.erroVazio});t!==null&&t!==e.nome&&(await w(e,t),j=await C(),await V())}async function q(e){await v({titulo:i.pasta.excluir,texto:i.pasta.excluirTexto,rotuloConfirmar:i.acoes.excluir,variante:`danger`})&&(await x(e),j=await C(),N.pastaId===e&&(N={...N,pastaId:null}),P?.pastaId===e&&(P={...P,pastaId:null}),await V())}function J(e){let n=h(e.conteudo,150);return s`
    <button
      class="cartao"
      ?data-fixada=${e.esta_fixada===1}
      @click=${()=>a(`anotacoes/${e.id??``}`)}
    >
      <span class="cartao__topo">
        ${e.esta_fixada===1?s`<kk-icon class="cartao__pino" name="pin" variant="filled"></kk-icon>`:c}
        <span class="cartao__titulo">${e.titulo||i.anotacoes.semTitulo}</span>
      </span>

      ${n===``?c:s`<span class="cartao__previa">${n}</span>`}

      <span class="cartao__rodape">
        ${e.tipo_modelo===`LIVRE`?c:s`<kk-badge variant="neutral" pill>${z(e.tipo_modelo)}</kk-badge>`}
        <span class="cartao__data">${t(e.data_modificacao)}</span>
      </span>
    </button>
  `}function oe(){let e=j.find(e=>e.id===N.pastaId);return s`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${i.anotacoes.buscar}
        .value=${N.busca}
        @kk-input=${e=>ae(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>

      <kk-select
        .value=${N.modeloChave}
        placeholder=${i.anotacoes.todosModelos}
        @kk-change=${e=>W({modeloChave:e.target.value})}
      >
        <kk-option value="">${i.anotacoes.todosModelos}</kk-option>
        ${A.map(e=>s`<kk-option value=${e.chave}>${e.rotulo}</kk-option>`)}
      </kk-select>
    </div>

    <div class="chips">
      <button
        class="chip"
        ?data-ativo=${N.pastaId===null&&!N.arquivadas}
        @click=${()=>W({pastaId:null,arquivadas:!1})}
      >
        ${i.anotacoes.todas}
      </button>

      ${j.map(e=>s`
          <button
            class="chip"
            ?data-ativo=${N.pastaId===e.id}
            @click=${()=>W({pastaId:e.id??null,arquivadas:!1})}
          >
            ${e.nome}
          </button>
        `)}

      <button
        class="chip"
        ?data-ativo=${N.arquivadas}
        @click=${()=>W({arquivadas:!0,pastaId:null})}
      >
        <kk-icon name="archive"></kk-icon>${i.anotacoes.arquivadas}
      </button>

      <button class="chip" title=${i.pasta.nova} @click=${()=>void G()}>
        <kk-icon name="folder-plus"></kk-icon>
      </button>
    </div>

    ${e===void 0?c:s`
          <div class="pasta-acoes">
            <span class="pasta-acoes__nome">
              <kk-icon name="folder"></kk-icon>${e.nome}
            </span>
            <kk-button size="small" @click=${()=>void K(e)}>
              <kk-icon slot="prefix" name="pencil"></kk-icon>${i.acoes.renomear}
            </kk-button>
            <kk-button
              size="small"
              variant="danger"
              outline
              @click=${()=>void q(e.id??0)}
            >
              <kk-icon slot="prefix" name="trash"></kk-icon>${i.acoes.excluir}
            </kk-button>
          </div>
        `}

    ${M.length===0?s`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="notes"></kk-icon>
            <p>${N.arquivadas?i.anotacoes.semArquivadas:i.anotacoes.semAnotacoes}</p>
          </div>
        `:s`<div class="cartoes">${M.map(e=>J(e))}</div>`}

    <kk-dialog
      label=${i.anotacoes.escolhaModelo}
      ?open=${L}
      @kk-after-hide=${e=>{e.target===e.currentTarget&&(L=!1)}}
    >
      <div class="modelos">
        ${A.map(e=>s`
            <button
              class="modelo"
              @click=${()=>{L=!1,a(`anotacoes/nova/${e.chave}`)}}
            >
              <kk-icon name=${e.chave===`LIVRE`?`file-text`:`template`}></kk-icon>
              <span>${e.rotulo}</span>
            </button>
          `)}
      </div>
    </kk-dialog>
  `}function Y(){P!==null&&(P={...P,status:i.anotacoes.salvando},r(),clearTimeout(I),I=setTimeout(()=>{I=void 0,Z()},k))}async function X(){I!==void 0&&(clearTimeout(I),I=void 0,await Z())}async function Z(){if(P===null)return;if(P.titulo.trim()===``){P={...P,status:i.anotacoes.informeTitulo},r();return}let e=Date.now(),a={titulo:P.titulo,conteudo:P.conteudo,tipo_modelo:P.tipoModelo,pasta_id:P.pastaId,esta_fixada:+!!P.fixada,esta_arquivada:+!!P.arquivada,data_modificacao:e,...P.id===null?{data_criacao:e}:{id:P.id}},o;try{o=await b(a)}catch(e){console.error(`Anotações: a gravação falhou.`,e),P!==null&&(P={...P,status:l(e)}),r();return}if(P!==null){if(P.id===null){P={...P,id:o};let e=n();e.modulo===`anotacoes`&&e.args[0]===`nova`&&history.replaceState(null,``,`#/anotacoes/${o}`)}P={...P,status:i.anotacoes.salvoAs(t(e))},r()}}async function Q(e){P!==null&&(P=e===`fixada`?{...P,fixada:!P.fixada}:{...P,arquivada:!P.arquivada},r(),P.id!==null&&await Z())}async function se(){let e=P?.id;e!=null&&await v({titulo:i.anotacoes.excluir,texto:i.anotacoes.excluirTexto,rotuloConfirmar:i.acoes.excluir,variante:`danger`})&&(clearTimeout(I),I=void 0,await ne(e),d(i.anotacoes.excluida),a(`anotacoes`))}function $(e){return s`
    <div class="editor editor--cheio">
      <kk-input
        ${e.id===null?m(p):c}
        class="editor__titulo"
        placeholder=${i.anotacoes.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{P={...e,titulo:t.target.value},Y()}}
      ></kk-input>

      <div class="chips">
        <button
          class="chip"
          ?data-ativo=${e.pastaId===null}
          @click=${()=>{P={...e,pastaId:null},Y()}}
        >
          ${i.anotacoes.semPasta}
        </button>

        ${j.map(t=>s`
            <button
              class="chip"
              ?data-ativo=${e.pastaId===t.id}
              @click=${()=>{P={...e,pastaId:t.id??null},Y()}}
            >
              ${t.nome}
            </button>
          `)}

        <button class="chip" title=${i.pasta.nova} @click=${()=>void G()}>
          <kk-icon name="folder-plus"></kk-icon>
        </button>
      </div>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{P={...e,conteudo:t.detail.value},Y()}}
      ></kk-editor>
    </div>

    ${le(e)}
  `}function ce(e){return`${e.titulo}. ${e.conteudo}`}function le(e){return R.overlay(s`
      <h1>${e.titulo||i.anotacoes.semTitulo}</h1>
      <div class="prosa">${o(u(e.conteudo))}</div>
    `,()=>ce(e))}function ue(){a(`anotacoes/nova/${te()}`)}function de(){return s`
    <kk-icon-button
      name="calendar-check"
      label=${i.anotacoes.reuniao}
      @click=${ue}
    ></kk-icon-button>
    <kk-icon-button
      name="plus"
      label=${i.anotacoes.nova}
      @click=${async()=>{A=await S(),L=!0,r()}}
    ></kk-icon-button>
  `}function fe(e){if(e.id!==null)return s`
    <kk-icon-button
      name="pin"
      variant=${e.fixada?`filled`:`outline`}
      label=${e.fixada?i.anotacoes.desafixar:i.anotacoes.fixar}
      @click=${()=>void Q(`fixada`)}
    ></kk-icon-button>
    <kk-icon-button
      name="archive"
      variant=${e.arquivada?`filled`:`outline`}
      label=${e.arquivada?i.anotacoes.restaurar:i.anotacoes.arquivar}
      @click=${()=>void Q(`arquivada`)}
    ></kk-icon-button>
    ${R.botaoApresentar()}
    <kk-icon-button
      name="trash"
      label=${i.anotacoes.excluir}
      @click=${()=>void se()}
    ></kk-icon-button>
  `}var pe={voltarPara(e){return e.args.length===0?`home`:`anotacoes`},titulo(e){if(e.args.length===0)return;let t=P?.titulo.trim()??``;return t===``?i.anotacoes.nova:t},acoes(e){return e.args.length===0?de():P===null?void 0:fe(P)},conteudo(e){let t=U.falhou(e);return t===null?e.args.length===0?oe():P===null?ee():$(P):t}};export{pe as telaAnotacoes};