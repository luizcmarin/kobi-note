import{C as e,Dr as t,Hr as n,Tr as r,Un as i,_r as a,er as o,ir as s}from"./index-BA1CMnt4.js";import{t as c}from"./carga-w_HCzOtO.js";import{i as l,r as u,t as ee}from"./dialogo-F3NtWnQE.js";import{a as te,c as ne,d as re,f as ie,i as ae,l as oe,o as d,p as se,s as ce,t as f,u as le}from"./cofre-BZevjmQV.js";import{a as ue,d as de,f as fe,i as p,n as m}from"./dados-CMbokwWF.js";import{_ as pe,a as me,c as he,f as ge,g as _e,h as ve,i as ye,l as be,m as xe,n as Se,o as Ce,p as we,r as h,s as g,t as _,u as v,v as y}from"./estoque-DM-nqMd-.js";import{a as b,c as x,i as S,l as C,n as w,o as T,r as E,s as D,t as O,u as k}from"./kits-Dqf3aRB2.js";var A=[],j={},M=[],N=be(),P=new Set,F=new Set,I=!1,L=``,R=null,z=null,B=null,V=[],H=``,U=!1,W=null;async function G(){[A,M]=await Promise.all([w(),Ce()]),j=T(),n()}var Te=new c(`prep`,async()=>{Ee(),await G()});function K(e){let t=e.args[0];return t===`estoque`||t===`cofre`?t:`kits`}function q(){B=null,V=[],H=``,J()}function J(){W!==null&&URL.revokeObjectURL(W.url),W=null}var Y=!1;function Ee(){Y||(Y=!0,addEventListener(`hashchange`,()=>{let e=location.hash.replace(/^#\/?/,``).split(`/`);(e[0]!==`prep`||e[1]!==`cofre`)&&q()}))}function De(e,a){let s=S(j,e,a.id),c=[a.quantidade,a.observacoes,a.data_vencimento===0?``:i.prep.vence(o(a.data_vencimento))].filter(e=>e!==``).join(` · `);return t`
    <div class="registro" ?data-marcado=${s}>
      <span class="registro__avatar">
        <kk-icon name=${s?`circle-check`:`circle`}></kk-icon>
      </span>

      <button
        class="registro__alvo"
        aria-pressed=${s}
        @click=${()=>{j=O(j,e,a.id),n()}}
      >
        <span class="registro__topo">
          <span class="registro__titulo">${a.descricao}</span>
        </span>
        ${c===``?r:t`<span class="registro__resumo">${c}</span>`}
      </button>
    </div>
  `}function Oe(){return A.length===0?t`
      <kk-empty-state icon="clipboard-list">
        ${i.prep.semKits}
      </kk-empty-state>
    `:t`
    <div class="grupos">
      ${A.map(e=>{let a=String(e.id),o=P.has(a),s=b(j,e);return t`
          <div class="grupo" ?data-completo=${s}>
            <button
              type="button"
              class="grupo__alvo"
              aria-expanded=${o}
              @click=${()=>{let e=new Set(P);e.delete(a)||e.add(a),P=e,n()}}
            >
              <span class="grupo__emoji">${e.icone===``?`📋`:e.icone}</span>
              <span class="grupo__nome">${e.nome}</span>
              <span class="grupo__contagem">
                ${D(j,e)}/${e.itens.length}
              </span>
              <kk-icon name=${o?`chevron-up`:`chevron-down`}></kk-icon>
            </button>

            ${e.itens.length===0?r:t`
                  <div class="progresso-leitura__barra" role="presentation">
                    <div
                      class="progresso-leitura__preenchido"
                      style=${`width:${C(j,e)}%`}
                    ></div>
                  </div>
                `}

            ${o?t`
                  <div class="registros">
                    ${e.itens.map(t=>De(e,t))}
                  </div>

                  <div class="grupo__acoes">
                    <kk-icon-button
                      name="pencil"
                      label=${i.acoes.editar}
                      @click=${()=>void je(e)}
                    ></kk-icon-button>
                    <kk-icon-button
                      name="trash"
                      label=${i.acoes.excluir}
                      @click=${()=>void ke(e)}
                    ></kk-icon-button>
                  </div>
                `:r}
          </div>
        `})}
    </div>
  `}async function ke(e){await u({titulo:i.prep.excluirKit,operacao:async()=>{j=await E(e,j)},feito:i.prep.kitExcluido})&&await G()}function X(){return{id:0,descricao:``,quantidade:``,observacoes:``,vencimento:``}}function Ae(){return{id:0,nome:``,icone:``,itens:[X()],criacao:0}}async function je(e){if(e.id===void 0)return;let t=await x(e.id)??e;R={id:t.id??0,nome:t.nome,icone:t.icone,criacao:t.data_criacao,itens:t.itens.length===0?[X()]:t.itens.map(e=>({id:e.id,descricao:e.descricao,quantidade:e.quantidade,observacoes:e.observacoes,vencimento:e.data_vencimento===0?``:a(e.data_vencimento)}))},n()}function Me(e){let r=t=>{R={...R??e,...t}},a=(t,n,i)=>{r({itens:(R??e).itens.map((e,r)=>r===t?{...e,[n]:i}:e)})};return t`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?i.prep.editarKit:i.prep.novoKit}
      </h2>

      <kk-input
        label=${i.prep.nomeDoKit}
        .value=${e.nome}
        @kk-input=${e=>r({nome:e.target.value})}
      ></kk-input>

      <h3 class="secao">${i.prep.emoji}</h3>
      <p class="formulario__ajuda">${i.prep.emojiAjuda}</p>
      <div class="chips chips--em-linha">
        ${ue.map(i=>t`
            <button
              type="button"
              class="chip chip--emoji"
              ?data-ativo=${e.icone===i}
              title=${i}
              @click=${()=>{r({icone:e.icone===i?``:i}),n()}}
            >
              ${i}
            </button>
          `)}
      </div>

      <h3 class="secao">${i.prep.itens}</h3>

      ${e.itens.map((e,n)=>t`
          <div class="item-editor">
            <div class="item-editor__topo">
              <kk-input
                class="item-editor__descricao"
                placeholder=${i.prep.descricaoDoItem}
                .value=${e.descricao}
                @kk-input=${e=>a(n,`descricao`,e.target.value)}
              ></kk-input>
              <kk-icon-button
                name="trash"
                label=${i.prep.removerItem}
                @click=${()=>void Ne(n)}
              ></kk-icon-button>
            </div>

            <div class="formulario__par">
              <kk-input
                size="small"
                placeholder=${i.prep.quantidade}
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
              placeholder=${i.prep.observacoes}
              .value=${e.observacoes}
              @kk-input=${e=>a(n,`observacoes`,e.target.value)}
            ></kk-input>
          </div>
        `)}

      <kk-button
        outline
        @click=${()=>{r({itens:[...(R??e).itens,X()]}),n()}}
      >
        <kk-icon slot="prefix" name="plus"></kk-icon>${i.prep.adicionarItem}
      </kk-button>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Pe()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${i.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{R=null,n()}}
        >
          ${i.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function Ne(e){await ee({titulo:i.prep.removerItem,texto:i.prep.removerItemTexto,rotuloConfirmar:i.acoes.excluir,variante:`danger`})&&R!==null&&(R={...R,itens:R.itens.filter((t,n)=>n!==e)},n())}async function Pe(){let t=R;if(t===null)return;let r=t.itens.some(e=>e.descricao.trim()!==``);t.nome.trim()===``&&!r?(R=null,n()):(await k(t),R=null,e(i.prep.kitSalvo),await G())}function Fe(){return{id:0,item:``,categoria:p,quantidade:1,peso:0,kcal:0,vencimento:``}}async function Ie(){let t=z;t!==null&&(await ve({...t.id>0?{id:t.id}:{},item:t.item.trim(),categoria:t.categoria===``?p:t.categoria,quantidade:Number(t.quantidade),peso_unitario:Number(t.peso),calorias_por_100g:Number(t.kcal),data_vencimento:t.vencimento===``?0:Le(t.vencimento)}),z=null,e(i.prep.itemSalvo),await G())}function Le(e){let[t=1970,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getTime()}function Re(e){let r=t=>{z={...z??e,...t}};return t`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?i.prep.editarItem:i.prep.novoItem}
      </h2>

      <kk-input
        label=${i.prep.item}
        .value=${e.item}
        @kk-input=${e=>r({item:e.target.value})}
      ></kk-input>

      <kk-select
        label=${i.prep.categoria}
        .value=${String(Math.max(0,m.findIndex(t=>t.nome===e.categoria)))}
        @kk-change=${e=>{let t=Number(e.target.value);r({categoria:m[t]?.nome??p})}}
      >
        ${m.map((e,n)=>t`
            <kk-option value=${String(n)}>${e.emoji} ${e.nome}</kk-option>
          `)}
      </kk-select>

      <div class="formulario__par">
        <kk-input
          type="number"
          min="0"
          label=${i.prep.quantidade}
          .value=${String(e.quantidade)}
          @kk-input=${e=>r({quantidade:Number(e.target.value)})}
        ></kk-input>
        <kk-input
          type="number"
          min="0"
          label=${i.prep.pesoUnitario}
          .value=${String(e.peso)}
          @kk-input=${e=>r({peso:Number(e.target.value)})}
        ></kk-input>
      </div>

      <div class="formulario__par">
        <kk-input
          type="number"
          min="0"
          label=${i.prep.kcal}
          .value=${String(e.kcal)}
          @kk-input=${e=>r({kcal:Number(e.target.value)})}
        ></kk-input>
        <kk-input
          type="date"
          label=${i.prep.validade}
          .value=${e.vencimento}
          @kk-change=${e=>r({vencimento:e.target.value})}
        ></kk-input>
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Ie()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${i.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{z=null,n()}}
        >
          ${i.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function ze(e){let a=e=>{N={...N,...e,pessoas:Math.max(1,e.pessoas??N.pessoas)},_e(N),n()},o=me(M,N);return t`
    <div class="tally">
      <div class="tally__topo">
        <kk-icon class="tally__icone" name="calculator"></kk-icon>
        <span class="tally__titulo">
          ${i.prep.calculadora}
          <small>${i.prep.calculadoraAjuda}</small>
        </span>
      </div>

      <div class="formulario__par">
        <kk-select
          label=${i.prep.faixaEtaria}
          size="small"
          .value=${N.idade}
          @kk-change=${e=>a({idade:e.target.value})}
        >
          ${_.map(e=>t`<kk-option value=${e}>${we(e)}</kk-option>`)}
        </kk-select>

        <kk-select
          label=${i.prep.atividade}
          size="small"
          .value=${N.atividade}
          @kk-change=${e=>a({atividade:e.target.value})}
        >
          ${Se.map(e=>t`<kk-option value=${e}>${xe(e)}</kk-option>`)}
        </kk-select>
      </div>

      <div class="tally__linha">
        <span class="tally__nome"><kk-icon name="users"></kk-icon>${i.prep.pessoas}</span>
        <kk-icon-button
          name="minus"
          label=${i.prep.menosPessoas}
          @click=${()=>a({pessoas:N.pessoas-1})}
        ></kk-icon-button>
        <span class="tally__valor">${N.pessoas}</span>
        <kk-icon-button
          name="plus"
          label=${i.prep.maisPessoas}
          @click=${()=>a({pessoas:N.pessoas+1})}
        ></kk-icon-button>
      </div>

      <div class="placares">
        <div class="placar">
          <span class="placar__valor" data-tom=${e.tom===`sucesso`?`sucesso`:e.tom===`aviso`?`aviso`:`perigo`}>
            ${e.dias}
          </span>
          <span class="placar__rotulo">${i.prep.diasDeAutonomia}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${s(e.litrosDeAgua)} L</span>
          <span class="placar__rotulo">${i.prep.aguaSugerida}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${s(e.pesoTotalKg)} kg</span>
          <span class="placar__rotulo">${i.prep.pesoTotal}</span>
        </div>
      </div>

      <div class="progresso-leitura__barra" role="presentation">
        <div
          class="progresso-leitura__preenchido"
          style=${`width:${e.metaPercentual}%`}
        ></div>
      </div>
      <p class="discreto">
        ${i.prep.metaAutonomia(e.metaPercentual)} ·
        ${i.prep.necessidadeDiaria(s(e.doGrupo))}
      </p>

      <h3 class="secao">${i.prep.logistica}</h3>
      <div class="placares">
        <div class="placar">
          <span class="placar__valor">${o.diasFrios}</span>
          <span class="placar__rotulo">${i.prep.diasSemFogo}</span>
        </div>
        <div class="placar">
          <span class="placar__valor">${o.diasTotais}</span>
          <span class="placar__rotulo">${i.prep.diasComFogo}</span>
        </div>
        <div class="placar">
          <span class="placar__valor" data-tom=${o.vulneravel?`perigo`:`sucesso`}>
            ${o.fibras}
          </span>
          <span class="placar__rotulo">${i.prep.itensDeFibra}</span>
        </div>
      </div>

      ${o.vulneravel?t`
            <kk-alert variant="warning" open>
              <kk-icon slot="icon" name="alert-triangle"></kk-icon>
              ${i.prep.vulneravel}
            </kk-alert>
          `:r}
    </div>
  `}function Z(e){let n=g(e);return n===null?r:n<0?t`<kk-badge variant="danger" pill>${i.prep.vencidoHa(Math.abs(n))}</kk-badge>`:n===0?t`<kk-badge variant="danger" pill>${i.prep.venceHoje}</kk-badge>`:n<7?t`<kk-badge variant="warning" pill>${i.prep.venceEm(n)}</kk-badge>`:r}function Be(e){let n=fe(e.categoria),a=de(e);return t`
    <div class="registro" data-status=${pe(e)}>
      <span class="registro__avatar" style=${`background:color-mix(in oklab, ${n.cor} 15%, transparent)`}>
        ${n.emoji}
      </span>

      <button class="registro__alvo" @click=${()=>void Q(e)}>
        <span class="registro__topo">
          <span class="registro__titulo">${e.item}</span>
          ${Z(e)}
        </span>
        <span class="registro__resumo">
          ${i.prep.resumoDoItem(e.quantidade,s(e.peso_unitario))}
          ${a===null?``:`· ${s(a)} kcal`}
        </span>
        ${e.data_vencimento===0?r:t`<span class="registro__resumo">${i.prep.vence(o(e.data_vencimento))}</span>`}
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name="pencil"
          label=${i.acoes.editar}
          @click=${()=>void Q(e)}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${i.prep.excluirItem}
          @click=${()=>void Ve(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}async function Q(e){if(e.id===void 0)return;let t=await v(e.id)??e;z={id:t.id??0,item:t.item,categoria:t.categoria,quantidade:t.quantidade,peso:t.peso_unitario,kcal:t.calorias_por_100g,vencimento:t.data_vencimento===0?``:a(t.data_vencimento)},n()}async function Ve(e){let t=e.id;t!==void 0&&await u({titulo:i.prep.excluirItem,operacao:()=>he(t),feito:i.prep.itemExcluido})&&await G()}function He(){if(z!==null)return Re(z);let e=ye(M,N),a=h(M),o=ge(y(M,L));return t`
    ${a.total===0?r:t`
          <div class="alertas">
            <button
              class="alertas__alvo"
              aria-expanded=${I}
              @click=${()=>{I=!I,n()}}
            >
              <kk-icon name="alert-triangle"></kk-icon>
              <span class="alertas__titulo">${i.prep.alertas(a.total)}</span>
              <kk-icon name=${I?`chevron-up`:`chevron-down`}></kk-icon>
            </button>

            ${I?t`
                  <div class="alertas__lista">
                    ${[...a.vencidos,...a.aVencer].map(e=>t`
                        <span class="alertas__item">
                          ${Z(e)}
                          <span>${e.item}</span>
                        </span>
                      `)}
                  </div>
                `:r}
          </div>
        `}

    ${ze(e)}

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${i.prep.buscarItens}
        .value=${L}
        @kk-input=${e=>{L=e.target.value,n()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${o.length===0?t`
          <kk-empty-state icon="package">
            ${M.length===0?i.prep.semEstoque:i.prep.semEstoqueFiltro}
          </kk-empty-state>
        `:t`
          <div class="grupos">
            ${o.map(e=>{let i=F.has(e.nome);return t`
                <div class="grupo">
                  <button
                    class="grupo__alvo"
                    aria-expanded=${i}
                    @click=${()=>{let t=new Set(F);t.delete(e.nome)||t.add(e.nome),F=t,n()}}
                  >
                    <span class="grupo__emoji">${e.info.emoji}</span>
                    <span class="grupo__nome">${e.nome}</span>
                    <span class="grupo__contagem">${e.itens.length}</span>
                    <kk-icon name=${i?`chevron-up`:`chevron-down`}></kk-icon>
                  </button>

                  ${i?t`
                        <div class="registros">
                          ${e.itens.map(e=>Be(e))}
                        </div>
                      `:r}
                </div>
              `})}
          </div>
        `}
  `}function Ue(e){return e instanceof oe?i.prep.semPrf:(e instanceof ne,i.prep.gestoRecusado)}async function $(e){if(!U){U=!0,H=``,n();try{await e()}catch(e){H=Ue(e)}finally{U=!1,n()}}}function We(){return $(async()=>{B=await ie(),V=await d()})}function Ge(){return $(async()=>{B=await le(),V=await d()})}async function Ke(t){let r=t.files?.[0];if(r===void 0||B===null)return;let a=await l({titulo:i.prep.nomeDoDocumento,valor:r.name,placeholder:i.prep.nomeDoDocumento,rotuloConfirmar:i.acoes.salvar,erroVazio:i.prep.informeNome});t.value=``,a!==null&&(await te(B,r,a),V=await d(),e(i.prep.documentoGuardado),n())}function qe(){let e=H===``?r:t`<p class="erro">${H}</p>`;return B===null&&!se()?t`
      <div class="formulario formulario--cartao">
        <h2 class="formulario__titulo">${i.prep.configurarBiometria}</h2>
        <p class="discreto">${i.prep.biometriaAjuda}</p>
        ${re()?t`
              ${e}
              <kk-button variant="primary" ?loading=${U} @click=${()=>void We()}>
                <kk-icon slot="prefix" name="fingerprint"></kk-icon>${i.prep.criarCofre}
              </kk-button>
            `:t`<p class="erro">${i.prep.semBiometria}</p>`}
      </div>
    `:B===null?t`
      <div class="formulario formulario--cartao">
        <h2 class="formulario__titulo">${i.prep.cofreTrancado}</h2>
        <p class="discreto">${i.prep.destranqueAjuda}</p>
        ${e}
        <kk-button
          variant="primary"
          ?loading=${U}
          @click=${()=>void Ge()}
        >
          <kk-icon slot="prefix" name="fingerprint"></kk-icon>${i.prep.destrancarComBiometria}
        </kk-button>
      </div>
    `:t`
    <div class="cofre__acoes">
      <label class="escolher-arquivo">
        <kk-icon name="upload"></kk-icon>
        ${i.prep.guardarDocumento}
        <input
          type="file"
          @change=${e=>void Ke(e.target)}
        />
      </label>
      <kk-button
        outline
        @click=${()=>{q(),n()}}
      >
        <kk-icon slot="prefix" name="lock"></kk-icon>${i.prep.trancar}
      </kk-button>
    </div>

    ${V.length===0?t`
          <kk-empty-state icon="lock">
            ${i.prep.semDocumentos}
          </kk-empty-state>
        `:t`
          <div class="registros">
            ${V.map(e=>t`
                <div class="registro">
                  <span class="registro__avatar"><kk-icon name="file"></kk-icon></span>

                  <button class="registro__alvo" @click=${()=>void Je(e)}>
                    <span class="registro__titulo">${e.rotulo}</span>
                    <span class="registro__resumo">
                      ${e.tipo_mime} · ${o(e.data_criacao)}
                    </span>
                  </button>

                  <div class="registro__acoes">
                    <kk-icon-button
                      name="pencil"
                      label=${i.acoes.renomear}
                      @click=${()=>void Ye(e)}
                    ></kk-icon-button>
                    <kk-icon-button
                      name="trash"
                      label=${i.prep.excluirDocumento}
                      @click=${()=>void Xe(e)}
                    ></kk-icon-button>
                  </div>
                </div>
              `)}
          </div>
        `}

    ${W===null?r:t`
          <kk-dialog
            open
            label=${W.rotulo}
            @kk-after-hide=${()=>{J(),n()}}
          >
            ${W.tipo.startsWith(`image/`)?t`<img class="previa" src=${W.url} alt=${W.rotulo} />`:t`
                  <p>${i.prep.semPreVisualizacao}</p>
                  <kk-button variant="primary" href=${W.url} download=${W.rotulo}>
                    <kk-icon slot="prefix" name="download"></kk-icon>${i.prep.baixar}
                  </kk-button>
                `}
          </kk-dialog>
        `}
  `}async function Je(t){if(B!==null)try{J(),W={rotulo:t.rotulo,url:await f(B,t),tipo:t.tipo_mime},n()}catch{e(i.prep.falhaAoDecifrar,`warning`)}}async function Ye(e){let t=await l({titulo:i.prep.renomearDocumento,valor:e.rotulo,placeholder:i.prep.nomeDoDocumento,rotuloConfirmar:i.acoes.renomear,erroVazio:i.prep.informeNome});t!==null&&t!==e.rotulo&&(await ce(e,t),V=await d(),n())}async function Xe(e){let t=e.id;t!==void 0&&await u({titulo:i.prep.excluirDocumento,texto:i.prep.excluirDocumentoTexto,operacao:()=>ae(t),feito:i.prep.documentoExcluido})&&(V=await d(),n())}var Ze={kits:i.prep.kits,estoque:i.prep.estoque,cofre:i.prep.cofre},Qe={voltarPara(){return`home`},aoVoltar(e){let t=K(e);return t===`estoque`&&z!==null?(z=null,n(),!0):t===`kits`&&R!==null&&(R=null,n(),!0)},titulo(e){return Ze[K(e)]},acoes(e){let r=K(e);if(r===`kits`&&R===null)return t`
        <kk-icon-button
          name="plus"
          label=${i.prep.novoKit}
          @click=${()=>{R=Ae(),n()}}
        ></kk-icon-button>
      `;if(r===`estoque`&&z===null)return t`
        <kk-icon-button
          name="plus"
          label=${i.prep.novoItem}
          @click=${()=>{z=Fe(),n()}}
        ></kk-icon-button>
      `},conteudo(e){let t=K(e);t!==`estoque`&&(z=null),t!==`kits`&&(R=null);let n=Te.espera();return n===null?t===`estoque`?He():t===`cofre`?qe():R===null?Oe():Me(R):n}};export{Qe as telaPrep};