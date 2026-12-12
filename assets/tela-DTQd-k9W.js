import{C as e,D as t,Dr as n,Gr as r,Hr as i,Nn as a,Pn as o,Qn as ee,Tr as s,Un as c,Ur as te,Wr as ne,Zn as re,ft as ie,ht as ae,n as oe,pt as se,vt as ce,zn as l,zr as u}from"./index-BA1CMnt4.js";import{n as le}from"./carga-w_HCzOtO.js";import{n as ue,r as de,t as fe}from"./favoritos-CKlSgQl2.js";import{t as pe}from"./compartilhar-C7L8Ko0o.js";import{r as me}from"./dialogo-F3NtWnQE.js";import{n as he,t as ge}from"./editor-CwuOr6Xn.js";import{n as _e,t as ve}from"./leitura-BTTZRFlj.js";import{a as ye,c as be,d as xe,f as d,l as Se,n as Ce,o as we,r as Te,s as Ee,t as De,u as Oe}from"./progresso-h09suIjq.js";var f=()=>o(`poesias`),p=()=>o(`poesias_local`),m=`note_fav_poesias`;async function ke(e,t){let[n,r,i]=await Promise.all([f().todos(),p().todos(),a(`not_poesias`,`not_poesias_local`,e)]);return{todas:ie(n,r),achadas:ae(se(n,r,i),t)}}function h(e,t){return(t?p():f()).obter(e)}function Ae(e){return p().salvar(e)}function je(e){return p().excluir(e)}var Me=/<p\b[^>]*\bclass="[^"]*\bpoesia--tema\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i;function Ne(e){let t=Me.exec(e.conteudo??``)?.[1];return t===void 0?he(e.conteudo,180):l(t)}var Pe=400,Fe=1200,Ie=400,Le=3e3,g=[],_=[],v=``,y=`todas`,b=be(),x=new Set,Re=!1,S=!1,C=null,w=!1,T=null,E,D,O=null,k=null,A=!1,j,M,N=new ve;function P(e,t){return ue(t?`local`:`curado`,e.id)}function F(e,t){return x.has(P(e,t))}async function I(e,t){x=fe(m,x,P(e,t)),C===null?await G():i()}function L(){return Math.max(document.documentElement.scrollHeight-innerHeight,0)}function R(){let e=ne();return O!==null&&e.modulo===`poesia`&&e.args.join(`/`)===O.rota}function z(e){e!==b&&(b=e,xe(b))}function B(){clearTimeout(j),k!==null&&(z(Oe(b,k.chave,k.fracao,Date.now())),k=null)}function ze(e,t){return d(b.poesias[P(e,t)])}function V(){let e=document.querySelector(`.poesia__fim`);return e!==null&&e.getBoundingClientRect().top<=innerHeight}function H(){let e=O?.chave;e===void 0||A||d(b.poesias[e])===`lida`||!V()?(clearTimeout(M),M=void 0):M===void 0&&(M=setTimeout(()=>{M=void 0,R()&&O?.chave===e&&!A&&V()&&U(e,!0)},Le))}function Be(){if(!R()||O===null)return;let e=L();k={chave:O.chave,fracao:e===0?0:scrollY/e},clearTimeout(j),j=setTimeout(B,Ie),H()}function U(t,n,r=!1){r&&(A=!0),z(ye(b,t,n,Date.now())),e(n?c.poesia.marcadaLida:c.poesia.desmarcadaLida),i()}var W=!1;function Ve(){W||(W=!0,addEventListener(`scroll`,Be,{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&B()}))}function He(t,n,r){let i=P(t,n),a=b.poesias[i]?.ponto;z(Se(b,i,Date.now())),O={chave:i,rota:r},A=!1,Ve(),requestAnimationFrame(()=>{O?.chave===i&&(a!==void 0&&(scrollTo({top:a*L()}),e(c.poesia.retomada,`neutral`)),H())})}async function G(){let e=await ke(v,e=>F(e,e.local));_=e.todas,g=e.achadas,i()}async function K(e,t,n){w=t,C=await h(e,t)??null,C===null?r(`poesia`):He(C,t,n)}async function q(e){if(e===null)T={id:null,titulo:``,conteudo:``,status:``};else{let t=await h(e,!0);if(t===void 0){r(`poesia`);return}T={id:t.id??null,titulo:t.titulo,conteudo:t.conteudo,status:``}}i(),ge(T.conteudo)}var J=new le(`poesia`,async e=>{N.fechar(),B(),O=null,clearTimeout(M),M=void 0,b=Te(),Re||=(x=de(m),!0);let[t,n]=e.args,r=e.args.join(`/`);t===void 0?(C=null,T=null,await G()):t===`nova`?(C=null,await q(null)):t===`editar`?(C=null,await q(Number.parseInt(n??``,10))):t===`local`?(T=null,await K(Number.parseInt(n??``,10),!0,r)):(T=null,await K(Number.parseInt(t,10),!1,r))});te(`poesia`,()=>{B(),O=null,J.esquecer()});function Ue(e){v=e,clearTimeout(E),E=setTimeout(()=>void G(),Pe)}function Y(e){return e.local?`poesia/local/${e.id??``}`:`poesia/${e.id??``}`}function We(e){let t=b.poesias[P(e,e.local)];switch(d(t)){case`lida`:return n`<kk-icon
        class="poesia__marca poesia__marca--lida"
        name="circle-check"
        label=${c.poesia.lida}
      ></kk-icon>`;case`andamento`:return n`<span class="poesia__marca">${c.poesia.percentual(Math.round((t?.ponto??0)*100))}</span>`;case`nova`:return s}}function Ge(e){let t=F(e,e.local);return n`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>r(Y(e))}>
        <span class="cartao__topo">
          <span class="cartao__titulo cartao__titulo--serif">
            ${e.titulo||c.acervo.semTitulo}
          </span>
          ${e.local?n`<kk-badge variant="success" pill>${c.acervo.meu}</kk-badge>`:s}
          ${We(e)}
        </span>
        <span class="cartao__previa">${Ne(e)}</span>
      </button>

      <kk-icon-button
        class="cartao__estrela"
        name="star"
        variant=${t?`filled`:`outline`}
        label=${t?c.poesia.desfavoritar:c.poesia.favoritar}
        @click=${()=>void I(e,e.local)}
      ></kk-icon-button>
    </div>
  `}function Ke(e){if(v.trim()!==``||y!==`todas`&&y!==`andamento`)return s;let t=we(b,e),i=t===null?void 0:_.find(e=>P(e,e.local)===t);if(i===void 0||t===null)return s;let a=Math.round((b.poesias[t]?.ponto??0)*100);return n`
    <button class="poesia__continuar" @click=${()=>r(Y(i))}>
      <kk-icon name="bookmark"></kk-icon>
      <span class="poesia__continuar-texto">
        <small>${c.poesia.continuar}</small>
        <strong class="titulo--serif">${i.titulo||c.acervo.semTitulo}</strong>
      </span>
      <span class="poesia__marca">${c.poesia.percentual(a)}</span>
    </button>
  `}function qe(){let e=_.map(e=>P(e,e.local)),t=Ce(b,e),r=g.filter(e=>Ee(y,ze(e,e.local)));return n`
    ${S?n`
          <kk-alert open variant="primary" class="aviso-acervo">
            <kk-icon slot="icon" name="info-circle"></kk-icon>
            ${c.poesia.aviso.map(e=>n`<p>${e}</p>`)}
          </kk-alert>
        `:s}

    ${_.length===0?s:n`
          <div class="poesia__progresso" title=${c.poesia.progresso}>
            <kk-progress-bar
              value=${Math.round(t.lidas/t.todas*100)}
            ></kk-progress-bar>
            <span class="poesia__contagem">${c.poesia.lidasDe(t.lidas,t.todas)}</span>
          </div>
        `}

    ${Ke(e)}

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${c.poesia.buscar}
        .value=${v}
        @kk-input=${e=>Ue(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${_.length===0?s:n`
          <div class="chips" role="group" aria-label=${c.poesia.filtrar}>
            ${De.map(e=>n`
                <button
                  class="chip"
                  ?data-ativo=${y===e}
                  aria-pressed=${y===e}
                  @click=${()=>{y=e,i()}}
                >
                  ${c.poesia.filtros[e]}
                  <span class="poesia__quantos">${t[e]}</span>
                </button>
              `)}
          </div>
        `}

    ${r.length===0?n`
          <kk-empty-state icon="feather">
            ${g.length===0?c.poesia.vazio:c.poesia.vazioNoFiltro}
          </kk-empty-state>
        `:n`<div class="cartoes cartoes--duas">
          ${r.map(e=>Ge(e))}
        </div>`}
  `}function X(e){return`${e.titulo}. ${e.conteudo}`}function Z(e){return n`
    <article class="poema">
      <div class="kk-prosa poema__corpo">${t(oe(e.conteudo))}</div>
    </article>
  `}function Je(){queueMicrotask(()=>{let e=document.querySelector(`.poema__corpo`);e!==null&&_e(e)})}function Ye(e){let t=P(e,w),r=b.poesias[t]?.lidaEm;return n`
    <div class="poesia__fim">
      ${r===void 0?s:n`
            <span class="poesia__lida">
              <kk-icon name="circle-check"></kk-icon>
              ${c.poesia.lidaEm(re(r))}
            </span>
          `}
      <kk-button size="small" @click=${()=>U(t,r===void 0,!0)}>
        ${r===void 0?c.poesia.marcarLida:c.poesia.desmarcarLida}
      </kk-button>
    </div>
  `}function Q(e){return Je(),n`
    <div class="progresso" aria-hidden="true"><div class="progresso__barra"></div></div>

    ${Z(e)}

    ${Ye(e)}

    ${w?s:n`
          <nav class="sequencia">
            <kk-button
              size="small"
              ?disabled=${!e.anterior_id}
              @click=${()=>r(`poesia/${e.anterior_id??``}`)}
            >
              <kk-icon slot="prefix" name="chevron-left"></kk-icon>${c.poesia.anterior}
            </kk-button>
            <kk-button
              size="small"
              ?disabled=${!e.proximo_id}
              @click=${()=>r(`poesia/${e.proximo_id??``}`)}
            >
              ${c.poesia.proxima}<kk-icon slot="suffix" name="chevron-right"></kk-icon>
            </kk-button>
          </nav>
        `}

    ${N.overlay(n`
          <h1 class="titulo--serif">${e.titulo}</h1>
          ${Z(e)}
        `,()=>X(e))}
  `}async function Xe(){let e=C?.id;e!==void 0&&w&&await me({titulo:c.poesia.excluir,operacao:()=>je(e),feito:c.poesia.excluida})&&r(`poesia`)}function $(){T!==null&&(T={...T,status:c.acervo.salvando},i(),clearTimeout(D),D=setTimeout(()=>void Ze(),Fe))}async function Ze(){if(T===null)return;if(T.titulo.trim()===``||ce(T.conteudo)){T={...T,status:c.acervo.tituloEConteudo},i();return}let e=Date.now(),t=await Ae({titulo:T.titulo,conteudo:T.conteudo,publicar:0,data_atualizacao:e,...T.id===null?{data_criacao:e}:{id:T.id}});T.id===null&&(T={...T,id:t},history.replaceState(null,``,`#/poesia/editar/${t}`)),T={...T,status:c.acervo.salvoAs(ee(e))},i()}function Qe(e){return n`
    <div class="editor editor--cheio">
      <kk-input
        class="editor__titulo editor__titulo--serif"
        placeholder=${c.poesia.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{T={...e,titulo:t.target.value},$()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{T={...e,conteudo:t.detail.value},$()}}
      ></kk-editor>
    </div>
  `}function $e(){return n`
    <kk-icon-button
      name="info-circle"
      label=${c.poesia.sobre}
      @click=${()=>{S=!S,i()}}
    ></kk-icon-button>
    <kk-icon-button
      name="plus"
      label=${c.poesia.nova}
      @click=${()=>r(`poesia/nova`)}
    ></kk-icon-button>
  `}function et(e){let t=F(e,w);return n`
    <kk-icon-button
      name="star"
      variant=${t?`filled`:`outline`}
      label=${t?c.poesia.desfavoritar:c.poesia.favoritar}
      @click=${()=>void I(e,w)}
    ></kk-icon-button>
    ${N.botaoApresentar()}
    ${N.botaoFala(()=>X(e))}
    <kk-icon-button
      name="share"
      label=${c.leitura.compartilhar}
      @click=${()=>void pe(e.titulo,l(e.conteudo))}
    ></kk-icon-button>
    ${w?n`
          <kk-icon-button
            name="pencil"
            label=${c.acoes.editar}
            @click=${()=>r(`poesia/editar/${e.id??``}`)}
          ></kk-icon-button>
          <kk-icon-button
            name="trash"
            label=${c.poesia.excluir}
            @click=${()=>void Xe()}
          ></kk-icon-button>
        `:s}
  `}var tt={voltarPara(e){return e.args.length===0?`home`:`poesia`},titulo(e){let[t]=e.args;if(t!==void 0){if(t===`nova`||t===`editar`){let e=T?.titulo.trim()??``;return e===``?c.poesia.novaTitulo:e}return C?.titulo}},acoes(e){let[t]=e.args;if(t===void 0)return $e();if(t!==`nova`&&t!==`editar`)return C===null?void 0:et(C)},conteudo(e){let t=J.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?qe():n===`nova`||n===`editar`?T===null?u():Qe(T):C===null?u():Q(C)}};export{tt as telaPoesia};