import{t as e}from"./carga-w_HCzOtO.js";import{D as t,Dr as n,Gr as r,Hr as i,Lt as a,Pn as o,Tr as s,Un as c,q as l}from"./index-BA1CMnt4.js";import{n as u,u as ee}from"./dados-BvUzEc_u.js";import{i as te,r as ne}from"./recordes-CJqXsPez.js";import{c as d,s as f}from"./dominio-Xh2X_HB6.js";import{t as p}from"./sorteio-pB_F0gl2.js";var m=`personagens`;function h(e){let t=[];for(let n of e){let e=f(String(n.perguntas??``));n.id!==void 0&&e!==null&&d(e)&&t.push({personagem:n,id:n.id,perguntas:e})}return t.sort((e,t)=>Number(e.personagem.numero)-Number(t.personagem.numero)||Number(e.id)-Number(t.id))}function g(e){return new Set(e.map(e=>Number(e.personagem_id)))}function _(e,t){return e.filter(e=>t.has(e.id)).length}var re={criacao:`plant`,pre_diluvio:`ship`,patriarcas:`tent`,exodo_juizes:`mountain`,reis:`crown`,exilio:`building-arch`,restauracao:`wall`,jesus:`fish`,primeiro_seculo:`writing`};function v(e){return re[e]??`user-star`}function ie(e,t){let n=new Map;for(let t of e){let e=String(t.personagem.periodo??``),r=n.get(e)??[];r.push(t),n.set(e,r)}let r=e=>{let t=u.indexOf(e);return t===-1?u.length:t};return[...n.entries()].map(([e,t],n)=>({periodo:e,doPeriodo:t,ordemDeChegada:n})).sort((e,t)=>r(e.periodo)-r(t.periodo)||e.ordemDeChegada-t.ordemDeChegada).map(({periodo:e,doPeriodo:n})=>({periodo:e,cartas:n,selos:_(n,t)}))}function y(e){return Math.max(e.findIndex(e=>e.selos<e.cartas.length),0)}function b(e,t){return{personagem:e.id,alternativas:e.perguntas.map(e=>p(e.alternativas)),respostas:e.perguntas.map(()=>null),inicio:t}}function x(e,t,n){return e.respostas[t]!==null||t<0||t>=e.respostas.length?e:{...e,respostas:e.respostas.map((e,r)=>r===t?n:e)}}function S(e){return e.respostas.filter(e=>e!==null).length}function C(e,t){return e.respostas.filter((e,n)=>e!==null&&e===t.perguntas[n]?.correta).length}function w(e,t){return S(e)===t.perguntas.length&&C(e,t)===t.perguntas.length}var T={1:`primeiro`,5:`cinco`,10:`dez`,25:`vinteECinco`};function E(e,t){return t>0&&e===t?`completo`:T[e]??null}var D=864e5;function O(e,t){return e>0&&t-e>=7*D}var k=()=>o(`personagens_selos`);function ae(){return o(`personagens`).todos()}function A(){return k().todos()}async function j(e){return!g(await A()).has(e)&&(await k().salvar({personagem_id:e,conquistado_em:Date.now()}),!0)}async function M(){let e=await ne(m);return Math.max(0,...e.map(e=>Number(e.ultima_partida_em)||0))}var N={jogo:m,modo:``,nivel:1},P=[],F=new Set,I=0,L=null,R=null,z=null,B=!1,V=new e(`personagens`,async()=>{let[e,t,n]=await Promise.all([ae(),A(),M()]);P=h(e),F=g(t),I=n});function H(e){return P.find(t=>t.id===e)}function U(e){let{titulo:t,texto:r}=c.personagens.marcos[e];l(t,void 0,e=>n`
      <div class="personagens__kobi">
        <img
          class="personagens__mascote"
          src=${a()}
          alt=${c.personagens.mascote}
          width="160"
          height="160"
        />
        <p class="personagens__kobi-texto">${r}</p>
      </div>
      <kk-button slot="footer" variant="primary" @click=${()=>e()}>
        ${c.personagens.continuar}
      </kk-button>
    `,{classe:`dialogo-personagens`})}function W(){B||(B=!0,O(I,Date.now())&&U(`volta`))}function G(e){L=b(e,Date.now()),R=null,z=null,r(`personagens/${e.id}/1`)}function oe(e){return L!==null&&L.personagem===e.id?L:null}function K(e,t){L!==null&&(L=x(L,e,t),i())}function q(e,t){R!==t.inicio&&(R=t.inicio,z=null,(async()=>{try{if(await te(N,Date.now()-t.inicio),I=Date.now(),!w(t,e)){z=`nao`;return}let n=await j(e.id);if(z=n?`novo`:`jaTinha`,!n)return;F=new Set([...F,e.id]);let r=E(_(P,F),P.length);r!==null&&U(r)}catch(n){console.error(`personagens: a rodada não foi gravada.`,n),z=w(t,e)?`falhou`:`nao`}finally{i()}})())}function J(){return n`<kk-icon
    class="personagens__selo"
    variant="filled"
    name="rosette-discount-check"
    label=${c.personagens.comSelo}
  ></kk-icon>`}function Y(e){let{link_fonte:t,obra_fonte:r}=e.personagem;return t===``?s:n`<p class="personagens__fonte">
    <a href=${t} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${r===``?c.personagens.lerFonte:r}
    </a>
  </p>`}function X(e){return n`<div class="kk-prosa personagens__resumo">${t(e.personagem.resumo)}</div>`}function se(e){l(e.personagem.nome,void 0,t=>n`
      ${X(e)}
      <kk-button slot="footer" variant="primary" @click=${()=>t()}>
        ${c.personagens.voltarAPergunta}
      </kk-button>
    `,{classe:`dialogo-personagens`})}function ce(e){let t=F.has(e.id);return n`
    <button
      class="personagens__carta"
      data-epoca=${e.personagem.periodo}
      ?data-selo=${t}
      aria-label=${`${c.personagens.numero(Number(e.personagem.numero))}, ${e.personagem.nome}, ${t?c.personagens.comSelo:c.personagens.semSelo}`}
      @click=${()=>r(`personagens/${e.id}`)}
    >
      <span class="personagens__numero">${Number(e.personagem.numero)}</span>
      <kk-icon class="personagens__icone" name=${v(e.personagem.periodo)}></kk-icon>
      <span class="personagens__nome">${e.personagem.nome}</span>
      ${t?J():s}
    </button>
  `}function le(e,t){let r=e.selos===e.cartas.length;return n`
    <kk-details class="personagens__epoca" name="personagens-epocas" ?open=${t}>
      <span
        slot="summary"
        class="personagens__epoca-resumo"
        data-epoca=${e.periodo}
        ?data-completa=${r}
      >
        <kk-icon class="personagens__epoca-icone" name=${v(e.periodo)}></kk-icon>
        <span class="personagens__epoca-nome">${ee(e.periodo)}</span>
        <span class="personagens__epoca-conta">${c.personagens.conta(e.selos,e.cartas.length)}</span>
        ${r?n`<kk-icon class="personagens__epoca-visto" name="check" label=${c.personagens.epocaCompleta}></kk-icon>`:s}
      </span>
      <div class="personagens__album">${e.cartas.map(ce)}</div>
    </kk-details>
  `}function ue(){if(P.length===0)return n`<kk-empty-state>${c.personagens.vazio}</kk-empty-state>`;W();let e=_(P,F),t=ie(P,F),r=y(t);return n`
    <p class="personagens__subtitulo">${c.personagens.subtitulo}</p>
    <div class="personagens__progresso">
      <kk-progress-bar value=${Math.round(e/P.length*100)}></kk-progress-bar>
      <span class="personagens__conta">${c.personagens.conta(e,P.length)}</span>
    </div>
    <kk-accordion class="personagens__epocas">
      ${t.map((e,t)=>le(e,t===r))}
    </kk-accordion>
  `}function de(e){return n`
    <div class="personagens__cabecalho" data-epoca=${e.personagem.periodo}>
      <kk-icon class="personagens__icone" name=${v(e.personagem.periodo)}></kk-icon>
      <span class="personagens__numero">${c.personagens.numero(Number(e.personagem.numero))}</span>
      ${F.has(e.id)?J():s}
    </div>
  `}function Z(e){return n`
    ${de(e)}
    ${X(e)}
    ${Y(e)}
    <kk-button variant="primary" class="personagens__comecar" @click=${()=>G(e)}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${c.personagens.comecar}
    </kk-button>
  `}function fe(e,t,n){return n===null?``:e===t?`certa`:e===n?`errada`:`apagada`}function pe(e,t,i){let a=e.perguntas[i],o=t.alternativas[i];if(a===void 0||o===void 0)return Z(e);let l=t.respostas[i]??null,u=i===e.perguntas.length-1;return n`
    <div class="personagens__topo">
      <span class="personagens__passo">
        ${c.personagens.pergunta(i+1,e.perguntas.length)}
      </span>
      <kk-button size="small" outline @click=${()=>se(e)}>
        <kk-icon slot="prefix" name="book-2"></kk-icon>${c.personagens.reverResumo}
      </kk-button>
    </div>

    <h2 class="personagens__enunciado">${a.enunciado}</h2>

    <div class="personagens__alternativas">
      ${o.map(e=>n`
          <button
            class="personagens__alternativa"
            data-original=${e.original}
            data-tom=${fe(e.original,a.correta,l)}
            ?disabled=${l!==null}
            @click=${()=>K(i,e.original)}
          >
            ${e.texto}
          </button>
        `)}
    </div>

    ${l===null?s:n`
          <kk-alert
            open
            class="personagens__retorno"
            variant=${l===a.correta?`success`:`warning`}
          >
            ${l===a.correta?c.personagens.acertou:c.personagens.errou}
            <span class="personagens__referencia">— ${a.referencia}</span>
          </kk-alert>
          <kk-button
            variant="primary"
            class="personagens__seguir"
            @click=${()=>r(`personagens/${e.id}/${u?`fim`:i+2}`)}
          >
            ${u?c.personagens.verResultado:c.personagens.proxima}
            <kk-icon slot="suffix" name="arrow-right"></kk-icon>
          </kk-button>
        `}
  `}function me(e){return z===null?n`<div class="carregando"><kk-spinner></kk-spinner></div>`:z===`falhou`?n`<kk-alert open variant="danger" class="personagens__sem-selo">
      ${c.personagens.seloFalhou}
    </kk-alert>`:z===`nao`?n`<p class="personagens__sem-selo">
      ${F.has(e.id)?c.personagens.seloJaTinha:c.personagens.semSeloAinda}
    </p>`:n`
    <div class="personagens__conquista" data-epoca=${e.personagem.periodo}>
      ${J()}
      <strong>${z===`novo`?c.personagens.seloNovo:c.personagens.seloJaTinha}</strong>
    </div>
  `}function he(e,t){q(e,t);let i=C(t,e);return n`
    <h2 class="resultado__titulo personagens__fim">
      ${c.personagens.resultado(i,e.perguntas.length)}
    </h2>
    ${me(e)}
    ${Y(e)}

    <div class="jogo__controles">
      <kk-button outline @click=${()=>G(e)}>
        <kk-icon slot="prefix" name="rotate"></kk-icon>${c.personagens.tentarDeNovo}
      </kk-button>
      <kk-button @click=${()=>r(`personagens`)}>
        <kk-icon slot="prefix" name="layout-grid"></kk-icon>${c.personagens.voltarAoAlbum}
      </kk-button>
    </div>
  `}function Q(e){let t=Number(e.args[0]);return Number.isFinite(t)?H(t):void 0}function $(e){let t=e.args[1];if(t===void 0)return`resumo`;if(t===`fim`)return`fim`;let n=Number(t);return Number.isInteger(n)&&n>=1?n-1:`resumo`}var ge={titulo(e){return Q(e)?.personagem.nome},voltarPara(e){let t=Q(e);return t===void 0?`home`:typeof $(e)==`number`?`personagens/${t.id}`:`personagens`},conteudo(e){let t=V.espera();if(t!==null)return t;let n=Q(e);if(n===void 0)return ue();let r=$(e),i=oe(n);return r===`resumo`||i===null?Z(n):r===`fim`?S(i)===n.perguntas.length?he(n,i):Z(n):r<=S(i)&&r<n.perguntas.length?pe(n,i,r):Z(n)}};export{ge as telaPersonagens};