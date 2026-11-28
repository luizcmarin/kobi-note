import{Mn as e,Mr as t,On as n,Rr as r,Sn as i,Vn as a,Yn as o,_r as s,hr as c,qn as l,yn as u,yr as d}from"./index-j-cRtnq5.js";import{t as f}from"./carga-DB7Q1hpK.js";import{t as p}from"./compartilhar-DY4RdbEx.js";var m=[{chave:`auge_publicadores`,noMundo:!0,noPais:!0},{chave:`media_publicadores`,noMundo:!0,noPais:!0},{chave:`batizados`,noMundo:!0,noPais:!0},{chave:`media_pioneiros`,noMundo:!0,noPais:!0},{chave:`media_pioneiros_auxiliares`,noMundo:!0,noPais:!1},{chave:`media_estudos`,noMundo:!0,noPais:!0},{chave:`congregacoes`,noMundo:!0,noPais:!0},{chave:`assistencia_celebracao`,noMundo:!0,noPais:!0},{chave:`participantes_celebracao`,noMundo:!0,noPais:!1},{chave:`horas`,noMundo:!0,noPais:!1},{chave:`aumento_percentual`,noMundo:!0,noPais:!0,decimal:!0},{chave:`populacao`,noMundo:!1,noPais:!0},{chave:`proporcao`,noMundo:!1,noPais:!0,menorEMais:!0},{chave:`paises`,noMundo:!0,noPais:!1},{chave:`sedes`,noMundo:!0,noPais:!1}];function h(e){return m.find(t=>t.chave===e)??{chave:e,noMundo:!0,noPais:!0}}function ee(t,n){let r=[...t].sort((e,t)=>e.ano-t.ano),i=new Map,a=new Map;for(let e of[...n].sort((e,t)=>e.ano-t.ano)){if(Number(e.agrupado)===1){a.set(e.ano,e);continue}let t=i.get(e.pais);t===void 0?i.set(e.pais,[e]):t.push(e)}return{anos:r,porPais:i,nomes:[...i.keys()].sort((t,n)=>e(`pt-BR`,t,n)),outros:a}}async function te(){let[e,t]=await Promise.all([u(`relatorio_mundial`).todos(),u(`relatorio_mundial_paises`).todos()]);return ee(e,t)}function g(e){return e.anos.map(e=>e.ano)}function _(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function v(e,t,n){let r=e.anos.find(e=>e.ano===t);return r===void 0?null:_(r[n])}function y(e,t,n,r){let i=e.porPais.get(t)?.find(e=>e.ano===n);return i===void 0?null:_(i[r])}function b(e,t){return g(e).map(n=>v(e,n,t))}function x(e,t,n){return g(e).map(r=>y(e,t,r,n))}function S(e,t){return e===null||t===null?null:{diferenca:t-e,percentual:e===0?null:(t-e)/e*100}}function ne(e){let t=e.find(e=>e!==null&&e!==0)??null;return e.map(e=>e===null||t===null?null:e/t*100)}function re(t,n,r,i,a){let o=h(r).menorEMais===!0,s=[];for(let e of t.nomes){let o=y(t,e,n,r);if(o===null)continue;if(i!==`crescimento`){s.push({pais:e,valor:o});continue}let c=a===void 0?null:y(t,e,a,r),l=S(c,o);c===null||c<=0||l===null||l.percentual===null||s.push({pais:e,valor:o,base:c,variacao:l})}let c=i===`menores`===o?-1:1;return s.sort((t,n)=>{if(i===`crescimento`){let r=(n.variacao?.percentual??0)-(t.variacao?.percentual??0);return r===0?n.valor-t.valor||e(`pt-BR`,t.pais,n.pais):r}return c*(t.valor-n.valor)||e(`pt-BR`,t.pais,n.pais)})}function C(e,t){return e.filter(e=>i(t,e))}function ie(e,t){let n=Math.abs(e);return n>=1e9?`${a(e/1e9,0,2)} ${t.bilhoes}`:n>=1e6?`${a(e/1e6,0,2)} ${t.milhoes}`:n>=1e4?`${a(e/1e3,0,n>=1e5?0:1)} ${t.mil}`:l(Math.round(e))}function w(e,t){return h(t).decimal===!0?a(e,0,1):l(e)}function T(e){let t=o(e);return e>0?`+${t}`:t}function E(e){let t=l(e);return e>0?`+${t}`:t}function ae(e){return e%4==0&&e%100!=0||e%400==0?366:365}function oe(e,t,n){let r=e[0]??t,i=n(t,`auge_publicadores`),a=n(t,`media_publicadores`),o=n(t,`batizados`),s=n(t,`assistencia_celebracao`),c=n(t,`media_pioneiros`),l=n(t,`media_estudos`),u=r===t?null:n(r,`auge_publicadores`),d=e.filter(e=>e<=t).map(e=>n(e,`batizados`)),f=d.length>1&&d.every(e=>e!==null)?d.reduce((e,t)=>e+(t??0),0):null,p=(e,t)=>e===null||t===null||t===0?null:e/t;return{ano:t,primeiroAno:r,auge:i,batizados:o,batizadosPorDia:o===null?null:o/ae(t),batizadosNoPeriodo:f,celebracao:s,celebracaoPorPublicador:p(s,i),pioneiros:c,pioneirosPorCento:(()=>{let e=p(c,a);return e===null?null:e*100})(),estudos:l,estudosPorPublicador:p(l,a),augeNoPrimeiroAno:u,crescimento:S(u,i)}}var se=640,D=240,O=56,ce=22,k=214;function le(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1?1:n<=2?2:n<=5?5:10)*t}function A(e,t){if(e.length===0)return{minimo:0,maximo:1,marcas:[0,1]};let n=t?Math.min(0,...e):Math.min(...e),r=Math.max(...e);n===r&&(r=n+(Math.abs(n)||1),t||(n-=Math.abs(n)*.1||1));let i=le((r-n)/4),a=Math.floor(n/i)*i,o=Math.ceil(r/i)*i,s=[];for(let e=a;e<=o+i/2;e+=i)s.push(e);return{minimo:a,maximo:o,marcas:s}}function j(e,t,n){return k-(e-t)/(n-t||1)*192}function M(e,t,n,r){return e.map(e=>{let i=j(e,t,n);return d`
      <line class="grafico-mundial__grade" x1=${O} y1=${i} x2=${628} y2=${i} />
      <text class="grafico-mundial__marca" x=${50} y=${i} dy="0.32em" text-anchor="end">
        ${r(e)}
      </text>
    `})}function ue(e,t,n){let r=Math.min(4,t/2,Math.max(0,k-n));return`M${e},${k} V${n+r} Q${e},${n} ${e+r},${n} H${e+t-r} Q${e+t},${n} ${e+t},${n+r} V${k} Z`}function N(e){let{minimo:t,maximo:n,marcas:r}=A(e.valores.filter(e=>e!==null),!0),i=572/Math.max(1,e.anos.length),a=Math.min(i*.6,40);return s`
    <svg
      class="grafico-mundial"
      viewBox=${`0 0 ${se} ${D}`}
      role="img"
      aria-label=${e.descricao}
    >
      ${M(r,t,n,e.curto)}
      ${e.anos.map((r,o)=>{let s=e.valores[o]??null,l=O+i*o+i/2,u=o===e.destaque,f=s===null?k:j(s,t,n);return d`
          <g
            class="grafico-mundial__coluna"
            ?data-aceso=${u}
            @click=${()=>e.aoEscolher?.(o)}
          >
            <title>${r}: ${s===null?e.semNumero:e.inteiro(s)}</title>
            <rect class="grafico-mundial__alvo" x=${l-i/2} y=${ce} width=${i} height=${192} />
            ${s===null?d`<text class="grafico-mundial__marca" x=${l} y=${208} text-anchor="middle">${e.semNumero}</text>`:d`<path class="grafico-mundial__barra" d=${ue(l-a/2,a,f)} />`}
            ${u&&s!==null?d`<text class="grafico-mundial__valor" x=${l} y=${f-6} text-anchor="middle">${e.curto(s)}</text>`:c}
            <text class="grafico-mundial__ano" x=${l} y=${232} text-anchor="middle">${r}</text>
          </g>
        `})}
    </svg>
  `}function de(e){let t=[],n=[];for(let r of e)r===null?(n.length>1&&t.push(n.join(` `)),n=[]):n.push(`${n.length===0?`M`:`L`}${r.x},${r.y}`);return n.length>1&&t.push(n.join(` `)),t}function fe(e){let{minimo:t,maximo:n,marcas:r}=A(e.series.flatMap(e=>e.valores.filter(e=>e!==null)),!1),i=572/Math.max(1,e.anos.length-1),a=t=>e.anos.length===1?342:O+i*t;return s`
    <div class="grafico-mundial__legenda">
      ${e.series.map(e=>s`
          <span class="grafico-mundial__chave">
            <span class="grafico-mundial__cor" data-cor=${e.cor}></span>${e.rotulo}
          </span>
        `)}
    </div>
    <svg
      class="grafico-mundial"
      viewBox=${`0 0 ${se} ${D}`}
      role="img"
      aria-label=${e.descricao}
    >
      ${M(r,t,n,e.curto)}
      ${e.anos.map((e,t)=>d`<text class="grafico-mundial__ano" x=${a(t)} y=${232} text-anchor="middle">${e}</text>`)}
      ${e.series.map(r=>{let i=r.valores.map((e,r)=>e===null?null:{x:a(r),y:j(e,t,n)});return d`
          <g class="grafico-mundial__serie" data-cor=${r.cor}>
            ${de(i).map(e=>d`<path class="grafico-mundial__linha" d=${e} />`)}
            ${i.map((t,n)=>{let i=r.valores[n];return t===null||i==null?c:d`
                <circle class="grafico-mundial__ponto" cx=${t.x} cy=${t.y} r="4">
                  <title>${r.rotulo} · ${e.anos[n]}: ${e.inteiro(i)}</title>
                </circle>
              `})}
          </g>
        `})}
    </svg>
  `}var pe=20,P=``,F=5,I=null,L={ano:0,chave:`auge_publicadores`},R={ano:0,chave:`auge_publicadores`,ordem:`maiores`,desde:0,busca:``,todos:!1},z={ano:0,chave:`auge_publicadores`},B={escolhidos:[],chave:`auge_publicadores`,crescimento:!1,busca:``},me=new f(`mundial`,async()=>{I=await te();let e=g(I),t=e[e.length-1]??0;L.ano=t,R.ano=t,R.desde=e[0]??t});function V(e){return ie(e,n.mundial.unidades)}function H(e){return n.mundial.indicadores[e]}function U(e){let t=(t,i)=>s`
    <button
      class="chip"
      ?data-ativo=${e===t}
      aria-pressed=${e===t}
      @click=${()=>r(i)}
    >
      ${n.mundial.vistas[t]}
    </button>
  `;return s`
    <div class="chips" role="group" aria-label=${n.mundial.vista}>
      ${t(`mundo`,`mundial`)} ${t(`paises`,`mundial/paises`)}
      ${t(`comparar`,`mundial/comparar`)}
    </div>
  `}function W(e,r,i,a=n.mundial.anoDeServico){return s`
    <div class="mundial__anos" role="group" aria-label=${a}>
      ${e.map(e=>s`
          <button
            class="chip"
            ?data-ativo=${e===r}
            aria-pressed=${e===r}
            title=${n.mundial.periodoDoAno(e)}
            @click=${()=>{i(e),t()}}
          >
            ${e}
          </button>
        `)}
    </div>
  `}function G(e,r,i){return s`
    <kk-select
      class="mundial__indicador"
      label=${n.mundial.indicador}
      .value=${r}
      @kk-change=${e=>{i(e.target.value),t()}}
    >
      ${e.map(e=>s`<kk-option value=${e}>${H(e)}</kk-option>`)}
    </kk-select>
  `}function K(e,t,r,i,a){let o=e===`aumento_percentual`?null:S(r,t),l=h(e).menorEMais===!0,u=o===null||o.diferenca===0?`igual`:o.diferenca>0===l?`pior`:`melhor`;return s`
    <button class="mundial__cartao" ?data-aceso=${i} aria-pressed=${i} @click=${a}>
      <span class="mundial__rotulo">${H(e)}</span>
      <strong class="mundial__valor">
        ${e===`aumento_percentual`?T(t):w(t,e)}
      </strong>
      ${o===null?c:s`
            <span class="mundial__variacao" data-direcao=${u}>
              <kk-icon
                name=${o.diferenca>0?`arrow-up-right`:o.diferenca<0?`arrow-down-right`:`minus`}
              ></kk-icon>
              ${n.mundial.sobreOAnterior(o.percentual===null?E(o.diferenca):T(o.percentual))}
            </span>
          `}
    </button>
  `}function q(e){return e.length===0?c:s`
    <section class="mundial__frases">
      <h2 class="secao">${n.mundial.frasesTitulo}</h2>
      <p class="mundial__ajuda">${n.mundial.frasesAjuda}</p>
      <ul>
        ${e.map(e=>s`
            <li>
              <span>${e}</span>
              <kk-icon-button
                name="share"
                label=${n.mundial.levar}
                @click=${()=>void p(``,e)}
              ></kk-icon-button>
            </li>
          `)}
      </ul>
    </section>
  `}function J(e){return e===void 0||e===``?c:s`
    <p class="mundial__fonte">
      <a href=${e} target="_blank" rel="noopener">
        <kk-icon name="external-link"></kk-icon>${n.mundial.fonte}
      </a>
    </p>
  `}function Y(e,t,r,i){let o=oe(g(e),t,r),s=e=>l(Math.round(e)),c=(e,t)=>a(e,0,t),u=e=>i===P?e:`${i} — ${e}`,d=[];if(o.batizados!==null&&o.batizadosPorDia!==null&&d.push(u(o.batizadosPorDia>=1?n.mundial.frases.batizados(t,o.batizados,s(o.batizados),c(o.batizadosPorDia,0)):n.mundial.frases.batizadosNoAno(t,o.batizados,s(o.batizados)))),o.batizadosNoPeriodo!==null&&d.push(u(n.mundial.frases.periodo(o.primeiroAno,t,o.batizadosNoPeriodo,s(o.batizadosNoPeriodo)))),o.crescimento!==null&&o.augeNoPrimeiroAno!==null&&o.auge!==null&&d.push(u(n.mundial.frases.crescimento(o.primeiroAno,t,s(o.augeNoPrimeiroAno),s(o.auge),E(o.crescimento.diferenca),o.crescimento.percentual===null?``:T(o.crescimento.percentual)))),o.celebracao!==null&&o.celebracaoPorPublicador!==null&&d.push(u(n.mundial.frases.celebracao(t,o.celebracao,s(o.celebracao),c(o.celebracaoPorPublicador,1)))),o.pioneiros!==null&&o.pioneirosPorCento!==null&&d.push(u(n.mundial.frases.pioneiros(t,o.pioneiros,s(o.pioneiros),c(o.pioneirosPorCento,0)))),o.estudos!==null&&o.estudosPorPublicador!==null&&d.push(u(n.mundial.frases.estudos(t,o.estudos,s(o.estudos),c(o.estudosPorPublicador,2)))),i!==P){let a=r(t,`auge_publicadores`),o=v(e,t,`auge_publicadores`);a!==null&&o!==null&&o>0&&d.push(n.mundial.frases.participacao(i,t,c(a/o*100,2)));let l=r(t,`proporcao`);l!==null&&d.push(n.mundial.frases.proporcao(i,t,s(l)))}return d}function he(e){let r=g(e),i=r.indexOf(L.ano),a=r[i-1],o=m.filter(t=>t.noMundo&&v(e,L.ano,t.chave)!==null).map(e=>e.chave);return o.includes(L.chave)||(L.chave=o[0]??`auge_publicadores`),s`
    ${U(`mundo`)}
    ${W(r,L.ano,e=>{L.ano=e})}
    <p class="mundial__ajuda">${n.mundial.periodoDoAno(L.ano)}</p>

    <div class="mundial__cartoes">
      ${o.map(n=>K(n,v(e,L.ano,n)??0,a===void 0?null:v(e,a,n),n===L.chave,()=>{L.chave=n,t()}))}
    </div>

    <figure class="mundial__figura">
      <figcaption>${H(L.chave)}</figcaption>
      ${N({descricao:n.mundial.descricaoColunas(H(L.chave),r[0]??0,r[r.length-1]??0),anos:r,valores:b(e,L.chave),destaque:i,curto:V,inteiro:e=>w(e,L.chave),semNumero:n.mundial.semNumero,aoEscolher:e=>{L.ano=r[e]??L.ano,t()}})}
    </figure>

    ${q(Y(e,L.ano,(t,n)=>v(e,t,n),P))}
    ${J(e.anos.find(e=>e.ano===L.ano)?.link_fonte)}
  `}var X=m.filter(e=>e.noPais).map(e=>e.chave);function ge(e,t,i){let a=e.variacao,o=a===void 0?e.valor:Math.abs(a.percentual??0),c=i>0?Math.max(2,o/i*100):0;return s`
    <li>
      <button
        class="mundial__posto"
        @click=${()=>r(`mundial/pais/${encodeURIComponent(e.pais)}`)}
      >
        <span class="mundial__numero">${t}</span>
        <span class="mundial__nome">${e.pais}</span>
        <span class="mundial__quanto">
          ${a===void 0?w(e.valor,R.chave):n.mundial.cresceu(T(a.percentual??0),w(e.base??0,R.chave),w(e.valor,R.chave))}
        </span>
        <span class="mundial__trilho" aria-hidden="true">
          <span
            class="mundial__barra"
            ?data-negativa=${(a?.diferenca??0)<0}
            style=${`inline-size: ${c}%`}
          ></span>
        </span>
      </button>
    </li>
  `}function _e(e){let r=g(e),i=r.filter(e=>e<R.ano);R.ordem===`crescimento`&&!i.includes(R.desde)&&(R.desde=i[0]??R.ano);let a=re(e,R.ano,R.chave,R.ordem,R.ordem===`crescimento`?R.desde:void 0),o=new Map(a.map((e,t)=>[e.pais,t+1])),l=new Set(C(e.nomes,R.busca)),u=a.filter(e=>l.has(e.pais)),d=R.todos||R.busca.trim()!==``?u:u.slice(0,pe),f=Math.max(0,...a.map(e=>e.variacao===void 0?e.valor:Math.abs(e.variacao.percentual??0))),p=e.outros.get(R.ano);return s`
    ${U(`paises`)}
    ${W(r,R.ano,e=>{R.ano=e})}

    <div class="mundial__controles">
      ${G(X,R.chave,e=>{R.chave=e})}
      <div class="mundial__ordem" role="group" aria-label=${n.mundial.ordenar}>
        ${[`maiores`,`menores`,`crescimento`].map(e=>s`
            <button
              class="chip"
              ?data-ativo=${R.ordem===e}
              aria-pressed=${R.ordem===e}
              ?disabled=${e===`crescimento`&&i.length===0}
              @click=${()=>{R.ordem=e,t()}}
            >
              ${n.mundial.ordens[e]}
            </button>
          `)}
      </div>
      ${R.ordem===`crescimento`&&i.length>0?W(i,R.desde,e=>{R.desde=e},n.mundial.desde):c}
      <kk-input
        type="search"
        clearable
        placeholder=${n.mundial.buscarPais}
        .value=${R.busca}
        @kk-input=${e=>{R.busca=e.target.value,t()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${R.ordem===`crescimento`?s`<p class="mundial__ajuda">${n.mundial.ajudaCrescimento(R.desde,R.ano)}</p>`:c}

    ${d.length===0?s`<p class="vazio">${n.mundial.nenhumPais}</p>`:s`
          <ol class="mundial__classificacao">
            ${d.map(e=>ge(e,o.get(e.pais)??0,f))}
          </ol>
        `}

    ${d.length<u.length?s`
          <kk-button
            class="mundial__todos"
            @click=${()=>{R.todos=!0,t()}}
          >
            ${n.mundial.mostrarTodos(u.length)}
          </kk-button>
        `:c}

    ${p===void 0?c:s`<p class="mundial__ajuda">${n.mundial.foraDaLista(p.nome_no_relatorio)}</p>`}
    ${J(e.anos.find(e=>e.ano===R.ano)?.link_paises)}
  `}var Z=[`auge_publicadores`,`batizados`,`media_pioneiros`,`congregacoes`,`media_estudos`,`assistencia_celebracao`];function ve(e,i){let a=e.porPais.get(i);if(a===void 0)return s`${U(`paises`)}<p class="vazio">${n.mundial.paisNaoEncontrado}</p>`;let o=g(e),l=a.map(e=>e.ano);l.includes(z.ano)||(z.ano=l[l.length-1]??0);let u=o[o.indexOf(z.ano)-1],d=X.filter(t=>y(e,i,z.ano,t)!==null);d.includes(z.chave)||(z.chave=d[0]??`auge_publicadores`);let f=a.find(e=>e.ano===z.ano)?.nome_no_relatorio;return s`
    ${U(`paises`)}
    ${W(l,z.ano,e=>{z.ano=e})}
    ${f!==void 0&&f!==``&&f!==i?s`<p class="mundial__ajuda">${n.mundial.escritoNoAno(z.ano,f)}</p>`:c}

    <div class="mundial__cartoes">
      ${d.map(n=>K(n,y(e,i,z.ano,n)??0,u===void 0?null:y(e,i,u,n),n===z.chave,()=>{z.chave=n,t()}))}
    </div>

    <figure class="mundial__figura">
      <figcaption>${H(z.chave)}</figcaption>
      ${N({descricao:n.mundial.descricaoColunas(`${H(z.chave)} — ${i}`,o[0]??0,o[o.length-1]??0),anos:o,valores:x(e,i,z.chave),destaque:o.indexOf(z.ano),curto:V,inteiro:e=>w(e,z.chave),semNumero:n.mundial.semNumero,aoEscolher:e=>{let n=o[e];n!==void 0&&l.includes(n)&&(z.ano=n),t()}})}
    </figure>

    <h2 class="secao">${n.mundial.anoAAno}</h2>
    <div class="mundial__tabela">
      <table>
        <thead>
          <tr>
            <th scope="col">${n.mundial.ano}</th>
            ${Z.map(e=>s`<th scope="col">${H(e)}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${o.map(t=>s`
              <tr ?data-aceso=${t===z.ano}>
                <th scope="row">${t}</th>
                ${Z.map(r=>{let a=y(e,i,t,r);return s`<td>${a===null?n.mundial.semNumero:w(a,r)}</td>`})}
              </tr>
            `)}
        </tbody>
      </table>
    </div>

    ${q(Y(e,z.ano,(t,n)=>y(e,i,t,n),i))}

    <div class="mundial__acoes">
      <kk-button
        @click=${()=>{Q(i),r(`mundial/comparar`)}}
      >
        <kk-icon slot="prefix" name="chart-line"></kk-icon>${n.mundial.comparar.botao}
      </kk-button>
    </div>
    ${J(e.anos.find(e=>e.ano===z.ano)?.link_paises)}
  `}function Q(e){if(B.escolhidos.some(t=>t.nome===e)||B.escolhidos.length>=F)return;let t=new Set(B.escolhidos.map(e=>e.cor)),n=[1,2,3,4,5].find(e=>!t.has(e))??1;B.escolhidos=[...B.escolhidos,{nome:e,cor:n}]}function $(e){return e===P?n.mundial.comparar.mundo:e}function ye(e){let r=g(e),i=B.escolhidos.length>=F,o=B.busca.trim()===``?[]:C(e.nomes,B.busca).filter(e=>!B.escolhidos.some(t=>t.nome===e)).slice(0,6),u=B.escolhidos.some(e=>e.nome===P),d=B.escolhidos.map(({nome:t,cor:n})=>{let r=t===P?b(e,B.chave):x(e,t,B.chave);return{rotulo:$(t),valores:B.crescimento?ne(r):r,cor:n}});return s`
    ${U(`comparar`)}

    <div class="mundial__escolhidos">
      ${B.escolhidos.map(({nome:e,cor:r})=>s`
          <span class="mundial__escolhido">
            <span class="grafico-mundial__cor" data-cor=${r}></span>
            ${$(e)}
            <kk-icon-button
              name="x"
              label=${n.mundial.comparar.tirar($(e))}
              @click=${()=>{B.escolhidos=B.escolhidos.filter(t=>t.nome!==e),t()}}
            ></kk-icon-button>
          </span>
        `)}
      ${u||i?c:s`
            <button
              class="chip"
              @click=${()=>{Q(P),t()}}
            >
              <kk-icon name="plus"></kk-icon>${n.mundial.comparar.mundo}
            </button>
          `}
    </div>

    ${i?s`<p class="mundial__ajuda">${n.mundial.comparar.cheia}</p>`:s`
          <kk-input
            type="search"
            clearable
            placeholder=${n.mundial.comparar.adicionar}
            .value=${B.busca}
            @kk-input=${e=>{B.busca=e.target.value,t()}}
          >
            <kk-icon slot="prefix" name="plus"></kk-icon>
          </kk-input>
          ${o.length===0?c:s`
                <div class="mundial__sugestoes">
                  ${o.map(e=>s`
                      <button
                        class="chip"
                        @click=${()=>{Q(e),B.busca=``,t()}}
                      >
                        ${e}
                      </button>
                    `)}
                </div>
              `}
        `}

    <div class="mundial__controles">
      ${G(X,B.chave,e=>{B.chave=e})}
      <div class="mundial__ordem" role="group" aria-label=${n.mundial.comparar.modo}>
        ${[!1,!0].map(e=>s`
            <button
              class="chip"
              ?data-ativo=${B.crescimento===e}
              aria-pressed=${B.crescimento===e}
              @click=${()=>{B.crescimento=e,t()}}
            >
              ${e?n.mundial.comparar.crescimento:n.mundial.comparar.numeros}
            </button>
          `)}
      </div>
    </div>

    ${d.length===0?s`<p class="vazio">${n.mundial.comparar.vazio}</p>`:s`
          ${B.crescimento?s`<p class="mundial__ajuda">${n.mundial.comparar.ajudaCrescimento}</p>`:c}
          <figure class="mundial__figura">
            <figcaption>${H(B.chave)}</figcaption>
            ${fe({descricao:n.mundial.descricaoLinhas(H(B.chave),d.map(e=>e.rotulo).join(`, `)),anos:r,series:d,curto:B.crescimento?e=>l(Math.round(e)):V,inteiro:e=>B.crescimento?a(e,0,1):w(e,B.chave)})}
          </figure>
          ${be(e,r)}
        `}
  `}function be(e,t){return s`
    <div class="mundial__tabela">
      <table>
        <thead>
          <tr>
            <th scope="col">${n.mundial.comparar.quem}</th>
            <th scope="col">${n.mundial.comparar.primeiro}</th>
            <th scope="col">${n.mundial.comparar.ultimo}</th>
            <th scope="col">${n.mundial.comparar.diferenca}</th>
          </tr>
        </thead>
        <tbody>
          ${B.escolhidos.map(({nome:r})=>{let i=t=>r===P?v(e,t,B.chave):y(e,r,t,B.chave),a=t.filter(e=>i(e)!==null),o=a[0],c=a[a.length-1],l=o===void 0?null:i(o),u=c===void 0?null:i(c),d=S(l,u);return s`
              <tr>
                <th scope="row">${$(r)}</th>
                <td>
                  ${l===null?n.mundial.semNumero:`${w(l,B.chave)} (${o})`}
                </td>
                <td>
                  ${u===null?n.mundial.semNumero:`${w(u,B.chave)} (${c})`}
                </td>
                <td>
                  ${d===null||o===c?n.mundial.semNumero:d.percentual===null?E(d.diferenca):`${E(d.diferenca)} (${T(d.percentual)})`}
                </td>
              </tr>
            `})}
        </tbody>
      </table>
    </div>
  `}function xe(e){try{return decodeURIComponent(e.args[1]??``)}catch{return e.args[1]??``}}var Se={voltarPara(e){let[t]=e.args;return t===`pais`?`mundial/paises`:t===void 0?`home`:`mundial`},titulo(e){return e.args[0]===`pais`?xe(e):void 0},conteudo(e){let t=me.espera();if(t!==null)return t;let r=I;if(r===null||r.anos.length===0)return s`
        <div class="vazio">
          <kk-icon class="vazio__icone" name="world"></kk-icon>
          <p>${n.mundial.vazio}</p>
        </div>
      `;let[i]=e.args;return s`
      <div class="mundial">
        ${i===`paises`?_e(r):i===`pais`?ve(r,xe(e)):i===`comparar`?ye(r):he(r)}
      </div>
    `}};export{Se as telaMundial};