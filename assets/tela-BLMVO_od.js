import{Bt as e,Ir as t,Kt as n,Mr as r,On as i,Rr as a,Z as o,_r as s,hr as c,n as l}from"./index-j-cRtnq5.js";import{t as ee}from"./carga-DB7Q1hpK.js";import{t as te}from"./dialogo-Bu_Ag0iW.js";import{_ as u,a as d,d as f,f as p,g as m,h as ne,i as h,l as re,m as g,n as _,o as v,p as y,r as b,s as x,t as ie,u as S,v as ae,y as oe}from"./dados-BZSPH9R4.js";var C=`lobby`,w=[],T=y(),E=`estudo`,D=0,O=``,k=[],A=0,j=[],M=!1,N=null,P=!1,F=!1,I=0,L=0,R=0,z=!1,B=[],V=0,H=0,U=0,W=!1,G,K=new ee(`jogo`,async()=>{w=await b(),T=await x()});t(`jogo`,()=>{C===`quiz`&&E===`desafio`&&!M&&(W=!0,V=Math.max(0,Math.ceil((U-Date.now())/1e3))),q()});function q(){clearInterval(G),G=void 0}function J(){q(),G=setInterval(()=>{V=Math.max(0,Math.ceil((U-Date.now())/1e3)),V===0?(q(),Q(null)):r()},250)}function Y(){H=ae(D),V=H,U=Date.now()+H*1e3,W=!1,J()}function se(){W=!W,W?(V=Math.max(0,Math.ceil((U-Date.now())/1e3)),q()):(U=Date.now()+V*1e3,J()),r()}function ce(){return n()?(E===`desafio`&&(E=`estudo`),[`estudo`]):[`estudo`,`desafio`]}function X(){return k[A]}function Z(){let e=X();e!==void 0&&(M=!1,N=null,P=!1,F=!1,I=0,z=!1,B=[],j=_(e),q(),W=!1,E===`desafio`?Y():(H=0,V=0))}function le(){h(w,D).length<2?(O=i.jogo.semPerguntas,r()):(O=``,k=re(w,D,T),A=0,L=0,R=0,Z(),C=`quiz`,r())}function Q(e){if(M)return;let t=X();t!==void 0&&(q(),M=!0,F=e===null,P=e!==null&&d(t,e),P?(L+=1,T.acertosTotal+=1,T.sequenciaAtual+=1,I=oe(t,T.sequenciaAtual,V,H),T.xpSaldo+=I,T.xpHistorico+=I,R+=I,g(T.perguntasAcertadas,t.id)):(T.errosTotal+=1,T.sequenciaAtual=0),g(T.perguntasRespondidas,t.id),ne(t.id??0,P),u(T),r())}function ue(){A+1>=k.length?(T.partidas+=1,u(T),C=`resultado`,r()):(A+=1,Z(),r())}function de(){q(),C=`lobby`,r()}function fe(){let e=X();e===void 0||M||z||T.xpSaldo<15||(T.xpSaldo-=15,u(T),B=p(e,j),z=!0,r())}async function pe(){await te({titulo:i.jogo.reiniciarTitulo,texto:i.jogo.reiniciarTexto,rotuloConfirmar:i.jogo.reiniciar})&&(await v(),T.perguntasRespondidas=[],T.perguntasAcertadas=[],r())}function $(e,t,n=`neutro`){return s`
    <div class="placar">
      <span class="placar__valor" data-tom=${n}>${e}</span>
      <span class="placar__rotulo">${t}</span>
    </div>
  `}function me(){let e=h(w,D),t=m(e,T),a=e.length>0&&t===0,o=w.length===0;return s`
    <div class="placares">
      ${$(t,i.jogo.restantes,`primaria`)}
      ${$(T.acertosTotal,i.jogo.acertos,`sucesso`)}
      ${$(T.errosTotal,i.jogo.erros,`perigo`)}
      ${$(T.partidas,i.jogo.partidas)}
      ${$(T.xpSaldo,i.jogo.xpDisponivel,`aviso`)}
    </div>

    <h2 class="secao">${i.jogo.modo}</h2>
    <div class="modos">
      ${ce().map(e=>s`
          <button
            class="modo"
            ?data-ativo=${E===e}
            @click=${()=>{E=e,O=``,r()}}
          >
            <kk-icon name=${e===`estudo`?`book`:`bolt`}></kk-icon>
            ${i.jogo.modos[e]}
          </button>
        `)}
    </div>
    ${E===`desafio`?s`<p class="discreto">${i.jogo.desafioAjuda}</p>`:c}
    ${n()?s`<p class="discreto">${i.jogo.desafioSemRelogio}</p>`:c}

    <h2 class="secao">${i.jogo.dificuldade}</h2>
    <div class="chips">
      ${ie.map(e=>s`
          <button
            class="chip"
            ?data-ativo=${D===e}
            @click=${()=>{D=e,O=``,r()}}
          >
            ${i.jogo.dificuldades[e]}
          </button>
        `)}
    </div>

    <kk-button variant="primary" class="jogo__jogar" ?disabled=${o} @click=${le}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>
      ${o?i.jogo.semBanco:i.jogo.jogar}
    </kk-button>

    ${O===``?c:s`<kk-alert variant="warning" open>${O}</kk-alert>`}

    ${a?s`
          <kk-alert variant="success" open>
            <kk-icon slot="icon" name="trophy"></kk-icon>
            ${i.jogo.tudoConcluido}
            <kk-button size="small" variant="success" outline @click=${()=>void pe()}>
              <kk-icon slot="prefix" name="rotate"></kk-icon>${i.jogo.reiniciar}
            </kk-button>
          </kk-alert>
        `:c}
  `}var he=/(https?:\/\/[^\s<]+)/g,ge=/^https?:\/\/[^\s<]+$/;function _e(e){return s`
    <p class="jogo__referencia">
      ${e.split(he).map(e=>ge.test(e)?s`<a href=${e} target="_blank" rel="noopener">${e}</a>`:e)}
    </p>
  `}function ve(e,t,n){return M?d(e,t)?`certa`:n===N?`errada`:`apagada`:`neutro`}function ye(e){return String.fromCharCode(65+e)}function be(){let e=k.length===0?0:Math.round(A/k.length*100),t=S(T.sequenciaAtual);return s`
    <div class="quiz__topo">
      <kk-icon-button name="x" label=${i.jogo.encerrar} @click=${de}></kk-icon-button>

      <div class="quiz__barra" role="presentation">
        <div class="quiz__preenchido" style=${`width:${e}%`}></div>
      </div>

      <span class="quiz__contagem">${A+1}/${k.length}</span>

      ${t>1?s`<kk-badge variant="warning" pill>x${t}</kk-badge>`:c}
      ${E===`desafio`?s`
            <kk-badge variant=${V<=10?`danger`:`neutral`} pill>
              ${W?i.jogo.pausadoSelo:i.jogo.segundos(V)}
            </kk-badge>
          `:c}
    </div>
  `}function xe(){let e=X();return e===void 0?s`<div class="carregando"><kk-spinner></kk-spinner></div>`:s`
    ${be()}

    <div class="jogo__pergunta">${o(l(e.pergunta))}</div>
    ${e.referencia===``?c:_e(e.referencia)}

    <div class="alternativas">
      ${j.map((t,n)=>s`
          <button
            class="alternativa"
            data-tom=${ve(e,t,n)}
            ?data-oculta=${B.includes(n)}
            ?disabled=${M||B.includes(n)}
            @click=${()=>Q(t)}
          >
            <span class="alternativa__letra">${ye(n)}</span>
            <span>${t.texto}</span>
          </button>
        `)}
    </div>

    ${M?s`
          <kk-alert variant=${P?`success`:`danger`} open>
            ${F?i.jogo.feedbackTempo:P?i.jogo.feedbackCorreto(I):i.jogo.feedbackIncorreto}
          </kk-alert>

          ${e.explicacao===``?c:s`
                <div class="explicacao">
                  <span class="explicacao__rotulo">
                    <kk-icon name="info-circle"></kk-icon>${i.jogo.explicacao}
                  </span>
                  <div class="prosa">${o(l(e.explicacao))}</div>
                </div>
              `}

          <kk-button variant="primary" class="jogo__jogar" @click=${ue}>
            ${A+1<k.length?i.jogo.proxima:i.jogo.verResultado}
            <kk-icon slot="suffix" name="arrow-right"></kk-icon>
          </kk-button>
        `:s`
          <div class="jogo__controles">
            <kk-button
              size="small"
              variant="primary"
              outline
              ?disabled=${z||T.xpSaldo<15}
              @click=${fe}
            >
              <kk-icon slot="prefix" name="bulb"></kk-icon>${i.jogo.dica(15)}
            </kk-button>

            ${E===`desafio`?s`
                  <kk-button size="small" outline @click=${se}>
                    <kk-icon
                      slot="prefix"
                      name=${W?`player-play`:`player-pause`}
                    ></kk-icon>
                    ${W?i.jogo.retomar:i.jogo.pausar}
                  </kk-button>
                `:c}
          </div>
        `}
  `}function Se(e){return e===100?i.jogo.resultados.perfeito:e>=80?i.jogo.resultados.excelente:e>=60?i.jogo.resultados.muitoBem:e>=40?i.jogo.resultados.continue:i.jogo.resultados.naoDesista}function Ce(){let t=k.length,n=t===0?0:Math.round(L/t*100);return s`
    <h2 class="resultado__titulo">${Se(n)}</h2>
    <p class="resultado__linha">${i.jogo.acertosDe(L,t,n)}</p>

    <div class="placares">
      ${$(`+${R}`,i.jogo.xpGanho,`aviso`)}
      ${$(`Nv ${f(T.xpHistorico)}`,i.jogo.nivel,`primaria`)}
      ${$(T.xpSaldo,i.jogo.xpSaldo)}
    </div>

    <kk-button
      variant="primary"
      outline
      class="jogo__jogar"
      @click=${()=>a(e({origem:`jogo`,titulo:i.jogo.cadernoTitulo,conteudo:i.jogo.cadernoConteudo(L,t,n)}))}
    >
      <kk-icon slot="prefix" name="bookmark"></kk-icon>${i.jogo.anotarNoCaderno}
    </kk-button>

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{C=`lobby`,r()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${i.jogo.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>a(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${i.jogo.inicio}
      </kk-button>
    </div>
  `}var we={voltarPara(){return`home`},titulo(){return C===`resultado`?i.jogo.tituloResultado:void 0},conteudo(){let e=K.espera();return e===null?C===`quiz`?xe():C===`resultado`?Ce():me():e}};export{we as telaJogo};