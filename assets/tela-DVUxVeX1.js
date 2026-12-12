import{C as e,Dr as t,Gr as n,Hr as r,Tr as i,Un as a,Ur as o,_r as s,br as c,er as l,xr as u,zr as d}from"./index-BA1CMnt4.js";import{n as f}from"./carga-w_HCzOtO.js";import{r as p}from"./dialogo-F3NtWnQE.js";import{_ as m,a as h,b as g,c as _,f as v,g as y,h as b,i as x,l as S,m as C,n as w,o as T,p as E,r as D,s as O,t as k,u as A,v as j,x as M,y as N}from"./dados-BjbEWx_B.js";var P=`—`,F=[],I=null,L=[],R=`ativas`,z=``,B=null;async function V(){let e=await E(),t=await O(e);F=e,I=t.fontes,L=t.categoriasFinanceiro,r()}function H(){return{id:0,titulo:``,item:w[0]?.chave??``,ativoId:0,ativoNome:``,dataMeta:s(),prazoFinal:u(30),progressoAtual:0,progressoAlvo:100,concluida:0}}var U=new f(`metas`,async e=>{await V();let[t]=e.args;if(t===void 0)B=null;else if(t===`nova`)B=H();else{let e=F.find(e=>e.id===Number.parseInt(t,10));if(e===void 0){n(`metas`);return}B={id:e.id??0,titulo:e.titulo,item:e.item,ativoId:Number(e.ativo_id)||0,ativoNome:e.ativo_nome,dataMeta:e.data_meta?s(e.data_meta):s(),prazoFinal:e.prazo_final?s(e.prazo_final):u(30),progressoAtual:e.progresso_atual,progressoAlvo:T(e.progresso_alvo,e.item),concluida:e.esta_concluida}}});o(`metas`,()=>U.esquecer());function W(e){let r=N(e,I),i=k.has(e.item),o=S(e,I);return t`
    <div class="meta" data-status=${r}>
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
        <span class="meta__prazo">${a.metas.prazo(l(e.prazo_final)||P)}</span>
      </div>

      <div class="meta__acoes">
        ${i?t`
              <span class="meta__auto" title=${a.metas.automaticaAjuda}>
                <kk-icon name="refresh"></kk-icon>${a.metas.automatica}
              </span>
            `:t`
              <kk-icon-button
                name="minus"
                label=${a.metas.diminuir}
                @click=${async()=>{await D(e,-1),await V()}}
              ></kk-icon-button>
              <kk-icon-button
                name="plus"
                label=${a.metas.aumentar}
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
          ${o?a.metas.reabrir:a.metas.concluir}
        </kk-button>

        <kk-icon-button
          name="pencil"
          label=${a.acoes.editar}
          @click=${()=>n(`metas/${e.id??``}`)}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${a.metas.excluir}
          @click=${()=>void G(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}async function G(e){let t=e.id;t!==void 0&&await p({titulo:a.metas.excluir,operacao:()=>A(t),feito:a.metas.excluida})&&await V()}function K(){let e=v(F,I,R,z),n=F.filter(e=>!S(e,I)).length;return t`
    <p class="intro">${a.metas.resumo(n,F.length-n)}</p>

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${a.metas.buscar}
        .value=${z}
        @kk-input=${e=>{z=e.target.value,r()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    <div class="chips">
      ${[`ativas`,`concluidas`,`todas`].map(e=>t`
          <button
            class="chip"
            ?data-ativo=${R===e}
            @click=${()=>{R=e,r()}}
          >
            ${a.metas.filtros[e]}
          </button>
        `)}
    </div>

    ${e.length===0?t`
          <kk-empty-state icon="target">
            ${F.length===0?a.metas.vazio:a.metas.semFiltro}
          </kk-empty-state>
        `:t`<div class="metas">${e.map(e=>W(e))}</div>`}
  `}async function q(){if(B===null)return;if(B.titulo.trim()===``){e(a.metas.informeTitulo,`warning`);return}let t=k.has(B.item),r=Number(B.progressoAlvo)>0?Number(B.progressoAlvo):1,i=h(r,B.item),o=t?0:Math.max(0,Number(B.progressoAtual)),s=_(B.item).precisaAtivo===!0,l={...B.id>0?{id:B.id}:{},titulo:B.titulo,item:B.item,ativo_id:s?B.ativoId:0,ativo_nome:s?B.ativoNome:``,data_meta:B.dataMeta===``?Date.now():c(B.dataMeta),prazo_final:B.prazoFinal===``?Date.now():c(B.prazoFinal),progresso_atual:o,progresso_alvo:i,esta_concluida:+(B.concluida===1||!t&&o>=i)};await j(l),e(a.metas.salva),n(`metas`)}function J(e){let o=_(e.item);return t`
    <div class="formulario">
      <kk-input
        label=${a.metas.titulo}
        placeholder=${a.metas.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{B={...B??e,titulo:t.target.value}}}
      ></kk-input>

      <kk-select
        label=${a.metas.categoria}
        help-text=${k.has(e.item)?a.metas.automaticaAjuda:``}
        .value=${e.item}
        @kk-change=${t=>{B={...B??e,item:t.target.value},r()}}
      >
        ${w.map(e=>t`<kk-option value=${e.chave}>${b(e.chave)}</kk-option>`)}
      </kk-select>

      ${o.precisaAtivo===!0?t`
            <kk-select
              label=${a.metas.ativo}
              .value=${e.ativoId===0?``:String(e.ativoId)}
              @kk-change=${t=>{let n=Number(t.target.value)||0,i=L.find(e=>e.id===n);B={...B??e,ativoId:n,ativoNome:i?.nome??``},r()}}
            >
              <kk-option value="">${a.perfil.selecione}</kk-option>
              ${L.map(e=>t`<kk-option value=${String(e.id??``)}>${e.nome}</kk-option>`)}
            </kk-select>
          `:i}

      <kk-input
        type="number"
        label=${a.metas.alvo(g(e.item))}
        .value=${String(e.progressoAlvo)}
        @kk-input=${t=>{B={...B??e,progressoAlvo:Number(t.target.value)}}}
      ></kk-input>

      <div class="formulario__par">
        <kk-input
          type="date"
          label=${a.metas.inicio}
          .value=${e.dataMeta}
          @kk-change=${t=>{B={...B??e,dataMeta:t.target.value}}}
        ></kk-input>
        <kk-input
          type="date"
          label=${a.metas.prazoFinal}
          .value=${e.prazoFinal}
          @kk-change=${t=>{B={...B??e,prazoFinal:t.target.value}}}
        ></kk-input>
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void q()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${a.acoes.salvar}
        </kk-button>
        <kk-button @click=${()=>n(`metas`)}>${a.acoes.cancelar}</kk-button>
      </div>
    </div>
  `}var Y={voltarPara(e){return e.args.length===0?`home`:`metas`},titulo(e){if(e.args.length!==0)return B!==null&&B.id>0?a.metas.editar:a.metas.nova},acoes(e){if(!(e.args.length>0))return t`
      <kk-icon-button
        name="plus"
        label=${a.metas.nova}
        @click=${()=>n(`metas/nova`)}
      ></kk-icon-button>
    `},conteudo(e){let t=U.falhou(e);return t===null?e.args.length===0?K():B===null?d():J(B):t}};export{Y as telaMetas};