import{Ct as e,Et as t,In as n,Ir as r,Ln as i,Lr as a,Mr as o,On as s,Rr as c,Z as ee,_r as l,hr as u,kr as d,kt as te,n as ne,q as f,vn as re,wn as p,wt as ie,yn as m}from"./index-j-cRtnq5.js";import{n as ae}from"./carga-DB7Q1hpK.js";import{n as oe,r as se,t as ce}from"./favoritos-e2JSkl8p.js";import{t as le}from"./compartilhar-DY4RdbEx.js";import{t as ue}from"./dialogo-Bu_Ag0iW.js";import{n as de,t as fe}from"./editor-DfIyASid.js";import{n as pe,t as me}from"./leitura-BZNrP9uz.js";import{a as he,c as ge,d as _e,f as h,l as ve,n as ye,o as be,r as xe,s as Se,t as Ce,u as we}from"./progresso-CU24U_Wa.js";var g=()=>m(`poesias`),_=()=>m(`poesias_local`),v=`note_fav_poesias`;async function Te(n,r){let[i,a,o]=await Promise.all([g().todos(),_().todos(),re(`not_poesias`,`not_poesias_local`,n)]);return{todas:e(i,a),achadas:t(ie(i,a,o),r)}}function y(e,t){return(t?_():g()).obter(e)}function Ee(e){return _().salvar(e)}function De(e){return _().excluir(e)}var Oe=/<p\b[^>]*\bclass="[^"]*\bpoesia--tema\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i;function ke(e){let t=Oe.exec(e.conteudo??``)?.[1];return t===void 0?de(e.conteudo,180):p(t)}var Ae=400,je=1200,Me=400,Ne=3e3,b=[],x=[],S=``,C=`todas`,w=ge(),T=new Set,Pe=!1,E=!1,D=null,O=!1,k=null,A,j,M=null,N=null,P=!1,F,I,L=new me;function R(e,t){return oe(t?`local`:`curado`,e.id)}function z(e,t){return T.has(R(e,t))}async function B(e,t){T=ce(v,T,R(e,t)),D===null?await Y():o()}function V(){return Math.max(document.documentElement.scrollHeight-innerHeight,0)}function H(){let e=a();return M!==null&&e.modulo===`poesia`&&e.args.join(`/`)===M.rota}function U(e){e!==w&&(w=e,_e(w))}function W(){clearTimeout(F),N!==null&&(U(we(w,N.chave,N.fracao,Date.now())),N=null)}function Fe(e,t){return h(w.poesias[R(e,t)])}function G(){let e=document.querySelector(`.poesia__fim`);return e!==null&&e.getBoundingClientRect().top<=innerHeight}function K(){let e=M?.chave;e===void 0||P||h(w.poesias[e])===`lida`||!G()?(clearTimeout(I),I=void 0):I===void 0&&(I=setTimeout(()=>{I=void 0,H()&&M?.chave===e&&!P&&G()&&q(e,!0)},Ne))}function Ie(){if(!H()||M===null)return;let e=V();N={chave:M.chave,fracao:e===0?0:scrollY/e},clearTimeout(F),F=setTimeout(W,Me),K()}function q(e,t,n=!1){n&&(P=!0),U(he(w,e,t,Date.now())),f(t?s.poesia.marcadaLida:s.poesia.desmarcadaLida),o()}var J=!1;function Le(){J||(J=!0,addEventListener(`scroll`,Ie,{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&W()}))}function Re(e,t,n){let r=R(e,t),i=w.poesias[r]?.ponto;U(ve(w,r,Date.now())),M={chave:r,rota:n},P=!1,Le(),requestAnimationFrame(()=>{M?.chave===r&&(i!==void 0&&(scrollTo({top:i*V()}),f(s.poesia.retomada,`neutral`)),K())})}async function Y(){let e=await Te(S,e=>z(e,e.local));x=e.todas,b=e.achadas,o()}async function X(e,t,n){O=t,D=await y(e,t)??null,D===null?c(`poesia`):Re(D,t,n)}async function Z(e){if(e===null)k={id:null,titulo:``,conteudo:``,status:``};else{let t=await y(e,!0);if(t===void 0){c(`poesia`);return}k={id:t.id??null,titulo:t.titulo,conteudo:t.conteudo,status:``}}o(),fe(k.conteudo)}var Q=new ae(`poesia`,async e=>{L.fechar(),W(),M=null,clearTimeout(I),I=void 0,w=xe(),Pe||=(T=se(v),!0);let[t,n]=e.args,r=e.args.join(`/`);t===void 0?(D=null,k=null,await Y()):t===`nova`?(D=null,await Z(null)):t===`editar`?(D=null,await Z(Number.parseInt(n??``,10))):t===`local`?(k=null,await X(Number.parseInt(n??``,10),!0,r)):(k=null,await X(Number.parseInt(t,10),!1,r))});r(`poesia`,()=>{W(),M=null,Q.esquecer()});function ze(e){S=e,clearTimeout(A),A=setTimeout(()=>void Y(),Ae)}function Be(e){return e.local?`poesia/local/${e.id??``}`:`poesia/${e.id??``}`}function Ve(e){let t=w.poesias[R(e,e.local)];switch(h(t)){case`lida`:return l`<kk-icon
        class="poesia__marca poesia__marca--lida"
        name="circle-check"
        label=${s.poesia.lida}
      ></kk-icon>`;case`andamento`:return l`<span class="poesia__marca">${s.poesia.percentual(Math.round((t?.ponto??0)*100))}</span>`;case`nova`:return u}}function He(e){let t=z(e,e.local);return l`
    <div class="cartao cartao--com-acao" ?data-favorito=${t}>
      <button class="cartao__alvo" @click=${()=>c(Be(e))}>
        <span class="cartao__topo">
          <span class="cartao__titulo cartao__titulo--serif">
            ${e.titulo||s.acervo.semTitulo}
          </span>
          ${e.local?l`<kk-badge variant="success" pill>${s.acervo.meu}</kk-badge>`:u}
          ${Ve(e)}
        </span>
        <span class="cartao__previa">${ke(e)}</span>
      </button>

      <kk-icon-button
        class="cartao__estrela"
        name="star"
        variant=${t?`filled`:`outline`}
        label=${t?s.poesia.desfavoritar:s.poesia.favoritar}
        @click=${()=>void B(e,e.local)}
      ></kk-icon-button>
    </div>
  `}function Ue(e){if(S.trim()!==``||C!==`todas`&&C!==`andamento`)return u;let t=be(w,e),n=t===null?void 0:x.find(e=>R(e,e.local)===t);if(n===void 0||t===null)return u;let r=Math.round((w.poesias[t]?.ponto??0)*100);return l`
    <button class="poesia__continuar" @click=${()=>c(Be(n))}>
      <kk-icon name="bookmark"></kk-icon>
      <span class="poesia__continuar-texto">
        <small>${s.poesia.continuar}</small>
        <strong class="titulo--serif">${n.titulo||s.acervo.semTitulo}</strong>
      </span>
      <span class="poesia__marca">${s.poesia.percentual(r)}</span>
    </button>
  `}function We(){let e=x.map(e=>R(e,e.local)),t=ye(w,e),n=b.filter(e=>Se(C,Fe(e,e.local)));return l`
    ${E?l`
          <kk-alert open variant="primary" class="aviso-acervo">
            <kk-icon slot="icon" name="info-circle"></kk-icon>
            ${s.poesia.aviso.map(e=>l`<p>${e}</p>`)}
          </kk-alert>
        `:u}

    ${x.length===0?u:l`
          <div class="poesia__progresso" title=${s.poesia.progresso}>
            <kk-progress-bar
              value=${Math.round(t.lidas/t.todas*100)}
            ></kk-progress-bar>
            <span class="poesia__contagem">${s.poesia.lidasDe(t.lidas,t.todas)}</span>
          </div>
        `}

    ${Ue(e)}

    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${s.poesia.buscar}
        .value=${S}
        @kk-input=${e=>ze(e.target.value)}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${x.length===0?u:l`
          <div class="chips" role="group" aria-label=${s.poesia.filtrar}>
            ${Ce.map(e=>l`
                <button
                  class="chip"
                  ?data-ativo=${C===e}
                  aria-pressed=${C===e}
                  @click=${()=>{C=e,o()}}
                >
                  ${s.poesia.filtros[e]}
                  <span class="poesia__quantos">${t[e]}</span>
                </button>
              `)}
          </div>
        `}

    ${n.length===0?l`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="feather"></kk-icon>
            <p>${b.length===0?s.poesia.vazio:s.poesia.vazioNoFiltro}</p>
          </div>
        `:l`<div class="cartoes cartoes--duas">
          ${n.map(e=>He(e))}
        </div>`}
  `}function Ge(e){return`${e.titulo}. ${e.conteudo}`}function Ke(e){return l`
    <article class="poema">
      <div class="prosa poema__corpo">${ee(ne(e.conteudo))}</div>
    </article>
  `}function qe(){queueMicrotask(()=>{let e=document.querySelector(`.poema__corpo`);e!==null&&pe(e)})}function Je(e){let t=R(e,O),r=w.poesias[t]?.lidaEm;return l`
    <div class="poesia__fim">
      ${r===void 0?u:l`
            <span class="poesia__lida">
              <kk-icon name="circle-check"></kk-icon>
              ${s.poesia.lidaEm(n(r))}
            </span>
          `}
      <kk-button size="small" @click=${()=>q(t,r===void 0,!0)}>
        ${r===void 0?s.poesia.marcarLida:s.poesia.desmarcarLida}
      </kk-button>
    </div>
  `}function Ye(e){return qe(),l`
    <div class="progresso" aria-hidden="true"><div class="progresso__barra"></div></div>

    ${Ke(e)}

    ${Je(e)}

    ${O?u:l`
          <nav class="sequencia">
            <kk-button
              size="small"
              ?disabled=${!e.anterior_id}
              @click=${()=>c(`poesia/${e.anterior_id??``}`)}
            >
              <kk-icon slot="prefix" name="chevron-left"></kk-icon>${s.poesia.anterior}
            </kk-button>
            <kk-button
              size="small"
              ?disabled=${!e.proximo_id}
              @click=${()=>c(`poesia/${e.proximo_id??``}`)}
            >
              ${s.poesia.proxima}<kk-icon slot="suffix" name="chevron-right"></kk-icon>
            </kk-button>
          </nav>
        `}

    ${L.overlay(l`
          <h1 class="titulo--serif">${e.titulo}</h1>
          ${Ke(e)}
        `,()=>Ge(e))}
  `}async function Xe(){let e=D?.id;e!==void 0&&O&&await ue({titulo:s.poesia.excluir,texto:s.acervo.excluirTexto,rotuloConfirmar:s.acoes.excluir,variante:`danger`})&&(await De(e),f(s.poesia.excluida),c(`poesia`))}function $(){k!==null&&(k={...k,status:s.acervo.salvando},o(),clearTimeout(j),j=setTimeout(()=>void Ze(),je))}async function Ze(){if(k===null)return;if(k.titulo.trim()===``||te(k.conteudo)){k={...k,status:s.acervo.tituloEConteudo},o();return}let e=Date.now(),t=await Ee({titulo:k.titulo,conteudo:k.conteudo,publicar:0,data_atualizacao:e,...k.id===null?{data_criacao:e}:{id:k.id}});k.id===null&&(k={...k,id:t},history.replaceState(null,``,`#/poesia/editar/${t}`)),k={...k,status:s.acervo.salvoAs(i(e))},o()}function Qe(e){return l`
    <div class="editor editor--cheio">
      <kk-input
        class="editor__titulo editor__titulo--serif"
        placeholder=${s.poesia.tituloPlaceholder}
        .value=${e.titulo}
        @kk-input=${t=>{k={...e,titulo:t.target.value},$()}}
      ></kk-input>

      <div class="editor__linha">
        <span class="editor__status">${e.status}</span>
      </div>

      <kk-editor
        @kk-input=${t=>{k={...e,conteudo:t.detail.value},$()}}
      ></kk-editor>
    </div>
  `}function $e(){return l`
    <kk-icon-button
      name="info-circle"
      label=${s.poesia.sobre}
      @click=${()=>{E=!E,o()}}
    ></kk-icon-button>
    <kk-icon-button
      name="plus"
      label=${s.poesia.nova}
      @click=${()=>c(`poesia/nova`)}
    ></kk-icon-button>
  `}function et(e){let t=z(e,O);return l`
    <kk-icon-button
      name="star"
      variant=${t?`filled`:`outline`}
      label=${t?s.poesia.desfavoritar:s.poesia.favoritar}
      @click=${()=>void B(e,O)}
    ></kk-icon-button>
    ${L.botaoApresentar()}
    ${L.botaoFala(()=>Ge(e))}
    <kk-icon-button
      name="share"
      label=${s.leitura.compartilhar}
      @click=${()=>void le(e.titulo,p(e.conteudo))}
    ></kk-icon-button>
    ${O?l`
          <kk-icon-button
            name="pencil"
            label=${s.acoes.editar}
            @click=${()=>c(`poesia/editar/${e.id??``}`)}
          ></kk-icon-button>
          <kk-icon-button
            name="trash"
            label=${s.poesia.excluir}
            @click=${()=>void Xe()}
          ></kk-icon-button>
        `:u}
  `}var tt={voltarPara(e){return e.args.length===0?`home`:`poesia`},titulo(e){let[t]=e.args;if(t!==void 0){if(t===`nova`||t===`editar`){let e=k?.titulo.trim()??``;return e===``?s.poesia.novaTitulo:e}return D?.titulo}},acoes(e){let[t]=e.args;if(t===void 0)return $e();if(t!==`nova`&&t!==`editar`)return D===null?void 0:et(D)},conteudo(e){let t=Q.falhou(e);if(t!==null)return t;let[n]=e.args;return n===void 0?We():n===`nova`||n===`editar`?k===null?d():Qe(k):D===null?d():Ye(D)}};export{tt as telaPoesia};