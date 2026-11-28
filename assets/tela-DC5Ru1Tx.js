import{Ln as e,Mr as t,On as n,Rr as r,_r as i,hr as a,q as o}from"./index-j-cRtnq5.js";import{t as s}from"./carga-DB7Q1hpK.js";import{t as c}from"./dialogo-Bu_Ag0iW.js";import{_ as l,a as ee,c as u,d,f,g as p,h as m,i as h,l as g,m as te,o as _,p as v,r as y,s as b,t as x,u as S}from"./dados-DgEzKUt6.js";var C=90,w=2*Math.PI*C,T=`inicio`,E=`pessoal`,D=``,O=30,k=!1,A=0,j=0,M=0,N,P=``,F=!1,I=!1,L=null,R=!1,z=!1,B=!1,V=[];function H(){T===`inicio`?g():_({passo:T,tipo:E,assunto:D,alvoMin:O,rodando:k,acumuladoSeg:j,inicioMs:M,nota:P,querAnotacao:F,querCaderno:I,sessaoSalva:L,anotacaoCriada:R,cadernoSalvo:z})}function U(){let e=u();e!==null&&({passo:T,tipo:E,assunto:D,alvoMin:O,acumuladoSeg:j,nota:P,querAnotacao:F,querCaderno:I,sessaoSalva:L,anotacaoCriada:R,cadernoSalvo:z}=e,A=j,e.rodando&&(k=!0,M=e.inicioMs,J()))}async function W(){V=await S(),t()}var G=new s(`estudo`,async()=>{await W()});function K(){k=!0,M=Date.now(),J(),H(),t()}function q(){A=j+Math.max(0,Math.floor((Date.now()-M)/1e3))}function J(){q(),clearInterval(N),N=setInterval(()=>{q(),t()},250)}function Y(){k&&(q(),j=A,k=!1,clearInterval(N),N=void 0,H(),t())}function X(){let e=O*60;return e<=0?0:Math.min(1,A/e)}function Z(){return Math.max(0,Math.round(A/60))}function ne(){T=`oracao`,H(),t()}function re(){T=`inicio`,H(),t()}function ie(){A=0,j=0,P=``,F=!1,I=!1,L=null,R=!1,z=!1,T=`cronometro`,K()}function ae(){Y(),T=`perola`,H(),t()}async function oe(){let e={...L?.id===void 0?{}:{id:L.id},assunto:D===``?n.estudo.semAssunto:D,tipo_ciclo:E,duracao_minutos:Z(),concluido_em:Date.now(),nota_meditacao:P,anotacao_criada:+!!R},t=await p(e);return L={...e,id:t},H(),await W(),L}async function Q(){if(!B){B=!0,t();try{let e=await oe(),t=P.trim()!==``;t&&F&&!R&&(await f(e),R=!0,H()),t&&I&&!z&&(await v(e),z=!0,H())}catch(e){console.error(`estudo: a sessão não foi salva.`,e),o(n.estudo.naoSalvou,`danger`);return}finally{B=!1,t()}o(n.estudo.sessaoSalva),D=``,T=`inicio`,H(),r(`estudo/historico`)}}async function $(){await c({titulo:n.estudo.descartarTitulo,texto:n.estudo.descartarTexto,rotuloConfirmar:n.estudo.descartar,variante:`danger`})&&(clearInterval(N),N=void 0,k=!1,D=``,A=0,j=0,T=`inicio`,H(),t())}function se(){return i`
    <p class="intro">${n.estudo.intro}</p>

    <h2 class="secao">${n.estudo.tipo}</h2>
    <div class="tipos">
      ${Object.entries(y).map(([e,n])=>i`
          <button
            class="tipo"
            ?data-ativo=${E===e}
            @click=${()=>{E=e,t()}}
          >
            <span class="tipo__emoji" aria-hidden="true">${n}</span>
            <span>${m(e)}</span>
          </button>
        `)}
    </div>

    <kk-input
      label=${n.estudo.assunto}
      placeholder=${n.estudo.assuntoPlaceholder}
      .value=${D}
      @kk-input=${e=>{D=e.target.value}}
    ></kk-input>

    <h2 class="secao">${n.estudo.alvo}</h2>
    <div class="chips">
      ${x.map(e=>i`
          <button
            class="chip"
            ?data-ativo=${O===e}
            @click=${()=>{O=e,t()}}
          >
            ${n.estudo.minutos(e)}
          </button>
        `)}
    </div>

    <div class="editor__acoes">
      <kk-button variant="primary" size="large" @click=${ne}>
        <kk-icon slot="prefix" name="player-play"></kk-icon>${n.estudo.comecar}
      </kk-button>
    </div>
  `}function ce(){return i`
    <div class="oracao">
      <kk-icon class="oracao__icone" name="pray"></kk-icon>
      <h2>${n.estudo.oracaoTitulo}</h2>
      <p>${n.estudo.oracaoTexto}</p>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${ie}>${n.estudo.orei}</kk-button>
        <kk-button @click=${re}>
          ${n.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function le(){let e=X(),t=A>=O*60;return i`
    <div class="cronometro">
      <svg class="cronometro__anel" viewBox="0 0 200 200" aria-hidden="true">
        <circle class="cronometro__trilho" cx="100" cy="100" r=${C}></circle>
        <circle
          class="cronometro__arco"
          cx="100"
          cy="100"
          r=${C}
          ?data-completo=${t}
          stroke-dasharray=${w}
          stroke-dashoffset=${w*(1-e)}
        ></circle>
      </svg>

      <div class="cronometro__centro">
        <span class="cronometro__tempo">${te(A)}</span>
        <span class="cronometro__alvo">${n.estudo.de(O)}</span>
      </div>
    </div>

    <p class="cronometro__assunto">
      ${h(E)} ${D===``?m(E):D}
    </p>

    ${t?i`
          <kk-alert open variant="success">
            <kk-icon slot="icon" name="circle-check"></kk-icon>${n.estudo.alvoAtingido}
          </kk-alert>
        `:a}

    <div class="editor__acoes">
      <kk-button variant="primary" @click=${()=>k?Y():K()}>
        <kk-icon slot="prefix" name=${k?`player-pause`:`player-play`}></kk-icon>
        ${k?n.leitura.pausar:n.leitura.continuar}
      </kk-button>
      <kk-button variant="success" outline @click=${ae}>
        <kk-icon slot="prefix" name="flag"></kk-icon>${n.estudo.encerrar}
      </kk-button>
      <kk-button variant="danger" outline @click=${()=>void $()}>
        ${n.estudo.descartar}
      </kk-button>
    </div>
  `}function ue(){let e=P.trim()===``;return i`
    <div class="perola">
      <p class="intro">${n.estudo.perolaIntro(Z())}</p>

      <kk-textarea
        rows="5"
        resize="auto"
        label=${n.estudo.perola}
        placeholder=${n.estudo.perolaPlaceholder}
        .value=${P}
        @kk-input=${e=>{P=e.target.value,H(),t()}}
      ></kk-textarea>

      <div class="perola__destinos">
        <kk-checkbox
          ?checked=${F}
          ?disabled=${e||B}
          @kk-change=${e=>{F=e.target.checked,H(),t()}}
        >
          ${n.estudo.marcarAnotacao}
        </kk-checkbox>

        <kk-checkbox
          ?checked=${I}
          ?disabled=${e||B}
          @kk-change=${e=>{I=e.target.checked,H(),t()}}
        >
          ${n.estudo.marcarCaderno}
        </kk-checkbox>

        ${e?i`<p class="perola__ajuda">${n.estudo.semPerolaParaMarcar}</p>`:a}
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" ?loading=${B} @click=${()=>void Q()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.estudo.salvarSessao}
        </kk-button>
        <kk-button variant="danger" outline ?disabled=${B} @click=${()=>void $()}>
          ${n.estudo.descartar}
        </kk-button>
      </div>
    </div>
  `}function de(){let t=d(V),r=l(V);return i`
    <p class="intro">${n.estudo.totais(t.length,b(r))}</p>

    ${t.length===0?i`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="hourglass"></kk-icon>
            <p>${n.estudo.semSessoes}</p>
          </div>
        `:i`
          <div class="cartoes cartoes--duas">
            ${t.map(t=>i`
                <div class="cartao cartao--parado">
                  <span class="cartao__topo">
                    <span class="cartao__emoji" aria-hidden="true">
                      ${h(t.tipo_ciclo)}
                    </span>
                    <span class="cartao__titulo">${t.assunto}</span>
                    <kk-badge variant="neutral" pill>
                      ${n.estudo.minutos(t.duracao_minutos)}
                    </kk-badge>
                  </span>

                  <span class="cartao__referencia">
                    ${m(t.tipo_ciclo)} ·
                    ${e(t.concluido_em)}
                  </span>

                  ${t.nota_meditacao===``?a:i`<p class="cartao__texto">${t.nota_meditacao}</p>`}

                  <span class="cartao__rodape">
                    ${t.nota_meditacao.trim()===``||t.anotacao_criada===1?a:i`
                          <kk-button
                            size="small"
                            @click=${async()=>{await f(t),await W()}}
                          >
                            <kk-icon slot="prefix" name="notes"></kk-icon>${n.estudo.viraAnotacao}
                          </kk-button>
                        `}
                    <kk-button
                      size="small"
                      variant="danger"
                      outline
                      @click=${()=>void fe(t)}
                    >
                      <kk-icon slot="prefix" name="trash"></kk-icon>
                    </kk-button>
                  </span>
                </div>
              `)}
          </div>
        `}
  `}async function fe(e){await c({titulo:n.estudo.excluir,texto:n.acervo.excluirTexto,rotuloConfirmar:n.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await ee(e.id),await W())}U();var pe={voltarPara(e){return e.args[0]===`historico`?`estudo`:`home`},titulo(e){if(e.args[0]===`historico`)return n.estudo.historico;if(T===`oracao`)return n.estudo.oracaoTitulo;if(T===`cronometro`)return n.estudo.emSessao;if(T===`perola`)return n.estudo.perola},acoes(e){if(T===`inicio`&&e.args[0]!==`historico`)return i`
      <kk-icon-button
        name="history"
        label=${n.estudo.historico}
        @click=${()=>r(`estudo/historico`)}
      ></kk-icon-button>
    `},conteudo(e){let t=G.falhou();return t===null?e.args[0]===`historico`?de():T===`oracao`?ce():T===`cronometro`?le():T===`perola`?ue():se():t}};export{pe as telaEstudo};