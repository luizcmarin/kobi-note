import{t as e}from"./carga-w_HCzOtO.js";import{Dr as t,Hr as n,Tr as r,Un as i}from"./index-BA1CMnt4.js";import{t as a}from"./busca-BwawO00k.js";import{a as o,c as s,i as c,l,o as u,r as d,s as f,t as p}from"./dados-BvUzEc_u.js";var m=[],h=p,g=new a(`not_cronologia`),_=null,v=``,y=0,b=new e(`cronologia`,async()=>{m=await u(),v=c(o(m,h,g.achados))[0]?.chave??``});function x(e){return document.querySelector(e)?.getBoundingClientRect().height??0}function S(){return x(`.barra`)+x(`.crono__contexto`)+x(`.crono__chips`)}var C;function w(){let e=document.querySelector(`.crono__contexto`),t=document.querySelector(`.crono__chips`);e!==null&&t!==null&&(C??=new ResizeObserver(()=>{let e=document.documentElement.style;e.setProperty(`--crono-contexto-altura`,`${x(`.crono__contexto`)}px`),e.setProperty(`--crono-chips-altura`,`${x(`.crono__chips`)}px`)}),C.disconnect(),C.observe(e),C.observe(t))}function T(e){v=e,y=performance.now()+900,n();let t=document.getElementById(`crono-periodo-${e}`);if(t===null)return;let r=t.getBoundingClientRect().top+scrollY-S()-8;scrollTo({top:Math.max(r,0),behavior:`smooth`})}var E=!1;function D(){if(E)return;E=!0;let e=!1,t=()=>{e||(e=!0,requestAnimationFrame(()=>{e=!1;let r=document.querySelectorAll(`[data-periodo]`);if(r.length===0){removeEventListener(`scroll`,t),E=!1;return}if(performance.now()<y)return;let i=S()+12,a=``;for(let e of r)e.getBoundingClientRect().top<=i&&(a=e.dataset.periodo??``);a!==``&&a!==v&&(v=a,n())}))};addEventListener(`scroll`,t,{passive:!0})}function O(e){h={...h,trilhas:{...h.trilhas,[e]:h.trilhas[e]===!1}},n()}function k(){h=p,n()}var A={biblica:`primary`,mundial:`warning`,historica:`success`};function j(e){let a=_===e.id,o=d.includes(e.trilha)?e.trilha:`biblica`;return t`
    <kk-timeline-item
      class="crono__item"
      id=${`crono-evento-${e.id??0}`}
      data-trilha=${o}
      tema=${A[o]??`primary`}
      side=${o===`biblica`?`start`:`end`}
    >
      <div class="crono__cartao">
        <button
          class="crono__alvo"
          aria-expanded=${a?`true`:`false`}
          @click=${()=>{_=a?null:e.id??null,n()}}
        >
          <span class="crono__ano">${l(e)}</span>
          <span class="crono__titulo">${e.titulo}</span>
          <span class="crono__trilha">${s(o)}</span>
        </button>

        ${a?t`
              <div class="crono__detalhe">
                ${e.resumo===``?r:t`<p>${e.resumo}</p>`}
                ${e.referencia===``?r:t`<p class="crono__referencia">${e.referencia}</p>`}
                ${e.link_fonte===``?r:t`
                      <a class="crono__fonte" href=${e.link_fonte} target="_blank" rel="noreferrer">
                        <kk-icon name="external-link"></kk-icon>
                        ${e.obra_fonte===``?i.cronologia.fonte:e.obra_fonte}
                      </a>
                    `}
              </div>
            `:r}
      </div>
    </kk-timeline-item>
  `}function M(e){return t`
    <section class="crono__trecho">
      <h2 class="crono__era" id=${`crono-periodo-${e.chave}`} data-periodo=${e.chave}>
        ${e.rotulo}
        <small>${i.cronologia.eventos(e.eventos.length)}</small>
      </h2>
      <kk-timeline class="crono__lista" layout="alternate" breakpoint="720" label=${e.rotulo}>
        ${e.eventos.map(e=>j(e))}
      </kk-timeline>
    </section>
  `}var N={conteudo(){let e=b.espera();if(e!==null)return e;let r=o(m,h,g.achados),a=c(r);return a.length>0&&(queueMicrotask(D),queueMicrotask(w)),t`
      <p class="intro">${i.cronologia.intro}</p>

      <div class="crono__contexto">
        <div class="crono__paradas">
          ${f(m,a).map(e=>t`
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
          placeholder=${i.cronologia.buscar}
          .value=${h.busca}
          @kk-input=${e=>{h={...h,busca:e.target.value},g.buscar(h.busca),n()}}
        >
          <kk-icon slot="prefix" name="search"></kk-icon>
        </kk-input>
      </div>

      <div class="chips crono__chips">
        ${d.map(e=>t`
            <button
              class="chip"
              data-trilha=${e}
              ?data-ativo=${h.trilhas[e]!==!1}
              @click=${()=>O(e)}
            >
              ${s(e)}
            </button>
          `)}
        <button class="chip" title=${i.cronologia.limpar} @click=${k}>
          <kk-icon name="filter-off"></kk-icon>
        </button>
      </div>

      ${a.length===0?t`
            <kk-empty-state icon="timeline">
              ${m.length===0?i.cronologia.vazio:i.cronologia.semFiltro}
            </kk-empty-state>
          `:t`<div class="crono">${a.map(e=>M(e))}</div>`}
    `}};export{N as telaCronologia};