import{C as e,Dr as t,Gr as n,Hr as r,Qn as i,Tr as a,Un as o}from"./index-BA1CMnt4.js";import{t as s}from"./carga-w_HCzOtO.js";import{r as ee,t as c}from"./dialogo-F3NtWnQE.js";import{_ as l,a as u,c as d,d as f,f as p,g as m,h,i as g,l as te,m as ne,o as _,p as v,r as y,s as b,t as x,u as S}from"./dados-BaOEh_Ri.js";var C=90,w=2*Math.PI*C,T=`inicio`,E=`pessoal`,D=``,O=30,k=!1,A=0,j=0,M=0,N,P=``,F=!1,I=!1,L=null,R=!1,z=!1,B=!1,V=[];function H(){T===`inicio`?te():_({passo:T,tipo:E,assunto:D,alvoMin:O,rodando:k,acumuladoSeg:j,inicioMs:M,nota:P,querAnotacao:F,querCaderno:I,sessaoSalva:L,anotacaoCriada:R,cadernoSalvo:z})}function U(){let e=d();e!==null&&({passo:T,tipo:E,assunto:D,alvoMin:O,acumuladoSeg:j,nota:P,querAnotacao:F,querCaderno:I,sessaoSalva:L,anotacaoCriada:R,cadernoSalvo:z}=e,A=j,e.rodando&&(k=!0,M=e.inicioMs,J()))}async function W(){V=await S(),r()}var G=new s(`estudo`,async()=>{await W()});function K(){k=!0,M=Date.now(),J(),H(),r()}function q(){A=j+Math.max(0,Math.floor((Date.now()-M)/1e3))}function J(){q(),clearInterval(N),N=setInterval(()=>{q(),r()},250)}function Y(){k&&(q(),j=A,k=!1,clearInterval(N),N=void 0,H(),r())}function X(){let e=O*60;return e<=0?0:Math.min(1,A/e)}function Z(){return Math.max(0,Math.round(A/60))}function re(){T=`oracao`,H(),r()}function ie(){T=`inicio`,H(),r()}function ae(){A=0,j=0,P=``,F=!1,I=!1,L=null,R=!1,z=!1,T=`cronometro`,K()}function oe(){Y(),T=`perola`,H(),r()}async function se(){let e={...L?.id===void 0?{}:{id:L.id},assunto:D===``?o.estudo.semAssunto:D,tipo_ciclo:E,duracao_minutos:Z(),concluido_em:Date.now(),nota_meditacao:P,anotacao_criada:+!!R},t=await m(e);return L={...e,id:t},H(),await W(),L}async function Q(){if(!B){B=!0,r();try{let e=await se(),t=P.trim()!==``;t&&F&&!R&&(await p(e),R=!0,H()),t&&I&&!z&&(await v(e),z=!0,H())}catch(t){console.error(`estudo: a sessão não foi salva.`,t),e(o.estudo.naoSalvou,`danger`);return}finally{B=!1,r()}e(o.estudo.sessaoSalva),D=``,T=`inicio`,H(),n(`estudo/historico`)}}async function $(){await c({titulo:o.estudo.descartarTitulo,texto:o.estudo.descartarTexto,rotuloConfirmar:o.estudo.descartar,variante:`danger`})&&(clearInterval(N),N=void 0,k=!1,D=``,A=0,j=0,T=`inicio`,H(),r())}function ce(){return t`
    <p class="intro">${o.estudo.intro}</p>

    <h2 class="secao">${o.estudo.tipo}</h2>
    <div class="tipos">
      ${Object.entries(y).map(([e,n])=>t`
          <button
            class="tipo"
            ?data-ativo=${E===e}
            @click=${()=>{E=e,r()}}
          >
            <span class="tipo__emoji" aria-hidden="true">${n}</span>
            <span>${h(e)}</span>
          </button>
        `)}
    </div>

    <kk-input
      label=${o.estudo.assunto}
      placeholder=${o.estudo.assuntoPlaceholder}
      .value=${D}
      @kk-input=${e=>{D=e.target.value}}
    ></kk-input>

    <h2 class="secao">${o.estudo.alvo}</h2>
    <div class="chips">
      ${x.map(e=>t`
          <button
            class="chip"
            ?data-ativo=${O===e}
            @click=${()=>{O=e,r()}}
          >
            ${o.estudo.minutos(e)}
          </button>
        `)}
    </div>

    <div class="editor__acoes">
      <kk-button variant="primary" size="large" @click=${re}>
        <kk-icon slot="prefix" name="player-play"></kk-icon>${o.estudo.comecar}
      </kk-button>
    </div>
  `}function le(){return t`
    <div class="oracao">
      <kk-icon class="oracao__icone" name="pray"></kk-icon>
      <h2>${o.estudo.oracaoTitulo}</h2>
      <p>${o.estudo.oracaoTexto}</p>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${ae}>${o.estudo.orei}</kk-button>
        <kk-button @click=${ie}>
          ${o.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function ue(){let e=X(),n=A>=O*60;return t`
    <div class="cronometro">
      <svg class="cronometro__anel" viewBox="0 0 200 200" aria-hidden="true">
        <circle class="cronometro__trilho" cx="100" cy="100" r=${C}></circle>
        <circle
          class="cronometro__arco"
          cx="100"
          cy="100"
          r=${C}
          ?data-completo=${n}
          stroke-dasharray=${w}
          stroke-dashoffset=${w*(1-e)}
        ></circle>
      </svg>

      <div class="cronometro__centro">
        <span class="cronometro__tempo">${ne(A)}</span>
        <span class="cronometro__alvo">${o.estudo.de(O)}</span>
      </div>
    </div>

    <p class="cronometro__assunto">
      ${g(E)} ${D===``?h(E):D}
    </p>

    ${n?t`
          <kk-alert open variant="success">
            <kk-icon slot="icon" name="circle-check"></kk-icon>${o.estudo.alvoAtingido}
          </kk-alert>
        `:a}

    <div class="editor__acoes">
      <kk-button variant="primary" @click=${()=>k?Y():K()}>
        <kk-icon slot="prefix" name=${k?`player-pause`:`player-play`}></kk-icon>
        ${k?o.leitura.pausar:o.leitura.continuar}
      </kk-button>
      <kk-button variant="success" outline @click=${oe}>
        <kk-icon slot="prefix" name="flag"></kk-icon>${o.estudo.encerrar}
      </kk-button>
      <kk-button variant="danger" outline @click=${()=>void $()}>
        ${o.estudo.descartar}
      </kk-button>
    </div>
  `}function de(){let e=P.trim()===``;return t`
    <div class="perola">
      <p class="intro">${o.estudo.perolaIntro(Z())}</p>

      <kk-textarea
        rows="5"
        resize="auto"
        label=${o.estudo.perola}
        placeholder=${o.estudo.perolaPlaceholder}
        .value=${P}
        @kk-input=${e=>{P=e.target.value,H(),r()}}
      ></kk-textarea>

      <div class="perola__destinos">
        <kk-checkbox
          ?checked=${F}
          ?disabled=${e||B}
          @kk-change=${e=>{F=e.target.checked,H(),r()}}
        >
          ${o.estudo.marcarAnotacao}
        </kk-checkbox>

        <kk-checkbox
          ?checked=${I}
          ?disabled=${e||B}
          @kk-change=${e=>{I=e.target.checked,H(),r()}}
        >
          ${o.estudo.marcarCaderno}
        </kk-checkbox>

        ${e?t`<p class="perola__ajuda">${o.estudo.semPerolaParaMarcar}</p>`:a}
      </div>

      <div class="editor__acoes">
        <kk-button variant="primary" ?loading=${B} @click=${()=>void Q()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${o.estudo.salvarSessao}
        </kk-button>
        <kk-button variant="danger" outline ?disabled=${B} @click=${()=>void $()}>
          ${o.estudo.descartar}
        </kk-button>
      </div>
    </div>
  `}function fe(){let e=f(V),n=l(V);return t`
    <p class="intro">${o.estudo.totais(e.length,b(n))}</p>

    ${e.length===0?t`
          <kk-empty-state icon="hourglass">
            ${o.estudo.semSessoes}
          </kk-empty-state>
        `:t`
          <div class="cartoes cartoes--duas">
            ${e.map(e=>t`
                <div class="cartao cartao--parado">
                  <span class="cartao__topo">
                    <span class="cartao__emoji" aria-hidden="true">
                      ${g(e.tipo_ciclo)}
                    </span>
                    <span class="cartao__titulo">${e.assunto}</span>
                    <kk-badge variant="neutral" pill>
                      ${o.estudo.minutos(e.duracao_minutos)}
                    </kk-badge>
                  </span>

                  <span class="cartao__referencia">
                    ${h(e.tipo_ciclo)} ·
                    ${i(e.concluido_em)}
                  </span>

                  ${e.nota_meditacao===``?a:t`<p class="cartao__texto">${e.nota_meditacao}</p>`}

                  <span class="cartao__rodape">
                    ${e.nota_meditacao.trim()===``||e.anotacao_criada===1?a:t`
                          <kk-button
                            size="small"
                            @click=${async()=>{await p(e),await W()}}
                          >
                            <kk-icon slot="prefix" name="notes"></kk-icon>${o.estudo.viraAnotacao}
                          </kk-button>
                        `}
                    <kk-button
                      size="small"
                      variant="danger"
                      outline
                      @click=${()=>void pe(e)}
                    >
                      <kk-icon slot="prefix" name="trash"></kk-icon>
                    </kk-button>
                  </span>
                </div>
              `)}
          </div>
        `}
  `}async function pe(e){let t=e.id;t!==void 0&&await ee({titulo:o.estudo.excluir,operacao:()=>u(t)})&&await W()}U();var me={voltarPara(e){return e.args[0]===`historico`?`estudo`:`home`},titulo(e){if(e.args[0]===`historico`)return o.estudo.historico;if(T===`oracao`)return o.estudo.oracaoTitulo;if(T===`cronometro`)return o.estudo.emSessao;if(T===`perola`)return o.estudo.perola},acoes(e){if(T===`inicio`&&e.args[0]!==`historico`)return t`
      <kk-icon-button
        name="history"
        label=${o.estudo.historico}
        @click=${()=>n(`estudo/historico`)}
      ></kk-icon-button>
    `},conteudo(e){let t=G.falhou();return t===null?e.args[0]===`historico`?fe():T===`oracao`?le():T===`cronometro`?ue():T===`perola`?de():ce():t}};export{me as telaEstudo};