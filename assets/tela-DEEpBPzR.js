import{t as e}from"./carga-DB7Q1hpK.js";import{$ as t,Ir as n,Kt as r,Mr as i,On as a,Q as o,Rr as s,_r as c,et as l,gr as u,hr as d}from"./index-j-cRtnq5.js";import{t as f}from"./chunk.SFG3QYIZ-1AqtsnyV.js";import{a as p,n as m,o as h,r as ee,t as g}from"./directive-helpers-DAUIXphE.js";import{t as _}from"./dialogo-Bu_Ag0iW.js";import{a as v,c as y,i as b,l as x,n as S,o as C,r as w,t as te,u as ne}from"./atividades-BM1F8_Mh.js";import{m as T}from"./dados-DgEzKUt6.js";import{i as E,n as re,o as D}from"./biblia-CgCC10ts.js";import{i as O,n as ie,r as ae,t as oe}from"./recordes-Bb4liqYj.js";import{n as k}from"./sorteio-Bln1H9Cu.js";var A=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},se=o(class extends t{constructor(e){if(super(e),e.type!==l.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=g(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,d,f=0,_=i.length-1,v=0,y=a.length-1;for(;f<=_&&v<=y;)if(i[f]===null)f++;else if(i[_]===null)_--;else if(s[f]===o[v])c[v]=p(i[f],a[v]),f++,v++;else if(s[_]===o[y])c[y]=p(i[_],a[y]),_--,y--;else if(s[f]===o[y])c[y]=p(i[f],a[y]),h(e,c[y+1],i[f]),f++,y--;else if(s[_]===o[v])c[v]=p(i[_],a[v]),h(e,i[f],i[_]),_--,v++;else if(l===void 0&&(l=A(o,v,y),d=A(s,f,_)),l.has(s[f])){if(l.has(s[_])){let t=d.get(o[v]),n=t===void 0?null:i[t];if(n===null){let t=h(e,i[f]);p(t,a[v]),c[v]=t}else c[v]=p(n,a[v]),h(e,i[f],n),i[t]=null;v++}else m(i[_]),_--}else m(i[f]),f++;for(;v<=y;){let t=h(e,c[y+1]);p(t,a[v]),c[v++]=t}for(;f<=_;){let e=i[f++];e!==null&&m(e)}return this.ut=o,ee(e,c),u}}),ce=[`ordem`,`grupo`],j=`livros`,M=6,le={1:12,2:20,3:E.length};function N(e,t){return Array.from({length:t},(t,n)=>e+n)}function P(e){let t=[...e].sort((e,t)=>e-t);for(let n=0;n<10;n++){let n=k(e);if(n.some((e,n)=>e!==t[n]))return n}return[...t].reverse()}function F(e,t){return e===1?N(Math.floor(t()*(E.length-M+1)),M):e===2?[...(D[Math.floor(t()*D.length)]??D[0])?.livros??[]]:N(0,E.length)}function I(e,t,n=Math.random){if(e===`ordem`){let r=F(t,n);return{modo:e,nivel:t,cartas:P(r),gabarito:[...r].sort((e,t)=>e-t),caixas:[]}}let r=N(0,E.length);return{modo:e,nivel:t,cartas:k(r).slice(0,le[t]),gabarito:[],caixas:t===1?D:re}}function L(e,t){let n=new Map;for(let r of t)for(let t of e[r.id]??[])n.set(t,r.livros.includes(t));return n}var R=`pilha`,z=`resposta`,B=`inicio`,V=`ordem`,H=1,U=[],W=null,G={},K=null,q=0,J=new te,Y=null,X=0,ue=new e(`livros`,async()=>{n(j,()=>J.pausar()),U=await ae(j)});function de(){W=I(V,H),G={[R]:[...W.cartas]},W.modo===`ordem`&&(G[z]=[]);for(let e of W.caixas)G[e.id]=[];K=null,q=0,Y=null,J.comecar(r()),B=`mesa`,i()}async function fe(){(G[R]?.length??0)<(W?.cartas.length??0)&&!await _({titulo:a.atividades.encerrarTitulo,texto:a.atividades.encerrarTexto,rotuloConfirmar:a.atividades.encerrar})||(J.pausar(),W=null,B=`inicio`,i())}function pe(e){let{item:t,from:n,to:r,order:a}=e.detail,o=Number(t);G[n]=(G[n]??[]).filter(e=>e!==o),G[r]=a.map(Number),K=null,i()}function me(){if(W===null)return;let e=W.modo===`ordem`?y(G[z]??[],W.gabarito):L(G,W.caixas);if(!ne(e,W.cartas.length)){q+=1,K=e,i();return}J.pausar(),X=J.corrido();let t={jogo:j,modo:W.modo,nivel:W.nivel};B=`fim`,i(),f(),J.semTempo||O(t,X).then(e=>{Y=e,U=oe(U,e.recorde)}).catch(e=>console.error(`livros: o recorde não foi gravado.`,e)).finally(i)}function Z(){return c`
    <h2 class="secao">${a.livros.modo}</h2>
    <div class="modos">
      ${ce.map(e=>c`
          <button
            class="modo"
            ?data-ativo=${V===e}
            @click=${()=>{V=e,i()}}
          >
            <kk-icon name=${e===`ordem`?`sort-ascending-numbers`:`category`}></kk-icon>
            ${a.livros.modos[e]}
          </button>
        `)}
    </div>
    <p class="discreto">${a.livros.modosAjuda[V]}</p>

    ${w(H,e=>{H=e,i()})}
    <p class="discreto">${a.livros.detalhes[V][H]}</p>

    ${b(C(ie(U,{jogo:j,modo:V,nivel:H})),`livros__recorde`)}

    <kk-button variant="primary" class="jogo__jogar livros__comecar" @click=${de}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${a.atividades.jogar}
    </kk-button>
  `}function he(e){let t=K?.get(e);return c`<kk-sortable-item value=${String(e)} variant=${t===void 0?`neutral`:t?`success`:`danger`}>
    ${E[e]?.nome??``}
  </kk-sortable-item>`}function Q(e){return c`${se(G[e]??[],e=>e,e=>he(e))}`}function $(e){return c`
    <h2 class="secao">${a.livros.pilha}</h2>
    <kk-sortable
      class="livros__pilha"
      name=${R}
      label=${a.livros.pilha}
      group=${j}
      orientation="horizontal"
      tap-target=${e}
    >
      ${Q(R)}
    </kk-sortable>
  `}function ge(e){return c`
    <p class="discreto">${a.livros.dicaOrdem}</p>
    <h2 class="secao">${a.livros.resposta}</h2>
    <kk-sortable
      class="livros__resposta"
      name=${z}
      label=${a.livros.resposta}
      group=${j}
      orientation="horizontal"
      capacity=${e.cartas.length}
      tap-target=${R}
    >
      ${Q(z)}
    </kk-sortable>
    ${$(z)}
  `}function _e(e){return c`
    <p class="discreto">${a.livros.dicaGrupo}</p>
    <div class="livros__caixas">
      ${e.caixas.map(e=>c`
          <section class="livros__caixa">
            <h3 class="livros__caixa-titulo">${e.nome}</h3>
            <kk-sortable
              name=${e.id}
              label=${e.nome}
              group=${j}
              orientation="horizontal"
              tap-target=${R}
              placeholder=${a.livros.soltarAqui}
            >
              ${Q(e.id)}
            </kk-sortable>
          </section>
        `)}
    </div>
    ${$(``)}
  `}function ve(){let e=W;if(e===null)return Z();let t=e.cartas.length,n=G[R]?.length??0,r=x(K);return c`
    <div class="livros__topo">
      <kk-icon-button
        name="x"
        label=${a.atividades.encerrar}
        @click=${()=>void fe()}
      ></kk-icon-button>
      <span class="livros__titulo">
        ${a.livros.modos[e.modo]} · ${a.atividades.niveis[e.nivel]}
      </span>
      <kk-badge pill>${a.atividades.postos(t-n,t)}</kk-badge>
      ${v(J,`livros__relogio`)}
    </div>

    <div class="livros__mesa" @kk-sortable-move=${pe}>
      ${e.modo===`ordem`?ge(e):_e(e)}
    </div>

    ${r>0?c`<kk-alert variant="danger" open class="livros__aviso">
            ${a.livros.foraDoLugar(r)}
          </kk-alert>`:d}

    <kk-button
      variant="primary"
      class="jogo__jogar livros__conferir"
      ?disabled=${n>0}
      @click=${me}
    >
      <kk-icon slot="prefix" name="check"></kk-icon>${a.atividades.conferir}
    </kk-button>
  `}function ye(){let e=T(Math.round(X/1e3)),t=S(Y,`livros`,Y===null?null:a.atividades.recordeMantido(T(Math.round(Y.anterior/1e3))));return c`
    <h2 class="resultado__titulo livros__fim">${a.livros.tituloFim}</h2>
    ${J.semTempo?c`<p class="discreto livros__resumo">${a.atividades.semRelogioFim}</p>`:c`
          <div class="placares livros__placares">
            <div class="placar">
              <span class="placar__valor" data-tom="primaria">${e}</span>
              <span class="placar__rotulo">${a.atividades.tempo}</span>
            </div>
          </div>
        `}
    <p class="discreto livros__resumo">${a.atividades.conferencias(q)}</p>
    ${t}

    <div class="jogo__controles">
      <kk-button
        outline
        @click=${()=>{B=`inicio`,i()}}
      >
        <kk-icon slot="prefix" name="rotate"></kk-icon>${a.atividades.jogarDeNovo}
      </kk-button>
      <kk-button @click=${()=>s(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${a.atividades.inicio}
      </kk-button>
    </div>
  `}var be={voltarPara(){return`home`},conteudo(){let e=ue.espera();return e===null?B===`mesa`?(J.andar(),ve()):B===`fim`?ye():Z():e}};export{be as telaLivros};