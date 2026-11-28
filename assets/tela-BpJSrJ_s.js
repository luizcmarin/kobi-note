import{Fn as e,Hn as t,Ir as n,Kn as r,Mr as i,Nn as a,On as o,Pn as s,Rr as c,Wn as l,_r as u,fr as d,hr as f,q as p,sr as ee,ur as m,zn as te}from"./index-j-cRtnq5.js";import{t as ne}from"./carga-DB7Q1hpK.js";import{n as re,t as h}from"./dialogo-Bu_Ag0iW.js";import{_ as ie,c as ae,d as oe,f as se,g as ce,h as g,l as _,n as le,o as ue,p as de,r as fe,s as pe,t as me}from"./dados-Ctuw3C6W.js";var he=`🛒.🍕.☕.🏠.💡.💧.🔌.🚌.⛽.🚗.💊.🏥.🩺.👕.🎁.🎮.🎵.📚.🎓.🏖️.💰.💳.🧾.🐾.📱.💼.💇.🧴.🧺.🏋️.🛡️.🧸`.split(`.`);function v(){let e=new Date;return e.setHours(0,0,0,0),e.getTime()}function y(e){return e===``?d():e}function b(e,t){return e.filter(e=>e.vencimento!==0&&d(e.vencimento)===t)}function x(e,t=v()){return e.pago||e.vencimento===0?!1:e.vencimento<t}function S(e){return e===`vencidas`||e===`a-vencer`}function ge(e,t,n=v()){return t===`pagas`?e.pago:t===`vencidas`?x(e,n):t!==`a-vencer`||!e.pago&&!x(e,n)}function C(e,t,n,r=v()){return(S(n)?e:b(e,t)).filter(e=>ge(e,n,r))}function _e(e,t,n,r=v()){let i=C(e,t,n,r);if(!S(n))return i.sort((e,t)=>t.vencimento-e.vencimento);let a=2**53-1;return i.sort((e,t)=>(e.vencimento===0?a:e.vencimento)-(t.vencimento===0?a:t.vencimento))}function w(e){return e.reduce((e,t)=>e+t.valor,0)}function T(e){return e.reduce((e,t)=>e+(t.tipo===`receita`?t.valor:-t.valor),0)}function ve(e){return{realizado:T(e.filter(e=>e.pago)),previsto:T(e)}}function ye(e){return{receitas:w(e.filter(e=>e.tipo===`receita`)),despesas:w(e.filter(e=>e.tipo===`despesa`)),aReceber:w(e.filter(e=>e.tipo===`receita`&&!e.pago)),aPagar:w(e.filter(e=>e.tipo===`despesa`&&!e.pago))}}function be(e){let t=new Map;for(let n of e){let e=t.get(n.categoria)??{receita:0,despesa:0};n.tipo===`receita`?e.receita+=n.valor:e.despesa+=n.valor,t.set(n.categoria,e)}return[...t].map(([e,t])=>({categoria:e,...t})).sort((e,t)=>t.receita+t.despesa-(e.receita+e.despesa))}function xe(e){let t=new Map;for(let n of e)n.tipo===`despesa`&&t.set(n.categoria,(t.get(n.categoria)??0)+n.valor);return[...t].map(([e,t])=>({categoria:e,total:t})).sort((e,t)=>t.total-e.total)}function Se(e,t){let n=new Set([new Date().getFullYear(),Number(t.slice(0,4))]);for(let t of e)t.vencimento!==0&&n.add(new Date(t.vencimento).getFullYear());return[...n].sort((e,t)=>t-e)}function E(e){return ee(e===0?Date.now():e)}var D=`••••`,O={descricao:!1,valor:!1,diaMes:!1},k={vista:null,formulario:null,situacao:`vencidas`,pagina:1,mes:``,oculto:!0};function A(e){k.vista!==e&&(k.vista!==null&&(k.formulario=null,k.situacao=`vencidas`,k.pagina=1),k.vista=e)}function j(){return k.formulario!==null}function M(){k.formulario=null}function Ce(){k.oculto=!0}function we(){k.vista===`transacoes`&&N({especie:`transacao`,dados:{id:0,descricao:``,valor:``,tipo:`despesa`,categoria:0,vencimento:E(0),pago:!1}}),k.vista===`categorias`&&N({especie:`categoria`,dados:{id:0,nome:``,icone:``,cor:`#0d6efd`,limite:``,erroNome:!1}}),k.vista===`recorrencias`&&N({especie:`recorrencia`,dados:{id:0,descricao:``,valor:``,tipo:`despesa`,categoria:0,periodicidade:`mensal`,diaMes:1,diaSemana:1,gerarComoPago:!1,ativa:!0,lancarCorrente:!1,erros:O}})}function N(e){k.formulario=e,i()}function P(e){return k.oculto?D:t(e)}function F(e){return e===0?`—`:te(e)}function I(e){return[...e].sort((e,t)=>a(e.nome,t.nome))}function Te(e){return o.calendario.meses[e-1]??``}function L(e){return o.calendario.diasDaSemana[e-1]??``}function R(e){return e===`diaria`?o.financeiro.diaria:e===`semanal`?o.financeiro.semanal:e===`anual`?o.financeiro.anual:o.financeiro.mensal}var Ee=[`diaria`,`semanal`,`mensal`,`anual`];function De(e){let{realizado:t,previsto:n}=ve(e.transacoes);return u`
    <div class="financeiro-saldo">
      <div class="financeiro-saldo__topo">
        <span class="financeiro-saldo__rotulo">${o.financeiro.saldo}</span>
        <kk-button
          class="financeiro-saldo__olho"
          size="small"
          pill
          variant="primary"
          ?outline=${!k.oculto}
          @click=${()=>{k.oculto=!k.oculto,i()}}
        >
          <kk-icon slot="prefix" name=${k.oculto?`eye`:`eye-off`}></kk-icon>
          ${k.oculto?o.financeiro.mostrarValores:o.financeiro.ocultarValores}
        </kk-button>
      </div>
      <span class="financeiro-saldo__valor" ?data-negativo=${t<0}>
        ${P(t)}
      </span>
      <span class="financeiro-saldo__previsto">
        ${o.financeiro.previsto}
        <strong ?data-negativo=${n<0}>${P(n)}</strong>
      </span>
    </div>
  `}function z(e){let t=y(k.mes),[n=0,r=1]=t.split(`-`).map(Number),a=(e,t)=>{k.mes=`${e}-${String(t).padStart(2,`0`)}`,k.pagina=1,i()};return u`
    <div class="financeiro-periodo">
      <kk-select
        label=${o.financeiro.mes}
        size="small"
        .value=${String(r)}
        @kk-change=${e=>a(n,Number(e.target.value))}
      >
        ${Array.from({length:12},(e,t)=>t+1).map(e=>u`<kk-option value=${e}>${Te(e)}</kk-option>`)}
      </kk-select>

      <kk-select
        label=${o.financeiro.ano}
        size="small"
        .value=${String(n)}
        @kk-change=${e=>a(Number(e.target.value),r)}
      >
        ${Se(e.transacoes,t).map(e=>u`<kk-option value=${e}>${e}</kk-option>`)}
      </kk-select>
    </div>
  `}function Oe(e){let{receitas:t,despesas:n,aReceber:r,aPagar:i}=ye(e),a=[[t,`receita`,o.financeiro.receitas],[n,`despesa`,o.financeiro.despesas],[r,`aviso`,o.financeiro.aReceber],[i,`aviso`,o.financeiro.aPagar]];return u`
    <div class="financeiro-placares">
      ${a.map(([e,t,n])=>u`
          <div class="financeiro-placar">
            <span class="financeiro-placar__valor" data-tom=${t}>${P(e)}</span>
            <span class="financeiro-placar__rotulo">${n}</span>
          </div>
        `)}
    </div>
  `}function ke(e,t){return e.categorias.find(e=>e.id===t)?.nome??o.financeiro.semCategoria}function Ae(e,n){let r=be(n);if(r.length===0)return B(`chart-bar`,o.financeiro.semMovimento);let i=Math.max(...r.map(e=>Math.max(e.receita,e.despesa))),a=e=>i<=0||e<=0?`0%`:`${Math.max(1.5,e/i*100)}%`,s=(e,n)=>u`
    <div class="financeiro-barra" data-tom=${n}>
      <div class="financeiro-barra__trilho">
        <div class="financeiro-barra__preenchido" style=${`width:${a(e)}`}></div>
      </div>
      <span class="financeiro-barra__valor">${t(e)}</span>
    </div>
  `;return u`
    <h2 class="financeiro__secao">${o.financeiro.porCategoria}</h2>
    <figure class="financeiro-grafico">
      <div class="financeiro-grafico__legenda">
        <span class="financeiro-legenda" data-tom="receita">
          <span class="financeiro-legenda__marca"></span>${o.financeiro.receitas}
        </span>
        <span class="financeiro-legenda" data-tom="despesa">
          <span class="financeiro-legenda__marca"></span>${o.financeiro.despesas}
        </span>
      </div>

      <div class="financeiro-grafico__linhas">
        ${r.map(t=>u`
            <div class="financeiro-grafico__grupo">
              <span class="financeiro-grafico__categoria">
                ${ke(e,t.categoria)}
              </span>
              ${t.receita>0?s(t.receita,`receita`):f}
              ${t.despesa>0?s(t.despesa,`despesa`):f}
            </div>
          `)}
      </div>
    </figure>
  `}function je(e,t){let n=xe(t).map(({categoria:t,total:n})=>{let r=e.categorias.find(e=>e.id===t);return{nome:r?.nome??o.financeiro.semCategoria,cor:r?.cor??`var(--kk-color-expense)`,icone:r?.icone??``,limite:r?.limite??0,total:n}});return n.length===0?f:u`
    <h2 class="financeiro__secao">${o.financeiro.limites}</h2>
    <div class="financeiro-limites">
      ${n.map(e=>{let t=e.limite>0&&e.total>e.limite,n=e.limite>0?Math.min(100,e.total/e.limite*100):0;return u`
          <div class="financeiro-limite" ?data-estourou=${t}>
            <span class="financeiro-limite__topo">
              <span class="financeiro-limite__nome">
                ${e.icone===``?f:u`<span>${e.icone}</span>`} ${e.nome}
              </span>
              <span class="financeiro-limite__valores">
                ${P(e.total)}
                ${e.limite===0?f:u`<small>${o.financeiro.deLimite(P(e.limite))}</small>`}
              </span>
            </span>

            ${e.limite===0?f:u`
                  <span class="financeiro-limite__barra" role="presentation">
                    <span
                      class="financeiro-limite__preenchido"
                      style=${`width:${n}%;background:${t?`var(--kk-color-expense)`:e.cor}`}
                    ></span>
                  </span>
                `}
          </div>
        `})}
    </div>
  `}function Me(e,t){let n=[[`transacoes`,`receipt`,o.financeiro.transacoes,e.transacoes.length],[`categorias`,`tags`,o.financeiro.categorias,e.categorias.length],[`recorrencias`,`repeat`,o.financeiro.recorrencias,e.recorrencias.length]];return u`
    <div class="financeiro-atalhos">
      ${n.map(([e,n,r,i])=>u`
          <button class="financeiro-atalho" type="button" @click=${()=>t.navegar(e)}>
            <kk-icon class="financeiro-atalho__icone" name=${n}></kk-icon>
            <span class="financeiro-atalho__rotulo">${r}</span>
            <span class="financeiro-atalho__resumo">${o.financeiro.registros(i)}</span>
          </button>
        `)}
    </div>
  `}function Ne(e,t){let n=b(e.transacoes,y(k.mes));return u`
    ${Me(e,t)} ${De(e)} ${z(e)}
    ${Oe(n)} ${je(e,n)}
    ${k.oculto?u`<p class="financeiro__discreto">${o.financeiro.valoresOcultos}</p>`:Ae(e,n)}
  `}function B(e,t){return u`
    <div class="financeiro-vazio">
      <kk-icon class="financeiro-vazio__icone" name=${e}></kk-icon>
      <p>${t}</p>
    </div>
  `}function V(e,t,n){return u`
    <kk-input
      label=${t}
      inputmode="numeric"
      .value=${e}
      @kk-input=${e=>{let t=e.target,r=l(t.value);t.value=r,n(r)}}
    >
      <span slot=${r().depois?`suffix`:`prefix`}>${r().simbolo}</span>
    </kk-input>
  `}function H(e,t){let n=[[`receita`,`arrow-up`,o.financeiro.receita],[`despesa`,`arrow-down`,o.financeiro.despesa]];return u`
    <div>
      <span class="financeiro-formulario__rotulo">${o.financeiro.tipo}</span>
      <div class="financeiro-pastilhas">
        ${n.map(([n,r,i])=>u`
            <button
              class="financeiro-pastilha"
              type="button"
              aria-pressed=${e===n}
              @click=${()=>t(n)}
            >
              <kk-icon name=${r}></kk-icon>${i}
            </button>
          `)}
      </div>
    </div>
  `}function U(e,t,n){return u`
    <kk-select
      label=${o.financeiro.categoria}
      .value=${String(t)}
      @kk-change=${e=>n(Number(e.target.value))}
    >
      <kk-option value="0">${o.financeiro.semCategoria}</kk-option>
      ${I(e.categorias).map(e=>u`
          <kk-option value=${e.id}>
            ${e.icone===``?``:`${e.icone} `}${e.nome}
          </kk-option>
        `)}
    </kk-select>
  `}function W(e){return u`
    <div class="financeiro-formulario__acoes">
      <kk-button variant="primary" @click=${e}>
        <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
      </kk-button>
      <kk-button
        @click=${()=>{M(),i()}}
      >
        ${o.acoes.cancelar}
      </kk-button>
    </div>
  `}function G(e,t){M(),i(),e.salvar(t)}function Pe(t,n,r){let a=e=>{k.formulario={especie:`transacao`,dados:{...r,...e}},i()};return u`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${r.id>0?o.financeiro.editarTransacao:o.financeiro.novaTransacao}
      </h2>

      <kk-input
        label=${o.financeiro.descricao}
        .value=${r.descricao}
        @kk-input=${e=>a({descricao:e.target.value})}
      ></kk-input>

      ${V(r.valor,o.financeiro.valor,e=>a({valor:e}))}
      ${H(r.tipo,e=>a({tipo:e}))}
      ${U(t,r.categoria,e=>a({categoria:e}))}

      <kk-input
        type="date"
        label=${o.financeiro.vencimento}
        .value=${r.vencimento}
        @kk-change=${e=>a({vencimento:e.target.value})}
      ></kk-input>

      <kk-switch
        ?checked=${r.pago}
        @kk-change=${e=>a({pago:e.target.checked})}
      >
        ${o.financeiro.pago}
      </kk-switch>

      ${W(()=>G(n,{especie:`transacao`,registro:{id:r.id,descricao:r.descricao.trim(),valor:e(r.valor),tipo:r.tipo,categoria:Number(r.categoria),vencimento:r.vencimento===``?Date.now():m(r.vencimento),pago:r.pago}}))}
    </div>
  `}function Fe(e){let t=y(k.mes),n=[[`vencidas`,o.financeiro.vencidas],[`a-vencer`,o.financeiro.aVencer],[`pagas`,o.financeiro.pagas],[`todas`,o.financeiro.todas]];return u`
    <div class="financeiro-filtros">
      <div class="financeiro-pastilhas" role="group" aria-label=${o.financeiro.situacao}>
        ${n.map(([n,r])=>u`
            <button
              class="financeiro-pastilha"
              type="button"
              data-situacao=${n}
              aria-pressed=${k.situacao===n}
              @click=${()=>{k.situacao=n,k.pagina=1,i()}}
            >
              ${r}
              <span class="financeiro-pastilha__conta">
                ${C(e.transacoes,t,n).length}
              </span>
            </button>
          `)}
      </div>
    </div>
  `}function Ie(e,t){return e<=20?f:u`
    <kk-pagination
      class="financeiro-paginacao"
      size="small"
      show-info
      .value=${t}
      .pageSize=${20}
      total-items=${e}
      @kk-change=${e=>{e.stopPropagation(),k.pagina=e.detail.page,i(),requestAnimationFrame(()=>document.querySelector(`.financeiro-filtros`)?.scrollIntoView({block:`nearest`}))}}
    ></kk-pagination>
  `}function Le(e){return k.situacao===`vencidas`?o.financeiro.nenhumaVencida:k.situacao===`a-vencer`?o.financeiro.nadaAVencer:b(e.transacoes,y(k.mes)).length===0?o.financeiro.nenhumaNoMes:o.financeiro.nadaPagoNoMes}function Re(e,t){if(e.transacoes.length===0)return B(`receipt`,o.financeiro.nenhumaTransacao);let n=u`
    ${Fe(e)}
    ${S(k.situacao)?f:z(e)}
  `,r=_e(e.transacoes,y(k.mes),k.situacao);if(r.length===0)return u`${n} ${B(`filter`,Le(e))}`;let i=Math.ceil(r.length/20),a=Math.min(k.pagina,i),c=r.slice((a-1)*20,a*20);return u`
    ${n}
    <div class="registros">
      ${c.map(n=>{let r=n.tipo===`receita`,i=e.categorias.find(e=>e.id===n.categoria),a=i!==void 0&&i.cor!==``?i.cor:r?`var(--kk-color-income)`:`var(--kk-color-expense)`;return u`
          <div class="registro" data-status=${n.pago?`ok`:`pendente`}>
            <span
              class="registro__avatar"
              style=${`background:color-mix(in oklab, ${a} 15%, transparent);color:color-mix(in oklab, ${a} 70%, var(--kk-color-neutral-1000))`}
            >
              ${i===void 0||i.icone===``?u`<kk-icon name=${r?`arrow-up`:`arrow-down`}></kk-icon>`:i.icone}
            </span>

            <button
              class="registro__alvo"
              type="button"
              @click=${()=>N({especie:`transacao`,dados:{id:n.id,descricao:n.descricao,valor:s(n.valor),tipo:n.tipo,categoria:n.categoria,vencimento:E(n.vencimento),pago:n.pago}})}
            >
              <span class="registro__topo">
                <span class="registro__titulo">${n.descricao}</span>
                <span class="financeiro-valor" data-tom=${n.tipo}>
                  ${r?`+`:`−`} ${P(n.valor)}
                </span>
              </span>
              <span class="registro__resumo">
                ${F(n.vencimento)}
                ${i===void 0?``:`· ${i.nome}`}
              </span>
            </button>

            <div class="registro__acoes">
              <kk-icon-button
                name=${n.pago?`circle-check`:`circle`}
                label=${n.pago?o.financeiro.desmarcarPago:o.financeiro.marcarPago}
                @click=${()=>t.alternar({especie:`transacao`,registro:{...n,pago:!n.pago}})}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${o.acoes.excluir}
                @click=${()=>t.excluir({especie:`transacao`,registro:n})}
              ></kk-icon-button>
            </div>
          </div>
        `})}
    </div>
    ${Ie(r.length,a)}
  `}function ze(t,n){let r=e=>{k.formulario={especie:`categoria`,dados:{...n,...e}},i()};return u`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${n.id>0?o.financeiro.editarCategoria:o.financeiro.novaCategoria}
      </h2>

      <kk-input
        label=${o.financeiro.nome}
        .value=${n.nome}
        help-text=${n.erroNome?o.financeiro.nomeObrigatorio:``}
        @kk-input=${e=>r({nome:e.target.value,erroNome:!1})}
      ></kk-input>

      <div>
        <span class="financeiro-formulario__rotulo">${o.financeiro.icone}</span>
        <div class="financeiro-icones">
          ${he.map(e=>u`
              <button
                class="financeiro-icone"
                type="button"
                aria-label=${e}
                aria-pressed=${n.icone===e}
                @click=${()=>r({icone:n.icone===e?``:e})}
              >
                ${e}
              </button>
            `)}
        </div>
      </div>

      <kk-input
        type="color"
        label=${o.financeiro.cor}
        .value=${n.cor}
        @kk-input=${e=>r({cor:e.target.value})}
      ></kk-input>

      ${V(n.limite,o.financeiro.limiteMensal,e=>r({limite:e}))}
      <p class="financeiro__discreto">${o.financeiro.limiteAjuda}</p>

      ${W(()=>{n.nome.trim()===``?r({erroNome:!0}):G(t,{especie:`categoria`,registro:{id:n.id,nome:n.nome.trim(),icone:n.icone,cor:n.cor,limite:e(n.limite)}})})}
    </div>
  `}function Be(e,t){return e.categorias.length===0?B(`tags`,o.financeiro.nenhumaCategoria):u`
    <div class="financeiro-categorias">
      ${I(e.categorias).map(e=>u`
          <div class="financeiro-categoria">
            <span class="financeiro-categoria__cor" style=${`background:${e.cor}`}></span>
            <span>${e.icone}</span>
            <span class="financeiro-categoria__nome">${e.nome}</span>
            ${e.limite>0?u`
                  <span class="financeiro__discreto">
                    ${o.financeiro.limiteDe(P(e.limite))}
                  </span>
                `:f}
            <kk-icon-button
              name="pencil"
              label=${o.acoes.editar}
              @click=${()=>N({especie:`categoria`,dados:{id:e.id,nome:e.nome,icone:e.icone,cor:e.cor,limite:s(e.limite),erroNome:!1}})}
            ></kk-icon-button>
            <kk-icon-button
              name="trash"
              label=${o.acoes.excluir}
              @click=${()=>t.excluir({especie:`categoria`,registro:e})}
            ></kk-icon-button>
          </div>
        `)}
    </div>
  `}function Ve(e){let t=R(e.periodicidade);return e.periodicidade===`mensal`?`${t} · ${o.financeiro.diaN(e.diaMes)}`:e.periodicidade===`semanal`?`${t} · ${L(e.diaSemana)}`:t}function He(t,n,r){let a=e=>{k.formulario={especie:`recorrencia`,dados:{...r,...e}},i()};return u`
    <div class="financeiro-formulario">
      <h2 class="financeiro-formulario__titulo">
        ${r.id>0?o.financeiro.editarRecorrencia:o.financeiro.novaRecorrencia}
      </h2>

      <kk-input
        label=${o.financeiro.descricao}
        .value=${r.descricao}
        help-text=${r.erros.descricao?o.financeiro.descricaoObrigatoria:``}
        @kk-input=${e=>a({descricao:e.target.value,erros:{...r.erros,descricao:!1}})}
      ></kk-input>

      ${V(r.valor,o.financeiro.valor,e=>a({valor:e,erros:{...r.erros,valor:!1}}))}
      ${r.erros.valor?u`<p class="financeiro__erro">${o.financeiro.valorObrigatorio}</p>`:f}
      ${H(r.tipo,e=>a({tipo:e}))}
      ${U(t,r.categoria,e=>a({categoria:e}))}

      <kk-select
        label=${o.financeiro.periodicidade}
        .value=${r.periodicidade}
        @kk-change=${e=>a({periodicidade:e.target.value,erros:{...r.erros,diaMes:!1}})}
      >
        ${Ee.map(e=>u`<kk-option value=${e}>${R(e)}</kk-option>`)}
      </kk-select>

      ${r.periodicidade===`mensal`?u`
            <kk-input
              type="number"
              min="1"
              max="31"
              label=${o.financeiro.diaDoMes}
              .value=${String(r.diaMes)}
              help-text=${r.erros.diaMes?o.financeiro.diaDoMesObrigatorio:o.financeiro.diaDoMesAjuda}
              @kk-input=${e=>a({diaMes:Number(e.target.value),erros:{...r.erros,diaMes:!1}})}
            ></kk-input>
          `:f}
      ${r.periodicidade===`semanal`?u`
            <kk-select
              label=${o.financeiro.diaDaSemana}
              .value=${String(r.diaSemana)}
              @kk-change=${e=>a({diaSemana:Number(e.target.value)})}
            >
              ${[1,2,3,4,5,6,7].map(e=>u`<kk-option value=${e}>${L(e)}</kk-option>`)}
            </kk-select>
          `:f}

      <kk-switch
        ?checked=${r.gerarComoPago}
        @kk-change=${e=>a({gerarComoPago:e.target.checked})}
      >
        ${o.financeiro.lancarJaPago}
      </kk-switch>

      ${r.id===0?u`
            <kk-switch
              ?checked=${r.lancarCorrente}
              help-text=${o.financeiro.lancarCorrenteAjuda}
              @kk-change=${e=>a({lancarCorrente:e.target.checked})}
            >
              ${o.financeiro.lancarCorrente}
            </kk-switch>
          `:f}

      <kk-switch
        ?checked=${r.ativa}
        @kk-change=${e=>a({ativa:e.target.checked})}
      >
        ${o.financeiro.ativa}
      </kk-switch>

      ${W(()=>{let t={descricao:r.descricao.trim()===``,valor:e(r.valor)<=0,diaMes:r.periodicidade===`mensal`&&!(r.diaMes>=1&&r.diaMes<=31)};t.descricao||t.valor||t.diaMes?a({erros:t}):G(n,{especie:`recorrencia`,registro:{id:r.id,descricao:r.descricao.trim(),valor:e(r.valor),tipo:r.tipo,categoria:Number(r.categoria),periodicidade:r.periodicidade,diaMes:Math.min(31,Math.max(1,Number(r.diaMes))),diaSemana:Math.min(7,Math.max(1,Number(r.diaSemana))),gerarComoPago:r.gerarComoPago,ativa:r.ativa,proxima:0,...r.id===0?{lancarCorrente:r.lancarCorrente}:{}}})})}
    </div>
  `}function Ue(e,t){return e.recorrencias.length===0?B(`repeat`,o.financeiro.nenhumaRecorrencia):u`
    <div class="registros">
      ${e.recorrencias.map(e=>{let n=e.tipo===`receita`;return u`
          <div class="registro" data-status=${e.ativa?`ok`:`pendente`}>
            <span class="registro__avatar">
              <kk-icon name=${n?`arrow-up`:`arrow-down`}></kk-icon>
            </span>

            <button
              class="registro__alvo"
              type="button"
              @click=${()=>N({especie:`recorrencia`,dados:{id:e.id,descricao:e.descricao,valor:s(e.valor),tipo:e.tipo,categoria:e.categoria,periodicidade:e.periodicidade,diaMes:e.diaMes,diaSemana:e.diaSemana,gerarComoPago:e.gerarComoPago,ativa:e.ativa,lancarCorrente:!1,erros:O}})}
            >
              <span class="registro__topo">
                <span class="registro__titulo">${e.descricao}</span>
                <span class="financeiro-valor" data-tom=${e.tipo}>
                  ${n?`+`:`−`} ${P(e.valor)}
                </span>
              </span>
              <span class="registro__resumo">${Ve(e)}</span>
              <span class="registro__resumo">
                ${o.financeiro.proxima(F(e.proxima))}
              </span>
            </button>

            <div class="registro__acoes">
              <kk-icon-button
                name=${e.ativa?`player-pause`:`player-play`}
                label=${e.ativa?o.financeiro.pausar:o.financeiro.retomar}
                @click=${()=>t.alternar({especie:`recorrencia`,registro:{...e,ativa:!e.ativa}})}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${o.acoes.excluir}
                @click=${()=>t.excluir({especie:`recorrencia`,registro:e})}
              ></kk-icon-button>
            </div>
          </div>
        `})}
    </div>
  `}function We(e,t){let n=k.formulario;return n===null?e.vista===`transacoes`?Re(e,t):e.vista===`categorias`?Be(e,t):e.vista===`recorrencias`?Ue(e,t):Ne(e,t):n.especie===`transacao`?Pe(e,t,n.dados):n.especie===`categoria`?ze(t,n.dados):He(e,t,n.dados)}function Ge(e,t){return A(e.vista),u`<div class="financeiro">${We(e,t)}</div>`}var K=[],q=[],J=[],Y=!1;async function X(){let e=await fe();K=e.categorias,q=e.transacoes,J=e.recorrencias,i()}var Ke=new ne(`financeiro`,async()=>{await X(),await _(J)&&await X()});function Z(e){let t=e.args[0];return t===`transacoes`||t===`categorias`||t===`recorrencias`?t:`painel`}function qe(){Y||=(Ce(),!0)}n(`financeiro`,()=>{Y=!1,M()});function Q(e,t){return t>0?e.find(e=>e.id===t):void 0}async function Je(e){try{if(e.especie===`transacao`){await ie(e.registro,Q(q,e.registro.id)),p(o.financeiro.transacaoSalva),await X();return}if(e.especie===`categoria`){await g(e.registro),p(o.financeiro.categoriaSalva),await X();return}await ce(e.registro,Q(J,e.registro.id)),p(o.financeiro.recorrenciaSalva),await X(),await _(J)&&await X()}catch(e){console.error(`Financeiro: a gravação falhou.`,e),p(o.financeiro.naoSalvo,`danger`)}}function $(e){return e===`transacao`?{titulo:o.financeiro.excluirTransacao,texto:o.acervo.excluirTexto,feito:o.financeiro.transacaoExcluida,excluir:ae}:e===`categoria`?{titulo:o.financeiro.excluirCategoria,texto:o.financeiro.excluirCategoriaTexto,feito:o.financeiro.categoriaExcluida,excluir:ue}:{titulo:o.financeiro.excluirRecorrencia,texto:o.financeiro.excluirRecorrenciaTexto,feito:o.financeiro.recorrenciaExcluida,excluir:pe}}async function Ye(e){let t=$(e.especie);await re({titulo:t.titulo,texto:t.texto,rotuloConfirmar:o.acoes.excluir,variante:`danger`,operacao:()=>t.excluir(e.registro.id),feito:t.feito,falha:o.financeiro.naoExcluido})&&await X()}async function Xe(e){try{if(e.especie===`transacao`){let t=Q(q,e.registro.id);t!==void 0&&await Ze(t)&&await le(t)}if(e.especie===`recorrencia`){let t=Q(J,e.registro.id);t!==void 0&&await me(t)}}catch(e){console.error(`Financeiro: a alteração falhou.`,e),p(o.financeiro.naoAlterado,`danger`);return}await X()}function Ze(e){if(e.esta_pago===1)return h({titulo:o.financeiro.estornar,texto:o.financeiro.estornarTexto(e.descricao),rotuloConfirmar:o.acoes.confirmar,variante:`warning`});let n=e.tipo===0,r=t(e.valor);return h({titulo:n?o.financeiro.receber:o.financeiro.pagar,texto:n?o.financeiro.receberTexto(e.descricao,r):o.financeiro.pagarTexto(e.descricao,r),rotuloConfirmar:o.acoes.confirmar,variante:`primary`})}function Qe(e){if(e===`transacoes`)return o.financeiro.transacoes;if(e===`categorias`)return o.financeiro.categorias;if(e===`recorrencias`)return o.financeiro.recorrencias}function $e(e){return e===`transacoes`?o.financeiro.novaTransacao:e===`categorias`?o.financeiro.novaCategoria:o.financeiro.novaRecorrencia}var et={voltarPara(e){return Z(e)===`painel`?`home`:`financeiro`},titulo(e){return Qe(Z(e))},acoes(e){let t=Z(e);if(A(t),!(t===`painel`||j()))return u`
      <kk-icon-button name="plus" label=${$e(t)} @click=${we}></kk-icon-button>
    `},conteudo(e){qe();let t=Ke.espera();return t===null?Ge({vista:Z(e),categorias:K.map(oe),transacoes:q.map(de),recorrencias:J.map(se)},{navegar:e=>c(`financeiro/${e}`),salvar:e=>void Je(e),excluir:e=>void Ye(e),alternar:e=>void Xe(e)}):t}};export{et as telaFinanceiro};