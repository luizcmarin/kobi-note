import{t as e}from"./carga-w_HCzOtO.js";import{Dr as t,Ft as n,Gr as r,Hr as i,In as a,Pn as o,Tr as s,Un as c,Ur as l}from"./index-BA1CMnt4.js";import{t as u}from"./dialogo-F3NtWnQE.js";import{a as d,i as f,n as p,o as ee,r as m,s as h,t as g}from"./atividades-DSzeTyoP.js";import{m as _}from"./dados-BaOEh_Ri.js";import{i as v,n as y,r as b,t as x}from"./recordes-CJqXsPez.js";import{n as S}from"./sorteio-pB_F0gl2.js";import{m as C,p as w}from"./dominio-Xh2X_HB6.js";var T=`conexoes`;function E(e,t){return[t,...h.filter(e=>e<t).reverse(),...h.filter(e=>e>t)].flatMap(t=>S(e.filter(e=>Number(e.nivel)===t)))}function D(e,t){let n=[],r=new Set,i=new Set;for(let o of E(e,t)){let e=w(o.itens);if(o.id===void 0||e===null||!C(e))continue;let t=new Set(e.map(e=>a(e)));if([...i].some(e=>t.has(e)))continue;let s=S(e).filter(e=>!r.has(a(e)));if(s.length<4)continue;let c=s.slice(0,4);for(let e of t)r.add(e);for(let e of c)i.add(a(e));if(n.push({id:o.id,rotulo:o.rotulo,referencia:o.referencia,link_fonte:o.link_fonte,nomes:c}),n.length===4)break}if(n.length<4)return null;let o=n.flatMap(e=>e.nomes.map(t=>({chave:a(t),nome:t,grupo:e.id})));return{nivel:t,grupos:n,cartas:S(o)}}function O(e,t){let n=new Map;for(let r of e){let e=t.cartas.find(e=>e.chave===r);e!==void 0&&n.set(e.grupo,(n.get(e.grupo)??0)+1)}let[r,i]=[...n].sort((e,t)=>t[1]-e[1])[0]??[0,0];return i===4&&e.length===4?{grupo:t.grupos.find(e=>e.id===r)??null,quase:!1}:{grupo:null,quase:i===3}}function k(){return o(`conexoes_grupos`).todos()}var A=``,j=`inicio`,M=1,N=[],P=[],F=!1,I=null,L=[],R=new Set,z=[],B=0,V=null,H=!1,U=new g,W=null,G=0,K=new e(`conexoes`,async()=>{l(T,()=>U.pausar()),[N,P]=await Promise.all([k(),b(T)])});function q(){let e=D(N,M);F=e===null,e===null||(I=e,L=[...e.cartas],R=new Set,z=[],B=0,V=null,H=!1,W=null,U.comecar(n()),j=`mesa`),i()}async function J(){(z.length>0||B>0)&&!await u({titulo:c.atividades.encerrarTitulo,texto:c.atividades.encerrarTexto,rotuloConfirmar:c.atividades.encerrar})||(U.pausar(),I=null,j=`inicio`,i())}function Y(e){R.has(e.chave)?R.delete(e.chave):R.size<4&&R.add(e.chave),V=null,i()}function X(){if(I===null||R.size!==4)return;let{grupo:e,quase:t}=O([...R],I);e===null?(B+=1,V=t?`quase`:`errou`,B>=4&&Z(!1),i()):(z=[...z,e],L=L.filter(t=>t.grupo!==e.id),R=new Set,V=null,z.length===I.grupos.length&&Z(!0),i())}function Z(e){if(U.pausar(),H=e,G=U.corrido(),j=`fim`,!e||I===null||U.semTempo)return;let t={jogo:T,modo:A,nivel:I.nivel};v(t,G).then(e=>{W=e,P=x(P,e.recorde)}).catch(e=>console.error(`conexoes: o recorde não foi gravado.`,e)).finally(i)}function Q(){return t`
    ${m(M,e=>{M=e,F=!1,i()})}
    <p class="discreto">${c.conexoes.detalhes[M]}</p>
    <p>${c.conexoes.regra}</p>

    ${f(ee(y(P,{jogo:T,modo:A,nivel:M})),`conexoes__recorde`)}

    ${F?t`<kk-alert variant="warning" open class="conexoes__sem-grupos">
            ${c.conexoes.semGrupos(N.length)}
          </kk-alert>`:s}

    <kk-button variant="primary" class="jogo__jogar conexoes__comecar" @click=${q}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${c.atividades.jogar}
    </kk-button>
  `}function $(e,n,r){return t`
    <div class="conexoes__grupo" data-cor=${n}>
      <strong class="conexoes__rotulo">${e.rotulo}</strong>
      <span class="conexoes__nomes">${e.nomes.join(`, `)}</span>
      ${e.referencia===``?s:t`<small>${e.referencia}</small>`}
      ${r&&e.link_fonte!==``?t`<a
              class="conexoes__fonte"
              href=${e.link_fonte}
              target="_blank"
              rel="noreferrer"
            >
              <kk-icon name="external-link"></kk-icon>${c.conexoes.lerNoWol}
            </a>`:s}
    </div>
  `}function te(){let e=I;return e===null?Q():t`
    <div class="conexoes__topo">
      <kk-icon-button
        name="x"
        label=${c.atividades.encerrar}
        @click=${()=>void J()}
      ></kk-icon-button>
      <span class="conexoes__titulo">${c.atividades.niveis[e.nivel]}</span>
      <kk-badge pill variant=${B===3?`danger`:`neutral`}>
        ${c.conexoes.erros(4-B)}
      </kk-badge>
      ${d(U,`conexoes__relogio`)}
    </div>

    <p class="discreto">${c.conexoes.dica}</p>

    <div class="conexoes__descobertos">
      ${z.map((e,t)=>$(e,t+1,!1))}
    </div>

    <div class="conexoes__mesa">
      ${L.map(e=>t`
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

    ${V===null?s:t`<kk-alert
            variant=${V===`quase`?`warning`:`danger`}
            open
            class="conexoes__aviso"
          >
            ${V===`quase`?c.conexoes.quase:c.conexoes.errou}
          </kk-alert>`}

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{L=S(L),i()}}
      >
        <kk-icon slot="prefix" name="arrows-shuffle"></kk-icon>${c.conexoes.embaralhar}
      </kk-button>
      <kk-button
        outline
        ?disabled=${R.size===0}
        @click=${()=>{R=new Set,V=null,i()}}
      >
        ${c.conexoes.desmarcar}
      </kk-button>
    </div>

    <kk-button
      variant="primary"
      class="jogo__jogar conexoes__conferir"
      ?disabled=${R.size!==4}
      @click=${X}
    >
      <kk-icon slot="prefix" name="check"></kk-icon>${c.atividades.conferir}
    </kk-button>
  `}function ne(){let e=I?.grupos??[],n=[...z,...e.filter(e=>!z.includes(e))],a=p(W,`conexoes`,W===null?null:c.atividades.recordeMantido(_(Math.round(W.anterior/1e3))));return t`
    <h2 class="resultado__titulo conexoes__fim" data-venceu=${H?`sim`:`nao`}>
      ${H?c.conexoes.tituloFim:c.conexoes.tituloDerrota}
    </h2>
    ${H&&U.semTempo?t`<p class="discreto conexoes__resumo">${c.atividades.semRelogioFim}</p>`:H?t`
          <div class="placares conexoes__placares">
            <div class="placar">
              <span class="placar__valor" data-tom="primaria">
                ${_(Math.round(G/1e3))}
              </span>
              <span class="placar__rotulo">${c.atividades.tempo}</span>
            </div>
          </div>
          ${a}
        `:t`<p class="resultado__linha">${c.conexoes.textoDerrota}</p>`}

    <h2 class="secao">${c.conexoes.grupos}</h2>
    <div class="conexoes__descobertos">
      ${n.map((e,t)=>$(e,t+1,!0))}
    </div>

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{j=`inicio`,i()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${c.atividades.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>r(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${c.atividades.inicio}
      </kk-button>
    </div>
  `}var re={voltarPara(){return`home`},conteudo(){let e=K.espera();return e===null?j===`mesa`?(U.andar(),te()):j===`fim`?ne():Q():e}};export{re as telaConexoes};