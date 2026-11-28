import{Mr as e,On as t,_r as n,hr as r}from"./index-j-cRtnq5.js";import{c as i,i as a,s as o}from"./biblia-CgCC10ts.js";import{C as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,l as _,m as v,n as y,o as b,p as x,r as S,s as C,t as w,u as T,v as E,w as D,y as O}from"./dados-CMdzRxu-.js";var k=new Map,A=new Set,j=`canonica`,M=null,N=!1;function P(){N||(N=!0,k=f(),A=T(),j=p())}function F(t){j=t,M=null,s(t),e()}function I(e){return n`
    <div class="progresso-leitura__barra" role="presentation">
      <div class="progresso-leitura__preenchido" style=${`width:${e}%`}></div>
    </div>
  `}function L(){let e=u(k);return n`
    <div class="progresso-leitura">
      <div class="progresso-leitura__topo">
        <span class="progresso-leitura__rotulo">${t.leituraBiblia.progressoGeral}</span>
        <span class="progresso-leitura__percentual">${e}%</span>
      </div>
      ${I(e)}
      <span class="progresso-leitura__detalhe">
        ${t.leituraBiblia.capitulos(D(k),i)} ·
        ${t.leituraBiblia.livros(m(k),a.length)}
      </span>
    </div>
  `}function R(r){let i=l(r);return n`
    <div class="capitulos">
      ${Array.from({length:i},(e,t)=>t+1).map(t=>n`
          <button
            type="button"
            class="capitulo"
            ?data-lido=${g(k,r,t)}
            aria-pressed=${g(k,r,t)}
            @click=${()=>{k=y(k,r,t),e()}}
          >
            ${t}
          </button>
        `)}
    </div>

    <div class="capitulos__acoes">
      <kk-button
        size="small"
        variant="success"
        outline
        @click=${()=>{k=c(k,r,!0),e()}}
      >
        <kk-icon slot="prefix" name="checks"></kk-icon>${t.leituraBiblia.livroInteiro}
      </kk-button>
      <kk-button
        size="small"
        outline
        @click=${()=>{k=c(k,r,!1),e()}}
      >
        <kk-icon slot="prefix" name="eraser"></kk-icon>${t.leituraBiblia.limpar}
      </kk-button>
    </div>
  `}function z(t){let i=M===t,o=h(k,t),s=C(j,t);return n`
    <div class="livro" ?data-completo=${o}>
      <button
        type="button"
        class="livro__alvo"
        aria-expanded=${i}
        @click=${()=>{M=i?null:t,e()}}
      >
        <kk-icon class="livro__icone" name=${o?`circle-check`:`book`}></kk-icon>
        <span class="livro__nome">${a[t]?.nome??``}</span>
        <span class="livro__contagem">${v(k,t)}/${l(t)}</span>
        <kk-icon name=${i?`chevron-up`:`chevron-down`}></kk-icon>
      </button>

      ${s===``?r:n`<span class="livro__detalhe">${s}</span>`}
      ${I(O(k,t))}
      ${i?R(t):r}
    </div>
  `}function B(e,r){return n`
    <div class="grupo-escritor">
      <kk-icon name="user-check"></kk-icon>
      <span class="grupo-escritor__nome">${e}</span>
      <span class="grupo-escritor__contagem">
        ${t.leituraBiblia.capituloAbrev(x(k,r),b(r))}
      </span>
    </div>
  `}function V(e){return e.tipo===`grupo`?B(e.grupo.nome,e.grupo.livros):z(e.livro)}function H(){return n`
    ${L()}
    <div class="livros">${_(j).map(e=>V(e))}</div>
  `}function U(){let r=E(A);return n`
    <div class="progresso-leitura">
      <div class="progresso-leitura__topo">
        <span class="progresso-leitura__rotulo">${t.leituraBiblia.roteiro}</span>
        <span class="progresso-leitura__percentual">${r}%</span>
      </div>
      ${I(r)}
      <span class="progresso-leitura__detalhe">
        ${t.leituraBiblia.trechos(d(A),o.length)}
      </span>
      <p class="progresso-leitura__nota">${t.leituraBiblia.roteiroNota}</p>
    </div>

    <div class="livros">
      ${o.map(t=>{let r=A.has(t.id);return n`
          <div class="dia" ?data-lido=${r}>
            <button
              type="button"
              class="dia__alvo"
              aria-pressed=${r}
              @click=${()=>{A=S(A,t.id),e()}}
            >
              <kk-icon class="dia__icone" name=${r?`circle-check`:`circle`}></kk-icon>
              <span class="dia__texto">
                <span class="dia__nome">${t.dia}</span>
                <span class="dia__evento">${t.evento}</span>
                <span class="dia__leituras">
                  ${t.leituras.map(e=>n`<kk-badge variant="success" pill>${e}</kk-badge>`)}
                </span>
              </span>
            </button>
          </div>
        `})}
    </div>
  `}var W={canonica:`list-numbers`,cronologica:`hourglass`,escritor:`user-check`,celebracao:`calendar-week`};function G(){return n`
    <div class="chips" role="group" aria-label=${t.leituraBiblia.visualizacao}>
      ${w.map(e=>n`
          <button
            class="chip"
            ?data-ativo=${j===e}
            title=${t.leituraBiblia.visoesAjuda[e]}
            @click=${()=>F(e)}
          >
            <kk-icon name=${W[e]}></kk-icon>
            ${t.leituraBiblia.visoes[e]}
          </button>
        `)}
    </div>
  `}var K={voltarPara(){return`home`},conteudo(){return P(),n`
      ${G()}
      ${j===`celebracao`?U():H()}
    `}};export{K as telaLeitura};