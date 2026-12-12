import{t as e}from"./carga-w_HCzOtO.js";import{$ as t,D as n,Dr as r,Gr as i,Q as a,Tr as o,Un as s,at as c,et as l,it as u,nt as d,ot as f,rt as p,tt as m}from"./index-BA1CMnt4.js";import{t as h}from"./lentes-Bd7GJU5V.js";import{t as g}from"./rascunho--xyqgkAQ.js";var _=[],v=p(),y=new Map,b=g({origem:`imite`,idDe:e=>e.id,chaveDe:e=>u(e.id??0),referenciaDe:e=>e.referencia,tituloDe:e=>`${s.imite.titulo} — ${e.titulo}`,lembrete:()=>y}),x=new e(`imite`,async()=>{[_,y]=await Promise.all([t(),l()]),v=d()});function S(e){return _.find(t=>t.id===e)}var C=h({aoAbrir:e=>b.abrir(y.get(e.id??0)??``),registrar:e=>{v=f(v,e)},revelacao:A,frases:()=>s.imite,classes:{raiz:`imite`,enunciado:`imite__bloco`,lentes:`imite__lentes`,lente:`imite__lente`,ativa:`imite__lente--ativa`,acerto:`imite__feedback imite__feedback--ok`,erro:`imite__feedback imite__feedback--erro`,bloco:`imite__bloco`,secao:`imite__secao`,exemplos:`imite__exemplos`}});function w(e){return m(v,y,e)}function T(e){return r`
    <button class="imite__cartao" @click=${()=>i(`imite/${e.id}`)}>
      <kk-icon class="imite__icone" name=${e.icone===``?`eye-check`:e.icone}></kk-icon>
      <span class="imite__cartao-texto">
        <span class="imite__titulo">${e.titulo}</span>
        ${e.personagens===``?o:r`<small class="imite__personagens">${e.personagens}</small>`}
      </span>
      <span class="imite__selos">
        ${c(v,e)?r`<kk-icon name="check" class="imite__selo imite__selo--ok"></kk-icon>`:o}
        ${w(e)?r`<kk-icon
                name="eye-check"
                class="imite__selo imite__selo--espelho"
                title=${s.imite.seloEspelho}
              ></kk-icon>`:o}
      </span>
    </button>
  `}function E(e,t){return r`
    <kk-details class="imite__secao-tema" name="imite-temas" ?open=${t}>
      <span slot="summary" class="imite__tema ${e.concluido?`imite__tema--ok`:``}">
        ${e.tema}
        ${e.concluido?r`<kk-icon name="check"></kk-icon>`:o}
      </span>
      <div class="imite__cartoes">${e.cartoes.map(T)}</div>
    </kk-details>
  `}function D(){if(_.length===0)return r`<kk-empty-state>${x.emAndamento?s.app.carregando:s.imite.vazio}</kk-empty-state>`;let e=_.filter(e=>c(v,e)).length,t=Math.round(e/_.length*100),n=a(_,e=>c(v,e)),i=Math.max(n.findIndex(e=>!e.concluido),0);return r`
    <div class="imite">
      <p class="imite__subtitulo">${s.imite.subtitulo}</p>
      <div class="imite__progresso">
        <kk-progress-bar value=${t}></kk-progress-bar>
        <span class="imite__contagem">${e}/${_.length}</span>
      </div>
      <kk-accordion class="imite__temas">
        ${n.map((e,t)=>E(e,t===i))}
      </kk-accordion>
    </div>
  `}function O(e){return r`
    <div class="imite">
      ${e.personagens===``?o:r`<p class="imite__personagens-cabecalho">${e.personagens}</p>`}

      <article class="imite__bloco">
        <h2 class="imite__secao">${s.imite.cenario}</h2>
        <div class="kk-prosa">${n(e.cenario)}</div>
      </article>

      <article class="imite__bloco imite__bloco--julgamento">
        <h2 class="imite__secao">${s.imite.julgamento}</h2>
        <div class="kk-prosa">${n(e.julgamento)}</div>
      </article>

      <p class="imite__dica">${s.imite.espelhoDica}</p>

      <kk-button variant="primary" @click=${()=>i(`imite/${e.id}/lente`)}>
        ${s.imite.comecar}
      </kk-button>
    </div>
  `}function k(e){return C.tela(e,r`
      <h2 class="imite__secao">${s.imite.julgamento}</h2>
      <div class="kk-prosa">${n(e.julgamento)}</div>
      <p class="imite__pergunta">${s.imite.pergunta}</p>
    `)}function A(e){return r`
    <div class="imite__final">
      ${w(e)?r`<p class="imite__espelho-feito"><kk-icon name="eye-check"></kk-icon>${s.imite.seloFeito}</p>`:o}

      <article class="imite__bloco imite__bloco--sucesso">
        <h2 class="imite__secao">${s.imite.lente}</h2>
        <div class="kk-prosa">${n(e.reenquadramento)}</div>
        ${e.referencia===``?o:r`<p class="imite__verso">${e.referencia}</p>`}
        ${e.link_jw===``?o:r`
              <p class="imite__fonte">
                <a href=${e.link_jw} target="_blank" rel="noopener">${s.imite.lerFonte}</a>
              </p>
            `}
      </article>

      ${C.exemplos(e)}

      ${b.campo({item:e,id:`imite-espelho`,rotulo:s.imite.espelhoTitulo,placeholder:s.imite.espelhoPlaceholder,apoio:e.espelho===``?o:r`<p class="rascunho__apoio">${e.espelho}</p>`})}

      <div class="imite__saidas">
        <kk-button variant="primary" @click=${()=>i(`imite`)}>
          ${s.imite.outrosCartoes}
        </kk-button>
        <kk-button @click=${()=>i(`home`)}>${s.imite.inicio}</kk-button>
      </div>
    </div>
  `}function j(e){let t=Number(e.args[0]);return Number.isFinite(t)?S(t):void 0}function M(e){return e.args[1]===`lente`}var N={titulo(e){return j(e)?.titulo},voltarPara(e){let t=j(e);return t===void 0?`home`:M(e)?`imite/${t.id}`:`imite`},conteudo(e){let t=x.falhou();if(t!==null)return t;let n=j(e);return n===void 0?(C.largar(),D()):M(e)?k(n):(C.largar(),O(n))}};export{N as telaImite};