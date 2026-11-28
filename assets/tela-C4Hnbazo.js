import{Ft as e,Ht as t,In as n,Ir as r,It as i,Mr as a,Mt as o,Nt as s,On as c,Rr as l,Rt as u,_r as d,hr as f,jt as p,kr as m,q as h,zt as g}from"./index-j-cRtnq5.js";import{n as _}from"./carga-DB7Q1hpK.js";import{t as v}from"./dialogo-Bu_Ag0iW.js";var y=[],b=p,x=null;async function S(){y=await u(),a()}function C(){let e=s();return{id:null,titulo:e.titulo??``,conteudo:e.conteudo??``,origem:e.origem??`avulso`,referencia:e.referencia??``,refChave:e.ref_chave??null,origemFixa:e.origem!==void 0,criado:null,aviso:``}}var w=new _(`caderno`,async e=>{await S();let[t]=e.args;if(t===void 0)x=null;else if(t===`novo`)x=C();else{let e=Number.parseInt(t,10),n=y.find(t=>t.id===e);if(n===void 0){l(`caderno`);return}x={id:n.id??null,titulo:n.titulo,conteudo:n.conteudo,origem:n.origem,referencia:n.referencia,refChave:n.ref_chave,origemFixa:!1,criado:n.criado,aviso:``}}});r(`caderno`,()=>w.esquecer());function T(e){return e===void 0||e===0?`—`:n(e)}function E(e){let t=g(e.origem);return d`
    <div class="cartao cartao--parado" style=${`--cor:${t.cor}`}>
      <span class="cartao__topo">
        <span class="cartao__selo">
          <kk-icon name=${t.icone}></kk-icon>${t.rotulo}
        </span>
        <span class="cartao__data">${T(e.atualizado)}</span>
      </span>

      <span class="cartao__titulo">${e.titulo}</span>
      ${e.referencia===``?f:d`<span class="cartao__referencia">${e.referencia}</span>`}
      <p class="cartao__texto">${e.conteudo}</p>

      <span class="cartao__rodape">
        <kk-button size="small" @click=${()=>l(`caderno/${e.id??``}`)}>
          <kk-icon slot="prefix" name="pencil"></kk-icon>${c.acoes.editar}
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
  `}async function D(t){await v({titulo:c.caderno.excluir,texto:c.acervo.excluirTexto,rotuloConfirmar:c.acoes.excluir,variante:`danger`})&&t.id!==void 0&&(await e(t.id),h(c.caderno.excluida),await S())}function O(){let e=i(y,b);return d`
    <p class="intro">${c.caderno.intro}</p>

    <div class="filtros">
      <kk-select
        .value=${b.origem}
        @kk-change=${e=>{b={...b,origem:e.target.value},a()}}
      >
        <kk-option value="todas">${c.caderno.todasOrigens}</kk-option>
        ${Object.keys(o).map(e=>d`<kk-option value=${e}>${g(e).rotulo}</kk-option>`)}
      </kk-select>

      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${c.caderno.buscar}
        .value=${b.busca}
        @kk-input=${e=>{b={...b,busca:e.target.value},a()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${e.length===0?d`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="book-2"></kk-icon>
            <p>${y.length===0?c.caderno.vazio:c.caderno.semFiltro}</p>
          </div>
        `:d`<div class="cartoes cartoes--duas">${e.map(e=>E(e))}</div>`}
  `}async function k(){if(x===null)return;if(x.conteudo.trim()===``){x={...x,aviso:c.caderno.semConteudo},a();return}let e=Date.now(),n={...x.id===null?{}:{id:x.id},titulo:x.titulo.trim()||g(x.origem).rotulo,conteudo:x.conteudo.trim(),origem:x.origem,referencia:x.referencia,ref_chave:x.refChave,criado:x.criado??e,atualizado:e};await t(n),h(c.caderno.salva),l(`caderno`)}function A(e){return d`
    <div class="editor">
      ${e.origemFixa?f:d`
          <kk-select
            label=${c.caderno.origem}
            .value=${e.origem}
            @kk-change=${t=>{x={...x??e,origem:t.target.value},a()}}
          >
            ${Object.keys(o).map(e=>d`<kk-option value=${e}>${g(e).rotulo}</kk-option>`)}
          </kk-select>
          `}

      <kk-input
        label=${c.caderno.titulo}
        placeholder=${c.caderno.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{x={...x??e,titulo:t.target.value}}}
      ></kk-input>

      <kk-input
        label=${c.caderno.referencia}
        placeholder=${c.caderno.referenciaPlaceholder}
        .value=${e.referencia}
        @kk-input=${t=>{x={...x??e,referencia:t.target.value}}}
      ></kk-input>

      <kk-textarea
        label=${c.caderno.conteudo}
        rows="6"
        resize="auto"
        placeholder=${c.caderno.conteudoPlaceholder}
        .value=${e.conteudo}
        @kk-input=${t=>{x={...x??e,conteudo:t.target.value}}}
      ></kk-textarea>

      ${e.aviso===``?f:d`
            <kk-alert open variant="warning">
              <kk-icon slot="icon" name="alert-triangle"></kk-icon>${e.aviso}
            </kk-alert>
          `}

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void k()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${c.acoes.salvar}
        </kk-button>
        <kk-button @click=${()=>l(`caderno`)}>${c.acoes.cancelar}</kk-button>
      </div>
    </div>
  `}var j={voltarPara(e){return e.args.length===0?`home`:`caderno`},titulo(e){if(e.args.length!==0)return x?.id===null?c.caderno.nova:c.caderno.editar},acoes(e){if(!(e.args.length>0))return d`
      <kk-icon-button
        name="plus"
        label=${c.caderno.nova}
        @click=${()=>l(`caderno/novo`)}
      ></kk-icon-button>
    `},conteudo(e){let t=w.falhou(e);return t===null?e.args.length===0?O():x===null?m():A(x):t}};export{j as telaCaderno};