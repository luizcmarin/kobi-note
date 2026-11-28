import{Mr as e,On as t,Un as n,_r as r,hr as i,q as a,sr as o,zn as s}from"./index-j-cRtnq5.js";import{t as c}from"./carga-DB7Q1hpK.js";import{r as l,t as u}from"./dialogo-Bu_Ag0iW.js";import{a as ee,c as te,d as ne,f as re,i as ie,l as ae,o as d,p as oe,s as se,t as ce,u as le}from"./cofre-DBGWDWKM.js";import{a as ue,d as f,f as de,i as p,n as m}from"./dados-CMbokwWF.js";import{_ as h,a as fe,c as pe,f as me,g as he,h as ge,i as _e,l as ve,m as ye,n as be,o as xe,p as Se,r as Ce,s as g,t as _,u as v,v as y}from"./estoque-SHvjPTFN.js";import{a as b,c as x,i as S,l as C,n as w,o as T,r as E,s as D,t as O,u as k}from"./kits-kTTMLENe.js";var A=[],j={},M=[],N=ve(),P=new Set,F=new Set,I=!1,L=``,R=null,z=null,B=null,V=[],H=``,U=!1,W=null;async function G(){[A,M]=await Promise.all([w(),xe()]),j=T(),e()}var we=new c(`prep`,async()=>{Te(),await G()});function K(e){let t=e.args[0];return t===`estoque`||t===`cofre`?t:`kits`}function q(){B=null,V=[],H=``,J()}function J(){W!==null&&URL.revokeObjectURL(W.url),W=null}var Y=!1;function Te(){Y||(Y=!0,addEventListener(`hashchange`,()=>{let e=location.hash.replace(/^#\/?/,``).split(`/`);(e[0]!==`prep`||e[1]!==`cofre`)&&q()}))}function Ee(n,a){let o=S(j,n,a.id),c=[a.quantidade,a.observacoes,a.data_vencimento===0?``:t.prep.vence(s(a.data_vencimento))].filter(e=>e!==``).join(` · `);return r`
    <div class="registro" ?data-marcado=${o}>
      <span class="registro__avatar">
        <kk-icon name=${o?`circle-check`:`circle`}></kk-icon>
      </span>

      <button
        class="registro__alvo"
        aria-pressed=${o}
        @click=${()=>{j=O(j,n,a.id),e()}}
      >
        <span class="registro__topo">
          <span class="registro__titulo">${a.descricao}</span>
        </span>
        ${c===``?i:r`<span class="registro__resumo">${c}</span>`}
      </button>
    </div>
  `}function De(){return A.length===0?r`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="clipboard-list"></kk-icon>
        <p>${t.prep.semKits}</p>
      </div>
    `:r`
    <div class="grupos">
      ${A.map(n=>{let a=String(n.id),o=P.has(a),s=b(j,n);return r`
          <div class="grupo" ?data-completo=${s}>
            <button
              type="button"
              class="grupo__alvo"
              aria-expanded=${o}
              @click=${()=>{let t=new Set(P);t.delete(a)||t.add(a),P=t,e()}}
            >
              <span class="grupo__emoji">${n.icone===``?`📋`:n.icone}</span>
              <span class="grupo__nome">${n.nome}</span>
              <span class="grupo__contagem">
                ${D(j,n)}/${n.itens.length}
              </span>
              <kk-icon name=${o?`chevron-up`:`chevron-down`}></kk-icon>
            </button>

            ${n.itens.length===0?i:r`
                  <div class="progresso-leitura__barra" role="presentation">
                    <div
                      class="progresso-leitura__preenchido"
                      style=${`width:${C(j,n)}%`}
                    ></div>
                  </div>
                `}

            ${o?r`
                  <div class="registros">
                    ${n.itens.map(e=>Ee(n,e))}
                  </div>

                  <div class="grupo__acoes">
                    <kk-icon-button
                      name="pencil"
                      label=${t.acoes.editar}
                      @click=${()=>void Ae(n)}
                    ></kk-icon-button>
                    <kk-icon-button
                      name="trash"
                      label=${t.acoes.excluir}
                      @click=${()=>void Oe(n)}
                    ></kk-icon-button>
                  </div>
                `:i}
          </div>
        `})}
    </div>
  `}async function Oe(e){await u({titulo:t.prep.excluirKit,texto:t.acervo.excluirTexto,rotuloConfirmar:t.acoes.excluir,variante:`danger`})&&(j=await E(e,j),a(t.prep.kitExcluido),await G())}function X(){return{id:0,descricao:``,quantidade:``,observacoes:``,vencimento:``}}function ke(){return{id:0,nome:``,icone:``,itens:[X()],criacao:0}}async function Ae(t){if(t.id===void 0)return;let n=await x(t.id)??t;R={id:n.id??0,nome:n.nome,icone:n.icone,criacao:n.data_criacao,itens:n.itens.length===0?[X()]:n.itens.map(e=>({id:e.id,descricao:e.descricao,quantidade:e.quantidade,observacoes:e.observacoes,vencimento:e.data_vencimento===0?``:o(e.data_vencimento)}))},e()}function je(n){let i=e=>{R={...R??n,...e}},a=(e,t,r)=>{i({itens:(R??n).itens.map((n,i)=>i===e?{...n,[t]:r}:n)})};return r`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${n.id>0?t.prep.editarKit:t.prep.novoKit}
      </h2>

      <kk-input
        label=${t.prep.nomeDoKit}
        .value=${n.nome}
        @kk-input=${e=>i({nome:e.target.value})}
      ></kk-input>

      <h3 class="secao">${t.prep.emoji}</h3>
      <p class="formulario__ajuda">${t.prep.emojiAjuda}</p>
      <div class="chips chips--em-linha">
        ${ue.map(t=>r`
            <button
              type="button"
              class="chip chip--emoji"
              ?data-ativo=${n.icone===t}
              title=${t}
              @click=${()=>{i({icone:n.icone===t?``:t}),e()}}
            >
              ${t}
            </button>
          `)}
      </div>

      <h3 class="secao">${t.prep.itens}</h3>

      ${n.itens.map((e,n)=>r`
          <div class="item-editor">
            <div class="item-editor__topo">
              <kk-input
                class="item-editor__descricao"
                placeholder=${t.prep.descricaoDoItem}
                .value=${e.descricao}
                @kk-input=${e=>a(n,`descricao`,e.target.value)}
              ></kk-input>
              <kk-icon-button
                name="trash"
                label=${t.prep.removerItem}
                @click=${()=>void Me(n)}
              ></kk-icon-button>
            </div>

            <div class="formulario__par">
              <kk-input
                size="small"
                placeholder=${t.prep.quantidade}
                .value=${e.quantidade}
                @kk-input=${e=>a(n,`quantidade`,e.target.value)}
              ></kk-input>
              <kk-input
                size="small"
                type="date"
                .value=${e.vencimento}
                @kk-change=${e=>a(n,`vencimento`,e.target.value)}
              ></kk-input>
            </div>

            <kk-input
              size="small"
              placeholder=${t.prep.observacoes}
              .value=${e.observacoes}
              @kk-input=${e=>a(n,`observacoes`,e.target.value)}
            ></kk-input>
          </div>
        `)}

      <kk-button
        outline
        @click=${()=>{i({itens:[...(R??n).itens,X()]}),e()}}
      >
        <kk-icon slot="prefix" name="plus"></kk-icon>${t.prep.adicionarItem}
      </kk-button>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Ne()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${t.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{R=null,e()}}
        >
          ${t.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function Me(n){await u({titulo:t.prep.removerItem,texto:t.prep.removerItemTexto,rotuloConfirmar:t.acoes.excluir,variante:`danger`})&&R!==null&&(R={...R,itens:R.itens.filter((e,t)=>t!==n)},e())}async function Ne(){let n=R;if(n===null)return;let r=n.itens.some(e=>e.descricao.trim()!==``);n.nome.trim()===``&&!r?(R=null,e()):(await k(n),R=null,a(t.prep.kitSalvo),await G())}function Pe(){return{id:0,item:``,categoria:p,quantidade:1,peso:0,kcal:0,vencimento:``}}async function Fe(){let e=z;e!==null&&(await ge({...e.id>0?{id:e.id}:{},item:e.item.trim(),categoria:e.categoria===``?p:e.categoria,quantidade:Number(e.quantidade),peso_unitario:Number(e.peso),calorias_por_100g:Number(e.kcal),data_vencimento:e.vencimento===``?0:Ie(e.vencimento)}),z=null,a(t.prep.itemSalvo),await G())}function Ie(e){let[t=1970,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getTime()}function Le(n){let i=e=>{z={...z??n,...e}};return r`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${n.id>0?t.prep.editarItem:t.prep.novoItem}
      </h2>

      <kk-input
        label=${t.prep.item}
        .value=${n.item}
        @kk-input=${e=>i({item:e.target.value})}
      ></kk-input>

      <kk-select
        label=${t.prep.categoria}
        .value=${String(Math.max(0,m.findIndex(e=>e.nome===n.categoria)))}
        @kk-change=${e=>{let t=Number(e.target.value);i({categoria:m[t]?.nome??p})}}
      >
        ${m.map((e,t)=>r`
            <kk-option value=${String(t)}>${e.emoji} ${e.nome}</kk-option>
          `)}
      </kk-select>

      <div class="formulario__par">
        <kk-input
          type="number"
          min="0"
          label=${t.prep.quantidade}
          .value=${String(n.quantidade)}
          @kk-input=${e=>i({quantidade:Number(e.target.value)})}
        ></kk-input>
        <kk-input
          type="number"
          min="0"
          label=${t.prep.pesoUnitario}
          .value=${String(n.peso)}
          @kk-input=${e=>i({peso:Number(e.target.value)})}
        ></kk-input>
      </div>

      <div class="formulario__par">
        <kk-input
          type="number"
          min="0"
          label=${t.prep.kcal}
          .value=${String(n.kcal)}
          @kk-input=${e=>i({kcal:Number(e.target.value)})}
        ></kk-input>
        <kk-input
          type="date"
          label=${t.prep.validade}
          .value=${n.vencimento}
          @kk-change=${e=>i({vencimento:e.target.value})}
        ></kk-input>
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Fe()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${t.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{z=null,e()}}
        >
          ${t.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function Re(a){let o=t=>{N={...N,...t,pessoas:Math.max(1,t.pessoas??N.pessoas)},he(N),e()},s=fe(M,N);return r`
    <div class="tally">
      <div class="tally__topo">
        <kk-icon class="tally__icone" name="calculator"></kk-icon>
        <span class="tally__titulo">
          ${t.prep.calculadora}
          <small>${t.prep.calculadoraAjuda}</small>
        </span>
      </div>

      <div class="formulario__par">
        <kk-select
          label=${t.prep.faixaEtaria}
          size="small"
          .value=${N.idade}
          @kk-change=${e=>o({idade:e.target.value})}
        >
          ${_.map(e=>r`<kk-option value=${e}>${Se(e)}</kk-option>`)}
        </kk-select>

        <kk-select
          label=${t.prep.atividade}
          size="small"
          .value=${N.atividade}
          @kk-change=${e=>o({atividade:e.target.value})}
        >
          ${be.map(e=>r`<kk-option value=${e}>${ye(e)}</kk-option>`)}
        </kk-select>
      </div>

      <div class="tally__linha">
        <span class="tally__nome"><kk-icon name="users"></kk-icon>${t.prep.pessoas}</span>
        <kk-icon-button
          name="minus"
          label=${t.prep.menosPessoas}
          @click=${()=>o({pessoas:N.pessoas-1})}
        ></kk-icon-button>
        <span class="tally__valor">${N.pessoas}</span>
        <kk-icon-button
          name="plus"
          label=${t.prep.maisPessoas}
          @click=${()=>o({pessoas:N.pessoas+1})}
        ></kk-icon-button>
      </div>

      <div class="placares">
        <div class="placar">
          <span class="placar__valor" data-tom=${a.tom===`sucesso`?`sucesso`:a.tom===`aviso`?`aviso`:`perigo`}>
            ${a.dias}
          </span>
          <span class="placar__rotulo">${t.prep.diasDeAutonomia}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${n(a.litrosDeAgua)} L</span>
          <span class="placar__rotulo">${t.prep.aguaSugerida}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${n(a.pesoTotalKg)} kg</span>
          <span class="placar__rotulo">${t.prep.pesoTotal}</span>
        </div>
      </div>

      <div class="progresso-leitura__barra" role="presentation">
        <div
          class="progresso-leitura__preenchido"
          style=${`width:${a.metaPercentual}%`}
        ></div>
      </div>
      <p class="discreto">
        ${t.prep.metaAutonomia(a.metaPercentual)} ·
        ${t.prep.necessidadeDiaria(n(a.doGrupo))}
      </p>

      <h3 class="secao">${t.prep.logistica}</h3>
      <div class="placares">
        <div class="placar">
          <span class="placar__valor">${s.diasFrios}</span>
          <span class="placar__rotulo">${t.prep.diasSemFogo}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${s.diasTotais}</span>
          <span class="placar__rotulo">${t.prep.diasComFogo}</span>
        </div>
        <div class="placar">
          <span class="placar__valor" data-tom=${s.vulneravel?`perigo`:`sucesso`}>
            ${s.fibras}
          </span>
          <span class="placar__rotulo">${t.prep.itensDeFibra}</span>
        </div>
      </div>

      ${s.vulneravel?r`
            <kk-alert variant="warning" open>
              <kk-icon slot="icon" name="alert-triangle"></kk-icon>
              ${t.prep.vulneravel}
            </kk-alert>
          `:i}
    </div>
  `}function Z(e){let n=g(e);return n===null?i:n<0?r`<kk-badge variant="danger" pill>${t.prep.vencidoHa(Math.abs(n))}</kk-badge>`:n===0?r`<kk-badge variant="danger" pill>${t.prep.venceHoje}</kk-badge>`:n<7?r`<kk-badge variant="warning" pill>${t.prep.venceEm(n)}</kk-badge>`:i}function ze(e){let a=de(e.categoria),o=f(e);return r`
    <div class="registro" data-status=${h(e)}>
      <span class="registro__avatar" style=${`background:color-mix(in oklab, ${a.cor} 15%, transparent)`}>
        ${a.emoji}
      </span>

      <button class="registro__alvo" @click=${()=>void Q(e)}>
        <span class="registro__topo">
          <span class="registro__titulo">${e.item}</span>
          ${Z(e)}
        </span>
        <span class="registro__resumo">
          ${t.prep.resumoDoItem(e.quantidade,n(e.peso_unitario))}
          ${o===null?``:`· ${n(o)} kcal`}
        </span>
        ${e.data_vencimento===0?i:r`<span class="registro__resumo">${t.prep.vence(s(e.data_vencimento))}</span>`}
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name="pencil"
          label=${t.acoes.editar}
          @click=${()=>void Q(e)}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${t.prep.excluirItem}
          @click=${()=>void Be(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}async function Q(t){if(t.id===void 0)return;let n=await v(t.id)??t;z={id:n.id??0,item:n.item,categoria:n.categoria,quantidade:n.quantidade,peso:n.peso_unitario,kcal:n.calorias_por_100g,vencimento:n.data_vencimento===0?``:o(n.data_vencimento)},e()}async function Be(e){await u({titulo:t.prep.excluirItem,texto:t.acervo.excluirTexto,rotuloConfirmar:t.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await pe(e.id),a(t.prep.itemExcluido),await G())}function Ve(){if(z!==null)return Le(z);let n=_e(M,N),a=Ce(M),o=me(y(M,L));return r`
    ${a.total===0?i:r`
          <div class="alertas">
            <button
              class="alertas__alvo"
              aria-expanded=${I}
              @click=${()=>{I=!I,e()}}
            >
              <kk-icon name="alert-triangle"></kk-icon>
              <span class="alertas__titulo">${t.prep.alertas(a.total)}</span>
              <kk-icon name=${I?`chevron-up`:`chevron-down`}></kk-icon>
            </button>

            ${I?r`
                  <div class="alertas__lista">
                    ${[...a.vencidos,...a.aVencer].map(e=>r`
                        <span class="alertas__item">
                          ${Z(e)}
                          <span>${e.item}</span>
                        </span>
                      `)}
                  </div>
                `:i}
          </div>
        `}

    ${Re(n)}

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${t.prep.buscarItens}
        .value=${L}
        @kk-input=${t=>{L=t.target.value,e()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${o.length===0?r`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="package"></kk-icon>
            <p>${M.length===0?t.prep.semEstoque:t.prep.semEstoqueFiltro}</p>
          </div>
        `:r`
          <div class="grupos">
            ${o.map(t=>{let n=F.has(t.nome);return r`
                <div class="grupo">
                  <button
                    class="grupo__alvo"
                    aria-expanded=${n}
                    @click=${()=>{let n=new Set(F);n.delete(t.nome)||n.add(t.nome),F=n,e()}}
                  >
                    <span class="grupo__emoji">${t.info.emoji}</span>
                    <span class="grupo__nome">${t.nome}</span>
                    <span class="grupo__contagem">${t.itens.length}</span>
                    <kk-icon name=${n?`chevron-up`:`chevron-down`}></kk-icon>
                  </button>

                  ${n?r`
                        <div class="registros">
                          ${t.itens.map(e=>ze(e))}
                        </div>
                      `:i}
                </div>
              `})}
          </div>
        `}
  `}function He(e){return e instanceof ae?t.prep.semPrf:(e instanceof te,t.prep.gestoRecusado)}async function $(t){if(!U){U=!0,H=``,e();try{await t()}catch(e){H=He(e)}finally{U=!1,e()}}}function Ue(){return $(async()=>{B=await re(),V=await d()})}function We(){return $(async()=>{B=await le(),V=await d()})}async function Ge(n){let r=n.files?.[0];if(r===void 0||B===null)return;let i=await l({titulo:t.prep.nomeDoDocumento,valor:r.name,placeholder:t.prep.nomeDoDocumento,rotuloConfirmar:t.acoes.salvar,erroVazio:t.prep.informeNome});n.value=``,i!==null&&(await ee(B,r,i),V=await d(),a(t.prep.documentoGuardado),e())}function Ke(){let n=H===``?i:r`<p class="erro">${H}</p>`;return B===null&&!oe()?r`
      <div class="formulario formulario--cartao">
        <h2 class="formulario__titulo">${t.prep.configurarBiometria}</h2>
        <p class="discreto">${t.prep.biometriaAjuda}</p>
        ${ne()?r`
              ${n}
              <kk-button variant="primary" ?loading=${U} @click=${()=>void Ue()}>
                <kk-icon slot="prefix" name="fingerprint"></kk-icon>${t.prep.criarCofre}
              </kk-button>
            `:r`<p class="erro">${t.prep.semBiometria}</p>`}
      </div>
    `:B===null?r`
      <div class="formulario formulario--cartao">
        <h2 class="formulario__titulo">${t.prep.cofreTrancado}</h2>
        <p class="discreto">${t.prep.destranqueAjuda}</p>
        ${n}
        <kk-button
          variant="primary"
          ?loading=${U}
          @click=${()=>void We()}
        >
          <kk-icon slot="prefix" name="fingerprint"></kk-icon>${t.prep.destrancarComBiometria}
        </kk-button>
      </div>
    `:r`
    <div class="cofre__acoes">
      <label class="escolher-arquivo">
        <kk-icon name="upload"></kk-icon>
        ${t.prep.guardarDocumento}
        <input
          type="file"
          @change=${e=>void Ge(e.target)}
        />
      </label>
      <kk-button
        outline
        @click=${()=>{q(),e()}}
      >
        <kk-icon slot="prefix" name="lock"></kk-icon>${t.prep.trancar}
      </kk-button>
    </div>

    ${V.length===0?r`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="lock"></kk-icon>
            <p>${t.prep.semDocumentos}</p>
          </div>
        `:r`
          <div class="registros">
            ${V.map(e=>r`
                <div class="registro">
                  <span class="registro__avatar"><kk-icon name="file"></kk-icon></span>

                  <button class="registro__alvo" @click=${()=>void qe(e)}>
                    <span class="registro__titulo">${e.rotulo}</span>
                    <span class="registro__resumo">
                      ${e.tipo_mime} · ${s(e.data_criacao)}
                    </span>
                  </button>

                  <div class="registro__acoes">
                    <kk-icon-button
                      name="pencil"
                      label=${t.acoes.renomear}
                      @click=${()=>void Je(e)}
                    ></kk-icon-button>
                    <kk-icon-button
                      name="trash"
                      label=${t.prep.excluirDocumento}
                      @click=${()=>void Ye(e)}
                    ></kk-icon-button>
                  </div>
                </div>
              `)}
          </div>
        `}

    ${W===null?i:r`
          <kk-dialog
            open
            label=${W.rotulo}
            @kk-after-hide=${()=>{J(),e()}}
          >
            ${W.tipo.startsWith(`image/`)?r`<img class="previa" src=${W.url} alt=${W.rotulo} />`:r`
                  <p>${t.prep.semPreVisualizacao}</p>
                  <kk-button variant="primary" href=${W.url} download=${W.rotulo}>
                    <kk-icon slot="prefix" name="download"></kk-icon>${t.prep.baixar}
                  </kk-button>
                `}
          </kk-dialog>
        `}
  `}async function qe(n){if(B!==null)try{J(),W={rotulo:n.rotulo,url:await ce(B,n),tipo:n.tipo_mime},e()}catch{a(t.prep.falhaAoDecifrar,`warning`)}}async function Je(n){let r=await l({titulo:t.prep.renomearDocumento,valor:n.rotulo,placeholder:t.prep.nomeDoDocumento,rotuloConfirmar:t.acoes.renomear,erroVazio:t.prep.informeNome});r!==null&&r!==n.rotulo&&(await se(n,r),V=await d(),e())}async function Ye(n){await u({titulo:t.prep.excluirDocumento,texto:t.prep.excluirDocumentoTexto,rotuloConfirmar:t.acoes.excluir,variante:`danger`})&&n.id!==void 0&&(await ie(n.id),V=await d(),a(t.prep.documentoExcluido),e())}var Xe={kits:t.prep.kits,estoque:t.prep.estoque,cofre:t.prep.cofre},Ze={voltarPara(){return`home`},aoVoltar(t){let n=K(t);return n===`estoque`&&z!==null?(z=null,e(),!0):n===`kits`&&R!==null&&(R=null,e(),!0)},titulo(e){return Xe[K(e)]},acoes(n){let i=K(n);if(i===`kits`&&R===null)return r`
        <kk-icon-button
          name="plus"
          label=${t.prep.novoKit}
          @click=${()=>{R=ke(),e()}}
        ></kk-icon-button>
      `;if(i===`estoque`&&z===null)return r`
        <kk-icon-button
          name="plus"
          label=${t.prep.novoItem}
          @click=${()=>{z=Pe(),e()}}
        ></kk-icon-button>
      `},conteudo(e){let t=K(e);t!==`estoque`&&(z=null),t!==`kits`&&(R=null);let n=we.espera();return n===null?t===`estoque`?Ve():t===`cofre`?Ke():R===null?De():je(R):n}};export{Ze as telaPrep};