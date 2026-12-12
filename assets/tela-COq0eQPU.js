import{C as e,Dr as t,Dt as n,Gr as r,Hr as i,Ot as a,St as o,Tr as s,Tt as c,Un as l,Ur as u,Zn as d,bt as f,jt as p,wt as m,xt as h,zr as g}from"./index-BA1CMnt4.js";import{n as _}from"./carga-w_HCzOtO.js";import{r as v}from"./dialogo-F3NtWnQE.js";var y=[],b=f,x=null;async function S(){y=await n(),i()}function C(){let e=o();return{id:null,titulo:e.titulo??``,conteudo:e.conteudo??``,origem:e.origem??`avulso`,referencia:e.referencia??``,refChave:e.ref_chave??null,origemFixa:e.origem!==void 0,criado:null,aviso:``}}var w=new _(`caderno`,async e=>{await S();let[t]=e.args;if(t===void 0)x=null;else if(t===`novo`)x=C();else{let e=Number.parseInt(t,10),n=y.find(t=>t.id===e);if(n===void 0){r(`caderno`);return}x={id:n.id??null,titulo:n.titulo,conteudo:n.conteudo,origem:n.origem,referencia:n.referencia,refChave:n.ref_chave,origemFixa:!1,criado:n.criado,aviso:``}}});u(`caderno`,()=>w.esquecer());function T(e){return e===void 0||e===0?`—`:d(e)}function E(e){let n=a(e.origem);return t`
    <div class="cartao cartao--parado" style=${`--cor:${n.cor}`}>
      <span class="cartao__topo">
        <span class="cartao__selo">
          <kk-icon name=${n.icone}></kk-icon>${n.rotulo}
        </span>
        <span class="cartao__data">${T(e.atualizado)}</span>
      </span>

      <span class="cartao__titulo">${e.titulo}</span>
      ${e.referencia===``?s:t`<span class="cartao__referencia">${e.referencia}</span>`}
      <p class="cartao__texto">${e.conteudo}</p>

      <span class="cartao__rodape">
        <kk-button size="small" @click=${()=>r(`caderno/${e.id??``}`)}>
          <kk-icon slot="prefix" name="pencil"></kk-icon>${l.acoes.editar}
        </kk-button>
        <kk-button
          size="small"
          variant="danger"
          outline
          @click=${()=>void D(e)}
        >
          <kk-icon slot="prefix" name="trash"></kk-icon>
        </kk-button>
      </span>
    </div>
  `}async function D(e){let t=e.id;t!==void 0&&await v({titulo:l.caderno.excluir,operacao:()=>m(t),feito:l.caderno.excluida})&&await S()}function O(){let e=c(y,b);return t`
    <p class="intro">${l.caderno.intro}</p>

    <div class="filtros">
      <kk-select
        .value=${b.origem}
        @kk-change=${e=>{b={...b,origem:e.target.value},i()}}
      >
        <kk-option value="todas">${l.caderno.todasOrigens}</kk-option>
        ${Object.keys(h).map(e=>t`<kk-option value=${e}>${a(e).rotulo}</kk-option>`)}
      </kk-select>

      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${l.caderno.buscar}
        .value=${b.busca}
        @kk-input=${e=>{b={...b,busca:e.target.value},i()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${e.length===0?t`
          <kk-empty-state icon="book-2">
            ${y.length===0?l.caderno.vazio:l.caderno.semFiltro}
          </kk-empty-state>
        `:t`<div class="cartoes cartoes--duas">${e.map(e=>E(e))}</div>`}
  `}async function k(){if(x===null)return;if(x.conteudo.trim()===``){x={...x,aviso:l.caderno.semConteudo},i();return}let t=Date.now(),n={...x.id===null?{}:{id:x.id},titulo:x.titulo.trim()||a(x.origem).rotulo,conteudo:x.conteudo.trim(),origem:x.origem,referencia:x.referencia,ref_chave:x.refChave,criado:x.criado??t,atualizado:t};await p(n),e(l.caderno.salva),r(`caderno`)}function A(e){return t`
    <div class="editor">
      ${e.origemFixa?s:t`
          <kk-select
            label=${l.caderno.origem}
            .value=${e.origem}
            @kk-change=${t=>{x={...x??e,origem:t.target.value},i()}}
          >
            ${Object.keys(h).map(e=>t`<kk-option value=${e}>${a(e).rotulo}</kk-option>`)}
          </kk-select>
          `}

      <kk-input
        label=${l.caderno.titulo}
        placeholder=${l.caderno.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{x={...x??e,titulo:t.target.value}}}
      ></kk-input>

      <kk-input
        label=${l.caderno.referencia}
        placeholder=${l.caderno.referenciaPlaceholder}
        .value=${e.referencia}
        @kk-input=${t=>{x={...x??e,referencia:t.target.value}}}
      ></kk-input>

      <kk-textarea
        label=${l.caderno.conteudo}
        rows="6"
        resize="auto"
        placeholder=${l.caderno.conteudoPlaceholder}
        .value=${e.conteudo}
        @kk-input=${t=>{x={...x??e,conteudo:t.target.value}}}
      ></kk-textarea>

      ${e.aviso===``?s:t`
            <kk-alert open variant="warning">
              <kk-icon slot="icon" name="alert-triangle"></kk-icon>${e.aviso}
            </kk-alert>
          `}

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void k()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${l.acoes.salvar}
        </kk-button>
        <kk-button @click=${()=>r(`caderno`)}>${l.acoes.cancelar}</kk-button>
      </div>
    </div>
  `}var j={voltarPara(e){return e.args.length===0?`home`:`caderno`},titulo(e){if(e.args.length!==0)return x?.id===null?l.caderno.nova:l.caderno.editar},acoes(e){if(!(e.args.length>0))return t`
      <kk-icon-button
        name="plus"
        label=${l.caderno.nova}
        @click=${()=>r(`caderno/novo`)}
      ></kk-icon-button>
    `},conteudo(e){let t=w.falhou(e);return t===null?e.args.length===0?O():x===null?g():A(x):t}};export{j as telaCaderno};