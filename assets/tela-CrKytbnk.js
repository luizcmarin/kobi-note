import{t as e}from"./carga-DB7Q1hpK.js";import{Ir as t,Kt as n,Mr as r,On as i,Rr as a,_r as o,hr as s,xn as c,yn as l}from"./index-j-cRtnq5.js";import{t as u}from"./dialogo-Bu_Ag0iW.js";import{a as d,i as f,n as p,o as ee,r as m,s as h,t as g}from"./atividades-BM1F8_Mh.js";import{m as _}from"./dados-DgEzKUt6.js";import{i as v,n as y,r as b,t as x}from"./recordes-Bb4liqYj.js";import{n as S}from"./sorteio-Bln1H9Cu.js";import{m as C,p as w}from"./dominio-BHLs5-Ji.js";var T=`conexoes`;function E(e,t){return[t,...h.filter(e=>e<t).reverse(),...h.filter(e=>e>t)].flatMap(t=>S(e.filter(e=>Number(e.nivel)===t)))}function D(e,t){let n=[],r=new Set,i=new Set;for(let a of E(e,t)){let e=w(a.itens);if(a.id===void 0||e===null||!C(e))continue;let t=new Set(e.map(e=>c(e)));if([...i].some(e=>t.has(e)))continue;let o=S(e).filter(e=>!r.has(c(e)));if(o.length<4)continue;let s=o.slice(0,4);for(let e of t)r.add(e);for(let e of s)i.add(c(e));if(n.push({id:a.id,rotulo:a.rotulo,referencia:a.referencia,link_fonte:a.link_fonte,nomes:s}),n.length===4)break}if(n.length<4)return null;let a=n.flatMap(e=>e.nomes.map(t=>({chave:c(t),nome:t,grupo:e.id})));return{nivel:t,grupos:n,cartas:S(a)}}function O(e,t){let n=new Map;for(let r of e){let e=t.cartas.find(e=>e.chave===r);e!==void 0&&n.set(e.grupo,(n.get(e.grupo)??0)+1)}let[r,i]=[...n].sort((e,t)=>t[1]-e[1])[0]??[0,0];return i===4&&e.length===4?{grupo:t.grupos.find(e=>e.id===r)??null,quase:!1}:{grupo:null,quase:i===3}}function k(){return l(`conexoes_grupos`).todos()}var A=``,j=`inicio`,M=1,N=[],P=[],F=!1,I=null,L=[],R=new Set,z=[],B=0,V=null,H=!1,U=new g,W=null,G=0,K=new e(`conexoes`,async()=>{t(T,()=>U.pausar()),[N,P]=await Promise.all([k(),b(T)])});function q(){let e=D(N,M);F=e===null,e===null||(I=e,L=[...e.cartas],R=new Set,z=[],B=0,V=null,H=!1,W=null,U.comecar(n()),j=`mesa`),r()}async function J(){(z.length>0||B>0)&&!await u({titulo:i.atividades.encerrarTitulo,texto:i.atividades.encerrarTexto,rotuloConfirmar:i.atividades.encerrar})||(U.pausar(),I=null,j=`inicio`,r())}function Y(e){R.has(e.chave)?R.delete(e.chave):R.size<4&&R.add(e.chave),V=null,r()}function X(){if(I===null||R.size!==4)return;let{grupo:e,quase:t}=O([...R],I);e===null?(B+=1,V=t?`quase`:`errou`,B>=4&&Z(!1),r()):(z=[...z,e],L=L.filter(t=>t.grupo!==e.id),R=new Set,V=null,z.length===I.grupos.length&&Z(!0),r())}function Z(e){if(U.pausar(),H=e,G=U.corrido(),j=`fim`,!e||I===null||U.semTempo)return;let t={jogo:T,modo:A,nivel:I.nivel};v(t,G).then(e=>{W=e,P=x(P,e.recorde)}).catch(e=>console.error(`conexoes: o recorde não foi gravado.`,e)).finally(r)}function Q(){return o`
    ${m(M,e=>{M=e,F=!1,r()})}
    <p class="discreto">${i.conexoes.detalhes[M]}</p>
    <p>${i.conexoes.regra}</p>

    ${f(ee(y(P,{jogo:T,modo:A,nivel:M})),`conexoes__recorde`)}

    ${F?o`<kk-alert variant="warning" open class="conexoes__sem-grupos">
            ${i.conexoes.semGrupos(N.length)}
          </kk-alert>`:s}

    <kk-button variant="primary" class="jogo__jogar conexoes__comecar" @click=${q}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${i.atividades.jogar}
    </kk-button>
  `}function $(e,t,n){return o`
    <div class="conexoes__grupo" data-cor=${t}>
      <strong class="conexoes__rotulo">${e.rotulo}</strong>
      <span class="conexoes__nomes">${e.nomes.join(`, `)}</span>
      ${e.referencia===``?s:o`<small>${e.referencia}</small>`}
      ${n&&e.link_fonte!==``?o`<a
              class="conexoes__fonte"
              href=${e.link_fonte}
              target="_blank"
              rel="noreferrer"
            >
              <kk-icon name="external-link"></kk-icon>${i.conexoes.lerNoWol}
            </a>`:s}
    </div>
  `}function te(){let e=I;return e===null?Q():o`
    <div class="conexoes__topo">
      <kk-icon-button
        name="x"
        label=${i.atividades.encerrar}
        @click=${()=>void J()}
      ></kk-icon-button>
      <span class="conexoes__titulo">${i.atividades.niveis[e.nivel]}</span>
      <kk-badge pill variant=${B===3?`danger`:`neutral`}>
        ${i.conexoes.erros(4-B)}
      </kk-badge>
      ${d(U,`conexoes__relogio`)}
    </div>

    <p class="discreto">${i.conexoes.dica}</p>

    <div class="conexoes__descobertos">
      ${z.map((e,t)=>$(e,t+1,!1))}
    </div>

    <div class="conexoes__mesa">
      ${L.map(e=>o`
          <button
            class="conexoes__carta"
            data-chave=${e.chave}
            aria-pressed=${R.has(e.chave)?`true`:`false`}
            @click=${()=>Y(e)}
          >
            ${e.nome}
          </button>
        `)}
    </div>

    ${V===null?s:o`<kk-alert
            variant=${V===`quase`?`warning`:`danger`}
            open
            class="conexoes__aviso"
          >
            ${V===`quase`?i.conexoes.quase:i.conexoes.errou}
          </kk-alert>`}

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{L=S(L),r()}}
      >
        <kk-icon slot="prefix" name="arrows-shuffle"></kk-icon>${i.conexoes.embaralhar}
      </kk-button>
      <kk-button
        outline
        ?disabled=${R.size===0}
        @click=${()=>{R=new Set,V=null,r()}}
      >
        ${i.conexoes.desmarcar}
      </kk-button>
    </div>

    <kk-button
      variant="primary"
      class="jogo__jogar conexoes__conferir"
      ?disabled=${R.size!==4}
      @click=${X}
    >
      <kk-icon slot="prefix" name="check"></kk-icon>${i.atividades.conferir}
    </kk-button>
  `}function ne(){let e=I?.grupos??[],t=[...z,...e.filter(e=>!z.includes(e))],n=p(W,`conexoes`,W===null?null:i.atividades.recordeMantido(_(Math.round(W.anterior/1e3))));return o`
    <h2 class="resultado__titulo conexoes__fim" data-venceu=${H?`sim`:`nao`}>
      ${H?i.conexoes.tituloFim:i.conexoes.tituloDerrota}
    </h2>
    ${H&&U.semTempo?o`<p class="discreto conexoes__resumo">${i.atividades.semRelogioFim}</p>`:H?o`
          <div class="placares conexoes__placares">
            <div class="placar">
              <span class="placar__valor" data-tom="primaria">
                ${_(Math.round(G/1e3))}
              </span>
              <span class="placar__rotulo">${i.atividades.tempo}</span>
            </div>
          </div>
          ${n}
        `:o`<p class="resultado__linha">${i.conexoes.textoDerrota}</p>`}

    <h2 class="secao">${i.conexoes.grupos}</h2>
    <div class="conexoes__descobertos">
      ${t.map((e,t)=>$(e,t+1,!0))}
    </div>

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{j=`inicio`,r()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${i.atividades.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>a(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${i.atividades.inicio}
      </kk-button>
    </div>
  `}var re={voltarPara(){return`home`},conteudo(){let e=K.espera();return e===null?j===`mesa`?(U.andar(),te()):j===`fim`?ne():Q():e}};export{re as telaConexoes};