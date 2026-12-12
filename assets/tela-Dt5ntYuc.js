import{$t as e,Ar as t,C as n,Dr as r,Fr as i,Gr as a,Hr as o,J as s,Mr as c,Nr as l,Pn as u,Pr as d,Qn as f,Tr as p,Un as m,X as h,Y as g,Yt as _,Z as v,Zt as y,en as b,jr as x,tn as ee}from"./index-BA1CMnt4.js";import{t as te}from"./carga-w_HCzOtO.js";import{c as ne,d as re,f as S,l as C,n as ie,o as w,p as T,r as E,u as D}from"./cofre-BZevjmQV.js";import{t as O}from"./dialogo-F3NtWnQE.js";async function k(){return(await w()).length}async function A(){let e=await w();if(e.length===0)return[];let t=await D(),n=[];for(let r of e)n.push({rotulo:r.rotulo,tipo_mime:r.tipo_mime,data_criacao:r.data_criacao,conteudo:await E(t,r.blob_criptografado)});return n}function j(e){return`${e.rotulo}\u0000${e.tipo_mime}\u0000${e.data_criacao}`}async function M(e){let t=T()?await D():await S(),n=new Set((await w()).map(j)),r=u(`documentos_cofre`),i=0;for(let a of e)n.has(j(a))||(await r.salvar({rotulo:a.rotulo,tipo_mime:a.tipo_mime,blob_criptografado:await ie(t,a.conteudo),data_criacao:a.data_criacao}),i+=1);return i}var N={projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.361Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T21:57:28.071Z`},admin:{versao:`2.0.21`,build:`2026-12-12T21:57:28.071Z`},note:{versao:`2.0.13`,build:`2026-12-12T18:55:00.619Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.290Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.13`,build:`2026-12-12T18:58:59.160Z`},gota:{versao:`0.1.10`,build:`2026-12-12T18:59:16.934Z`},jogos:{versao:`2.0.15`,build:`2026-12-12T18:59:35.561Z`},org:{versao:`2.0.11`,build:`2026-12-12T18:58:21.718Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.826Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.408Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.13`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.10`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.15`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.11`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,22],admin:[21,26,27,17,17,13,17,13,10,31,14,22],note:[33,29,53,23,6,4,9,7,4,42,9,24],org:[0,0,74,8,1,2,8,8,4,47,6,30],corretor:[0,0,0,0,0,0,0,0,18,44,5,30],gota:[0,0,0,0,0,0,0,0,0,14,17,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,12],jogos:[0,0,0,0,0,0,0,0,0,0,0,42],dev:[10,19,18,17,21,23,33,24,21,44,14,22],ui:[15,17,36,11,7,4,16,19,13,52,5,33],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.note?.versao??``,P=2e4;function F(e){let{[_]:t,...n}=e.stores;return{...e,stores:n}}function I(e){return e instanceof C?m.prep.semPrf:e instanceof ne?m.prep.gestoRecusado:m.app.acaoFalhou}var L=`inicio`,R=0,z=null,B=null,V=!1,H=!1,U=!1,W=``,G=null,K=new te(`mudança`,async()=>{R=await k(),z=v()});async function ae(){V=!0,o();try{B=await A()}catch(e){console.error(`mudança: o cofre não abriu.`,e),n(I(e),`danger`)}finally{V=!1,o()}}function q(){let t=open(`${s.novo}/#/mudanca`,`_blank`);if(t===null){W=m.mudanca.bloqueada,o();return}W=``,U=!1,L=`esperando`,G=new AbortController;let n=setTimeout(()=>{U=!0,o()},P);o(),l(s,{janela:t,sinal:G.signal,montar:async()=>({backup:F(await e(N)),cofre:B??[]})}).then(()=>{h(),z=v(),L=`feito`}).catch(e=>{L=`inicio`,G?.signal.aborted!==!0&&(console.error(`mudança: não terminou.`,e),W=e instanceof d&&e.motivo===`recusado`?m.mudanca.recusado:m.mudanca.falhou)}).finally(()=>{clearTimeout(n),G=null,o()})}function J(){G?.abort()}async function oe(){H=!0,o();try{let e=await y(N);n(m.backup.baixado(e.arquivo))}catch(e){console.error(`mudança: o backup não saiu.`,e),n(m.backup.falhou,`danger`)}finally{H=!1,o()}}function se(){return r`
    <kk-button variant="primary" href=${`${s.novo}/`} target="_blank">
      <kk-icon slot="prefix" name="external-link"></kk-icon>
      ${m.mudanca.abrirNovo}
    </kk-button>
  `}function ce(){return R===0?p:B===null?r`
    <section class="mudanca__cartao">
      <p>${m.mudanca.cofreTem(R)}</p>
      <kk-button ?loading=${V} @click=${()=>void ae()}>
        <kk-icon slot="prefix" name="lock-open"></kk-icon>
        ${m.mudanca.abrirCofre}
      </kk-button>
      <p class="mudanca__ajuda">${m.mudanca.cofreFica}</p>
    </section>
  `:r`<kk-alert variant="success" open>${m.mudanca.cofrePronto(B.length)}</kk-alert>`}function le(){return L===`esperando`?r`
      <section class="mudanca__cartao" aria-live="polite">
        <p class="mudanca__esperando"><kk-spinner></kk-spinner> ${m.mudanca.aguardando}</p>
        <p class="mudanca__ajuda">${m.mudanca.aguardandoAjuda}</p>
        ${U?r`<p class="mudanca__ajuda">${m.mudanca.naoAbriu}</p>`:p}
        <kk-button @click=${J}>${m.acoes.cancelar}</kk-button>
      </section>
    `:r`
    ${ce()}
    <section class="mudanca__cartao">
      <p>${m.mudanca.comoVai}</p>
      <kk-button variant=${z===null?`primary`:`default`} @click=${q}>
        <kk-icon slot="prefix" name="arrow-right"></kk-icon>
        ${z===null?m.mudanca.levar:m.mudanca.levarDeNovo}
      </kk-button>
      ${z===null?p:r`<p class="mudanca__ajuda">${m.mudanca.levarDeNovoAjuda}</p>`}
    </section>
  `}function ue(e){return r`
    <section class="mudanca__cartao">
      <h2 class="secao">${m.mudanca.arquivoTitulo}</h2>
      <p>${e?m.mudanca.iphone(g):m.mudanca.arquivoPassos(g)}</p>
      ${R>0?r`<p class="mudanca__ajuda">${m.mudanca.cofreArquivo}</p>`:p}
      <kk-button
        variant=${e?`primary`:`default`}
        ?loading=${H}
        @click=${()=>void oe()}
      >
        <kk-icon slot="prefix" name="download"></kk-icon>
        ${m.backup.baixar}
      </kk-button>
    </section>
  `}function de(){let e=K.espera();if(e!==null)return e;let t=c();return r`
    <div class="mudanca">
      <p class="mudanca__destaque">${m.mudanca.mudou(`Kobi Note`,g)}</p>
      <p>${m.mudanca.porque}</p>

      ${L===`feito`?r`<kk-alert variant="success" open>
              ${m.mudanca.feito(`Kobi Note`)} ${m.mudanca.desinstalar}
            </kk-alert>`:z===null?p:r`<kk-alert variant="success" open>${m.mudanca.jaLevou(f(z))}</kk-alert>`}
      ${W===``?p:r`<kk-alert variant="danger" open>${W}</kk-alert>`}
      ${z===null?p:se()}

      ${t?p:le()} ${ue(t)}

      <kk-button variant="text" @click=${()=>a(`home`)}>${m.mudanca.ficarAqui}</kk-button>
    </div>
  `}var Y=`esperando`,X=!1,Z=[],Q=!1,$=null;function fe(e){if(typeof e!=`object`||!e)throw Error(`pacote`);let{backup:t,cofre:n}=e;return{backup:t,cofre:Array.isArray(n)?n:[]}}async function pe(e){let t=fe(e),n=b(t.backup);if(!await O({titulo:m.mudanca.trazerTitulo,texto:m.mudanca.trazerTexto(n.registros),rotuloConfirmar:m.mudanca.trazer,variante:`danger`}))throw new i;Y=`gravando`,o(),await ee(n),Z=t.cofre}async function me(){Z.length!==0&&(Y=`cofre`,o(),await new Promise(e=>{$=e}))}async function he(){Q=!0,o();try{await M(Z),$?.()}catch(e){console.error(`mudança: o cofre não foi guardado.`,e),n(I(e),`danger`)}finally{Q=!1,o()}}function ge(){X||(X=!0,x(s,{aplicar:pe,aoChegar:()=>{Y=`gravando`,o()}}).then(async e=>{e===`feito`?(await me(),Y=`chegou`,setTimeout(()=>{location.hash=`#/home`,location.reload()},1500)):Y=`sem-origem`}).catch(e=>{e instanceof i?Y=`cancelada`:(console.error(`mudança: o que chegou não foi gravado.`,e),Y=`erro`)}).finally(o))}function _e(){let e=re();return r`
    <section class="mudanca__cartao">
      <p>${m.mudanca.cofreFalta(Z.length)}</p>
      ${e?r`<kk-button variant="primary" ?loading=${Q} @click=${()=>void he()}>
              <kk-icon slot="prefix" name="lock"></kk-icon>
              ${m.mudanca.cofreGuardar}
            </kk-button>`:r`<p class="mudanca__ajuda">${m.prep.semBiometria}</p>`}
      <kk-button variant="text" ?disabled=${Q} @click=${()=>$?.()}>
        ${m.mudanca.cofreDepois}
      </kk-button>
      <p class="mudanca__ajuda">${m.mudanca.cofreDepoisAjuda}</p>
    </section>
  `}function ve(){return ge(),r`<div class="mudanca">${(()=>{switch(Y){case`esperando`:case`gravando`:return r`<p class="mudanca__esperando" aria-live="polite">
          <kk-spinner></kk-spinner> ${Y===`esperando`?m.mudanca.recebendo:m.mudanca.gravando}
        </p>`;case`cofre`:return _e();case`chegou`:return r`<kk-alert variant="success" open>${m.mudanca.chegou}</kk-alert>`;case`cancelada`:return r`<kk-alert variant="warning" open>${m.mudanca.cancelada}</kk-alert>`;case`erro`:return r`<kk-alert variant="danger" open>${m.backup.restauracaoFalhou}</kk-alert>`;default:return r`
          <p>${m.mudanca.semOrigem(`Kobi Note`)}</p>
          <kk-button @click=${()=>a(`sobre/backup`)}>
            <kk-icon slot="prefix" name="upload"></kk-icon>
            ${m.mudanca.irParaBackup}
          </kk-button>
        `}})()}</div>`}var ye={titulo:()=>m.mudanca.titulo,conteudo:()=>t(s)?de():ve()};export{ye as telaMudanca};