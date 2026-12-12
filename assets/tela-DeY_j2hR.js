import{D as e,Dr as t,Ft as n,Gr as r,Hr as i,Tr as a,Un as o,Ur as s,kt as c,n as l}from"./index-BA1CMnt4.js";import{t as ee}from"./carga-w_HCzOtO.js";import{t as u}from"./dialogo-F3NtWnQE.js";import{_ as d,a as f,d as p,f as m,g as h,h as te,i as g,l as ne,m as _,n as v,o as y,p as re,r as ie,s as b,t as x,u as ae,v as oe,y as S}from"./dados-CNDe_YP4.js";var C=`lobby`,w=[],T=re(),E=`estudo`,D=0,O=``,k=[],A=0,j=[],M=!1,N=null,P=!1,F=!1,I=0,L=0,R=0,z=!1,B=[],V=0,H=0,U=0,W=!1,G,K=new ee(`jogo`,async()=>{w=await ie(),T=await b()});s(`jogo`,()=>{C===`quiz`&&E===`desafio`&&!M&&(W=!0,V=Math.max(0,Math.ceil((U-Date.now())/1e3))),q()});function q(){clearInterval(G),G=void 0}function J(){q(),G=setInterval(()=>{V=Math.max(0,Math.ceil((U-Date.now())/1e3)),V===0?(q(),Z(null)):i()},250)}function se(){H=oe(D),V=H,U=Date.now()+H*1e3,W=!1,J()}function ce(){W=!W,W?(V=Math.max(0,Math.ceil((U-Date.now())/1e3)),q()):(U=Date.now()+V*1e3,J()),i()}function le(){return n()?(E===`desafio`&&(E=`estudo`),[`estudo`]):[`estudo`,`desafio`]}function Y(){return k[A]}function X(){let e=Y();e!==void 0&&(M=!1,N=null,P=!1,F=!1,I=0,z=!1,B=[],j=v(e),q(),W=!1,E===`desafio`?se():(H=0,V=0))}function ue(){g(w,D).length<2?(O=o.jogo.semPerguntas,i()):(O=``,k=ne(w,D,T),A=0,L=0,R=0,X(),C=`quiz`,i())}function Z(e){if(M)return;let t=Y();t!==void 0&&(q(),M=!0,F=e===null,P=e!==null&&f(t,e),P?(L+=1,T.acertosTotal+=1,T.sequenciaAtual+=1,I=S(t,T.sequenciaAtual,V,H),T.xpSaldo+=I,T.xpHistorico+=I,R+=I,_(T.perguntasAcertadas,t.id)):(T.errosTotal+=1,T.sequenciaAtual=0),_(T.perguntasRespondidas,t.id),te(t.id??0,P),d(T),i())}function de(){A+1>=k.length?(T.partidas+=1,d(T),C=`resultado`,i()):(A+=1,X(),i())}function fe(){q(),C=`lobby`,i()}function pe(){let e=Y();e===void 0||M||z||T.xpSaldo<15||(T.xpSaldo-=15,d(T),B=m(e,j),z=!0,i())}async function me(){await u({titulo:o.jogo.reiniciarTitulo,texto:o.jogo.reiniciarTexto,rotuloConfirmar:o.jogo.reiniciar})&&(await y(),T.perguntasRespondidas=[],T.perguntasAcertadas=[],i())}function Q(e,n,r=`neutro`){return t`
    <div class="placar">
      <span class="placar__valor" data-tom=${r}>${e}</span>
      <span class="placar__rotulo">${n}</span>
    </div>
  `}function he(){let e=g(w,D),r=h(e,T),s=e.length>0&&r===0,c=w.length===0;return t`
    <div class="placares">
      ${Q(r,o.jogo.restantes,`primaria`)}
      ${Q(T.acertosTotal,o.jogo.acertos,`sucesso`)}
      ${Q(T.errosTotal,o.jogo.erros,`perigo`)}
      ${Q(T.partidas,o.jogo.partidas)}
      ${Q(T.xpSaldo,o.jogo.xpDisponivel,`aviso`)}
    </div>

    <h2 class="secao">${o.jogo.modo}</h2>
    <div class="modos">
      ${le().map(e=>t`
          <button
            class="modo"
            ?data-ativo=${E===e}
            @click=${()=>{E=e,O=``,i()}}
          >
            <kk-icon name=${e===`estudo`?`book`:`bolt`}></kk-icon>
            ${o.jogo.modos[e]}
          </button>
        `)}
    </div>
    ${E===`desafio`?t`<p class="discreto">${o.jogo.desafioAjuda}</p>`:a}
    ${n()?t`<p class="discreto">${o.jogo.desafioSemRelogio}</p>`:a}

    <h2 class="secao">${o.jogo.dificuldade}</h2>
    <div class="chips">
      ${x.map(e=>t`
          <button
            class="chip"
            ?data-ativo=${D===e}
            @click=${()=>{D=e,O=``,i()}}
          >
            ${o.jogo.dificuldades[e]}
          </button>
        `)}
    </div>

    <kk-button variant="primary" class="jogo__jogar" ?disabled=${c} @click=${ue}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>
      ${c?o.jogo.semBanco:o.jogo.jogar}
    </kk-button>

    ${O===``?a:t`<kk-alert variant="warning" open>${O}</kk-alert>`}

    ${s?t`
          <kk-alert variant="success" open>
            <kk-icon slot="icon" name="trophy"></kk-icon>
            ${o.jogo.tudoConcluido}
            <kk-button size="small" variant="success" outline @click=${()=>void me()}>
              <kk-icon slot="prefix" name="rotate"></kk-icon>${o.jogo.reiniciar}
            </kk-button>
          </kk-alert>
        `:a}
  `}var ge=/(https?:\/\/[^\s<]+)/g,$=/^https?:\/\/[^\s<]+$/;function _e(e){return t`
    <p class="jogo__referencia">
      ${e.split(ge).map(e=>$.test(e)?t`<a href=${e} target="_blank" rel="noopener">${e}</a>`:e)}
    </p>
  `}function ve(e,t,n){return M?f(e,t)?`certa`:n===N?`errada`:`apagada`:`neutro`}function ye(e){return String.fromCharCode(65+e)}function be(){let e=k.length===0?0:Math.round(A/k.length*100),n=ae(T.sequenciaAtual);return t`
    <div class="quiz__topo">
      <kk-icon-button name="x" label=${o.jogo.encerrar} @click=${fe}></kk-icon-button>

      <div class="quiz__barra" role="presentation">
        <div class="quiz__preenchido" style=${`width:${e}%`}></div>
      </div>

      <span class="quiz__contagem">${A+1}/${k.length}</span>

      ${n>1?t`<kk-badge variant="warning" pill>x${n}</kk-badge>`:a}
      ${E===`desafio`?t`
            <kk-badge variant=${V<=10?`danger`:`neutral`} pill>
              ${W?o.jogo.pausadoSelo:o.jogo.segundos(V)}
            </kk-badge>
          `:a}
    </div>
  `}function xe(){let n=Y();return n===void 0?t`<div class="carregando"><kk-spinner></kk-spinner></div>`:t`
    ${be()}

    <div class="jogo__pergunta">${e(l(n.pergunta))}</div>
    ${n.referencia===``?a:_e(n.referencia)}

    <div class="alternativas">
      ${j.map((e,r)=>t`
          <button
            class="alternativa"
            data-tom=${ve(n,e,r)}
            ?data-oculta=${B.includes(r)}
            ?disabled=${M||B.includes(r)}
            @click=${()=>Z(e)}
          >
            <span class="alternativa__letra">${ye(r)}</span>
            <span>${e.texto}</span>
          </button>
        `)}
    </div>

    ${M?t`
          <kk-alert variant=${P?`success`:`danger`} open>
            ${F?o.jogo.feedbackTempo:P?o.jogo.feedbackCorreto(I):o.jogo.feedbackIncorreto}
          </kk-alert>

          ${n.explicacao===``?a:t`
                <div class="explicacao">
                  <span class="explicacao__rotulo">
                    <kk-icon name="info-circle"></kk-icon>${o.jogo.explicacao}
                  </span>
                  <div class="kk-prosa">${e(l(n.explicacao))}</div>
                </div>
              `}

          <kk-button variant="primary" class="jogo__jogar" @click=${de}>
            ${A+1<k.length?o.jogo.proxima:o.jogo.verResultado}
            <kk-icon slot="suffix" name="arrow-right"></kk-icon>
          </kk-button>
        `:t`
          <div class="jogo__controles">
            <kk-button
              size="small"
              variant="primary"
              outline
              ?disabled=${z||T.xpSaldo<15}
              @click=${pe}
            >
              <kk-icon slot="prefix" name="bulb"></kk-icon>${o.jogo.dica(15)}
            </kk-button>

            ${E===`desafio`?t`
                  <kk-button size="small" outline @click=${ce}>
                    <kk-icon
                      slot="prefix"
                      name=${W?`player-play`:`player-pause`}
                    ></kk-icon>
                    ${W?o.jogo.retomar:o.jogo.pausar}
                  </kk-button>
                `:a}
          </div>
        `}
  `}function Se(e){return e===100?o.jogo.resultados.perfeito:e>=80?o.jogo.resultados.excelente:e>=60?o.jogo.resultados.muitoBem:e>=40?o.jogo.resultados.continue:o.jogo.resultados.naoDesista}function Ce(){let e=k.length,n=e===0?0:Math.round(L/e*100);return t`
    <h2 class="resultado__titulo">${Se(n)}</h2>
    <p class="resultado__linha">${o.jogo.acertosDe(L,e,n)}</p>

    <div class="placares">
      ${Q(`+${R}`,o.jogo.xpGanho,`aviso`)}
      ${Q(`Nv ${p(T.xpHistorico)}`,o.jogo.nivel,`primaria`)}
      ${Q(T.xpSaldo,o.jogo.xpSaldo)}
    </div>

    <kk-button
      variant="primary"
      outline
      class="jogo__jogar"
      @click=${()=>r(c({origem:`jogo`,titulo:o.jogo.cadernoTitulo,conteudo:o.jogo.cadernoConteudo(L,e,n)}))}
    >
      <kk-icon slot="prefix" name="bookmark"></kk-icon>${o.jogo.anotarNoCaderno}
    </kk-button>

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{C=`lobby`,i()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${o.jogo.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>r(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${o.jogo.inicio}
      </kk-button>
    </div>
  `}var we={voltarPara(){return`home`},titulo(){return C===`resultado`?o.jogo.tituloResultado:void 0},conteudo(){let e=K.espera();return e===null?C===`quiz`?xe():C===`resultado`?Ce():he():e}};export{we as telaJogo};