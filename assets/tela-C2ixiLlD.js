import{Mr as e,On as t,Ot as n,Pt as r,Rr as i,X as a,Z as o,_r as s,hr as c,wn as l,yn as u}from"./index-j-cRtnq5.js";import{a as d,i as ee,n as te,o as ne,r as re}from"./dominio-BHLs5-Ji.js";import{a as ie,d as ae,h as oe,i as se,r as ce}from"./dados-CRfqKimB.js";import{n as f,t as le}from"./sorteio-Bln1H9Cu.js";import{t as ue}from"./carga-DB7Q1hpK.js";import{a as de,r as fe,t as pe}from"./recordes-Bb4liqYj.js";import{t as me}from"./leitura-BZNrP9uz.js";import{t as he}from"./rascunho-X8xoVXxp.js";var ge=`trilhas`;function _e(e,t){let r=te[e],i=new Map,a=new Map,o=new Map,s=[];for(let r of[...t].sort(n)){if(r.id===void 0||r.trilha!==e)continue;let t=ne({trilha:String(r.trilha??``),capitulo:String(r.capitulo??``),tipo:String(r.tipo??``),titulo:String(r.titulo??``),texto:String(r.texto??``),dados:String(r.dados??``),referencia:String(r.referencia??``)});if(t===null)continue;let n=oe(r);switch(t.tipo){case`parte`:i.has(t.parte)||i.set(t.parte,n);break;case`abertura`:a.has(t.capitulo)||a.set(t.capitulo,{...n,dados:t.dados});break;case`item`:o.set(t.capitulo,[...o.get(t.capitulo)??[],{...n,dados:t.dados}]);break;case`pergunta`:s.push({...n,capitulo:t.capitulo,escolha:t.dados})}}let c=[];r.capitulos.forEach((t,n)=>{let l=a.get(t),u=r.fichas[t],d=o.get(t)??[];u===void 0||l===void 0||d.length<u.minimo||u.mecanica===`desafio`&&s.length<10||i.has(u.parte)&&c.push({trilha:e,chave:t,numero:n+1,ficha:u,abertura:l,itens:d})});let l=[];return r.partes.forEach((e,t)=>{let n=i.get(e),r=c.filter(t=>t.ficha.parte===e);n!==void 0&&r.length!==0&&l.push({chave:e,numero:t+1,titulo:n.titulo,texto:n.texto,referencia:n.referencia,capitulos:r})}),{trilha:e,partes:l,capitulos:c,perguntas:s}}function p(e,t,n){let r=e.find(e=>e.jogo===t&&e.modo===n);return Math.max(0,Math.min(3,Number(r?.melhor_pontos)||0))}function ve(e,t){return e.capitulos.filter(n=>p(t,e.trilha,n.chave)>0).length}function ye(e,t){return e.capitulos.find(n=>p(t,e.trilha,n.chave)===0)??null}function be(e,t){let n=e.capitulos.findIndex(e=>e.chave===t);return n===-1?null:e.capitulos[n+1]??null}function xe(e,t){let n=e.findIndex(e=>e.posicao>t);return n===-1?e.length:n}function Se(e,t=10){let n=new Map;for(let t of f(e))n.set(t.capitulo,[...n.get(t.capitulo)??[],t]);let r=[];for(;r.length<t&&n.size>0;)for(let e of f([...n.keys()])){let i=n.get(e)??[],a=i.shift();if(a!==void 0&&r.push(a),i.length===0&&n.delete(e),r.length===t)break}return r}function Ce(){return u(`trilhas`).todos()}function m(e,t=``){return s`<div class="prosa ${t}">${o(e)}</div>`}function h(e){return e===``?c:s`<p class="trilhas__referencia-bloco">${e}</p>`}function we(e,t,n){return n===null?``:e===t?`certa`:e===n?`errada`:`apagada`}function Te(e,t,n,r){return s`
    <div class="trilhas__alternativas">
      ${e.map(e=>s`
          <button
            class="trilhas__alternativa"
            data-original=${e.original}
            data-tom=${we(e.original,t,n)}
            ?disabled=${n!==null}
            @click=${()=>r(e.original)}
          >
            ${e.texto}
          </button>
        `)}
    </div>
  `}function g(e,n,r){return s`
    <kk-alert open class="trilhas__retorno" variant=${e?`success`:`warning`}>
      ${e?t.trilhas.acertou:t.trilhas.errou}
      ${n===``?c:s`<span class="trilhas__referencia">— ${n}</span>`}
      ${r??c}
    </kk-alert>
  `}function _(e,n,r=t.trilhas.passo){return s`
    <div class="trilhas__passos">
      <span>${r(e,n)}</span>
      <kk-progress-bar value=${Math.round(e/Math.max(1,n)*100)}></kk-progress-bar>
    </div>
  `}function v(e,t,n=!0){return s`
    <div class="trilhas__seguir">
      <kk-button variant=${n?`primary`:`default`} @click=${t}>
        ${e}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
      </kk-button>
    </div>
  `}function y(e,n,r,i=t.trilhas.concluir){return e?v(i,n):v(t.trilhas.proximo,r)}function Ee(e){return s`
    <span class="trilhas__estrelas" role="img" aria-label=${t.trilhas.estrelas(e)}>
      ${[1,2,3].map(t=>s`<kk-icon
            name="star"
            variant=${t<=e?`filled`:`outline`}
            data-acesa=${t<=e?`sim`:`nao`}
          ></kk-icon>`)}
    </span>
  `}function De(e=``){return s`<kk-icon
    class="trilhas__selo ${e}"
    variant="filled"
    name="rosette-discount-check"
    label=${t.trilhas.comSelo}
  ></kk-icon>`}function Oe(e,n){return e===``?c:s`<p class="trilhas__fonte">
    <a href=${e} target="_blank" rel="noopener">
      <kk-icon name="external-link"></kk-icon>${n===``?t.trilhas.lerFonte:n}
    </a>
  </p>`}function b(e){return s`<p class="trilhas__chamada">${e}</p>`}var ke=e=>({trilha:e,partes:[],capitulos:[],perguntas:[]}),Ae={jesus:ke(`jesus`),organizacao:ke(`organizacao`)},x=[],je=new ue(ge,async()=>{let[e,...t]=await Promise.all([Ce(),...ee.map(e=>fe(e))]);Ae={jesus:_e(`jesus`,e),organizacao:_e(`organizacao`,e)},x=t.flat()});function S(e){return Ae[e]}function C(){return x}async function Me(e,t,n){try{let r=await de({jogo:e,modo:t,nivel:1},n);return x=pe(x,r.recorde),r}catch(e){return console.error(`trilhas: o fim do capítulo não foi gravado.`,e),null}}var w=[],Ne=[],T=[],E=0;function Pe(e){w=Se(S(e.trilha).perguntas),Ne=w.map(e=>le(e.escolha.alternativas)),T=w.map(()=>null),E=0}function Fe(n,r){let i=w[E],a=Ne[E];if(i===void 0||a===void 0)return s``;let o=w.length,l=T[E]??null,u=w.filter((e,t)=>T[t]===e.escolha.correta).length;return s`
    ${_(E+1,o,t.trilhas.desafio.pergunta)}
    <h2 class="trilhas__enunciado">${i.titulo}</h2>

    ${Te(a,i.escolha.correta,l,t=>{T[E]===null&&(T=T.map((e,n)=>n===E?t:e),e())})}

    ${l===null?c:s`
          ${g(l===i.escolha.correta,i.referencia)}
          ${y(E===o-1,()=>r(se(u,o)),()=>{E+=1,e()},t.trilhas.desafio.verResultado)}
        `}
  `}var Ie={reiniciar:Pe,desenhar:Fe},D=[],Le=[],O=[],k=0;function Re(e){D=f(e.itens),Le=D.map(e=>le(e.dados.alternativas)),O=D.map(()=>null),k=0}function ze(t,n){let r=D[k],i=Le[k];if(r===void 0||i===void 0)return s``;let a=D.length,o=O[k]??null,u=D.filter((e,t)=>O[t]===e.dados.correta).length;return s`
    ${_(k+1,a)}

    <h2 class="trilhas__enunciado">${r.titulo}</h2>
    ${l(r.texto)===``?c:s`<figure class="trilhas__balao">${m(r.texto)}</figure>`}

    ${Te(i,r.dados.correta,o,t=>{O[k]===null&&(O=O.map((e,n)=>n===k?t:e),e())})}

    ${o===null?c:s`
          ${g(o===r.dados.correta,r.referencia)}
          ${y(k===a-1,()=>n(se(u,a)),()=>{k+=1,e()})}
        `}
  `}var Be={reiniciar:Re,desenhar:ze},A=[],Ve=[],j=[],M=0;function He(e){A=f(e.itens),Ve=A.map(e=>le(e.dados.alternativas)),j=A.map(()=>null),M=0}function Ue(n,r){let i=A[M],a=Ve[M];if(i===void 0||a===void 0)return s``;let o=A.length,u=j[M]??null,d=A.filter((e,t)=>j[t]===e.dados.correta).length,{antes:ee,depois:te}=ce(l(i.texto),i.dados.lacuna);return s`
    ${_(M+1,o)}

    <blockquote class="trilhas__lacunado">
      <p>
        ${ee}<span class="trilhas__lacuna" data-cheia=${u===null?`nao`:`sim`}
          >${u===null?t.trilhas.lacunas.vazio:i.dados.lacuna}</span
        >${te}
      </p>
      <footer>${u===null?``:i.titulo}</footer>
    </blockquote>

    ${Te(a,i.dados.correta,u,t=>{j[M]===null&&(j=j.map((e,n)=>n===M?t:e),e())})}

    ${u===null?c:s`
          ${g(u===i.dados.correta,i.referencia)}
          ${y(M===o-1,()=>r(se(d,o)),()=>{M+=1,e()})}
        `}
  `}var We={reiniciar:He,desenhar:Ue},N=new me;function Ge(){N.fechar()}function Ke(e){return e.itens.map(e=>`<h3>${e.titulo}</h3>${e.texto}`).join(``)}function qe(e){return s`${e.itens.map(e=>s`<section class="trilhas__leitura-bloco">
      <h3>${e.titulo}</h3>
      ${m(e.texto)} ${h(e.referencia)}
    </section>`)}`}function Je(e,n){return s`
    <div class="trilhas__leitura-controles">
      ${N.botaoApresentar()} ${N.botaoFala(()=>Ke(e))}
    </div>

    <div class="trilhas__leitura">${qe(e)}</div>

    ${N.overlay(s`<div class="trilhas__leitura">${qe(e)}</div>`,()=>Ke(e))}

    ${v(t.trilhas.leitura.terminei,()=>{N.fechar(),n(1)})}
  `}function Ye(){N.fechar()}var Xe={reiniciar:Ge,desenhar:Je},P=[],F=[],Ze=0,I=null;function Qe(e){let t=f(e.itens);F=t.slice(0,1),P=t.slice(1),Ze=0,I=null}function $e(t){let n=P[0];if(n===void 0)return;let r=xe(F.map(e=>e.dados),n.dados.posicao),i=t===r;i||(Ze+=1),F=[...F.slice(0,r),n,...F.slice(r)],P=P.slice(1),I={item:n,certo:i},e()}function et(e,n){return n?s`<li class="trilhas__aqui">
    <button data-lugar=${String(e)} @click=${()=>$e(e)}>
      <kk-icon name="arrow-bar-to-down"></kk-icon>${t.trilhas.linha.aqui}
    </button>
  </li>`:c}function tt(e,n){let r=P[0],i=r!==void 0;return s`
    ${i?s`
          ${b(t.trilhas.linha.chamada)}
          <article class="trilhas__marco trilhas__marco--davez" data-id=${String(r.id)}>
            <strong>${r.titulo}</strong>
          </article>
        `:c}

    ${I===null?c:s`<kk-alert open class="trilhas__retorno" variant=${I.certo?`success`:`warning`}>
            ${I.certo?t.trilhas.acertou:t.trilhas.linha.foiPara(I.item.dados.quando)}
          </kk-alert>`}

    <ol class="trilhas__linha">
      ${et(0,i)}
      ${F.map((e,t)=>s`
          <li
            class="trilhas__marco"
            data-id=${String(e.id)}
            data-recente=${I?.item.id===e.id?I.certo?`certo`:`errado`:`nao`}
          >
            <span class="trilhas__marco-quando">${e.dados.quando}</span>
            <strong>${e.titulo}</strong>
            ${i?c:m(e.texto)}
          </li>
          ${et(t+1,i)}
        `)}
    </ol>

    ${i?c:v(t.trilhas.concluir,()=>n(ie(Ze)))}
  `}var nt={reiniciar:Qe,desenhar:tt},L=0;function rt(){L=0}function it(n,r){let i=n.itens.length;L=Math.max(0,Math.min(i-1,r)),a(t.trilhas.passo(L+1,i)),e()}function at(e,n){let r=e.itens.length,i=e.itens[L];if(i===void 0)return s``;let a=L===r-1;return s`
    <ol class="trilhas__barras" aria-hidden="true">
      ${e.itens.map((e,t)=>s`<li data-estado=${t<L?`lida`:t===L?`atual`:`depois`}></li>`)}
    </ol>

    <article
      class="trilhas__pagina"
      data-pagina=${String(L)}
      @click=${t=>{if(t.target.closest(`a`)!==null)return;let n=t.currentTarget.getBoundingClientRect(),r=t.clientX-n.left>n.width/2!=(document.documentElement.dir===`rtl`);r&&a||it(e,L+(r?1:-1))}}
    >
      <h2 class="trilhas__pagina-titulo">${i.titulo}</h2>
      ${m(i.texto)} ${h(i.referencia)}
    </article>

    <div class="trilhas__navegacao">
      <kk-button outline ?disabled=${L===0} @click=${()=>it(e,L-1)}>
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${t.trilhas.anterior}
      </kk-button>
      ${a?s`<kk-button variant="primary" class="trilhas__concluir" @click=${()=>n(1)}>
              ${t.trilhas.concluir}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`:s`<kk-button
              variant="primary"
              class="trilhas__virar"
              @click=${()=>it(e,L+1)}
            >
              ${t.trilhas.virar}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
    </div>
  `}var ot={reiniciar:rt,desenhar:at},st=6,R=[],ct=[],z=null,B=new Set,V=0,H=null;function lt(e){R=f(e.itens).slice(0,st),ct=f(R),z=null,B=new Set,V=0,H=null}function ut(t){B.has(t)||(z=z===t?null:t,H=null,e())}function dt(t){z===null||B.has(t)||(t===z?(B=new Set([...B,t]),H=null):(V+=1,H=t),z=null,e())}function ft(e,n){let r=B.size===R.length;return s`
    ${b(t.trilhas.pares.chamada)}
    <p class="trilhas__conta">${t.trilhas.pares.conta(B.size,R.length,V)}</p>

    <div class="trilhas__pares">
      <ul class="trilhas__coluna" aria-label=${t.trilhas.pares.titulos}>
        ${R.map(e=>s`<li>
            <button
              class="trilhas__par"
              data-id=${String(e.id)}
              aria-pressed=${z===e.id?`true`:`false`}
              data-feito=${B.has(e.id)?`sim`:`nao`}
              ?disabled=${B.has(e.id)}
              @click=${()=>ut(e.id)}
            >
              ${e.titulo}
            </button>
          </li>`)}
      </ul>
      <ul class="trilhas__coluna" aria-label=${t.trilhas.pares.pares}>
        ${ct.map(e=>s`<li>
            <button
              class="trilhas__par trilhas__par--par"
              data-id=${String(e.id)}
              data-feito=${B.has(e.id)?`sim`:`nao`}
              data-errado=${H===e.id?`sim`:`nao`}
              ?disabled=${B.has(e.id)||z===null}
              @click=${()=>dt(e.id)}
            >
              ${e.dados.par}
            </button>
          </li>`)}
      </ul>
    </div>

    ${r?s`
          <ul class="trilhas__pares-feitos">
            ${R.map(e=>s`<li>
                <strong>${e.titulo}</strong> — ${e.dados.par}
                ${l(e.texto)===``?c:m(e.texto)}
              </li>`)}
          </ul>
          ${v(t.trilhas.concluir,()=>n(ie(V)))}
        `:c}
  `}var pt={reiniciar:lt,desenhar:ft},U=null,W=new Set;function mt(){U=null,W=new Set}function ht(t){U=U===t?null:t,W=new Set([...W,t]),e()}function gt(e,n){let r=e.itens.every(e=>W.has(e.id)),i=e.itens.find(e=>e.id===U);return s`
    ${b(t.trilhas.pastas.chamada)}
    <p class="trilhas__conta">${t.trilhas.pastas.conta(W.size,e.itens.length)}</p>

    <ul class="trilhas__pastas">
      ${e.itens.map((e,t)=>s`<li>
          <button
            class="trilhas__pasta"
            aria-expanded=${U===e.id?`true`:`false`}
            data-lida=${W.has(e.id)?`sim`:`nao`}
            @click=${()=>ht(e.id)}
          >
            <kk-icon name=${U===e.id?`folder-open`:`folder`}></kk-icon>
            <span class="trilhas__pasta-numero">${t+1}</span>
            <span class="trilhas__pasta-aba">${e.titulo}</span>
          </button>
        </li>`)}
    </ul>

    ${i===void 0?c:s`<article class="trilhas__folha" aria-live="polite">
            <h2>${i.titulo}</h2>
            ${m(i.texto)} ${h(i.referencia)}
          </article>`}

    ${r?v(t.trilhas.concluir,()=>n(1)):c}
  `}var _t={reiniciar:mt,desenhar:gt},G=0,K=new Map,vt=``;function yt(e){return`trilhas:${e}`}var bt=he({origem:`trilhas`,idDe:e=>e.id,chaveDe:e=>yt(e.id),referenciaDe:e=>e.referencia,tituloDe:e=>`${vt} — ${e.titulo}`,lembrete:()=>K});async function xt(t){let n=new Map;try{n=await r(`trilhas`)}catch(e){console.error(`trilhas: o Caderno não foi lido.`,e)}K=n,St(t,G),e()}function St(e,t){G=t;let n=e.itens[G];bt.abrir(n===void 0?``:K.get(n.id)??``)}function Ct(e){G=0,K=new Map,vt=t.trilhas.nomes[e.trilha],bt.abrir(``),xt(e)}function wt(n,r){let i=n.itens[G];if(i===void 0)return s``;let a=n.itens.length,o=G===a-1;return s`
    ${_(G+1,a)}

    <article class="trilhas__meditacao">
      <h2 class="trilhas__meditacao-pergunta">${i.titulo}</h2>
      ${m(i.texto)} ${h(i.referencia)}
    </article>

    ${bt.campo({item:i,id:`trilhas-reflexao`,rotulo:t.trilhas.reflexao.escreva,placeholder:t.trilhas.reflexao.placeholder})}

    <div class="trilhas__navegacao">
      <kk-button
        outline
        ?disabled=${G===0}
        @click=${()=>{St(n,G-1),e()}}
      >
        <kk-icon slot="prefix" name="arrow-left"></kk-icon>${t.trilhas.anterior}
      </kk-button>
      ${o?v(t.trilhas.concluir,()=>r(1)):v(t.trilhas.proximo,()=>{St(n,G+1),e()})}
    </div>
  `}var Tt={reiniciar:Ct,desenhar:wt},q=[],J=[],Y=0;function Et(e){q=f(e.itens),J=q.map(()=>null),Y=0}function Dt(t){J[Y]===null&&(J=J.map((e,n)=>n===Y?t:e),e())}function Ot(e){let t=q.filter((e,t)=>J[t]!==null);return s`
    <div class="trilhas__montes">
      ${[0,1].map(n=>s`
          <section class="trilhas__monte" data-lado=${String(n)}>
            <h3>${e[n]}</h3>
            <ul>
              ${t.filter(e=>e.dados.lado===n).map(e=>s`<li>${e.titulo}</li>`)}
            </ul>
          </section>
        `)}
    </div>
  `}function kt(n,r){let i=q[Y];if(i===void 0)return s``;let{lados:a}=n.abertura.dados,o=q.length,u=J[Y]??null,d=q.filter((e,t)=>J[t]===e.dados.lado).length;return s`
    ${_(Y+1,o)}
    ${b(t.trilhas.triagem.chamada)}

    <div class="trilhas__frase" data-respondida=${u===null?`nao`:`sim`}>
      <span class="trilhas__frase-texto">${i.titulo}</span>
    </div>

    <div class="trilhas__lados">
      ${[0,1].map(e=>s`
          <button
            class="trilhas__lado"
            data-lado=${String(e)}
            data-tom=${u===null?``:e===i.dados.lado?`certa`:e===u?`errada`:`apagada`}
            ?disabled=${u!==null}
            @click=${()=>Dt(e)}
          >
            ${a[e]}
          </button>
        `)}
    </div>

    ${u===null?c:s`
          ${g(u===i.dados.lado,i.referencia,s`<span class="trilhas__vai">${t.trilhas.triagem.vaiPara(a[i.dados.lado]??``)}</span>`)}
          ${l(i.texto)===``?c:m(i.texto,`trilhas__porque`)}
          ${y(Y===o-1,()=>r(se(d,o)),()=>{Y+=1,e()})}
        `}

    ${Ot(a)}
  `}var At={paginas:ot,pastas:_t,escolha:Be,pares:pt,lacunas:We,linha:nt,triagem:{reiniciar:Et,desenhar:kt},reflexao:Tt,leitura:Xe,desafio:Ie};function jt(e){return At[e.ficha.mecanica]}var X=`abertura`,Z=1,Q={estado:`gravando`},Mt=null;function $(e){let t=e.args[0];return t!==void 0&&d(t)?t:void 0}function Nt(e){let t=$(e),n=e.args[1];if(t!==void 0&&n!==void 0)return S(t).capitulos.find(e=>e.chave===n)}function Pt(e){return`${ge}/${e}`}function Ft(e){return`${ge}/${e.trilha}/${e.chave}`}function It(e){let t=e.args.join(`/`);t!==Mt&&(Mt=t,Ye(),X=`abertura`)}function Lt(t){jt(t).reiniciar(t),X=`atividade`,e(),window.scrollTo({top:0})}function Rt(n,r){Z=zt(n)?r:1,X=`fim`,Q={estado:`gravando`},e(),window.scrollTo({top:0}),(async()=>{let r=await Me(n.trilha,n.chave,Z);Q=r===null?{estado:`falhou`}:{estado:`pronta`,partida:r},a(t.trilhas.fim.seloAnuncio),e()})()}function zt(e){return re.has(e.ficha.mecanica)}function Bt(e){let n=S(e),r=n.capitulos.length,a=ve(n,C());return s`
    <li>
      <button
        class="trilhas__cartao"
        data-trilha=${e}
        @click=${()=>i(Pt(e))}
      >
        <span class="trilhas__cartao-nome">${t.trilhas.nomes[e]}</span>
        <span class="trilhas__cartao-resumo">${t.trilhas.subtitulos[e]}</span>
        ${r===0?c:s`<span class="trilhas__cartao-conta">${t.trilhas.trilha.conta(a,r)}</span>`}
      </button>
    </li>
  `}function Vt(){return s`
    <p class="trilhas__subtitulo">${t.trilhas.escolher}</p>
    <ul class="trilhas__cartoes">${ee.map(Bt)}</ul>
  `}function Ht(e){let n=p(C(),e.trilha,e.chave);return n===0?s`<span class="trilhas__novo">${t.trilhas.trilha.aFazer}</span>`:zt(e)?Ee(n):De()}function Ut(e){let t=p(C(),e.trilha,e.chave)>0;return s`
    <li>
      <button
        class="trilhas__capitulo"
        data-capitulo=${e.chave}
        data-feito=${t?`sim`:`nao`}
        @click=${()=>i(Ft(e))}
      >
        <span class="trilhas__medalha" aria-hidden="true">
          <kk-icon name=${e.ficha.icone}></kk-icon>
          <span class="trilhas__numero">${e.numero}</span>
        </span>
        <span class="trilhas__capitulo-texto">
          <span class="trilhas__capitulo-titulo">${e.abertura.titulo}</span>
          <span class="trilhas__capitulo-resumo">${e.abertura.dados.resumo}</span>
        </span>
        <span class="trilhas__capitulo-estado">${Ht(e)}</span>
      </button>
    </li>
  `}function Wt(e){return s`
    <section class="trilhas__parte" data-parte=${e.chave}>
      <header class="trilhas__parte-topo">
        <span class="trilhas__parte-numero" aria-hidden="true">${ae(e.numero)}</span>
        <h2 class="trilhas__parte-titulo">${e.titulo}</h2>
      </header>
      <blockquote class="trilhas__parte-versiculo">
        ${m(e.texto)}
        ${e.referencia===``?c:s`<footer>${e.referencia}</footer>`}
      </blockquote>
      <ol class="trilhas__capitulos">${e.capitulos.map(Ut)}</ol>
    </section>
  `}function Gt(e){let n=s`<p class="trilhas__subtitulo">${t.trilhas.subtitulos[e.trilha]}</p>`;if(e.capitulos.length===0)return s`${n}<p class="vazio">${t.trilhas.vazio}</p>`;let r=C(),a=ve(e,r),o=ye(e,r),c=e.capitulos.length;return s`
    ${n}
    <div class="trilhas__progresso">
      <kk-progress-bar value=${Math.round(a/c*100)}></kk-progress-bar>
      <span>${t.trilhas.trilha.conta(a,c)}</span>
    </div>

    ${o===null?s`<p class="trilhas__completa">${De()}${t.trilhas.trilha.completa}</p>`:s`<kk-button
            variant="primary"
            class="trilhas__continuar"
            @click=${()=>i(Ft(o))}
          >
            <kk-icon slot="prefix" name="player-play"></kk-icon>
            ${a===0?t.trilhas.trilha.comecar:t.trilhas.trilha.continuar}
          </kk-button>`}

    ${e.partes.map(Wt)}
  `}function Kt(e){return s`
    <div class="trilhas__cabecalho">
      <kk-icon name=${e.ficha.icone}></kk-icon>
      <span>${t.trilhas.capitulo(e.numero)}</span>
    </div>
  `}function qt(e){let n=p(C(),e.trilha,e.chave);return s`
    ${Kt(e)}
    <h2 class="trilhas__titulo">${e.abertura.titulo}</h2>
    ${m(e.abertura.texto,`trilhas__abertura`)}
    ${e.abertura.referencia===``?c:s`<p class="trilhas__referencia-bloco">${e.abertura.referencia}</p>`}
    ${Oe(e.abertura.link,e.abertura.obra)}

    <div class="trilhas__seguir">
      <kk-button variant="primary" class="trilhas__comecar" @click=${()=>Lt(e)}>
        <kk-icon slot="prefix" name=${n>0?`rotate`:`player-play`}></kk-icon>
        ${n>0?t.trilhas.deNovo:t.trilhas.comecar}
      </kk-button>
    </div>
  `}function Jt(e){if(Q.estado===`gravando`)return s`<div class="carregando"><kk-spinner></kk-spinner></div>`;if(Q.estado===`falhou`)return s`<kk-alert open variant="danger">${t.trilhas.fim.seloFalhou}</kk-alert>`;let{partida:n}=Q,r=n.bateu&&n.anterior>0&&zt(e);return s`
    <div class="trilhas__conquista">
      ${De(`trilhas__selo--acende`)}
      <strong>
        ${n.anterior===0?t.trilhas.fim.seloNovo:t.trilhas.fim.seloJaTinha}
      </strong>
      ${r?s`<span>${t.trilhas.fim.maisEstrelas}</span>`:c}
    </div>
  `}function Yt(e){let n=be(S(e.trilha),e.chave),r=e.ficha.mecanica===`desafio`&&Z===3;return s`
    ${Kt(e)}
    <h2 class="trilhas__titulo">${e.abertura.titulo}</h2>

    ${Jt(e)}
    ${zt(e)?s`<div class="trilhas__fim-estrelas">${Ee(Z)}</div>`:c}
    ${r?s`<p class="trilhas__completa">${t.trilhas.fim.desafioCompleto}</p>`:c}

    ${e.abertura.dados.fecho===``?c:m(e.abertura.dados.fecho,e.ficha.mecanica===`desafio`?`trilhas__fecho trilhas__fecho--final`:`trilhas__fecho`)}

    <div class="jogo__controles">
      ${n===null?c:s`<kk-button variant="primary" @click=${()=>i(Ft(n))}>
              ${t.trilhas.fim.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
            </kk-button>`}
      <kk-button outline @click=${()=>Lt(e)}>
        <kk-icon slot="prefix" name="rotate"></kk-icon>${t.trilhas.deNovo}
      </kk-button>
      <kk-button outline @click=${()=>i(Pt(e.trilha))}>
        <kk-icon slot="prefix" name="route"></kk-icon>${t.trilhas.fim.trilha}
      </kk-button>
    </div>
  `}function Xt(e){return X===`abertura`?qt(e):X===`fim`?Yt(e):s`
    ${Kt(e)}
    ${jt(e).desenhar(e,t=>Rt(e,t))}
  `}var Zt={titulo(e){let n=Nt(e);if(n!==void 0)return n.abertura.titulo;let r=$(e);return r===void 0?void 0:t.trilhas.nomes[r]},voltarPara(e){let t=$(e);return e.args.length>1&&t!==void 0?Pt(t):`home`},conteudo(e){let t=je.espera();if(t!==null)return t;It(e);let n=$(e);if(n===void 0)return Vt();let r=Nt(e);return s`<div class="trilhas__raiz" data-trilha=${n}>
      ${r===void 0?Gt(S(n)):Xt(r)}
    </div>`}};export{Zt as telaTrilhas};