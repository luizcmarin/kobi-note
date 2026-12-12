import{D as e,Dr as t,Gr as n,Hr as r,Pn as i,Tr as a,Un as o,zn as s}from"./index-BA1CMnt4.js";import{a as c,i as l,n as u,o as d,r as ee}from"./dominio-Xh2X_HB6.js";import{C as te,S as ne,T as re,_ as ie,a as f,b as p,f as ae,g as oe,h as se,i as ce,m as le,o as ue,p as de,t as fe,v as pe,w as me,x as he,y as ge}from"./reflexao-RmLCVVr_.js";import{i as _e,n as m}from"./sorteio-pB_F0gl2.js";import{t as ve}from"./carga-w_HCzOtO.js";import{r as ye,t as be}from"./recordes-CJqXsPez.js";import{t as xe}from"./leitura-BTTZRFlj.js";var h=`trilhas`;function Se(e,t){let{partes:n,capitulos:r,fichas:i}=u[e];return{trilha:e,...ae({pecas:t.filter(t=>t.trilha===e),ler:d,partes:n,capitulos:r,fichas:i,perguntasPara:(e,t)=>t.mecanica===`desafio`?10:0,capitulo:t=>({trilha:e,...t})})}}var g=de,_=(e,t)=>ie(e,t,e.trilha),Ce=(e,t)=>le(e,t,e.trilha);function we(){return i(`trilhas`).todos()}function v(n,r=``){return t`<div class="kk-prosa ${r}">${e(n)}</div>`}function y(e){return e===``?a:t`<p class="trilhas__referencia-bloco">${e}</p>`}function Te(e,t,n){return n===null?``:e===t?`certa`:e===n?`errada`:`apagada`}function b({alternativas:e,correta:n,escolhida:r},i){return t`
    <div class="trilhas__alternativas">
      ${e.map(e=>t`
          <button
            class="trilhas__alternativa"
            data-original=${e.original}
            data-tom=${Te(e.original,n,r)}
            ?disabled=${r!==null}
            @click=${()=>i(e.original)}
          >
            ${e.texto}
          </button>
        `)}
    </div>
  `}function x(e,n,r){return t`
    <kk-alert open class="trilhas__retorno" variant=${e?`success`:`warning`}>
      ${e?o.trilhas.acertou:o.trilhas.errou}
      ${n===``?a:t`<span class="trilhas__referencia">— ${n}</span>`}
      ${r??a}
    </kk-alert>
  `}function S(e,n,r=o.trilhas.passo){return t`
    <div class="trilhas__passos">
      <span>${r(e,n)}</span>
      <kk-progress-bar value=${Math.round(e/Math.max(1,n)*100)}></kk-progress-bar>
    </div>
  `}function C(e,n,r=!0){return t`
    <div class="trilhas__seguir">
      <kk-button variant=${r?`primary`:`default`} @click=${n}>
        ${e}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
      </kk-button>
    </div>
  `}function w(e,t,n,r=o.trilhas.concluir){return e?C(r,t):C(o.trilhas.proximo,n)}function T(e,t,n=o.trilhas.concluir){let r=e.rodada;return w(r?.numero===r?.total,()=>t(f(e.acertos,r?.total??0)),e.proxima,n)}function E(e){return t`
    <span class="trilhas__estrelas" role="img" aria-label=${o.trilhas.estrelas(e)}>
      ${[1,2,3].map(n=>t`<kk-icon
            name="star"
            variant=${n<=e?`filled`:`outline`}
            data-acesa=${n<=e?`sim`:`nao`}
          ></kk-icon>`)}
    </span>
  `}function D(e=``){return t`<kk-icon
    class="trilhas__selo ${e}"
    variant="filled"
    name="rosette-discount-check"
    label=${o.trilhas.comSelo}
  ></kk-icon>`}function Ee(e,n){return e===``?a:t`<p class="trilhas__fonte">
    <a href=${e} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${n===``?o.trilhas.lerFonte:n}
    </a>
  </p>`}function O(e){return t`<p class="trilhas__chamada">${e}</p>`}var k=e=>({trilha:e,partes:[],capitulos:[],perguntas:[]}),De={jesus:k(`jesus`),organizacao:k(`organizacao`)},A=[],Oe=new ve(h,async()=>{let[e,...t]=await Promise.all([we(),...l.map(e=>ye(e))]);De={jesus:Se(`jesus`,e),organizacao:Se(`organizacao`,e)},A=t.flat()});function j(e){return De[e]}function M(){return A}async function ke(e,t,n){let r=await re(e,t,n);return r!==null&&(A=be(A,r.recorde)),r}var N=new p;function Ae(e){N.reiniciar(_e(j(e.trilha).perguntas,10).map(e=>({item:e,...e.escolha})))}function je(e,n){let{rodada:r}=N;if(r===void 0)return t``;let{item:i,escolhida:s}=r;return t`
    ${S(r.numero,r.total,o.trilhas.desafio.pergunta)}
    <h2 class="trilhas__enunciado">${i.titulo}</h2>

    ${b(r,N.responder)}

    ${s===null?a:t`
          ${x(s===r.correta,i.referencia)}
          ${T(N,n,o.trilhas.desafio.verResultado)}
        `}
  `}var Me={reiniciar:Ae,desenhar:je},P=new p;function Ne(e){P.reiniciar(te(m(e.itens)))}function Pe(e,n){let{rodada:r}=P;if(r===void 0)return t``;let{item:i,escolhida:o}=r;return t`
    ${S(r.numero,r.total)}

    <h2 class="trilhas__enunciado">${i.titulo}</h2>
    ${s(i.texto)===``?a:t`<figure class="trilhas__balao">${v(i.texto)}</figure>`}

    ${b(r,P.responder)}

    ${o===null?a:t`
          ${x(o===r.correta,i.referencia)}
          ${T(P,n)}
        `}
  `}var Fe={reiniciar:Ne,desenhar:Pe},F=new p;function Ie(e){F.reiniciar(te(m(e.itens)))}function Le(e,n){let{rodada:r}=F;if(r===void 0)return t``;let{item:i,escolhida:c}=r,{antes:l,depois:u}=ce(s(i.texto),i.dados.lacuna);return t`
    ${S(r.numero,r.total)}

    <blockquote class="trilhas__lacunado">
      <p>
        ${l}<span class="trilhas__lacuna" data-cheia=${c===null?`nao`:`sim`}
          >${c===null?o.trilhas.lacunas.vazio:i.dados.lacuna}</span
        >${u}
      </p>
      <footer>${c===null?``:i.titulo}</footer>
    </blockquote>

    ${b(r,F.responder)}

    ${c===null?a:t`
          ${x(c===r.correta,i.referencia)}
          ${T(F,n)}
        `}
  `}var Re={reiniciar:Ie,desenhar:Le},I=new xe;function ze(){I.fechar()}function L(e){return e.itens.map(e=>`<h3>${e.titulo}</h3>${e.texto}`).join(``)}function R(e){return t`${e.itens.map(e=>t`<section class="trilhas__leitura-bloco">
      <h3>${e.titulo}</h3>
      ${v(e.texto)} ${y(e.referencia)}
    </section>`)}`}function Be(e,n){return t`
    <div class="trilhas__leitura-controles">
      ${I.botaoApresentar()} ${I.botaoFala(()=>L(e))}
    </div>

    <div class="trilhas__leitura">${R(e)}</div>

    ${I.overlay(t`<div class="trilhas__leitura">${R(e)}</div>`,()=>L(e))}

    ${C(o.trilhas.leitura.terminei,()=>{I.fechar(),n(1)})}
  `}function Ve(){I.fechar()}var He={reiniciar:ze,desenhar:Be},z=new ge(e=>e.dados.posicao);function Ue(e){z.reiniciar(e.itens)}function B(e,n){return n?t`<li class="trilhas__aqui">
    <button data-lugar=${String(e)} @click=${()=>z.por(e)}>
      <kk-icon name="arrow-bar-to-down"></kk-icon>${o.trilhas.linha.aqui}
    </button>
  </li>`:a}function We(e,n){let{daVez:r,linha:i,erros:s,ultimo:c}=z,l=r!==void 0;return t`
    ${l?t`
          ${O(o.trilhas.linha.chamada)}
          <article class="trilhas__marco trilhas__marco--davez" data-id=${String(r.id)}>
            <strong>${r.titulo}</strong>
          </article>
        `:a}

    ${c===null?a:t`<kk-alert open class="trilhas__retorno" variant=${c.certo?`success`:`warning`}>
            ${c.certo?o.trilhas.acertou:o.trilhas.linha.foiPara(c.item.dados.quando)}
          </kk-alert>`}

    <ol class="trilhas__linha">
      ${B(0,l)}
      ${i.map((e,n)=>t`
          <li
            class="trilhas__marco"
            data-id=${String(e.id)}
            data-recente=${c?.item.id===e.id?c.certo?`certo`:`errado`:`nao`}
          >
            <span class="trilhas__marco-quando">${e.dados.quando}</span>
            <strong>${e.titulo}</strong>
            ${l?a:v(e.texto)}
          </li>
          ${B(n+1,l)}
        `)}
    </ol>

    ${l?a:C(o.trilhas.concluir,()=>n(ue(s)))}
  `}var Ge={reiniciar:Ue,desenhar:We},V=new pe;function Ke(e,n){let r=e.itens.length,i=V.atual,a=e.itens[i];if(a===void 0)return t``;let s=i===r-1,c=e=>V.irPara(e,r,o.trilhas.passo);return t`
    <ol class="trilhas__barras" aria-hidden="true">
      ${e.itens.map((e,n)=>t`<li data-estado=${n<i?`lida`:n===i?`atual`:`depois`}></li>`)}
    </ol>

    <article
      class="trilhas__pagina"
      data-pagina=${String(i)}
      @click=${e=>V.tocar(e,r,o.trilhas.passo)}
    >
      <h2 class="trilhas__pagina-titulo">${a.titulo}</h2>
      ${v(a.texto)} ${y(a.referencia)}
    </article>

    <div class="trilhas__navegacao">
      <kk-button outline ?disabled=${i===0} @click=${()=>c(i-1)}>
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${o.trilhas.anterior}
      </kk-button>
      ${s?t`<kk-button variant="primary" class="trilhas__concluir" @click=${()=>n(1)}>
              ${o.trilhas.concluir}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`:t`<kk-button
              variant="primary"
              class="trilhas__virar"
              @click=${()=>c(i+1)}
            >
              ${o.trilhas.virar}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
    </div>
  `}var qe={reiniciar:()=>V.reiniciar(),desenhar:Ke},H=new he;function Je(e){H.reiniciar(e.itens)}function Ye(e,n){let{mesa:r,escolhido:i,feitos:c,erros:l}=H;return t`
    ${O(o.trilhas.pares.chamada)}
    <p class="trilhas__conta">${o.trilhas.pares.conta(c.size,r.length,l)}</p>

    <div class="trilhas__pares">
      <ul class="trilhas__coluna" aria-label=${o.trilhas.pares.titulos}>
        ${r.map(e=>t`<li>
            <button
              class="trilhas__par"
              data-id=${String(e.id)}
              aria-pressed=${i===e.id?`true`:`false`}
              data-feito=${c.has(e.id)?`sim`:`nao`}
              ?disabled=${c.has(e.id)}
              @click=${()=>H.escolher(e.id)}
            >
              ${e.titulo}
            </button>
          </li>`)}
      </ul>
      <ul class="trilhas__coluna" aria-label=${o.trilhas.pares.pares}>
        ${H.pares.map(e=>t`<li>
            <button
              class="trilhas__par trilhas__par--par"
              data-id=${String(e.id)}
              data-feito=${c.has(e.id)?`sim`:`nao`}
              data-errado=${H.errado===e.id?`sim`:`nao`}
              ?disabled=${c.has(e.id)||i===null}
              @click=${()=>H.parear(e.id)}
            >
              ${e.dados.par}
            </button>
          </li>`)}
      </ul>
    </div>

    ${H.pronta?t`
          <ul class="trilhas__pares-feitos">
            ${r.map(e=>t`<li>
                <strong>${e.titulo}</strong> — ${e.dados.par}
                ${s(e.texto)===``?a:v(e.texto)}
              </li>`)}
          </ul>
          ${C(o.trilhas.concluir,()=>n(ue(l)))}
        `:a}
  `}var Xe={reiniciar:Je,desenhar:Ye},U=new ne;function Ze(e,n){let{aberta:r,lidas:i}=U,s=e.itens.every(e=>i.has(e.id)),c=e.itens.find(e=>e.id===r);return t`
    ${O(o.trilhas.pastas.chamada)}
    <p class="trilhas__conta">${o.trilhas.pastas.conta(i.size,e.itens.length)}</p>

    <ul class="trilhas__pastas">
      ${e.itens.map((e,n)=>t`<li>
          <button
            class="trilhas__pasta"
            aria-expanded=${r===e.id?`true`:`false`}
            data-lida=${i.has(e.id)?`sim`:`nao`}
            @click=${()=>U.abrir(e.id)}
          >
            <kk-icon name=${r===e.id?`folder-open`:`folder`}></kk-icon>
            <span class="trilhas__pasta-numero">${n+1}</span>
            <span class="trilhas__pasta-aba">${e.titulo}</span>
          </button>
        </li>`)}
    </ul>

    ${c===void 0?a:t`<article class="trilhas__folha" aria-live="polite">
            <h2>${c.titulo}</h2>
            ${v(c.texto)} ${y(c.referencia)}
          </article>`}

    ${s?C(o.trilhas.concluir,()=>n(1)):a}
  `}var Qe={reiniciar:()=>U.reiniciar(),desenhar:Ze},$e=``,W=new fe(`trilhas`,()=>$e);function et(e){$e=o.trilhas.nomes[e.trilha],W.reiniciar(e.itens)}function tt(e,n){let{indice:r}=W,i=e.itens[r];if(i===void 0)return t``;let a=e.itens.length,s=r===a-1;return t`
    ${S(r+1,a)}

    <article class="trilhas__meditacao">
      <h2 class="trilhas__meditacao-pergunta">${i.titulo}</h2>
      ${v(i.texto)} ${y(i.referencia)}
    </article>

    ${W.rascunho.campo({item:i,id:`trilhas-reflexao`,rotulo:o.trilhas.reflexao.escreva,placeholder:o.trilhas.reflexao.placeholder})}

    <div class="trilhas__navegacao">
      <kk-button
        outline
        ?disabled=${r===0}
        @click=${()=>W.irPara(r-1)}
      >
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${o.trilhas.anterior}
      </kk-button>
      ${s?C(o.trilhas.concluir,()=>n(1)):C(o.trilhas.proximo,()=>W.irPara(r+1))}
    </div>
  `}var nt={reiniciar:et,desenhar:tt},G=[],K=[],q=0;function rt(e){G=m(e.itens),K=G.map(()=>null),q=0}function it(e){K[q]===null&&(K=K.map((t,n)=>n===q?e:t),r())}function at(e){let n=G.filter((e,t)=>K[t]!==null);return t`
    <div class="trilhas__montes">
      ${[0,1].map(r=>t`
          <section class="trilhas__monte" data-lado=${String(r)}>
            <h3>${e[r]}</h3>
            <ul>
              ${n.filter(e=>e.dados.lado===r).map(e=>t`<li>${e.titulo}</li>`)}
            </ul>
          </section>
        `)}
    </div>
  `}function ot(e,n){let i=G[q];if(i===void 0)return t``;let{lados:c}=e.abertura.dados,l=G.length,u=K[q]??null,d=G.filter((e,t)=>K[t]===e.dados.lado).length;return t`
    ${S(q+1,l)}
    ${O(o.trilhas.triagem.chamada)}

    <div class="trilhas__frase" data-respondida=${u===null?`nao`:`sim`}>
      <span class="trilhas__frase-texto">${i.titulo}</span>
    </div>

    <div class="trilhas__lados">
      ${[0,1].map(e=>t`
          <button
            class="trilhas__lado"
            data-lado=${String(e)}
            data-tom=${u===null?``:e===i.dados.lado?`certa`:e===u?`errada`:`apagada`}
            ?disabled=${u!==null}
            @click=${()=>it(e)}
          >
            ${c[e]}
          </button>
        `)}
    </div>

    ${u===null?a:t`
          ${x(u===i.dados.lado,i.referencia,t`<span class="trilhas__vai">${o.trilhas.triagem.vaiPara(c[i.dados.lado]??``)}</span>`)}
          ${s(i.texto)===``?a:v(i.texto,`trilhas__porque`)}
          ${w(q===l-1,()=>n(f(d,l)),()=>{q+=1,r()})}
        `}

    ${at(c)}
  `}var st={paginas:qe,pastas:Qe,escolha:Fe,pares:Xe,lacunas:Re,linha:Ge,triagem:{reiniciar:rt,desenhar:ot},reflexao:nt,leitura:He,desafio:Me};function ct(e){return st[e.ficha.mecanica]}var J=me({reiniciar:e=>ct(e).reiniciar(e),largar:Ve,temEstrelas:Q,gravar:(e,t)=>ke(e.trilha,e.chave,t),anuncio:()=>o.trilhas.fim.seloAnuncio});function Y(e){let t=e.args[0];return t!==void 0&&c(t)?t:void 0}function lt(e){let t=Y(e),n=e.args[1];if(t!==void 0&&n!==void 0)return j(t).capitulos.find(e=>e.chave===n)}function X(e){return`${h}/${e}`}function Z(e){return`${h}/${e.trilha}/${e.chave}`}function Q(e){return ee.has(e.ficha.mecanica)}function ut(e){let r=j(e),i=r.capitulos.length,s=_(r,M());return t`
    <li>
      <button
        class="trilhas__cartao"
        data-trilha=${e}
        @click=${()=>n(X(e))}
      >
        <span class="trilhas__cartao-nome">${o.trilhas.nomes[e]}</span>
        <span class="trilhas__cartao-resumo">${o.trilhas.subtitulos[e]}</span>
        ${i===0?a:t`<span class="trilhas__cartao-conta">${o.trilhas.trilha.conta(s,i)}</span>`}
      </button>
    </li>
  `}function dt(){return t`
    <p class="trilhas__subtitulo">${o.trilhas.escolher}</p>
    <ul class="trilhas__cartoes">${l.map(ut)}</ul>
  `}function ft(e){let n=g(M(),e.trilha,e.chave);return n===0?t`<span class="trilhas__novo">${o.trilhas.trilha.aFazer}</span>`:Q(e)?E(n):D()}function pt(e){let r=g(M(),e.trilha,e.chave)>0;return t`
    <li>
      <button
        class="trilhas__capitulo"
        data-capitulo=${e.chave}
        data-feito=${r?`sim`:`nao`}
        @click=${()=>n(Z(e))}
      >
        <span class="trilhas__medalha" aria-hidden="true">
          <kk-icon name=${e.ficha.icone}></kk-icon>
          <span class="trilhas__numero">${e.numero}</span>
        </span>
        <span class="trilhas__capitulo-texto">
          <span class="trilhas__capitulo-titulo">${e.abertura.titulo}</span>
          <span class="trilhas__capitulo-resumo">${e.abertura.dados.resumo}</span>
        </span>
        <span class="trilhas__capitulo-estado">${ft(e)}</span>
      </button>
    </li>
  `}function mt(e){return t`
    <section class="trilhas__parte" data-parte=${e.chave}>
      <header class="trilhas__parte-topo">
        <span class="trilhas__parte-numero" aria-hidden="true">${se(e.numero)}</span>
        <h2 class="trilhas__parte-titulo">${e.titulo}</h2>
      </header>
      <blockquote class="trilhas__parte-versiculo">
        ${v(e.texto)}
        ${e.referencia===``?a:t`<footer>${e.referencia}</footer>`}
      </blockquote>
      <ol class="trilhas__capitulos">${e.capitulos.map(pt)}</ol>
    </section>
  `}function ht(e){let r=t`<p class="trilhas__subtitulo">${o.trilhas.subtitulos[e.trilha]}</p>`;if(e.capitulos.length===0)return t`${r}<kk-empty-state>${o.trilhas.vazio}</kk-empty-state>`;let i=M(),a=_(e,i),s=Ce(e,i),c=e.capitulos.length;return t`
    ${r}
    <div class="trilhas__progresso">
      <kk-progress-bar value=${Math.round(a/c*100)}></kk-progress-bar>
      <span>${o.trilhas.trilha.conta(a,c)}</span>
    </div>

    ${s===null?t`<p class="trilhas__completa">${D()}${o.trilhas.trilha.completa}</p>`:t`<kk-button
            variant="primary"
            class="trilhas__continuar"
            @click=${()=>n(Z(s))}
          >
            <kk-icon slot="prefix" name="player-play"></kk-icon>
            ${a===0?o.trilhas.trilha.comecar:o.trilhas.trilha.continuar}
          </kk-button>`}

    ${e.partes.map(mt)}
  `}function $(e){return t`
    <div class="trilhas__cabecalho">
      <kk-icon name=${e.ficha.icone}></kk-icon>
      <span>${o.trilhas.capitulo(e.numero)}</span>
    </div>
  `}function gt(e){let n=g(M(),e.trilha,e.chave);return t`
    ${$(e)}
    <h2 class="trilhas__titulo">${e.abertura.titulo}</h2>
    ${v(e.abertura.texto,`trilhas__abertura`)}
    ${e.abertura.referencia===``?a:t`<p class="trilhas__referencia-bloco">${e.abertura.referencia}</p>`}
    ${Ee(e.abertura.link,e.abertura.obra)}

    <div class="trilhas__seguir">
      <kk-button variant="primary" class="trilhas__comecar" @click=${()=>J.comecar(e)}>
        <kk-icon slot="prefix" name=${n>0?`rotate`:`player-play`}></kk-icon>
        ${n>0?o.trilhas.deNovo:o.trilhas.comecar}
      </kk-button>
    </div>
  `}function _t(e){let n=J.gravacao();if(n.estado===`gravando`)return t`<div class="carregando"><kk-spinner></kk-spinner></div>`;if(n.estado===`falhou`)return t`<kk-alert open variant="danger">${o.trilhas.fim.seloFalhou}</kk-alert>`;let{partida:r}=n,i=r.bateu&&r.anterior>0&&Q(e);return t`
    <div class="trilhas__conquista">
      ${D(`trilhas__selo--acende`)}
      <strong>
        ${r.anterior===0?o.trilhas.fim.seloNovo:o.trilhas.fim.seloJaTinha}
      </strong>
      ${i?t`<span>${o.trilhas.fim.maisEstrelas}</span>`:a}
    </div>
  `}function vt(e){let r=J.ganhas(),i=oe(j(e.trilha),e.chave),s=e.ficha.mecanica===`desafio`&&r===3;return t`
    ${$(e)}
    <h2 class="trilhas__titulo">${e.abertura.titulo}</h2>

    ${_t(e)}
    ${Q(e)?t`<div class="trilhas__fim-estrelas">${E(r)}</div>`:a}
    ${s?t`<p class="trilhas__completa">${o.trilhas.fim.desafioCompleto}</p>`:a}

    ${e.abertura.dados.fecho===``?a:v(e.abertura.dados.fecho,e.ficha.mecanica===`desafio`?`trilhas__fecho trilhas__fecho--final`:`trilhas__fecho`)}

    <div class="jogo__controles">
      ${i===null?a:t`<kk-button variant="primary" @click=${()=>n(Z(i))}>
              ${o.trilhas.fim.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
      <kk-button outline @click=${()=>J.comecar(e)}>
        <kk-icon slot="prefix" name="rotate"></kk-icon>${o.trilhas.deNovo}
      </kk-button>
      <kk-button outline @click=${()=>n(X(e.trilha))}>
        <kk-icon slot="prefix" name="route"></kk-icon>${o.trilhas.fim.trilha}
      </kk-button>
    </div>
  `}function yt(e){return J.atual()===`abertura`?gt(e):J.atual()===`fim`?vt(e):t`
    ${$(e)}
    ${ct(e).desenhar(e,t=>J.terminar(e,t))}
  `}var bt={titulo(e){let t=lt(e);if(t!==void 0)return t.abertura.titulo;let n=Y(e);return n===void 0?void 0:o.trilhas.nomes[n]},voltarPara(e){let t=Y(e);return e.args.length>1&&t!==void 0?X(t):`home`},conteudo(e){let n=Oe.espera();if(n!==null)return n;J.recomecarAoEntrar(e);let r=Y(e);if(r===void 0)return dt();let i=lt(e);return t`<div class="trilhas__raiz" data-trilha=${r}>
      ${i===void 0?ht(j(r)):yt(i)}
    </div>`}};export{bt as telaTrilhas};