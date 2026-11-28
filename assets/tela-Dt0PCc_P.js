import{t as e}from"./carga-DB7Q1hpK.js";import{Mr as t,On as n,_r as r,hr as i}from"./index-j-cRtnq5.js";import{t as a}from"./busca-TD-64RuZ.js";import{a as o,c as s,i as c,l,o as u,r as d,s as f,t as p}from"./dados-Mjw59r4O.js";var m=[],h=p,g=new a(`not_cronologia`),_=null,v=``,y=0,b=new e(`cronologia`,async()=>{m=await u(),v=c(o(m,h,g.achados))[0]?.chave??``});function x(e){return document.querySelector(e)?.getBoundingClientRect().height??0}function S(){return x(`.barra`)+x(`.crono__contexto`)+x(`.crono__chips`)}var C;function w(){let e=document.querySelector(`.crono__contexto`),t=document.querySelector(`.crono__chips`);e!==null&&t!==null&&(C??=new ResizeObserver(()=>{let e=document.documentElement.style;e.setProperty(`--crono-contexto-altura`,`${x(`.crono__contexto`)}px`),e.setProperty(`--crono-chips-altura`,`${x(`.crono__chips`)}px`)}),C.disconnect(),C.observe(e),C.observe(t))}function T(e){v=e,y=performance.now()+900,t();let n=document.getElementById(`crono-periodo-${e}`);if(n===null)return;let r=n.getBoundingClientRect().top+scrollY-S()-8;scrollTo({top:Math.max(r,0),behavior:`smooth`})}var E=!1;function D(){if(E)return;E=!0;let e=!1,n=()=>{e||(e=!0,requestAnimationFrame(()=>{e=!1;let r=document.querySelectorAll(`[data-periodo]`);if(r.length===0){removeEventListener(`scroll`,n),E=!1;return}if(performance.now()<y)return;let i=S()+12,a=``;for(let e of r)e.getBoundingClientRect().top<=i&&(a=e.dataset.periodo??``);a!==``&&a!==v&&(v=a,t())}))};addEventListener(`scroll`,n,{passive:!0})}function O(e){h={...h,trilhas:{...h.trilhas,[e]:h.trilhas[e]===!1}},t()}function k(){h=p,t()}function A(e){let a=_===e.id,o=d.includes(e.trilha)?e.trilha:`biblica`;return r`
    <li class="crono__item" id=${`crono-evento-${e.id??0}`} data-trilha=${o}>
      <span class="crono__marca" aria-hidden="true"></span>

      <div class="crono__cartao">
        <button
          class="crono__alvo"
          aria-expanded=${a?`true`:`false`}
          @click=${()=>{_=a?null:e.id??null,t()}}
        >
          <span class="crono__ano">${l(e)}</span>
          <span class="crono__titulo">${e.titulo}</span>
          <span class="crono__trilha">${s(o)}</span>
        </button>

        ${a?r`
              <div class="crono__detalhe">
                ${e.resumo===``?i:r`<p>${e.resumo}</p>`}
                ${e.referencia===``?i:r`<p class="crono__referencia">${e.referencia}</p>`}
                ${e.link_fonte===``?i:r`
                      <a class="crono__fonte" href=${e.link_fonte} target="_blank" rel="noreferrer">
                        <kk-icon name="external-link"></kk-icon>
                        ${e.obra_fonte===``?n.cronologia.fonte:e.obra_fonte}
                      </a>
                    `}
              </div>
            `:i}
      </div>
    </li>
  `}function j(e){return r`
    <section class="crono__trecho">
      <h2 class="crono__era" id=${`crono-periodo-${e.chave}`} data-periodo=${e.chave}>
        ${e.rotulo}
        <small>${n.cronologia.eventos(e.eventos.length)}</small>
      </h2>
      <ol class="crono__lista">${e.eventos.map(e=>A(e))}</ol>
    </section>
  `}var M={conteudo(){let e=b.espera();if(e!==null)return e;let i=o(m,h,g.achados),a=c(i);return a.length>0&&(queueMicrotask(D),queueMicrotask(w)),r`
      <p class="intro">${n.cronologia.intro}</p>

      <div class="crono__contexto">
        <div class="crono__paradas">
          ${f(m,a).map(e=>r`
              <button
                class="chip chip--pequeno"
                ?data-ativo=${e.chave===v}
                ?disabled=${!e.presente}
                @click=${()=>T(e.chave)}
              >
                ${e.rotulo}
              </button>
            `)}
        </div>
      </div>

      <div class="filtros">
        <kk-input
          class="filtros__busca"
          type="search"
          clearable
          placeholder=${n.cronologia.buscar}
          .value=${h.busca}
          @kk-input=${e=>{h={...h,busca:e.target.value},g.buscar(h.busca),t()}}
        >
          <kk-icon slot="prefix" name="search"></kk-icon>
        </kk-input>
      </div>

      <div class="chips crono__chips">
        ${d.map(e=>r`
            <button
              class="chip"
              data-trilha=${e}
              ?data-ativo=${h.trilhas[e]!==!1}
              @click=${()=>O(e)}
            >
              ${s(e)}
            </button>
          `)}
        <button class="chip" title=${n.cronologia.limpar} @click=${k}>
          <kk-icon name="filter-off"></kk-icon>
        </button>
      </div>

      ${a.length===0?r`
            <div class="vazio">
              <kk-icon class="vazio__icone" name="timeline"></kk-icon>
              <p>${m.length===0?n.cronologia.vazio:n.cronologia.semFiltro}</p>
            </div>
          `:r`<div class="crono">${a.map(e=>j(e))}</div>`}
    `}};export{M as telaCronologia};