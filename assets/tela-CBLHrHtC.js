import{Dr as e,Gr as t,Hr as n,Ln as r,Pn as i,Tr as a,Un as o,cr as s,kr as c,nr as l,qn as u,ur as d}from"./index-BA1CMnt4.js";import{t as f}from"./carga-w_HCzOtO.js";import{t as p}from"./compartilhar-C7L8Ko0o.js";var m=[{chave:`auge_publicadores`,noMundo:!0,noPais:!0},{chave:`media_publicadores`,noMundo:!0,noPais:!0},{chave:`batizados`,noMundo:!0,noPais:!0},{chave:`media_pioneiros`,noMundo:!0,noPais:!0},{chave:`media_pioneiros_auxiliares`,noMundo:!0,noPais:!1},{chave:`media_estudos`,noMundo:!0,noPais:!0},{chave:`congregacoes`,noMundo:!0,noPais:!0},{chave:`assistencia_celebracao`,noMundo:!0,noPais:!0},{chave:`participantes_celebracao`,noMundo:!0,noPais:!1},{chave:`horas`,noMundo:!0,noPais:!1},{chave:`aumento_percentual`,noMundo:!0,noPais:!0,decimal:!0},{chave:`populacao`,noMundo:!1,noPais:!0},{chave:`proporcao`,noMundo:!1,noPais:!0,menorEMais:!0},{chave:`paises`,noMundo:!0,noPais:!1},{chave:`sedes`,noMundo:!0,noPais:!1}];function h(e){return m.find(t=>t.chave===e)??{chave:e,noMundo:!0,noPais:!0}}function ee(e,t){let n=[...e].sort((e,t)=>e.ano-t.ano),r=new Map,i=new Map;for(let e of[...t].sort((e,t)=>e.ano-t.ano)){if(Number(e.agrupado)===1){i.set(e.ano,e);continue}let t=r.get(e.pais);t===void 0?r.set(e.pais,[e]):t.push(e)}return{anos:n,porPais:r,nomes:[...r.keys()].sort((e,t)=>u(`pt-BR`,e,t)),outros:i}}async function te(){let[e,t]=await Promise.all([i(`relatorio_mundial`).todos(),i(`relatorio_mundial_paises`).todos()]);return ee(e,t)}function g(e){return e.anos.map(e=>e.ano)}function _(e){return typeof e==`number`&&Number.isFinite(e)?e:null}function v(e,t,n){let r=e.anos.find(e=>e.ano===t);return r===void 0?null:_(r[n])}function y(e,t,n,r){let i=e.porPais.get(t)?.find(e=>e.ano===n);return i===void 0?null:_(i[r])}function b(e,t){return g(e).map(n=>v(e,n,t))}function x(e,t,n){return g(e).map(r=>y(e,t,r,n))}function S(e,t){return e===null||t===null?null:{diferenca:t-e,percentual:e===0?null:(t-e)/e*100}}function ne(e){let t=e.find(e=>e!==null&&e!==0)??null;return e.map(e=>e===null||t===null?null:e/t*100)}function re(e,t,n,r,i){let a=h(n).menorEMais===!0,o=[];for(let a of e.nomes){let s=y(e,a,t,n);if(s===null)continue;if(r!==`crescimento`){o.push({pais:a,valor:s});continue}let c=i===void 0?null:y(e,a,i,n),l=S(c,s);c===null||c<=0||l===null||l.percentual===null||o.push({pais:a,valor:s,base:c,variacao:l})}let s=r===`menores`===a?-1:1;return o.sort((e,t)=>{if(r===`crescimento`){let n=(t.variacao?.percentual??0)-(e.variacao?.percentual??0);return n===0?t.valor-e.valor||u(`pt-BR`,e.pais,t.pais):n}return s*(e.valor-t.valor)||u(`pt-BR`,e.pais,t.pais)})}function C(e,t){return e.filter(e=>r(t,e))}function ie(e,t){let n=Math.abs(e);return n>=1e9?`${l(e/1e9,0,2)} ${t.bilhoes}`:n>=1e6?`${l(e/1e6,0,2)} ${t.milhoes}`:n>=1e4?`${l(e/1e3,0,n>=1e5?0:1)} ${t.mil}`:s(Math.round(e))}function w(e,t){return h(t).decimal===!0?l(e,0,1):s(e)}function T(e){let t=d(e);return e>0?`+${t}`:t}function E(e){let t=s(e);return e>0?`+${t}`:t}function ae(e){return e%4==0&&e%100!=0||e%400==0?366:365}function oe(e,t,n){let r=e[0]??t,i=n(t,`auge_publicadores`),a=n(t,`media_publicadores`),o=n(t,`batizados`),s=n(t,`assistencia_celebracao`),c=n(t,`media_pioneiros`),l=n(t,`media_estudos`),u=r===t?null:n(r,`auge_publicadores`),d=e.filter(e=>e<=t).map(e=>n(e,`batizados`)),f=d.length>1&&d.every(e=>e!==null)?d.reduce((e,t)=>e+(t??0),0):null,p=(e,t)=>e===null||t===null||t===0?null:e/t;return{ano:t,primeiroAno:r,auge:i,batizados:o,batizadosPorDia:o===null?null:o/ae(t),batizadosNoPeriodo:f,celebracao:s,celebracaoPorPublicador:p(s,i),pioneiros:c,pioneirosPorCento:(()=>{let e=p(c,a);return e===null?null:e*100})(),estudos:l,estudosPorPublicador:p(l,a),augeNoPrimeiroAno:u,crescimento:S(u,i)}}var se=640,D=240,O=56,ce=22,k=214;function le(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1?1:n<=2?2:n<=5?5:10)*t}function A(e,t){if(e.length===0)return{minimo:0,maximo:1,marcas:[0,1]};let n=t?Math.min(0,...e):Math.min(...e),r=Math.max(...e);n===r&&(r=n+(Math.abs(n)||1),t||(n-=Math.abs(n)*.1||1));let i=le((r-n)/4),a=Math.floor(n/i)*i,o=Math.ceil(r/i)*i,s=[];for(let e=a;e<=o+i/2;e+=i)s.push(e);return{minimo:a,maximo:o,marcas:s}}function j(e,t,n){return k-(e-t)/(n-t||1)*192}function M(e,t,n,r){return e.map(e=>{let i=j(e,t,n);return c`
      <line class="grafico-mundial__grade" x1=${O} y1=${i} x2=${628} y2=${i} />
      <text class="grafico-mundial__marca" x=${50} y=${i} dy="0.32em" text-anchor="end">
        ${r(e)}
      </text>
    `})}function ue(e,t,n){let r=Math.min(4,t/2,Math.max(0,k-n));return`M${e},${k} V${n+r} Q${e},${n} ${e+r},${n} H${e+t-r} Q${e+t},${n} ${e+t},${n+r} V${k} Z`}function N(t){let{minimo:n,maximo:r,marcas:i}=A(t.valores.filter(e=>e!==null),!0),o=572/Math.max(1,t.anos.length),s=Math.min(o*.6,40);return e`
    <svg
      class="grafico-mundial"
      viewBox=${`0 0 ${se} ${D}`}
      role="img"
      aria-label=${t.descricao}
    >
      ${M(i,n,r,t.curto)}
      ${t.anos.map((e,i)=>{let l=t.valores[i]??null,u=O+o*i+o/2,d=i===t.destaque,f=l===null?k:j(l,n,r);return c`
          <g
            class="grafico-mundial__coluna"
            ?data-aceso=${d}
            @click=${()=>t.aoEscolher?.(i)}
          >
            <title>${e}: ${l===null?t.semNumero:t.inteiro(l)}</title>
            <rect class="grafico-mundial__alvo" x=${u-o/2} y=${ce} width=${o} height=${192} />
            ${l===null?c`<text class="grafico-mundial__marca" x=${u} y=${208} text-anchor="middle">${t.semNumero}</text>`:c`<path class="grafico-mundial__barra" d=${ue(u-s/2,s,f)} />`}
            ${d&&l!==null?c`<text class="grafico-mundial__valor" x=${u} y=${f-6} text-anchor="middle">${t.curto(l)}</text>`:a}
            <text class="grafico-mundial__ano" x=${u} y=${232} text-anchor="middle">${e}</text>
          </g>
        `})}
    </svg>
  `}function de(e){let t=[],n=[];for(let r of e)r===null?(n.length>1&&t.push(n.join(` `)),n=[]):n.push(`${n.length===0?`M`:`L`}${r.x},${r.y}`);return n.length>1&&t.push(n.join(` `)),t}function fe(t){let{minimo:n,maximo:r,marcas:i}=A(t.series.flatMap(e=>e.valores.filter(e=>e!==null)),!1),o=572/Math.max(1,t.anos.length-1),s=e=>t.anos.length===1?342:O+o*e;return e`
    <div class="grafico-mundial__legenda">
      ${t.series.map(t=>e`
          <span class="grafico-mundial__chave">
            <span class="grafico-mundial__cor" data-cor=${t.cor}></span>${t.rotulo}
          </span>
        `)}
    </div>
    <svg
      class="grafico-mundial"
      viewBox=${`0 0 ${se} ${D}`}
      role="img"
      aria-label=${t.descricao}
    >
      ${M(i,n,r,t.curto)}
      ${t.anos.map((e,t)=>c`<text class="grafico-mundial__ano" x=${s(t)} y=${232} text-anchor="middle">${e}</text>`)}
      ${t.series.map(e=>{let i=e.valores.map((e,t)=>e===null?null:{x:s(t),y:j(e,n,r)});return c`
          <g class="grafico-mundial__serie" data-cor=${e.cor}>
            ${de(i).map(e=>c`<path class="grafico-mundial__linha" d=${e} />`)}
            ${i.map((n,r)=>{let i=e.valores[r];return n===null||i==null?a:c`
                <circle class="grafico-mundial__ponto" cx=${n.x} cy=${n.y} r="4">
                  <title>${e.rotulo} · ${t.anos[r]}: ${t.inteiro(i)}</title>
                </circle>
              `})}
          </g>
        `})}
    </svg>
  `}var pe=20,P=``,F=5,I=null,L={ano:0,chave:`auge_publicadores`},R={ano:0,chave:`auge_publicadores`,ordem:`maiores`,desde:0,busca:``,todos:!1},z={ano:0,chave:`auge_publicadores`},B={escolhidos:[],chave:`auge_publicadores`,crescimento:!1,busca:``},me=new f(`mundial`,async()=>{I=await te();let e=g(I),t=e[e.length-1]??0;L.ano=t,R.ano=t,R.desde=e[0]??t});function V(e){return ie(e,o.mundial.unidades)}function H(e){return o.mundial.indicadores[e]}function U(n){let r=(r,i)=>e`
    <button
      class="chip"
      ?data-ativo=${n===r}
      aria-pressed=${n===r}
      @click=${()=>t(i)}
    >
      ${o.mundial.vistas[r]}
    </button>
  `;return e`
    <div class="chips" role="group" aria-label=${o.mundial.vista}>
      ${r(`mundo`,`mundial`)} ${r(`paises`,`mundial/paises`)}
      ${r(`comparar`,`mundial/comparar`)}
    </div>
  `}function W(t,r,i,a=o.mundial.anoDeServico){return e`
    <div class="mundial__anos" role="group" aria-label=${a}>
      ${t.map(t=>e`
          <button
            class="chip"
            ?data-ativo=${t===r}
            aria-pressed=${t===r}
            title=${o.mundial.periodoDoAno(t)}
            @click=${()=>{i(t),n()}}
          >
            ${t}
          </button>
        `)}
    </div>
  `}function G(t,r,i){return e`
    <kk-select
      class="mundial__indicador"
      label=${o.mundial.indicador}
      .value=${r}
      @kk-change=${e=>{i(e.target.value),n()}}
    >
      ${t.map(t=>e`<kk-option value=${t}>${H(t)}</kk-option>`)}
    </kk-select>
  `}function K(t,n,r,i,s){let c=t===`aumento_percentual`?null:S(r,n),l=h(t).menorEMais===!0,u=c===null||c.diferenca===0?`igual`:c.diferenca>0===l?`pior`:`melhor`;return e`
    <button class="mundial__cartao" ?data-aceso=${i} aria-pressed=${i} @click=${s}>
      <span class="mundial__rotulo">${H(t)}</span>
      <strong class="mundial__valor">
        ${t===`aumento_percentual`?T(n):w(n,t)}
      </strong>
      ${c===null?a:e`
            <span class="mundial__variacao" data-direcao=${u}>
              <kk-icon
                name=${c.diferenca>0?`arrow-up-right`:c.diferenca<0?`arrow-down-right`:`minus`}
              ></kk-icon>
              ${o.mundial.sobreOAnterior(c.percentual===null?E(c.diferenca):T(c.percentual))}
            </span>
          `}
    </button>
  `}function q(t){return t.length===0?a:e`
    <section class="mundial__frases">
      <h2 class="secao">${o.mundial.frasesTitulo}</h2>
      <p class="mundial__ajuda">${o.mundial.frasesAjuda}</p>
      <ul>
        ${t.map(t=>e`
            <li>
              <span>${t}</span>
              <kk-icon-button
                name="share"
                label=${o.mundial.levar}
                @click=${()=>void p(``,t)}
              ></kk-icon-button>
            </li>
          `)}
      </ul>
    </section>
  `}function J(t){return t===void 0||t===``?a:e`
    <p class="mundial__fonte">
      <a href=${t} target="_blank" rel="noopener">
        <kk-icon name="external-link"></kk-icon>${o.mundial.fonte}
      </a>
    </p>
  `}function Y(e,t,n,r){let i=oe(g(e),t,n),a=e=>s(Math.round(e)),c=(e,t)=>l(e,0,t),u=e=>r===P?e:`${r} — ${e}`,d=[];if(i.batizados!==null&&i.batizadosPorDia!==null&&d.push(u(i.batizadosPorDia>=1?o.mundial.frases.batizados(t,i.batizados,a(i.batizados),c(i.batizadosPorDia,0)):o.mundial.frases.batizadosNoAno(t,i.batizados,a(i.batizados)))),i.batizadosNoPeriodo!==null&&d.push(u(o.mundial.frases.periodo(i.primeiroAno,t,i.batizadosNoPeriodo,a(i.batizadosNoPeriodo)))),i.crescimento!==null&&i.augeNoPrimeiroAno!==null&&i.auge!==null&&d.push(u(o.mundial.frases.crescimento(i.primeiroAno,t,a(i.augeNoPrimeiroAno),a(i.auge),E(i.crescimento.diferenca),i.crescimento.percentual===null?``:T(i.crescimento.percentual)))),i.celebracao!==null&&i.celebracaoPorPublicador!==null&&d.push(u(o.mundial.frases.celebracao(t,i.celebracao,a(i.celebracao),c(i.celebracaoPorPublicador,1)))),i.pioneiros!==null&&i.pioneirosPorCento!==null&&d.push(u(o.mundial.frases.pioneiros(t,i.pioneiros,a(i.pioneiros),c(i.pioneirosPorCento,0)))),i.estudos!==null&&i.estudosPorPublicador!==null&&d.push(u(o.mundial.frases.estudos(t,i.estudos,a(i.estudos),c(i.estudosPorPublicador,2)))),r!==P){let i=n(t,`auge_publicadores`),s=v(e,t,`auge_publicadores`);i!==null&&s!==null&&s>0&&d.push(o.mundial.frases.participacao(r,t,c(i/s*100,2)));let l=n(t,`proporcao`);l!==null&&d.push(o.mundial.frases.proporcao(r,t,a(l)))}return d}function he(t){let r=g(t),i=r.indexOf(L.ano),a=r[i-1],s=m.filter(e=>e.noMundo&&v(t,L.ano,e.chave)!==null).map(e=>e.chave);return s.includes(L.chave)||(L.chave=s[0]??`auge_publicadores`),e`
    ${U(`mundo`)}
    ${W(r,L.ano,e=>{L.ano=e})}
    <p class="mundial__ajuda">${o.mundial.periodoDoAno(L.ano)}</p>

    <div class="mundial__cartoes">
      ${s.map(e=>K(e,v(t,L.ano,e)??0,a===void 0?null:v(t,a,e),e===L.chave,()=>{L.chave=e,n()}))}
    </div>

    <figure class="mundial__figura">
      <figcaption>${H(L.chave)}</figcaption>
      ${N({descricao:o.mundial.descricaoColunas(H(L.chave),r[0]??0,r[r.length-1]??0),anos:r,valores:b(t,L.chave),destaque:i,curto:V,inteiro:e=>w(e,L.chave),semNumero:o.mundial.semNumero,aoEscolher:e=>{L.ano=r[e]??L.ano,n()}})}
    </figure>

    ${q(Y(t,L.ano,(e,n)=>v(t,e,n),P))}
    ${J(t.anos.find(e=>e.ano===L.ano)?.link_fonte)}
  `}var X=m.filter(e=>e.noPais).map(e=>e.chave);function ge(n,r,i){let a=n.variacao,s=a===void 0?n.valor:Math.abs(a.percentual??0),c=i>0?Math.max(2,s/i*100):0;return e`
    <li>
      <button
        class="mundial__posto"
        @click=${()=>t(`mundial/pais/${encodeURIComponent(n.pais)}`)}
      >
        <span class="mundial__numero">${r}</span>
        <span class="mundial__nome">${n.pais}</span>
        <span class="mundial__quanto">
          ${a===void 0?w(n.valor,R.chave):o.mundial.cresceu(T(a.percentual??0),w(n.base??0,R.chave),w(n.valor,R.chave))}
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
  `}function _e(t){let r=g(t),i=r.filter(e=>e<R.ano);R.ordem===`crescimento`&&!i.includes(R.desde)&&(R.desde=i[0]??R.ano);let s=re(t,R.ano,R.chave,R.ordem,R.ordem===`crescimento`?R.desde:void 0),c=new Map(s.map((e,t)=>[e.pais,t+1])),l=new Set(C(t.nomes,R.busca)),u=s.filter(e=>l.has(e.pais)),d=R.todos||R.busca.trim()!==``?u:u.slice(0,pe),f=Math.max(0,...s.map(e=>e.variacao===void 0?e.valor:Math.abs(e.variacao.percentual??0))),p=t.outros.get(R.ano);return e`
    ${U(`paises`)}
    ${W(r,R.ano,e=>{R.ano=e})}

    <div class="mundial__controles">
      ${G(X,R.chave,e=>{R.chave=e})}
      <div class="mundial__ordem" role="group" aria-label=${o.mundial.ordenar}>
        ${[`maiores`,`menores`,`crescimento`].map(t=>e`
            <button
              class="chip"
              ?data-ativo=${R.ordem===t}
              aria-pressed=${R.ordem===t}
              ?disabled=${t===`crescimento`&&i.length===0}
              @click=${()=>{R.ordem=t,n()}}
            >
              ${o.mundial.ordens[t]}
            </button>
          `)}
      </div>
      ${R.ordem===`crescimento`&&i.length>0?W(i,R.desde,e=>{R.desde=e},o.mundial.desde):a}
      <kk-input
        type="search"
        clearable
        placeholder=${o.mundial.buscarPais}
        .value=${R.busca}
        @kk-input=${e=>{R.busca=e.target.value,n()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${R.ordem===`crescimento`?e`<p class="mundial__ajuda">${o.mundial.ajudaCrescimento(R.desde,R.ano)}</p>`:a}

    ${d.length===0?e`<kk-empty-state>${o.mundial.nenhumPais}</kk-empty-state>`:e`
          <ol class="mundial__classificacao">
            ${d.map(e=>ge(e,c.get(e.pais)??0,f))}
          </ol>
        `}

    ${d.length<u.length?e`
          <kk-button
            class="mundial__todos"
            @click=${()=>{R.todos=!0,n()}}
          >
            ${o.mundial.mostrarTodos(u.length)}
          </kk-button>
        `:a}

    ${p===void 0?a:e`<p class="mundial__ajuda">${o.mundial.foraDaLista(p.nome_no_relatorio)}</p>`}
    ${J(t.anos.find(e=>e.ano===R.ano)?.link_paises)}
  `}var Z=[`auge_publicadores`,`batizados`,`media_pioneiros`,`congregacoes`,`media_estudos`,`assistencia_celebracao`];function ve(r,i){let s=r.porPais.get(i);if(s===void 0)return e`${U(`paises`)}<kk-empty-state>${o.mundial.paisNaoEncontrado}</kk-empty-state>`;let c=g(r),l=s.map(e=>e.ano);l.includes(z.ano)||(z.ano=l[l.length-1]??0);let u=c[c.indexOf(z.ano)-1],d=X.filter(e=>y(r,i,z.ano,e)!==null);d.includes(z.chave)||(z.chave=d[0]??`auge_publicadores`);let f=s.find(e=>e.ano===z.ano)?.nome_no_relatorio;return e`
    ${U(`paises`)}
    ${W(l,z.ano,e=>{z.ano=e})}
    ${f!==void 0&&f!==``&&f!==i?e`<p class="mundial__ajuda">${o.mundial.escritoNoAno(z.ano,f)}</p>`:a}

    <div class="mundial__cartoes">
      ${d.map(e=>K(e,y(r,i,z.ano,e)??0,u===void 0?null:y(r,i,u,e),e===z.chave,()=>{z.chave=e,n()}))}
    </div>

    <figure class="mundial__figura">
      <figcaption>${H(z.chave)}</figcaption>
      ${N({descricao:o.mundial.descricaoColunas(`${H(z.chave)} — ${i}`,c[0]??0,c[c.length-1]??0),anos:c,valores:x(r,i,z.chave),destaque:c.indexOf(z.ano),curto:V,inteiro:e=>w(e,z.chave),semNumero:o.mundial.semNumero,aoEscolher:e=>{let t=c[e];t!==void 0&&l.includes(t)&&(z.ano=t),n()}})}
    </figure>

    <h2 class="secao">${o.mundial.anoAAno}</h2>
    <div class="mundial__tabela">
      <table>
        <thead>
          <tr>
            <th scope="col">${o.mundial.ano}</th>
            ${Z.map(t=>e`<th scope="col">${H(t)}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${c.map(t=>e`
              <tr ?data-aceso=${t===z.ano}>
                <th scope="row">${t}</th>
                ${Z.map(n=>{let a=y(r,i,t,n);return e`<td>${a===null?o.mundial.semNumero:w(a,n)}</td>`})}
              </tr>
            `)}
        </tbody>
      </table>
    </div>

    ${q(Y(r,z.ano,(e,t)=>y(r,i,e,t),i))}

    <div class="mundial__acoes">
      <kk-button
        @click=${()=>{Q(i),t(`mundial/comparar`)}}
      >
        <kk-icon slot="prefix" name="chart-line"></kk-icon>${o.mundial.comparar.botao}
      </kk-button>
    </div>
    ${J(r.anos.find(e=>e.ano===z.ano)?.link_paises)}
  `}function Q(e){if(B.escolhidos.some(t=>t.nome===e)||B.escolhidos.length>=F)return;let t=new Set(B.escolhidos.map(e=>e.cor)),n=[1,2,3,4,5].find(e=>!t.has(e))??1;B.escolhidos=[...B.escolhidos,{nome:e,cor:n}]}function $(e){return e===P?o.mundial.comparar.mundo:e}function ye(t){let r=g(t),i=B.escolhidos.length>=F,c=B.busca.trim()===``?[]:C(t.nomes,B.busca).filter(e=>!B.escolhidos.some(t=>t.nome===e)).slice(0,6),u=B.escolhidos.some(e=>e.nome===P),d=B.escolhidos.map(({nome:e,cor:n})=>{let r=e===P?b(t,B.chave):x(t,e,B.chave);return{rotulo:$(e),valores:B.crescimento?ne(r):r,cor:n}});return e`
    ${U(`comparar`)}

    <div class="mundial__escolhidos">
      ${B.escolhidos.map(({nome:t,cor:r})=>e`
          <span class="mundial__escolhido">
            <span class="grafico-mundial__cor" data-cor=${r}></span>
            ${$(t)}
            <kk-icon-button
              name="x"
              label=${o.mundial.comparar.tirar($(t))}
              @click=${()=>{B.escolhidos=B.escolhidos.filter(e=>e.nome!==t),n()}}
            ></kk-icon-button>
          </span>
        `)}
      ${u||i?a:e`
            <button
              class="chip"
              @click=${()=>{Q(P),n()}}
            >
              <kk-icon name="plus"></kk-icon>${o.mundial.comparar.mundo}
            </button>
          `}
    </div>

    ${i?e`<p class="mundial__ajuda">${o.mundial.comparar.cheia}</p>`:e`
          <kk-input
            type="search"
            clearable
            placeholder=${o.mundial.comparar.adicionar}
            .value=${B.busca}
            @kk-input=${e=>{B.busca=e.target.value,n()}}
          >
            <kk-icon slot="prefix" name="plus"></kk-icon>
          </kk-input>
          ${c.length===0?a:e`
                <div class="mundial__sugestoes">
                  ${c.map(t=>e`
                      <button
                        class="chip"
                        @click=${()=>{Q(t),B.busca=``,n()}}
                      >
                        ${t}
                      </button>
                    `)}
                </div>
              `}
        `}

    <div class="mundial__controles">
      ${G(X,B.chave,e=>{B.chave=e})}
      <div class="mundial__ordem" role="group" aria-label=${o.mundial.comparar.modo}>
        ${[!1,!0].map(t=>e`
            <button
              class="chip"
              ?data-ativo=${B.crescimento===t}
              aria-pressed=${B.crescimento===t}
              @click=${()=>{B.crescimento=t,n()}}
            >
              ${t?o.mundial.comparar.crescimento:o.mundial.comparar.numeros}
            </button>
          `)}
      </div>
    </div>

    ${d.length===0?e`<kk-empty-state>${o.mundial.comparar.vazio}</kk-empty-state>`:e`
          ${B.crescimento?e`<p class="mundial__ajuda">${o.mundial.comparar.ajudaCrescimento}</p>`:a}
          <figure class="mundial__figura">
            <figcaption>${H(B.chave)}</figcaption>
            ${fe({descricao:o.mundial.descricaoLinhas(H(B.chave),d.map(e=>e.rotulo).join(`, `)),anos:r,series:d,curto:B.crescimento?e=>s(Math.round(e)):V,inteiro:e=>B.crescimento?l(e,0,1):w(e,B.chave)})}
          </figure>
          ${be(t,r)}
        `}
  `}function be(t,n){return e`
    <div class="mundial__tabela">
      <table>
        <thead>
          <tr>
            <th scope="col">${o.mundial.comparar.quem}</th>
            <th scope="col">${o.mundial.comparar.primeiro}</th>
            <th scope="col">${o.mundial.comparar.ultimo}</th>
            <th scope="col">${o.mundial.comparar.diferenca}</th>
          </tr>
        </thead>
        <tbody>
          ${B.escolhidos.map(({nome:r})=>{let i=e=>r===P?v(t,e,B.chave):y(t,r,e,B.chave),a=n.filter(e=>i(e)!==null),s=a[0],c=a[a.length-1],l=s===void 0?null:i(s),u=c===void 0?null:i(c),d=S(l,u);return e`
              <tr>
                <th scope="row">${$(r)}</th>
                <td>
                  ${l===null?o.mundial.semNumero:`${w(l,B.chave)} (${s})`}
                </td>
                <td>
                  ${u===null?o.mundial.semNumero:`${w(u,B.chave)} (${c})`}
                </td>
                <td>
                  ${d===null||s===c?o.mundial.semNumero:d.percentual===null?E(d.diferenca):`${E(d.diferenca)} (${T(d.percentual)})`}
                </td>
              </tr>
            `})}
        </tbody>
      </table>
    </div>
  `}function xe(e){try{return decodeURIComponent(e.args[1]??``)}catch{return e.args[1]??``}}var Se={voltarPara(e){let[t]=e.args;return t===`pais`?`mundial/paises`:t===void 0?`home`:`mundial`},titulo(e){return e.args[0]===`pais`?xe(e):void 0},conteudo(t){let n=me.espera();if(n!==null)return n;let r=I;if(r===null||r.anos.length===0)return e`
        <kk-empty-state icon="world">
          ${o.mundial.vazio}
        </kk-empty-state>
      `;let[i]=t.args;return e`
      <div class="mundial">
        ${i===`paises`?_e(r):i===`pais`?ve(r,xe(t)):i===`comparar`?ye(r):he(r)}
      </div>
    `}};export{Se as telaMundial};