import{Cr as e,Ln as t,Mr as n,On as r,Rr as i,Sr as a,Tr as o,_r as s,at as c,br as l,ct as u,dn as d,fn as f,hr as p,ln as m,ot as h,pn as g,q as _,sn as v,st as y,wr as b,xr as x,yn as ee}from"./index-j-cRtnq5.js";import{t as te}from"./carga-DB7Q1hpK.js";import{c as ne,d as re,f as S,l as C,n as w,o as T,p as E,r as D,u as O}from"./cofre-DBGWDWKM.js";import{t as ie}from"./dialogo-Bu_Ag0iW.js";async function k(){return(await T()).length}async function A(){let e=await T();if(e.length===0)return[];let t=await O(),n=[];for(let r of e)n.push({rotulo:r.rotulo,tipo_mime:r.tipo_mime,data_criacao:r.data_criacao,conteudo:await D(t,r.blob_criptografado)});return n}function j(e){return`${e.rotulo}\u0000${e.tipo_mime}\u0000${e.data_criacao}`}async function M(e){let t=E()?await O():await S(),n=new Set((await T()).map(j)),r=ee(`documentos_cofre`),i=0;for(let a of e)n.has(j(a))||(await r.salvar({rotulo:a.rotulo,tipo_mime:a.tipo_mime,blob_criptografado:await w(t,a.conteudo),data_criacao:a.data_criacao}),i+=1);return i}var N={projetos:{loja:{versao:`2.0.9`,build:`2026-11-27T12:22:43.305Z`},bioma:{versao:`2.0.0`,build:`2026-11-28T19:56:11.455Z`},admin:{versao:`2.0.4`,build:`2026-11-28T19:56:11.455Z`},note:{versao:`2.0.6`,build:`2026-11-27T12:50:09.425Z`},ui:{versao:`2.0.14`,build:`2026-11-28T19:55:42.914Z`},dev:{versao:`2.0.16`,build:`2026-11-27T16:34:06.446Z`},corretor:{versao:`2.0.4`,build:`2026-11-27T12:53:46.728Z`},gota:{versao:`0.1.2`,build:`2026-11-27T16:42:03.664Z`},org:{versao:`2.0.4`,build:`2026-11-27T12:53:27.581Z`},vendas:{versao:`2.0.5`,build:`2026-11-27T12:54:00.650Z`},sql:{versao:`3.54.1`,build:`2026-11-27T11:16:29.148Z`}},componentesUi:95,pacotes:[{nome:`@kobi/admin`,versao:`2.0.4`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.4`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.16`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.2`,caminho:`apps/gota`},{nome:`@kobi/kobigo`,versao:`2.0.9`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.6`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.4`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.5`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.14`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151549,testes:58},admin:{arquivos:61,linhas:17658,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:61,linhas:11083,testes:4},vendas:{arquivos:16,linhas:1656,testes:1},dev:{arquivos:66,linhas:18509,testes:21},ui:{arquivos:427,linhas:66039,testes:115},bioma:{arquivos:154,linhas:48378,testes:73}},atividade:{loja:[0,0,0,0,0,0,0,0,71,73,84,74],admin:[7,3,20,27,27,17,17,13,17,12,11,31],note:[14,11,31,31,53,23,6,4,9,6,5,41],org:[0,0,0,0,74,8,1,2,8,7,5,47],corretor:[0,0,0,0,0,0,0,0,0,0,18,44],gota:[0,0,0,0,0,0,0,0,0,0,0,13],vendas:[0,0,0,0,0,0,0,5,11,8,8,20],dev:[7,3,9,20,18,17,21,23,33,23,21,44],ui:[13,9,14,17,37,11,6,5,16,18,14,51],bioma:[11,6,20,22,53,17,28,17,34,31,40,90]}}.projetos.note?.versao??``,P=2e4;function F(e){let{[v]:t,...n}=e.stores;return{...e,stores:n}}function I(e){return e instanceof C?r.prep.semPrf:e instanceof ne?r.prep.gestoRecusado:r.app.acaoFalhou}var L=`inicio`,R=0,z=null,B=null,V=!1,H=!1,U=!1,W=``,G=null,K=new te(`mudança`,async()=>{R=await k(),z=u()});async function q(){V=!0,n();try{B=await A()}catch(e){console.error(`mudança: o cofre não abriu.`,e),_(I(e),`danger`)}finally{V=!1,n()}}function ae(){let t=open(`${c.novo}/#/mudanca`,`_blank`);if(t===null){W=r.mudanca.bloqueada,n();return}W=``,U=!1,L=`esperando`,G=new AbortController;let i=setTimeout(()=>{U=!0,n()},P);n(),e(c,{janela:t,sinal:G.signal,montar:async()=>({backup:F(await d(N)),cofre:B??[]})}).then(()=>{y(),z=u(),L=`feito`}).catch(e=>{L=`inicio`,G?.signal.aborted!==!0&&(console.error(`mudança: não terminou.`,e),W=e instanceof b&&e.motivo===`recusado`?r.mudanca.recusado:r.mudanca.falhou)}).finally(()=>{clearTimeout(i),G=null,n()})}function J(){G?.abort()}async function oe(){H=!0,n();try{let e=await m(N);_(r.backup.baixado(e.arquivo))}catch(e){console.error(`mudança: o backup não saiu.`,e),_(r.backup.falhou,`danger`)}finally{H=!1,n()}}function se(){return s`
    <kk-button variant="primary" href=${`${c.novo}/`} target="_blank">
      <kk-icon slot="prefix" name="external-link"></kk-icon>
      ${r.mudanca.abrirNovo}
    </kk-button>
  `}function ce(){return R===0?p:B===null?s`
    <section class="mudanca__cartao">
      <p>${r.mudanca.cofreTem(R)}</p>
      <kk-button ?loading=${V} @click=${()=>void q()}>
        <kk-icon slot="prefix" name="lock-open"></kk-icon>
        ${r.mudanca.abrirCofre}
      </kk-button>
      <p class="mudanca__ajuda">${r.mudanca.cofreFica}</p>
    </section>
  `:s`<kk-alert variant="success" open>${r.mudanca.cofrePronto(B.length)}</kk-alert>`}function le(){return L===`esperando`?s`
      <section class="mudanca__cartao" aria-live="polite">
        <p class="mudanca__esperando"><kk-spinner></kk-spinner> ${r.mudanca.aguardando}</p>
        <p class="mudanca__ajuda">${r.mudanca.aguardandoAjuda}</p>
        ${U?s`<p class="mudanca__ajuda">${r.mudanca.naoAbriu}</p>`:p}
        <kk-button @click=${J}>${r.acoes.cancelar}</kk-button>
      </section>
    `:s`
    ${ce()}
    <section class="mudanca__cartao">
      <p>${r.mudanca.comoVai}</p>
      <kk-button variant=${z===null?`primary`:`default`} @click=${ae}>
        <kk-icon slot="prefix" name="arrow-right"></kk-icon>
        ${z===null?r.mudanca.levar:r.mudanca.levarDeNovo}
      </kk-button>
      ${z===null?p:s`<p class="mudanca__ajuda">${r.mudanca.levarDeNovoAjuda}</p>`}
    </section>
  `}function ue(e){return s`
    <section class="mudanca__cartao">
      <h2 class="secao">${r.mudanca.arquivoTitulo}</h2>
      <p>${e?r.mudanca.iphone(h):r.mudanca.arquivoPassos(h)}</p>
      ${R>0?s`<p class="mudanca__ajuda">${r.mudanca.cofreArquivo}</p>`:p}
      <kk-button
        variant=${e?`primary`:`default`}
        ?loading=${H}
        @click=${()=>void oe()}
      >
        <kk-icon slot="prefix" name="download"></kk-icon>
        ${r.backup.baixar}
      </kk-button>
    </section>
  `}function de(){let e=K.espera();if(e!==null)return e;let n=a();return s`
    <div class="mudanca">
      <p class="mudanca__destaque">${r.mudanca.mudou(`Kobi Note`,h)}</p>
      <p>${r.mudanca.porque}</p>

      ${L===`feito`?s`<kk-alert variant="success" open>
              ${r.mudanca.feito(`Kobi Note`)} ${r.mudanca.desinstalar}
            </kk-alert>`:z===null?p:s`<kk-alert variant="success" open>${r.mudanca.jaLevou(t(z))}</kk-alert>`}
      ${W===``?p:s`<kk-alert variant="danger" open>${W}</kk-alert>`}
      ${z===null?p:se()}

      ${n?p:le()} ${ue(n)}

      <kk-button variant="text" @click=${()=>i(`home`)}>${r.mudanca.ficarAqui}</kk-button>
    </div>
  `}var Y=`esperando`,X=!1,Z=[],Q=!1,$=null;function fe(e){if(typeof e!=`object`||!e)throw Error(`pacote`);let{backup:t,cofre:n}=e;return{backup:t,cofre:Array.isArray(n)?n:[]}}async function pe(e){let t=fe(e),i=f(t.backup);if(!await ie({titulo:r.mudanca.trazerTitulo,texto:r.mudanca.trazerTexto(i.registros),rotuloConfirmar:r.mudanca.trazer,variante:`danger`}))throw new o;Y=`gravando`,n(),await g(i),Z=t.cofre}async function me(){Z.length!==0&&(Y=`cofre`,n(),await new Promise(e=>{$=e}))}async function he(){Q=!0,n();try{await M(Z),$?.()}catch(e){console.error(`mudança: o cofre não foi guardado.`,e),_(I(e),`danger`)}finally{Q=!1,n()}}function ge(){X||(X=!0,x(c,{aplicar:pe,aoChegar:()=>{Y=`gravando`,n()}}).then(async e=>{e===`feito`?(await me(),Y=`chegou`,setTimeout(()=>{location.hash=`#/home`,location.reload()},1500)):Y=`sem-origem`}).catch(e=>{e instanceof o?Y=`cancelada`:(console.error(`mudança: o que chegou não foi gravado.`,e),Y=`erro`)}).finally(n))}function _e(){let e=re();return s`
    <section class="mudanca__cartao">
      <p>${r.mudanca.cofreFalta(Z.length)}</p>
      ${e?s`<kk-button variant="primary" ?loading=${Q} @click=${()=>void he()}>
              <kk-icon slot="prefix" name="lock"></kk-icon>
              ${r.mudanca.cofreGuardar}
            </kk-button>`:s`<p class="mudanca__ajuda">${r.prep.semBiometria}</p>`}
      <kk-button variant="text" ?disabled=${Q} @click=${()=>$?.()}>
        ${r.mudanca.cofreDepois}
      </kk-button>
      <p class="mudanca__ajuda">${r.mudanca.cofreDepoisAjuda}</p>
    </section>
  `}function ve(){return ge(),s`<div class="mudanca">${(()=>{switch(Y){case`esperando`:case`gravando`:return s`<p class="mudanca__esperando" aria-live="polite">
          <kk-spinner></kk-spinner> ${Y===`esperando`?r.mudanca.recebendo:r.mudanca.gravando}
        </p>`;case`cofre`:return _e();case`chegou`:return s`<kk-alert variant="success" open>${r.mudanca.chegou}</kk-alert>`;case`cancelada`:return s`<kk-alert variant="warning" open>${r.mudanca.cancelada}</kk-alert>`;case`erro`:return s`<kk-alert variant="danger" open>${r.backup.restauracaoFalhou}</kk-alert>`;default:return s`
          <p>${r.mudanca.semOrigem(`Kobi Note`)}</p>
          <kk-button @click=${()=>i(`sobre/backup`)}>
            <kk-icon slot="prefix" name="upload"></kk-icon>
            ${r.mudanca.irParaBackup}
          </kk-button>
        `}})()}</div>`}var ye={titulo:()=>r.mudanca.titulo,conteudo:()=>l(c)?de():ve()};export{ye as telaMudanca};