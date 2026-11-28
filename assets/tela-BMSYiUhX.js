import{Ir as e,Mr as t,On as n,Rr as r,_r as i,dr as a,hr as o,kr as s,q as c,sr as l,ur as u,zn as d}from"./index-j-cRtnq5.js";import{n as f}from"./carga-DB7Q1hpK.js";import{t as p}from"./dialogo-Bu_Ag0iW.js";import{_ as m,a as h,b as g,c as _,f as v,g as y,h as b,i as x,l as S,m as C,n as w,o as T,p as E,r as D,s as O,t as k,u as A,v as j,x as M,y as N}from"./dados-Boe32OYk.js";var P=`—`,F=[],I=null,L=[],R=`ativas`,z=``,B=null;async function V(){let e=await E(),n=await O(e);F=e,I=n.fontes,L=n.categoriasFinanceiro,t()}function H(){return{id:0,titulo:``,item:w[0]?.chave??``,ativoId:0,ativoNome:``,dataMeta:l(),prazoFinal:a(30),progressoAtual:0,progressoAlvo:100,concluida:0}}var U=new f(`metas`,async e=>{await V();let[t]=e.args;if(t===void 0)B=null;else if(t===`nova`)B=H();else{let e=F.find(e=>e.id===Number.parseInt(t,10));if(e===void 0){r(`metas`);return}B={id:e.id??0,titulo:e.titulo,item:e.item,ativoId:Number(e.ativo_id)||0,ativoNome:e.ativo_nome,dataMeta:e.data_meta?l(e.data_meta):l(),prazoFinal:e.prazo_final?l(e.prazo_final):a(30),progressoAtual:e.progresso_atual,progressoAlvo:T(e.progresso_alvo,e.item),concluida:e.esta_concluida}}});e(`metas`,()=>U.esquecer());function W(e){let t=N(e,I),a=k.has(e.item),o=S(e,I);return i`
    <div class="meta" data-status=${t}>
      <div class="meta__topo">
        <span class="meta__titulo">${e.titulo}</span>
        <kk-badge variant=${o?`success`:`neutral`} pill>
          ${y(e,I)}%
        </kk-badge>
      </div>

      <span class="meta__categoria">${m(e)}</span>

      <div class="meta__barra" role="presentation">
        <div class="meta__preenchido" style=${`width:${y(e,I)}%`}></div>
      </div>

      <div class="meta__numeros">
        <span>
          ${C(M(e,I),e.item)} /
          ${C(e.progresso_alvo,e.item)}
        </span>
        <span class="meta__prazo">${n.metas.prazo(d(e.prazo_final)||P)}</span>
      </div>

      <div class="meta__acoes">
        ${a?i`
              <span class="meta__auto" title=${n.metas.automaticaAjuda}>
                <kk-icon name="refresh"></kk-icon>${n.metas.automatica}
              </span>
            `:i`
              <kk-icon-button
                name="minus"
                label=${n.metas.diminuir}
                @click=${async()=>{await D(e,-1),await V()}}
              ></kk-icon-button>
              <kk-icon-button
                name="plus"
                label=${n.metas.aumentar}
                @click=${async()=>{await D(e,1),await V()}}
              ></kk-icon-button>
            `}

        <kk-button
          size="small"
          variant=${o?`neutral`:`success`}
          outline
          @click=${async()=>{await x(e),await V()}}
        >
          <kk-icon slot="prefix" name=${o?`rotate`:`check`}></kk-icon>
          ${o?n.metas.reabrir:n.metas.concluir}
        </kk-button>

        <kk-icon-button
          name="pencil"
          label=${n.acoes.editar}
          @click=${()=>r(`metas/${e.id??``}`)}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${n.metas.excluir}
          @click=${()=>void G(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}async function G(e){await p({titulo:n.metas.excluir,texto:n.acervo.excluirTexto,rotuloConfirmar:n.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await A(e.id),c(n.metas.excluida),await V())}function K(){let e=v(F,I,R,z),r=F.filter(e=>!S(e,I)).length;return i`
    <p class="intro">${n.metas.resumo(r,F.length-r)}</p>

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${n.metas.buscar}
        .value=${z}
        @kk-input=${e=>{z=e.target.value,t()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    <div class="chips">
      ${[`ativas`,`concluidas`,`todas`].map(e=>i`
          <button
            class="chip"
            ?data-ativo=${R===e}
            @click=${()=>{R=e,t()}}
          >
            ${n.metas.filtros[e]}
          </button>
        `)}
    </div>

    ${e.length===0?i`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="target"></kk-icon>
            <p>${F.length===0?n.metas.vazio:n.metas.semFiltro}</p>
          </div>
        `:i`<div class="metas">${e.map(e=>W(e))}</div>`}
  `}async function q(){if(B===null)return;if(B.titulo.trim()===``){c(n.metas.informeTitulo,`warning`);return}let e=k.has(B.item),t=Number(B.progressoAlvo)>0?Number(B.progressoAlvo):1,i=h(t,B.item),a=e?0:Math.max(0,Number(B.progressoAtual)),o=_(B.item).precisaAtivo===!0,s={...B.id>0?{id:B.id}:{},titulo:B.titulo,item:B.item,ativo_id:o?B.ativoId:0,ativo_nome:o?B.ativoNome:``,data_meta:B.dataMeta===``?Date.now():u(B.dataMeta),prazo_final:B.prazoFinal===``?Date.now():u(B.prazoFinal),progresso_atual:a,progresso_alvo:i,esta_concluida:+(B.concluida===1||!e&&a>=i)};await j(s),c(n.metas.salva),r(`metas`)}function J(e){let a=_(e.item);return i`
    <div class="formulario">
      <kk-input
        label=${n.metas.titulo}
        placeholder=${n.metas.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{B={...B??e,titulo:t.target.value}}}
      ></kk-input>

      <kk-select
        label=${n.metas.categoria}
        help-text=${k.has(e.item)?n.metas.automaticaAjuda:``}
        .value=${e.item}
        @kk-change=${n=>{B={...B??e,item:n.target.value},t()}}
      >
        ${w.map(e=>i`<kk-option value=${e.chave}>${b(e.chave)}</kk-option>`)}
      </kk-select>

      ${a.precisaAtivo===!0?i`
            <kk-select
              label=${n.metas.ativo}
              .value=${e.ativoId===0?``:String(e.ativoId)}
              @kk-change=${n=>{let r=Number(n.target.value)||0,i=L.find(e=>e.id===r);B={...B??e,ativoId:r,ativoNome:i?.nome??``},t()}}
            >
              <kk-option value="">${n.perfil.selecione}</kk-option>
              ${L.map(e=>i`<kk-option value=${String(e.id??``)}>${e.nome}</kk-option>`)}
            </kk-select>
          `:o}

      <kk-input
        type="number"
        label=${n.metas.alvo(g(e.item))}
        .value=${String(e.progressoAlvo)}
        @kk-input=${t=>{B={...B??e,progressoAlvo:Number(t.target.value)}}}
      ></kk-input>

      <div class="formulario__par">
        <kk-input
          type="date"
          label=${n.metas.inicio}
          .value=${e.dataMeta}
          @kk-change=${t=>{B={...B??e,dataMeta:t.target.value}}}
        ></kk-input>
        <kk-input
          type="date"
          label=${n.metas.prazoFinal}
          .value=${e.prazoFinal}
          @kk-change=${t=>{B={...B??e,prazoFinal:t.target.value}}}
        ></kk-input>
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void q()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.acoes.salvar}
        </kk-button>
        <kk-button @click=${()=>r(`metas`)}>${n.acoes.cancelar}</kk-button>
      </div>
    </div>
  `}var Y={voltarPara(e){return e.args.length===0?`home`:`metas`},titulo(e){if(e.args.length!==0)return B!==null&&B.id>0?n.metas.editar:n.metas.nova},acoes(e){if(!(e.args.length>0))return i`
      <kk-icon-button
        name="plus"
        label=${n.metas.nova}
        @click=${()=>r(`metas/nova`)}
      ></kk-icon-button>
    `},conteudo(e){let t=U.falhou(e);return t===null?e.args.length===0?K():B===null?s():J(B):t}};export{Y as telaMetas};