import{t as e}from"./carga-DB7Q1hpK.js";import{Jt as t,Mr as n,On as r,Rr as i,Z as a,_r as o,hr as s,it as c,yn as l}from"./index-j-cRtnq5.js";import{n as u,u as ee}from"./dados-Mjw59r4O.js";import{i as te,r as ne}from"./recordes-Bb4liqYj.js";import{c as d,s as f}from"./dominio-BHLs5-Ji.js";import{t as p}from"./sorteio-Bln1H9Cu.js";var m=`personagens`;function h(e){let t=[];for(let n of e){let e=f(String(n.perguntas??``));n.id!==void 0&&e!==null&&d(e)&&t.push({personagem:n,id:n.id,perguntas:e})}return t.sort((e,t)=>Number(e.personagem.numero)-Number(t.personagem.numero)||Number(e.id)-Number(t.id))}function g(e){return new Set(e.map(e=>Number(e.personagem_id)))}function _(e,t){return e.filter(e=>t.has(e.id)).length}var re={criacao:`plant`,pre_diluvio:`ship`,patriarcas:`tent`,exodo_juizes:`mountain`,reis:`crown`,exilio:`building-arch`,restauracao:`wall`,jesus:`fish`,primeiro_seculo:`writing`};function v(e){return re[e]??`user-star`}function ie(e,t){let n=new Map;for(let t of e){let e=String(t.personagem.periodo??``),r=n.get(e)??[];r.push(t),n.set(e,r)}let r=e=>{let t=u.indexOf(e);return t===-1?u.length:t};return[...n.entries()].map(([e,t],n)=>({periodo:e,doPeriodo:t,ordemDeChegada:n})).sort((e,t)=>r(e.periodo)-r(t.periodo)||e.ordemDeChegada-t.ordemDeChegada).map(({periodo:e,doPeriodo:n})=>({periodo:e,cartas:n,selos:_(n,t)}))}function y(e){return Math.max(e.findIndex(e=>e.selos<e.cartas.length),0)}function b(e,t){return{personagem:e.id,alternativas:e.perguntas.map(e=>p(e.alternativas)),respostas:e.perguntas.map(()=>null),inicio:t}}function x(e,t,n){return e.respostas[t]!==null||t<0||t>=e.respostas.length?e:{...e,respostas:e.respostas.map((e,r)=>r===t?n:e)}}function S(e){return e.respostas.filter(e=>e!==null).length}function C(e,t){return e.respostas.filter((e,n)=>e!==null&&e===t.perguntas[n]?.correta).length}function w(e,t){return S(e)===t.perguntas.length&&C(e,t)===t.perguntas.length}var T={1:`primeiro`,5:`cinco`,10:`dez`,25:`vinteECinco`};function E(e,t){return t>0&&e===t?`completo`:T[e]??null}var D=864e5;function O(e,t){return e>0&&t-e>=7*D}var k=()=>l(`personagens_selos`);function ae(){return l(`personagens`).todos()}function A(){return k().todos()}async function j(e){return!g(await A()).has(e)&&(await k().salvar({personagem_id:e,conquistado_em:Date.now()}),!0)}async function M(){let e=await ne(m);return Math.max(0,...e.map(e=>Number(e.ultima_partida_em)||0))}var N={jogo:m,modo:``,nivel:1},P=[],F=new Set,I=0,L=null,R=null,z=null,B=!1,V=new e(`personagens`,async()=>{let[e,t,n]=await Promise.all([ae(),A(),M()]);P=h(e),F=g(t),I=n});function H(e){return P.find(t=>t.id===e)}function U(e){let{titulo:n,texto:i}=r.personagens.marcos[e];c(n,void 0,e=>o`
      <div class="personagens__kobi">
        <img
          class="personagens__mascote"
          src=${t()}
          alt=${r.personagens.mascote}
          width="160"
          height="160"
        />
        <p class="personagens__kobi-texto">${i}</p>
      </div>
      <kk-button slot="footer" variant="primary" @click=${()=>e()}>
        ${r.personagens.continuar}
      </kk-button>
    `,{classe:`dialogo-personagens`})}function W(){B||(B=!0,O(I,Date.now())&&U(`volta`))}function G(e){L=b(e,Date.now()),R=null,z=null,i(`personagens/${e.id}/1`)}function oe(e){return L!==null&&L.personagem===e.id?L:null}function K(e,t){L!==null&&(L=x(L,e,t),n())}function q(e,t){R!==t.inicio&&(R=t.inicio,z=null,(async()=>{try{if(await te(N,Date.now()-t.inicio),I=Date.now(),!w(t,e)){z=`nao`;return}let n=await j(e.id);if(z=n?`novo`:`jaTinha`,!n)return;F=new Set([...F,e.id]);let r=E(_(P,F),P.length);r!==null&&U(r)}catch(n){console.error(`personagens: a rodada não foi gravada.`,n),z=w(t,e)?`falhou`:`nao`}finally{n()}})())}function J(){return o`<kk-icon
    class="personagens__selo"
    variant="filled"
    name="rosette-discount-check"
    label=${r.personagens.comSelo}
  ></kk-icon>`}function Y(e){let{link_fonte:t,obra_fonte:n}=e.personagem;return t===``?s:o`<p class="personagens__fonte">
    <a href=${t} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${n===``?r.personagens.lerFonte:n}
    </a>
  </p>`}function X(e){return o`<div class="prosa personagens__resumo">${a(e.personagem.resumo)}</div>`}function se(e){c(e.personagem.nome,void 0,t=>o`
      ${X(e)}
      <kk-button slot="footer" variant="primary" @click=${()=>t()}>
        ${r.personagens.voltarAPergunta}
      </kk-button>
    `,{classe:`dialogo-personagens`})}function ce(e){let t=F.has(e.id);return o`
    <button
      class="personagens__carta"
      data-epoca=${e.personagem.periodo}
      ?data-selo=${t}
      aria-label=${`${r.personagens.numero(Number(e.personagem.numero))}, ${e.personagem.nome}, ${t?r.personagens.comSelo:r.personagens.semSelo}`}
      @click=${()=>i(`personagens/${e.id}`)}
    >
      <span class="personagens__numero">${Number(e.personagem.numero)}</span>
      <kk-icon class="personagens__icone" name=${v(e.personagem.periodo)}></kk-icon>
      <span class="personagens__nome">${e.personagem.nome}</span>
      ${t?J():s}
    </button>
  `}function le(e,t){let n=e.selos===e.cartas.length;return o`
    <kk-details class="personagens__epoca" name="personagens-epocas" ?open=${t}>
      <span
        slot="summary"
        class="personagens__epoca-resumo"
        data-epoca=${e.periodo}
        ?data-completa=${n}
      >
        <kk-icon class="personagens__epoca-icone" name=${v(e.periodo)}></kk-icon>
        <span class="personagens__epoca-nome">${ee(e.periodo)}</span>
        <span class="personagens__epoca-conta">${r.personagens.conta(e.selos,e.cartas.length)}</span>
        ${n?o`<kk-icon class="personagens__epoca-visto" name="check" label=${r.personagens.epocaCompleta}></kk-icon>`:s}
      </span>
      <div class="personagens__album">${e.cartas.map(ce)}</div>
    </kk-details>
  `}function ue(){if(P.length===0)return o`<p class="vazio">${r.personagens.vazio}</p>`;W();let e=_(P,F),t=ie(P,F),n=y(t);return o`
    <p class="personagens__subtitulo">${r.personagens.subtitulo}</p>
    <div class="personagens__progresso">
      <kk-progress-bar value=${Math.round(e/P.length*100)}></kk-progress-bar>
      <span class="personagens__conta">${r.personagens.conta(e,P.length)}</span>
    </div>
    <kk-accordion class="personagens__epocas">
      ${t.map((e,t)=>le(e,t===n))}
    </kk-accordion>
  `}function de(e){return o`
    <div class="personagens__cabecalho" data-epoca=${e.personagem.periodo}>
      <kk-icon class="personagens__icone" name=${v(e.personagem.periodo)}></kk-icon>
      <span class="personagens__numero">${r.personagens.numero(Number(e.personagem.numero))}</span>
      ${F.has(e.id)?J():s}
    </div>
  `}function Z(e){return o`
    ${de(e)}
    ${X(e)}
    ${Y(e)}
    <kk-button variant="primary" class="personagens__comecar" @click=${()=>G(e)}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${r.personagens.comecar}
    </kk-button>
  `}function fe(e,t,n){return n===null?``:e===t?`certa`:e===n?`errada`:`apagada`}function pe(e,t,n){let a=e.perguntas[n],c=t.alternativas[n];if(a===void 0||c===void 0)return Z(e);let l=t.respostas[n]??null,u=n===e.perguntas.length-1;return o`
    <div class="personagens__topo">
      <span class="personagens__passo">
        ${r.personagens.pergunta(n+1,e.perguntas.length)}
      </span>
      <kk-button size="small" outline @click=${()=>se(e)}>
        <kk-icon slot="prefix" name="book-2"></kk-icon>${r.personagens.reverResumo}
      </kk-button>
    </div>

    <h2 class="personagens__enunciado">${a.enunciado}</h2>

    <div class="personagens__alternativas">
      ${c.map(e=>o`
          <button
            class="personagens__alternativa"
            data-original=${e.original}
            data-tom=${fe(e.original,a.correta,l)}
            ?disabled=${l!==null}
            @click=${()=>K(n,e.original)}
          >
            ${e.texto}
          </button>
        `)}
    </div>

    ${l===null?s:o`
          <kk-alert
            open
            class="personagens__retorno"
            variant=${l===a.correta?`success`:`warning`}
          >
            ${l===a.correta?r.personagens.acertou:r.personagens.errou}
            <span class="personagens__referencia">— ${a.referencia}</span>
          </kk-alert>
          <kk-button
            variant="primary"
            class="personagens__seguir"
            @click=${()=>i(`personagens/${e.id}/${u?`fim`:n+2}`)}
          >
            ${u?r.personagens.verResultado:r.personagens.proxima}
            <kk-icon slot="suffix" name="arrow-right"></kk-icon>
          </kk-button>
        `}
  `}function me(e){return z===null?o`<div class="carregando"><kk-spinner></kk-spinner></div>`:z===`falhou`?o`<kk-alert open variant="danger" class="personagens__sem-selo">
      ${r.personagens.seloFalhou}
    </kk-alert>`:z===`nao`?o`<p class="personagens__sem-selo">
      ${F.has(e.id)?r.personagens.seloJaTinha:r.personagens.semSeloAinda}
    </p>`:o`
    <div class="personagens__conquista" data-epoca=${e.personagem.periodo}>
      ${J()}
      <strong>${z===`novo`?r.personagens.seloNovo:r.personagens.seloJaTinha}</strong>
    </div>
  `}function he(e,t){q(e,t);let n=C(t,e);return o`
    <h2 class="resultado__titulo personagens__fim">
      ${r.personagens.resultado(n,e.perguntas.length)}
    </h2>
    ${me(e)}
    ${Y(e)}

    <div class="jogo__controles">
      <kk-button outline @click=${()=>G(e)}>
        <kk-icon slot="prefix" name="rotate"></kk-icon>${r.personagens.tentarDeNovo}
      </kk-button>
      <kk-button @click=${()=>i(`personagens`)}>
        <kk-icon slot="prefix" name="layout-grid"></kk-icon>${r.personagens.voltarAoAlbum}
      </kk-button>
    </div>
  `}function Q(e){let t=Number(e.args[0]);return Number.isFinite(t)?H(t):void 0}function $(e){let t=e.args[1];if(t===void 0)return`resumo`;if(t===`fim`)return`fim`;let n=Number(t);return Number.isInteger(n)&&n>=1?n-1:`resumo`}var ge={titulo(e){return Q(e)?.personagem.nome},voltarPara(e){let t=Q(e);return t===void 0?`home`:typeof $(e)==`number`?`personagens/${t.id}`:`personagens`},conteudo(e){let t=V.espera();if(t!==null)return t;let n=Q(e);if(n===void 0)return ue();let r=$(e),i=oe(n);return r===`resumo`||i===null?Z(n):r===`fim`?S(i)===n.perguntas.length?he(n,i):Z(n):r<=S(i)&&r<n.perguntas.length?pe(n,i,r):Z(n)}};export{ge as telaPersonagens};