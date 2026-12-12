import{t as e}from"./carga-w_HCzOtO.js";import{A as t,Dr as n,Er as r,Ft as i,Gr as a,Hr as o,O as s,Tr as c,Un as l,Ur as u,k as d}from"./index-BA1CMnt4.js";import{t as f}from"./chunk.SFG3QYIZ-CsOxtQPf.js";import{a as p,n as m,o as h,r as ee,t as te}from"./directive-helpers-B7KRFocH.js";import{t as g}from"./dialogo-F3NtWnQE.js";import{a as _,c as v,i as y,l as b,n as x,o as S,r as C,t as w,u as ne}from"./atividades-DSzeTyoP.js";import{m as T}from"./dados-BaOEh_Ri.js";import{i as E,n as re,o as D}from"./biblia-CgCC10ts.js";import{i as O,n as k,r as ie,t as ae}from"./recordes-CJqXsPez.js";import{n as A}from"./sorteio-pB_F0gl2.js";var j=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},oe=s(class extends d{constructor(e){if(super(e),e.type!==t.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,i]){let a=te(e),{values:o,keys:s}=this.dt(t,n,i);if(!Array.isArray(a))return this.ut=s,o;let c=this.ut??=[],l=[],u,d,f=0,g=a.length-1,_=0,v=o.length-1;for(;f<=g&&_<=v;)if(a[f]===null)f++;else if(a[g]===null)g--;else if(c[f]===s[_])l[_]=p(a[f],o[_]),f++,_++;else if(c[g]===s[v])l[v]=p(a[g],o[v]),g--,v--;else if(c[f]===s[v])l[v]=p(a[f],o[v]),h(e,l[v+1],a[f]),f++,v--;else if(c[g]===s[_])l[_]=p(a[g],o[_]),h(e,a[f],a[g]),g--,_++;else if(u===void 0&&(u=j(s,_,v),d=j(c,f,g)),u.has(c[f])){if(u.has(c[g])){let t=d.get(s[_]),n=t===void 0?null:a[t];if(n===null){let t=h(e,a[f]);p(t,o[_]),l[_]=t}else l[_]=p(n,o[_]),h(e,a[f],n),a[t]=null;_++}else m(a[g]),g--}else m(a[f]),f++;for(;_<=v;){let t=h(e,l[v+1]);p(t,o[_]),l[_++]=t}for(;f<=g;){let e=a[f++];e!==null&&m(e)}return this.ut=s,ee(e,l),r}}),se=[`ordem`,`grupo`],M=`livros`,N=6,ce={1:12,2:20,3:E.length};function P(e,t){return Array.from({length:t},(t,n)=>e+n)}function le(e){let t=[...e].sort((e,t)=>e-t);for(let n=0;n<10;n++){let n=A(e);if(n.some((e,n)=>e!==t[n]))return n}return[...t].reverse()}function F(e,t){return e===1?P(Math.floor(t()*(E.length-N+1)),N):e===2?[...(D[Math.floor(t()*D.length)]??D[0])?.livros??[]]:P(0,E.length)}function I(e,t,n=Math.random){if(e===`ordem`){let r=F(t,n);return{modo:e,nivel:t,cartas:le(r),gabarito:[...r].sort((e,t)=>e-t),caixas:[]}}let r=P(0,E.length);return{modo:e,nivel:t,cartas:A(r).slice(0,ce[t]),gabarito:[],caixas:t===1?D:re}}function L(e,t){let n=new Map;for(let r of t)for(let t of e[r.id]??[])n.set(t,r.livros.includes(t));return n}var R=`pilha`,z=`resposta`,B=`inicio`,V=`ordem`,H=1,U=[],W=null,G={},K=null,q=0,J=new w,Y=null,X=0,ue=new e(`livros`,async()=>{u(M,()=>J.pausar()),U=await ie(M)});function de(){W=I(V,H),G={[R]:[...W.cartas]},W.modo===`ordem`&&(G[z]=[]);for(let e of W.caixas)G[e.id]=[];K=null,q=0,Y=null,J.comecar(i()),B=`mesa`,o()}async function fe(){(G[R]?.length??0)<(W?.cartas.length??0)&&!await g({titulo:l.atividades.encerrarTitulo,texto:l.atividades.encerrarTexto,rotuloConfirmar:l.atividades.encerrar})||(J.pausar(),W=null,B=`inicio`,o())}function pe(e){let{item:t,from:n,to:r,order:i}=e.detail,a=Number(t);G[n]=(G[n]??[]).filter(e=>e!==a),G[r]=i.map(Number),K=null,o()}function me(){if(W===null)return;let e=W.modo===`ordem`?v(G[z]??[],W.gabarito):L(G,W.caixas);if(!ne(e,W.cartas.length)){q+=1,K=e,o();return}J.pausar(),X=J.corrido();let t={jogo:M,modo:W.modo,nivel:W.nivel};B=`fim`,o(),f(),J.semTempo||O(t,X).then(e=>{Y=e,U=ae(U,e.recorde)}).catch(e=>console.error(`livros: o recorde não foi gravado.`,e)).finally(o)}function Z(){return n`
    <h2 class="secao">${l.livros.modo}</h2>
    <div class="modos">
      ${se.map(e=>n`
          <button
            class="modo"
            ?data-ativo=${V===e}
            @click=${()=>{V=e,o()}}
          >
            <kk-icon name=${e===`ordem`?`sort-ascending-numbers`:`category`}></kk-icon>
            ${l.livros.modos[e]}
          </button>
        `)}
    </div>
    <p class="discreto">${l.livros.modosAjuda[V]}</p>

    ${C(H,e=>{H=e,o()})}
    <p class="discreto">${l.livros.detalhes[V][H]}</p>

    ${y(S(k(U,{jogo:M,modo:V,nivel:H})),`livros__recorde`)}

    <kk-button variant="primary" class="jogo__jogar livros__comecar" @click=${de}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${l.atividades.jogar}
    </kk-button>
  `}function he(e){let t=K?.get(e);return n`<kk-sortable-item value=${String(e)} variant=${t===void 0?`neutral`:t?`success`:`danger`}>
    ${E[e]?.nome??``}
  </kk-sortable-item>`}function Q(e){return n`${oe(G[e]??[],e=>e,e=>he(e))}`}function $(e){return n`
    <h2 class="secao">${l.livros.pilha}</h2>
    <kk-sortable
      class="livros__pilha"
      name=${R}
      label=${l.livros.pilha}
      group=${M}
      orientation="horizontal"
      tap-target=${e}
    >
      ${Q(R)}
    </kk-sortable>
  `}function ge(e){return n`
    <p class="discreto">${l.livros.dicaOrdem}</p>
    <h2 class="secao">${l.livros.resposta}</h2>
    <kk-sortable
      class="livros__resposta"
      name=${z}
      label=${l.livros.resposta}
      group=${M}
      orientation="horizontal"
      capacity=${e.cartas.length}
      tap-target=${R}
    >
      ${Q(z)}
    </kk-sortable>
    ${$(z)}
  `}function _e(e){return n`
    <p class="discreto">${l.livros.dicaGrupo}</p>
    <div class="livros__caixas">
      ${e.caixas.map(e=>n`
          <section class="livros__caixa">
            <h3 class="livros__caixa-titulo">${e.nome}</h3>
            <kk-sortable
              name=${e.id}
              label=${e.nome}
              group=${M}
              orientation="horizontal"
              tap-target=${R}
              placeholder=${l.livros.soltarAqui}
            >
              ${Q(e.id)}
            </kk-sortable>
          </section>
        `)}
    </div>
    ${$(``)}
  `}function ve(){let e=W;if(e===null)return Z();let t=e.cartas.length,r=G[R]?.length??0,i=b(K);return n`
    <div class="livros__topo">
      <kk-icon-button
        name="x"
        label=${l.atividades.encerrar}
        @click=${()=>void fe()}
      ></kk-icon-button>
      <span class="livros__titulo">
        ${l.livros.modos[e.modo]} · ${l.atividades.niveis[e.nivel]}
      </span>
      <kk-badge pill>${l.atividades.postos(t-r,t)}</kk-badge>
      ${_(J,`livros__relogio`)}
    </div>

    <div class="livros__mesa" @kk-sortable-move=${pe}>
      ${e.modo===`ordem`?ge(e):_e(e)}
    </div>

    ${i>0?n`<kk-alert variant="danger" open class="livros__aviso">
            ${l.livros.foraDoLugar(i)}
          </kk-alert>`:c}

    <kk-button
      variant="primary"
      class="jogo__jogar livros__conferir"
      ?disabled=${r>0}
      @click=${me}
    >
      <kk-icon slot="prefix" name="check"></kk-icon>${l.atividades.conferir}
    </kk-button>
  `}function ye(){let e=T(Math.round(X/1e3)),t=x(Y,`livros`,Y===null?null:l.atividades.recordeMantido(T(Math.round(Y.anterior/1e3))));return n`
    <h2 class="resultado__titulo livros__fim">${l.livros.tituloFim}</h2>
    ${J.semTempo?n`<p class="discreto livros__resumo">${l.atividades.semRelogioFim}</p>`:n`
          <div class="placares livros__placares">
            <div class="placar">
              <span class="placar__valor" data-tom="primaria">${e}</span>
              <span class="placar__rotulo">${l.atividades.tempo}</span>
            </div>
          </div>
        `}
    <p class="discreto livros__resumo">${l.atividades.conferencias(q)}</p>
    ${t}

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{B=`inicio`,o()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${l.atividades.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>a(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${l.atividades.inicio}
      </kk-button>
    </div>
  `}var be={voltarPara(){return`home`},conteudo(){let e=ue.espera();return e===null?B===`mesa`?(J.andar(),ve()):B===`fim`?ye():Z():e}};export{be as telaLivros};