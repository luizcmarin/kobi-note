import{Dr as e,Hr as t,Tr as n,Un as r}from"./index-BA1CMnt4.js";import{c as i,i as a,s as o}from"./biblia-CgCC10ts.js";import{C as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,l as _,m as v,n as y,o as b,p as x,r as S,s as C,t as w,u as T,v as E,w as D,y as O}from"./dados-DGsfZqNa.js";var k=new Map,A=new Set,j=`canonica`,M=null,N=!1;function P(){N||(N=!0,k=f(),A=T(),j=p())}function F(e){j=e,M=null,s(e),t()}function I(t){return e`
    <div class="progresso-leitura__barra" role="presentation">
      <div class="progresso-leitura__preenchido" style=${`width:${t}%`}></div>
    </div>
  `}function L(){let t=u(k);return e`
    <div class="progresso-leitura">
      <div class="progresso-leitura__topo">
        <span class="progresso-leitura__rotulo">${r.leituraBiblia.progressoGeral}</span>
        <span class="progresso-leitura__percentual">${t}%</span>
      </div>
      ${I(t)}
      <span class="progresso-leitura__detalhe">
        ${r.leituraBiblia.capitulos(D(k),i)} ·
        ${r.leituraBiblia.livros(m(k),a.length)}
      </span>
    </div>
  `}function R(n){let i=l(n);return e`
    <div class="capitulos">
      ${Array.from({length:i},(e,t)=>t+1).map(r=>e`
          <button
            type="button"
            class="capitulo"
            ?data-lido=${g(k,n,r)}
            aria-pressed=${g(k,n,r)}
            @click=${()=>{k=y(k,n,r),t()}}
          >
            ${r}
          </button>
        `)}
    </div>

    <div class="capitulos__acoes">
      <kk-button
        size="small"
        variant="success"
        outline
        @click=${()=>{k=c(k,n,!0),t()}}
      >
        <kk-icon slot="prefix" name="checks"></kk-icon>${r.leituraBiblia.livroInteiro}
      </kk-button>
      <kk-button
        size="small"
        outline
        @click=${()=>{k=c(k,n,!1),t()}}
      >
        <kk-icon slot="prefix" name="eraser"></kk-icon>${r.leituraBiblia.limpar}
      </kk-button>
    </div>
  `}function z(r){let i=M===r,o=h(k,r),s=C(j,r);return e`
    <div class="livro" ?data-completo=${o}>
      <button
        type="button"
        class="livro__alvo"
        aria-expanded=${i}
        @click=${()=>{M=i?null:r,t()}}
      >
        <kk-icon class="livro__icone" name=${o?`circle-check`:`book`}></kk-icon>
        <span class="livro__nome">${a[r]?.nome??``}</span>
        <span class="livro__contagem">${v(k,r)}/${l(r)}</span>
        <kk-icon name=${i?`chevron-up`:`chevron-down`}></kk-icon>
      </button>

      ${s===``?n:e`<span class="livro__detalhe">${s}</span>`}
      ${I(O(k,r))}
      ${i?R(r):n}
    </div>
  `}function B(t,n){return e`
    <div class="grupo-escritor">
      <kk-icon name="user-check"></kk-icon>
      <span class="grupo-escritor__nome">${t}</span>
      <span class="grupo-escritor__contagem">
        ${r.leituraBiblia.capituloAbrev(x(k,n),b(n))}
      </span>
    </div>
  `}function V(e){return e.tipo===`grupo`?B(e.grupo.nome,e.grupo.livros):z(e.livro)}function H(){return e`
    ${L()}
    <div class="livros">${_(j).map(e=>V(e))}</div>
  `}function U(){let n=E(A);return e`
    <div class="progresso-leitura">
      <div class="progresso-leitura__topo">
        <span class="progresso-leitura__rotulo">${r.leituraBiblia.roteiro}</span>
        <span class="progresso-leitura__percentual">${n}%</span>
      </div>
      ${I(n)}
      <span class="progresso-leitura__detalhe">
        ${r.leituraBiblia.trechos(d(A),o.length)}
      </span>
      <p class="progresso-leitura__nota">${r.leituraBiblia.roteiroNota}</p>
    </div>

    <div class="livros">
      ${o.map(n=>{let r=A.has(n.id);return e`
          <div class="dia" ?data-lido=${r}>
            <button
              type="button"
              class="dia__alvo"
              aria-pressed=${r}
              @click=${()=>{A=S(A,n.id),t()}}
            >
              <kk-icon class="dia__icone" name=${r?`circle-check`:`circle`}></kk-icon>
              <span class="dia__texto">
                <span class="dia__nome">${n.dia}</span>
                <span class="dia__evento">${n.evento}</span>
                <span class="dia__leituras">
                  ${n.leituras.map(t=>e`<kk-badge variant="success" pill>${t}</kk-badge>`)}
                </span>
              </span>
            </button>
          </div>
        `})}
    </div>
  `}var W={canonica:`list-numbers`,cronologica:`hourglass`,escritor:`user-check`,celebracao:`calendar-week`};function G(){return e`
    <div class="chips" role="group" aria-label=${r.leituraBiblia.visualizacao}>
      ${w.map(t=>e`
          <button
            class="chip"
            ?data-ativo=${j===t}
            title=${r.leituraBiblia.visoesAjuda[t]}
            @click=${()=>F(t)}
          >
            <kk-icon name=${W[t]}></kk-icon>
            ${r.leituraBiblia.visoes[t]}
          </button>
        `)}
    </div>
  `}var K={voltarPara(){return`home`},conteudo(){return P(),e`
      ${G()}
      ${j===`celebracao`?U():H()}
    `}};export{K as telaLeitura};