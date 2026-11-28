import{t as e}from"./carga-DB7Q1hpK.js";import{Mr as t,On as n,Rr as r,St as i,Z as a,_r as o,_t as s,bt as c,dt as l,ft as u,gt as d,hr as f,ht as p,lt as m,mt as h,pt as g,ut as _,vt as v,xt as y,yt as b}from"./index-j-cRtnq5.js";import{t as x}from"./rascunho-X8xoVXxp.js";var S=[],C=s(),w=new Map,T=-1,E=null,D=!1,O=!1,k=``,A=``,j=x({origem:`imite`,idDe:e=>e.id,chaveDe:e=>v(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${n.imite.titulo} — ${e.titulo}`,lembrete:()=>w}),M=new e(`imite`,async()=>{[S,w]=await Promise.all([_(),l()]),C=d()});function N(e){return S.find(t=>t.id===e)}function P(e){T!==e.id&&(T=e.id??-1,E=null,D=!1,O=!1,k=``,A=``,j.abrir(e.id===void 0?``:w.get(e.id)??``))}function F(e){D||E===null||(g(e,E)?(D=!0,A=`ok`,k=y(e,E)||n.imite.acerto,I(e)):(A=`erro`,k=y(e,E)||n.imite.erro),t())}function I(e){O||e.id===void 0||(C=c(C,e.id),O=!0)}function L(e){return u(C,w,e)}function R(e){return o`
    <button class="imite__cartao" @click=${()=>r(`imite/${e.id}`)}>
      <kk-icon class="imite__icone" name=${e.icone===``?`eye-check`:e.icone}></kk-icon>
      <span class="imite__cartao-texto">
        <span class="imite__titulo">${e.titulo}</span>
        ${e.personagens===``?f:o`<small class="imite__personagens">${e.personagens}</small>`}
      </span>
      <span class="imite__selos">
        ${b(C,e)?o`<kk-icon name="check" class="imite__selo imite__selo--ok"></kk-icon>`:f}
        ${L(e)?o`<kk-icon
                name="eye-check"
                class="imite__selo imite__selo--espelho"
                title=${n.imite.seloEspelho}
              ></kk-icon>`:f}
      </span>
    </button>
  `}function z(e,t){return o`
    <kk-details class="imite__secao-tema" name="imite-temas" ?open=${t}>
      <span slot="summary" class="imite__tema ${e.concluido?`imite__tema--ok`:``}">
        ${e.tema}
        ${e.concluido?o`<kk-icon name="check"></kk-icon>`:f}
      </span>
      <div class="imite__cartoes">${e.cartoes.map(R)}</div>
    </kk-details>
  `}function B(){if(S.length===0)return o`<p class="vazio">${M.emAndamento?n.app.carregando:n.imite.vazio}</p>`;let e=S.filter(e=>b(C,e)).length,t=Math.round(e/S.length*100),r=m(S,e=>b(C,e)),i=Math.max(r.findIndex(e=>!e.concluido),0);return o`
    <div class="imite">
      <p class="imite__subtitulo">${n.imite.subtitulo}</p>
      <div class="imite__progresso">
        <kk-progress-bar value=${t}></kk-progress-bar>
        <span class="imite__contagem">${e}/${S.length}</span>
      </div>
      <kk-accordion class="imite__temas">
        ${r.map((e,t)=>z(e,t===i))}
      </kk-accordion>
    </div>
  `}function V(e){return o`
    <div class="imite">
      ${e.personagens===``?f:o`<p class="imite__personagens-cabecalho">${e.personagens}</p>`}

      <article class="imite__bloco">
        <h2 class="imite__secao">${n.imite.cenario}</h2>
        <div class="prosa">${a(e.cenario)}</div>
      </article>

      <article class="imite__bloco imite__bloco--julgamento">
        <h2 class="imite__secao">${n.imite.julgamento}</h2>
        <div class="prosa">${a(e.julgamento)}</div>
      </article>

      <p class="imite__dica">${n.imite.espelhoDica}</p>

      <kk-button variant="primary" @click=${()=>r(`imite/${e.id}/lente`)}>
        ${n.imite.comecar}
      </kk-button>
    </div>
  `}function H(e){let n=p(e);return o`
    <div class="imite__lentes">
      ${n.map(e=>o`
          <button
            class="imite__lente ${E===e.id?`imite__lente--ativa`:``}"
            ?disabled=${D}
            @click=${()=>{E=e.id,k=``,A=``,t()}}
          >
            <strong>${e.rotulo}</strong>
            ${e.nota===void 0||e.nota===``?f:o`<small>${e.nota}</small>`}
          </button>
        `)}
    </div>
  `}function U(e){return P(e),i(e)?o`
    <div class="imite">
      <article class="imite__bloco">
        <h2 class="imite__secao">${n.imite.julgamento}</h2>
        <div class="prosa">${a(e.julgamento)}</div>
        <p class="imite__pergunta">${n.imite.pergunta}</p>

        ${H(e)}

        ${k===``?f:o`<p class="imite__feedback imite__feedback--${A}">${k}</p>`}

        ${D?f:o`
              <kk-button
                variant="primary"
                ?disabled=${E===null}
                @click=${()=>F(e)}
              >${n.imite.conferir}</kk-button>
            `}
      </article>

      ${D?G(e):f}
    </div>
  `:(O||I(e),o`<div class="imite">${G(e)}</div>`)}function W(e){let t=h(e);return t.length===0?f:o`
    <article class="imite__bloco">
      <h2 class="imite__secao">${n.imite.exemplos}</h2>
      <ul class="imite__exemplos">
        ${t.map(e=>o`
            <li>
              <strong>${e.nome}</strong>
              ${e.nota===void 0||e.nota===``?f:o`<span>${e.nota}</span>`}
            </li>
          `)}
      </ul>
    </article>
  `}function G(e){return o`
    <div class="imite__final">
      ${L(e)?o`<p class="imite__espelho-feito"><kk-icon name="eye-check"></kk-icon>${n.imite.seloFeito}</p>`:f}

      <article class="imite__bloco imite__bloco--sucesso">
        <h2 class="imite__secao">${n.imite.lente}</h2>
        <div class="prosa">${a(e.reenquadramento)}</div>
        ${e.referencia===``?f:o`<p class="imite__verso">${e.referencia}</p>`}
        ${e.link_jw===``?f:o`
              <p class="imite__fonte">
                <a href=${e.link_jw} target="_blank" rel="noopener">${n.imite.lerFonte}</a>
              </p>
            `}
      </article>

      ${W(e)}

      ${j.campo({item:e,id:`imite-espelho`,rotulo:n.imite.espelhoTitulo,placeholder:n.imite.espelhoPlaceholder,apoio:e.espelho===``?f:o`<p class="rascunho__apoio">${e.espelho}</p>`})}

      <div class="imite__saidas">
        <kk-button variant="primary" @click=${()=>r(`imite`)}>
          ${n.imite.outrosCartoes}
        </kk-button>
        <kk-button @click=${()=>r(`home`)}>${n.imite.inicio}</kk-button>
      </div>
    </div>
  `}function K(e){let t=Number(e.args[0]);return Number.isFinite(t)?N(t):void 0}function q(e){return e.args[1]===`lente`}var J={titulo(e){return K(e)?.titulo},voltarPara(e){let t=K(e);return t===void 0?`home`:q(e)?`imite/${t.id}`:`imite`},conteudo(e){let t=M.falhou();if(t!==null)return t;let n=K(e);return n===void 0?(T=-1,B()):q(e)?U(n):(T=-1,V(n))}};export{J as telaImite};