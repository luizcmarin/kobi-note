import{C as e,Dr as t,Gr as n,Hr as r,Jn as i,Sr as a,Tr as o,Un as s,Ur as c,Xn as l,Yn as u,_r as ee,ar as d,br as te,er as ne,rr as f,sr as p}from"./index-BA1CMnt4.js";import{t as re}from"./carga-w_HCzOtO.js";import{n as ie,t as m}from"./dialogo-F3NtWnQE.js";import{_ as ae,c as oe,d as se,f as ce,g as le,h,l as g,n as _,o as ue,p as de,r as fe,s as pe,t as me}from"./dados-CxY_yH8L.js";var he=`🛒.🍕.☕.🏠.💡.💧.🔌.🚌.⛽.🚗.💊.🏥.🩺.👕.🎁.🎮.🎵.📚.🎓.🏖️.💰.💳.🧾.🐾.📱.💼.💇.🧴.🧺.🏋️.🛡️.🧸`.split(`.`);function v(){let e=new Date;return e.setHours(0,0,0,0),e.getTime()}function y(e){return e===``?a():e}function b(e,t){return e.filter(e=>e.vencimento!==0&&a(e.vencimento)===t)}function x(e,t=v()){return e.pago||e.vencimento===0?!1:e.vencimento<t}function S(e){return e===`vencidas`||e===`a-vencer`}function ge(e,t,n=v()){return t===`pagas`?e.pago:t===`vencidas`?x(e,n):t!==`a-vencer`||!e.pago&&!x(e,n)}function C(e,t,n,r=v()){return(S(n)?e:b(e,t)).filter(e=>ge(e,n,r))}function _e(e,t,n,r=v()){let i=C(e,t,n,r);if(!S(n))return i.sort((e,t)=>t.vencimento-e.vencimento);let a=2**53-1;return i.sort((e,t)=>(e.vencimento===0?a:e.vencimento)-(t.vencimento===0?a:t.vencimento))}function w(e){return e.reduce((e,t)=>e+t.valor,0)}function T(e){return e.reduce((e,t)=>e+(t.tipo===`receita`?t.valor:-t.valor),0)}function ve(e){return{realizado:T(e.filter(e=>e.pago)),previsto:T(e)}}function ye(e){return{receitas:w(e.filter(e=>e.tipo===`receita`)),despesas:w(e.filter(e=>e.tipo===`despesa`)),aReceber:w(e.filter(e=>e.tipo===`receita`&&!e.pago)),aPagar:w(e.filter(e=>e.tipo===`despesa`&&!e.pago))}}function be(e){let t=new Map;for(let n of e){let e=t.get(n.categoria)??{receita:0,despesa:0};n.tipo===`receita`?e.receita+=n.valor:e.despesa+=n.valor,t.set(n.categoria,e)}return[...t].map(([e,t])=>({categoria:e,...t})).sort((e,t)=>t.receita+t.despesa-(e.receita+e.despesa))}function xe(e){let t=new Map;for(let n of e)n.tipo===`despesa`&&t.set(n.categoria,(t.get(n.categoria)??0)+n.valor);return[...t].map(([e,t])=>({categoria:e,total:t})).sort((e,t)=>t.total-e.total)}function Se(e,t){let n=new Set([new Date().getFullYear(),Number(t.slice(0,4))]);for(let t of e)t.vencimento!==0&&n.add(new Date(t.vencimento).getFullYear());return[...n].sort((e,t)=>t-e)}function E(e){return ee(e===0?Date.now():e)}var D=`••••`,O={descricao:!1,valor:!1,diaMes:!1},k={vista:null,formulario:null,situacao:`vencidas`,pagina:1,mes:``,oculto:!0};function A(e){k.vista!==e&&(k.vista!==null&&(k.formulario=null,k.situacao=`vencidas`,k.pagina=1),k.vista=e)}function j(){return k.formulario!==null}function M(){k.formulario=null}function Ce(){k.oculto=!0}function we(){k.vista===`transacoes`&&N({especie:`transacao`,dados:{id:0,descricao:``,valor:``,tipo:`despesa`,categoria:0,vencimento:E(0),pago:!1}}),k.vista===`categorias`&&N({especie:`categoria`,dados:{id:0,nome:``,icone:``,cor:`#0d6efd`,limite:``,erroNome:!1}}),k.vista===`recorrencias`&&N({especie:`recorrencia`,dados:{id:0,descricao:``,valor:``,tipo:`despesa`,categoria:0,periodicidade:`mensal`,diaMes:1,diaSemana:1,gerarComoPago:!1,ativa:!0,lancarCorrente:!1,erros:O}})}function N(e){k.formulario=e,r()}function P(e){return k.oculto?D:f(e)}function F(e){return e===0?`—`:ne(e)}function I(e){return[...e].sort((e,t)=>i(e.nome,t.nome))}function Te(e){return s.calendario.meses[e-1]??``}function L(e){return s.calendario.diasDaSemana[e-1]??``}function R(e){return e===`diaria`?s.financeiro.diaria:e===`semanal`?s.financeiro.semanal:e===`anual`?s.financeiro.anual:s.financeiro.mensal}var z=[`diaria`,`semanal`,`mensal`,`anual`];function Ee(e){let{realizado:n,previsto:i}=ve(e.transacoes);return t`
    <div class="financeiro-saldo">
      <div class="financeiro-saldo__topo">
        <span class="financeiro-saldo__rotulo">${s.financeiro.saldo}</span>
        <kk-button
          class="financeiro-saldo__olho"
          size="small"
          pill
          variant="primary"
          ?outline=${!k.oculto}
          @click=${()=>{k.oculto=!k.oculto,r()}}
        >
          <kk-icon slot="prefix" name=${k.oculto?`eye`:`eye-off`}></kk-icon>
          ${k.oculto?s.financeiro.mostrarValores:s.financeiro.ocultarValores}
        </kk-button>
      </div>
      <span class="financeiro-saldo__valor" ?data-negativo=${n<0}>
        ${P(n)}
      </span>
      <span class="financeiro-saldo__previsto">
        ${s.financeiro.previsto}
        <strong ?data-negativo=${i<0}>${P(i)}</strong>
      </span>
    </div>
  `}function B(e){let n=y(k.mes),[i=0,a=1]=n.split(`-`).map(Number),o=(e,t)=>{k.mes=`${e}-${String(t).padStart(2,`0`)}`,k.pagina=1,r()};return t`
    <div class="financeiro-periodo">
      <kk-select
        label=${s.financeiro.mes}
        size="small"
        .value=${String(a)}
        @kk-change=${e=>o(i,Number(e.target.value))}
      >
        ${Array.from({length:12},(e,t)=>t+1).map(e=>t`<kk-option value=${e}>${Te(e)}</kk-option>`)}
      </kk-select>

      <kk-select
        label=${s.financeiro.ano}
        size="small"
        .value=${String(i)}
        @kk-change=${e=>o(Number(e.target.value),a)}
      >
        ${Se(e.transacoes,n).map(e=>t`<kk-option value=${e}>${e}</kk-option>`)}
      </kk-select>
    </div>
  `}function De(e){let{receitas:n,despesas:r,aReceber:i,aPagar:a}=ye(e),o=[[n,`receita`,s.financeiro.receitas],[r,`despesa`,s.financeiro.despesas],[i,`aviso`,s.financeiro.aReceber],[a,`aviso`,s.financeiro.aPagar]];return t`
    <div class="financeiro-placares">
      ${o.map(([e,n,r])=>t`
          <div class="financeiro-placar">
            <span class="financeiro-placar__valor" data-tom=${n}>${P(e)}</span>
            <span class="financeiro-placar__rotulo">${r}</span>
          </div>
        `)}
    </div>
  `}function Oe(e,t){return e.categorias.find(e=>e.id===t)?.nome??s.financeiro.semCategoria}function ke(e,n){let r=be(n);if(r.length===0)return V(`chart-bar`,s.financeiro.semMovimento);let i=Math.max(...r.map(e=>Math.max(e.receita,e.despesa))),a=e=>i<=0||e<=0?`0%`:`${Math.max(1.5,e/i*100)}%`,c=(e,n)=>t`
    <div class="financeiro-barra" data-tom=${n}>
      <div class="financeiro-barra__trilho">
        <div class="financeiro-barra__preenchido" style=${`width:${a(e)}`}></div>
      </div>
      <span class="financeiro-barra__valor">${f(e)}</span>
    </div>
  `;return t`
    <h2 class="financeiro__secao">${s.financeiro.porCategoria}</h2>
    <figure class="financeiro-grafico">
      <div class="financeiro-grafico__legenda">
        <span class="financeiro-legenda" data-tom="receita">
          <span class="financeiro-legenda__marca"></span>${s.financeiro.receitas}
        </span>
        <span class="financeiro-legenda" data-tom="despesa">
          <span class="financeiro-legenda__marca"></span>${s.financeiro.despesas}
        </span>
      </div>

      <div class="financeiro-grafico__linhas">
        ${r.map(n=>t`
            <div class="financeiro-grafico__grupo">
              <span class="financeiro-grafico__categoria">
                ${Oe(e,n.categoria)}
              </span>
              ${n.receita>0?c(n.receita,`receita`):o}
              ${n.despesa>0?c(n.despesa,`despesa`):o}
            </div>
          `)}
      </div>
    </figure>
  `}function Ae(e,n){let r=xe(n).map(({categoria:t,total:n})=>{let r=e.categorias.find(e=>e.id===t);return{nome:r?.nome??s.financeiro.semCategoria,cor:r?.cor??`var(--kk-color-expense)`,icone:r?.icone??``,limite:r?.limite??0,total:n}});return r.length===0?o:t`
    <h2 class="financeiro__secao">${s.financeiro.limites}</h2>
    <div class="financeiro-limites">
      ${r.map(e=>{let n=e.limite>0&&e.total>e.limite,r=e.limite>0?Math.min(100,e.total/e.limite*100):0;return t`
          <div class="financeiro-limite" ?data-estourou=${n}>
            <span class="financeiro-limite__topo">
              <span class="financeiro-limite__nome">
                ${e.icone===``?o:t`<span>${e.icone}</span>`} ${e.nome}
              </span>
              <span class="financeiro-limite__valores">
                ${P(e.total)}
                ${e.limite===0?o:t`<small>${s.financeiro.deLimite(P(e.limite))}</small>`}
              </span>
            </span>

            ${e.limite===0?o:t`
                  <span class="financeiro-limite__barra" role="presentation">
                    <span
                      class="financeiro-limite__preenchido"
                      style=${`width:${r}%;background:${n?`var(--kk-color-expense)`:e.cor}`}
                    ></span>
                  </span>
                `}
          </div>
        `})}
    </div>
  `}function je(e,n){let r=[[`transacoes`,`receipt`,s.financeiro.transacoes,e.transacoes.length],[`categorias`,`tags`,s.financeiro.categorias,e.categorias.length],[`recorrencias`,`repeat`,s.financeiro.recorrencias,e.recorrencias.length]];return t`
    <div class="financeiro-atalhos">
      ${r.map(([e,r,i,a])=>t`
          <button class="financeiro-atalho" type="button" @click=${()=>n.navegar(e)}>
            <kk-icon class="financeiro-atalho__icone" name=${r}></kk-icon>
            <span class="financeiro-atalho__rotulo">${i}</span>
            <span class="financeiro-atalho__resumo">${s.financeiro.registros(a)}</span>
          </button>
        `)}
    </div>
  `}function Me(e,n){let r=b(e.transacoes,y(k.mes));return t`
    ${je(e,n)} ${Ee(e)} ${B(e)}
    ${De(r)} ${Ae(e,r)}
    ${k.oculto?t`<p class="financeiro__discreto">${s.financeiro.valoresOcultos}</p>`:ke(e,r)}
  `}function V(e,n){return t`
    <kk-empty-state icon=${e}>${n}</kk-empty-state>
  `}function H(e,n,r){return t`
    <kk-input
      label=${n}
      inputmode="numeric"
      .value=${e}
      @kk-input=${e=>{let t=e.target,n=d(t.value);t.value=n,r(n)}}
    >
      <span slot=${p().depois?`suffix`:`prefix`}>${p().simbolo}</span>
    </kk-input>
  `}function U(e,n){let r=[[`receita`,`arrow-up`,s.financeiro.receita],[`despesa`,`arrow-down`,s.financeiro.despesa]];return t`
    <div>
      <span class="financeiro-formulario__rotulo">${s.financeiro.tipo}</span>
      <div class="financeiro-pastilhas">
        ${r.map(([r,i,a])=>t`
            <button
              class="financeiro-pastilha"
              type="button"
              aria-pressed=${e===r}
              @click=${()=>n(r)}
            >
              <kk-icon name=${i}></kk-icon>${a}
            </button>
          `)}
      </div>
    </div>
  `}function W(e,n,r){return t`
    <kk-select
      label=${s.financeiro.categoria}
      .value=${String(n)}
      @kk-change=${e=>r(Number(e.target.value))}
    >
      <kk-option value="0">${s.financeiro.semCategoria}</kk-option>
      ${I(e.categorias).map(e=>t`
          <kk-option value=${e.id}>
            ${e.icone===``?``:`${e.icone} `}${e.nome}
          </kk-option>
        `)}
    </kk-select>
  `}function G(e){return t`
    <div class="financeiro-formulario__acoes">
      <kk-button variant="primary" @click=${e}>
        <kk-icon slot="prefix" name="check"></kk-icon>${s.acoes.salvar}
      </kk-button>
      <kk-button
        @click=${()=>{M(),r()}}
      >
        ${s.acoes.cancelar}
      </kk-button>
    </div>
  `}function K(e,t){M(),r(),e.salvar(t)}function Ne(e,n,i){let a=e=>{k.formulario={especie:`transacao`,dados:{...i,...e}},r()};return t`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${i.id>0?s.financeiro.editarTransacao:s.financeiro.novaTransacao}
      </h2>

      <kk-input
        label=${s.financeiro.descricao}
        .value=${i.descricao}
        @kk-input=${e=>a({descricao:e.target.value})}
      ></kk-input>

      ${H(i.valor,s.financeiro.valor,e=>a({valor:e}))}
      ${U(i.tipo,e=>a({tipo:e}))}
      ${W(e,i.categoria,e=>a({categoria:e}))}

      <kk-input
        type="date"
        label=${s.financeiro.vencimento}
        .value=${i.vencimento}
        @kk-change=${e=>a({vencimento:e.target.value})}
      ></kk-input>

      <kk-switch
        ?checked=${i.pago}
        @kk-change=${e=>a({pago:e.target.checked})}
      >
        ${s.financeiro.pago}
      </kk-switch>

      ${G(()=>K(n,{especie:`transacao`,registro:{id:i.id,descricao:i.descricao.trim(),valor:l(i.valor),tipo:i.tipo,categoria:Number(i.categoria),vencimento:i.vencimento===``?Date.now():te(i.vencimento),pago:i.pago}}))}
    </div>
  `}function Pe(e){let n=y(k.mes),i=[[`vencidas`,s.financeiro.vencidas],[`a-vencer`,s.financeiro.aVencer],[`pagas`,s.financeiro.pagas],[`todas`,s.financeiro.todas]];return t`
    <div class="financeiro-filtros">
      <div class="financeiro-pastilhas" role="group" aria-label=${s.financeiro.situacao}>
        ${i.map(([i,a])=>t`
            <button
              class="financeiro-pastilha"
              type="button"
              data-situacao=${i}
              aria-pressed=${k.situacao===i}
              @click=${()=>{k.situacao=i,k.pagina=1,r()}}
            >
              ${a}
              <span class="financeiro-pastilha__conta">
                ${C(e.transacoes,n,i).length}
              </span>
            </button>
          `)}
      </div>
    </div>
  `}function Fe(e,n){return e<=20?o:t`
    <kk-pagination
      class="financeiro-paginacao"
      size="small"
      show-info
      .value=${n}
      .pageSize=${20}
      total-items=${e}
      @kk-change=${e=>{e.stopPropagation(),k.pagina=e.detail.page,r(),requestAnimationFrame(()=>document.querySelector(`.financeiro-filtros`)?.scrollIntoView({block:`nearest`}))}}
    ></kk-pagination>
  `}function Ie(e){return k.situacao===`vencidas`?s.financeiro.nenhumaVencida:k.situacao===`a-vencer`?s.financeiro.nadaAVencer:b(e.transacoes,y(k.mes)).length===0?s.financeiro.nenhumaNoMes:s.financeiro.nadaPagoNoMes}function Le(e,n){if(e.transacoes.length===0)return V(`receipt`,s.financeiro.nenhumaTransacao);let r=t`
    ${Pe(e)}
    ${S(k.situacao)?o:B(e)}
  `,i=_e(e.transacoes,y(k.mes),k.situacao);if(i.length===0)return t`${r} ${V(`filter`,Ie(e))}`;let a=Math.ceil(i.length/20),c=Math.min(k.pagina,a),l=i.slice((c-1)*20,c*20);return t`
    ${r}
    <div class="registros">
      ${l.map(r=>{let i=r.tipo===`receita`,a=e.categorias.find(e=>e.id===r.categoria),o=a!==void 0&&a.cor!==``?a.cor:i?`var(--kk-color-income)`:`var(--kk-color-expense)`;return t`
          <div class="registro" data-status=${r.pago?`ok`:`pendente`}>
            <span
              class="registro__avatar"
              style=${`background:color-mix(in oklab, ${o} 15%, transparent);color:color-mix(in oklab, ${o} 70%, var(--kk-color-neutral-1000))`}
            >
              ${a===void 0||a.icone===``?t`<kk-icon name=${i?`arrow-up`:`arrow-down`}></kk-icon>`:a.icone}
            </span>

            <button
              class="registro__alvo"
              type="button"
              @click=${()=>N({especie:`transacao`,dados:{id:r.id,descricao:r.descricao,valor:u(r.valor),tipo:r.tipo,categoria:r.categoria,vencimento:E(r.vencimento),pago:r.pago}})}
            >
              <span class="registro__topo">
                <span class="registro__titulo">${r.descricao}</span>
                <span class="financeiro-valor" data-tom=${r.tipo}>
                  ${i?`+`:`−`} ${P(r.valor)}
                </span>
              </span>
              <span class="registro__resumo">
                ${F(r.vencimento)}
                ${a===void 0?``:`· ${a.nome}`}
              </span>
            </button>

            <div class="registro__acoes">
              <kk-icon-button
                name=${r.pago?`circle-check`:`circle`}
                label=${r.pago?s.financeiro.desmarcarPago:s.financeiro.marcarPago}
                @click=${()=>n.alternar({especie:`transacao`,registro:{...r,pago:!r.pago}})}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${s.acoes.excluir}
                @click=${()=>n.excluir({especie:`transacao`,registro:r})}
              ></kk-icon-button>
            </div>
          </div>
        `})}
    </div>
    ${Fe(i.length,c)}
  `}function Re(e,n){let i=e=>{k.formulario={especie:`categoria`,dados:{...n,...e}},r()};return t`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${n.id>0?s.financeiro.editarCategoria:s.financeiro.novaCategoria}
      </h2>

      <kk-input
        label=${s.financeiro.nome}
        .value=${n.nome}
        help-text=${n.erroNome?s.financeiro.nomeObrigatorio:``}
        @kk-input=${e=>i({nome:e.target.value,erroNome:!1})}
      ></kk-input>

      <div>
        <span class="financeiro-formulario__rotulo">${s.financeiro.icone}</span>
        <div class="financeiro-icones">
          ${he.map(e=>t`
              <button
                class="financeiro-icone"
                type="button"
                aria-label=${e}
                aria-pressed=${n.icone===e}
                @click=${()=>i({icone:n.icone===e?``:e})}
              >
                ${e}
              </button>
            `)}
        </div>
      </div>

      <kk-input
        type="color"
        label=${s.financeiro.cor}
        .value=${n.cor}
        @kk-input=${e=>i({cor:e.target.value})}
      ></kk-input>

      ${H(n.limite,s.financeiro.limiteMensal,e=>i({limite:e}))}
      <p class="financeiro__discreto">${s.financeiro.limiteAjuda}</p>

      ${G(()=>{n.nome.trim()===``?i({erroNome:!0}):K(e,{especie:`categoria`,registro:{id:n.id,nome:n.nome.trim(),icone:n.icone,cor:n.cor,limite:l(n.limite)}})})}
    </div>
  `}function ze(e,n){return e.categorias.length===0?V(`tags`,s.financeiro.nenhumaCategoria):t`
    <div class="financeiro-categorias">
      ${I(e.categorias).map(e=>t`
          <div class="financeiro-categoria">
            <span class="financeiro-categoria__cor" style=${`background:${e.cor}`}></span>
            <span>${e.icone}</span>
            <span class="financeiro-categoria__nome">${e.nome}</span>
            ${e.limite>0?t`
                  <span class="financeiro__discreto">
                    ${s.financeiro.limiteDe(P(e.limite))}
                  </span>
                `:o}
            <kk-icon-button
              name="pencil"
              label=${s.acoes.editar}
              @click=${()=>N({especie:`categoria`,dados:{id:e.id,nome:e.nome,icone:e.icone,cor:e.cor,limite:u(e.limite),erroNome:!1}})}
            ></kk-icon-button>
            <kk-icon-button
              name="trash"
              label=${s.acoes.excluir}
              @click=${()=>n.excluir({especie:`categoria`,registro:e})}
            ></kk-icon-button>
          </div>
        `)}
    </div>
  `}function Be(e){let t=R(e.periodicidade);return e.periodicidade===`mensal`?`${t} · ${s.financeiro.diaN(e.diaMes)}`:e.periodicidade===`semanal`?`${t} · ${L(e.diaSemana)}`:t}function Ve(e,n,i){let a=e=>{k.formulario={especie:`recorrencia`,dados:{...i,...e}},r()};return t`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${i.id>0?s.financeiro.editarRecorrencia:s.financeiro.novaRecorrencia}
      </h2>

      <kk-input
        label=${s.financeiro.descricao}
        .value=${i.descricao}
        help-text=${i.erros.descricao?s.financeiro.descricaoObrigatoria:``}
        @kk-input=${e=>a({descricao:e.target.value,erros:{...i.erros,descricao:!1}})}
      ></kk-input>

      ${H(i.valor,s.financeiro.valor,e=>a({valor:e,erros:{...i.erros,valor:!1}}))}
      ${i.erros.valor?t`<p class="financeiro__erro">${s.financeiro.valorObrigatorio}</p>`:o}
      ${U(i.tipo,e=>a({tipo:e}))}
      ${W(e,i.categoria,e=>a({categoria:e}))}

      <kk-select
        label=${s.financeiro.periodicidade}
        .value=${i.periodicidade}
        @kk-change=${e=>a({periodicidade:e.target.value,erros:{...i.erros,diaMes:!1}})}
      >
        ${z.map(e=>t`<kk-option value=${e}>${R(e)}</kk-option>`)}
      </kk-select>

      ${i.periodicidade===`mensal`?t`
            <kk-input
              type="number"
              min="1"
              max="31"
              label=${s.financeiro.diaDoMes}
              .value=${String(i.diaMes)}
              help-text=${i.erros.diaMes?s.financeiro.diaDoMesObrigatorio:s.financeiro.diaDoMesAjuda}
              @kk-input=${e=>a({diaMes:Number(e.target.value),erros:{...i.erros,diaMes:!1}})}
            ></kk-input>
          `:o}
      ${i.periodicidade===`semanal`?t`
            <kk-select
              label=${s.financeiro.diaDaSemana}
              .value=${String(i.diaSemana)}
              @kk-change=${e=>a({diaSemana:Number(e.target.value)})}
            >
              ${[1,2,3,4,5,6,7].map(e=>t`<kk-option value=${e}>${L(e)}</kk-option>`)}
            </kk-select>
          `:o}

      <kk-switch
        ?checked=${i.gerarComoPago}
        @kk-change=${e=>a({gerarComoPago:e.target.checked})}
      >
        ${s.financeiro.lancarJaPago}
      </kk-switch>

      ${i.id===0?t`
            <kk-switch
              ?checked=${i.lancarCorrente}
              help-text=${s.financeiro.lancarCorrenteAjuda}
              @kk-change=${e=>a({lancarCorrente:e.target.checked})}
            >
              ${s.financeiro.lancarCorrente}
            </kk-switch>
          `:o}

      <kk-switch
        ?checked=${i.ativa}
        @kk-change=${e=>a({ativa:e.target.checked})}
      >
        ${s.financeiro.ativa}
      </kk-switch>

      ${G(()=>{let e={descricao:i.descricao.trim()===``,valor:l(i.valor)<=0,diaMes:i.periodicidade===`mensal`&&!(i.diaMes>=1&&i.diaMes<=31)};e.descricao||e.valor||e.diaMes?a({erros:e}):K(n,{especie:`recorrencia`,registro:{id:i.id,descricao:i.descricao.trim(),valor:l(i.valor),tipo:i.tipo,categoria:Number(i.categoria),periodicidade:i.periodicidade,diaMes:Math.min(31,Math.max(1,Number(i.diaMes))),diaSemana:Math.min(7,Math.max(1,Number(i.diaSemana))),gerarComoPago:i.gerarComoPago,ativa:i.ativa,proxima:0,...i.id===0?{lancarCorrente:i.lancarCorrente}:{}}})})}
    </div>
  `}function He(e,n){return e.recorrencias.length===0?V(`repeat`,s.financeiro.nenhumaRecorrencia):t`
    <div class="registros">
      ${e.recorrencias.map(e=>{let r=e.tipo===`receita`;return t`
          <div class="registro" data-status=${e.ativa?`ok`:`pendente`}>
            <span class="registro__avatar">
              <kk-icon name=${r?`arrow-up`:`arrow-down`}></kk-icon>
            </span>

            <button
              class="registro__alvo"
              type="button"
              @click=${()=>N({especie:`recorrencia`,dados:{id:e.id,descricao:e.descricao,valor:u(e.valor),tipo:e.tipo,categoria:e.categoria,periodicidade:e.periodicidade,diaMes:e.diaMes,diaSemana:e.diaSemana,gerarComoPago:e.gerarComoPago,ativa:e.ativa,lancarCorrente:!1,erros:O}})}
            >
              <span class="registro__topo">
                <span class="registro__titulo">${e.descricao}</span>
                <span class="financeiro-valor" data-tom=${e.tipo}>
                  ${r?`+`:`−`} ${P(e.valor)}
                </span>
              </span>
              <span class="registro__resumo">${Be(e)}</span>
              <span class="registro__resumo">
                ${s.financeiro.proxima(F(e.proxima))}
              </span>
            </button>

            <div class="registro__acoes">
              <kk-icon-button
                name=${e.ativa?`player-pause`:`player-play`}
                label=${e.ativa?s.financeiro.pausar:s.financeiro.retomar}
                @click=${()=>n.alternar({especie:`recorrencia`,registro:{...e,ativa:!e.ativa}})}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${s.acoes.excluir}
                @click=${()=>n.excluir({especie:`recorrencia`,registro:e})}
              ></kk-icon-button>
            </div>
          </div>
        `})}
    </div>
  `}function Ue(e,t){let n=k.formulario;return n===null?e.vista===`transacoes`?Le(e,t):e.vista===`categorias`?ze(e,t):e.vista===`recorrencias`?He(e,t):Me(e,t):n.especie===`transacao`?Ne(e,t,n.dados):n.especie===`categoria`?Re(t,n.dados):Ve(e,t,n.dados)}function We(e,n){return A(e.vista),t`<div class="financeiro">${Ue(e,n)}</div>`}var q=[],J=[],Y=[],X=!1;async function Z(){let e=await fe();q=e.categorias,J=e.transacoes,Y=e.recorrencias,r()}var Ge=new re(`financeiro`,async()=>{await Z(),await g(Y)&&await Z()});function Q(e){let t=e.args[0];return t===`transacoes`||t===`categorias`||t===`recorrencias`?t:`painel`}function Ke(){X||=(Ce(),!0)}c(`financeiro`,()=>{X=!1,M()});function $(e,t){return t>0?e.find(e=>e.id===t):void 0}async function qe(t){try{if(t.especie===`transacao`){await ae(t.registro,$(J,t.registro.id)),e(s.financeiro.transacaoSalva),await Z();return}if(t.especie===`categoria`){await h(t.registro),e(s.financeiro.categoriaSalva),await Z();return}await le(t.registro,$(Y,t.registro.id)),e(s.financeiro.recorrenciaSalva),await Z(),await g(Y)&&await Z()}catch(t){console.error(`Financeiro: a gravação falhou.`,t),e(s.financeiro.naoSalvo,`danger`)}}function Je(e){return e===`transacao`?{titulo:s.financeiro.excluirTransacao,texto:s.acervo.excluirTexto,feito:s.financeiro.transacaoExcluida,excluir:oe}:e===`categoria`?{titulo:s.financeiro.excluirCategoria,texto:s.financeiro.excluirCategoriaTexto,feito:s.financeiro.categoriaExcluida,excluir:ue}:{titulo:s.financeiro.excluirRecorrencia,texto:s.financeiro.excluirRecorrenciaTexto,feito:s.financeiro.recorrenciaExcluida,excluir:pe}}async function Ye(e){let t=Je(e.especie);await ie({titulo:t.titulo,texto:t.texto,rotuloConfirmar:s.acoes.excluir,variante:`danger`,operacao:()=>t.excluir(e.registro.id),feito:t.feito,falha:s.financeiro.naoExcluido})&&await Z()}async function Xe(t){try{if(t.especie===`transacao`){let e=$(J,t.registro.id);e!==void 0&&await Ze(e)&&await _(e)}if(t.especie===`recorrencia`){let e=$(Y,t.registro.id);e!==void 0&&await me(e)}}catch(t){console.error(`Financeiro: a alteração falhou.`,t),e(s.financeiro.naoAlterado,`danger`);return}await Z()}function Ze(e){if(e.esta_pago===1)return m({titulo:s.financeiro.estornar,texto:s.financeiro.estornarTexto(e.descricao),rotuloConfirmar:s.acoes.confirmar,variante:`warning`});let t=e.tipo===0,n=f(e.valor);return m({titulo:t?s.financeiro.receber:s.financeiro.pagar,texto:t?s.financeiro.receberTexto(e.descricao,n):s.financeiro.pagarTexto(e.descricao,n),rotuloConfirmar:s.acoes.confirmar,variante:`primary`})}function Qe(e){if(e===`transacoes`)return s.financeiro.transacoes;if(e===`categorias`)return s.financeiro.categorias;if(e===`recorrencias`)return s.financeiro.recorrencias}function $e(e){return e===`transacoes`?s.financeiro.novaTransacao:e===`categorias`?s.financeiro.novaCategoria:s.financeiro.novaRecorrencia}var et={voltarPara(e){return Q(e)===`painel`?`home`:`financeiro`},titulo(e){return Qe(Q(e))},acoes(e){let n=Q(e);if(A(n),!(n===`painel`||j()))return t`
      <kk-icon-button name="plus" label=${$e(n)} @click=${we}></kk-icon-button>
    `},conteudo(e){Ke();let t=Ge.espera();return t===null?We({vista:Q(e),categorias:q.map(se),transacoes:J.map(de),recorrencias:Y.map(ce)},{navegar:e=>n(`financeiro/${e}`),salvar:e=>void qe(e),excluir:e=>void Ye(e),alternar:e=>void Xe(e)}):t}};export{et as telaFinanceiro};