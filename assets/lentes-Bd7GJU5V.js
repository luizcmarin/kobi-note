import{Dr as e,Hr as t,Tr as n,ct as r,dt as i,lt as a,st as o,ut as s}from"./index-BA1CMnt4.js";function c({aoAbrir:c,registrar:l,revelacao:u,frases:d,classes:f}){let p=-1,m=null,h=!1,g=!1,_=``;function v(e){p!==e.id&&(p=e.id??-1,m=null,h=!1,g=!1,_=``,c(e))}function y(e){g||e.id===void 0||(l(e.id),g=!0)}function b(e){h||m===null||(h=o(e,m),_=s(e,m)||(h?d().acerto:d().erro),h&&y(e),t())}function x(r){return e`
      <div class=${f.lentes}>
        ${a(r).map(r=>e`
            <button
              class="${f.lente} ${m===r.id?f.ativa:``}"
              ?disabled=${h}
              @click=${()=>{m=r.id,_=``,t()}}
            >
              <strong>${r.rotulo}</strong>
              ${(r.nota??``)===``?n:e`<small>${r.nota}</small>`}
            </button>
          `)}
      </div>
    `}return{largar(){p=-1},tela(t,r){return v(t),i(t)?e`
        <div class=${f.raiz}>
          <article class=${f.enunciado}>
            ${r} ${x(t)}
            ${_===``?n:e`<p class=${h?f.acerto:f.erro}>${_}</p>`}
            ${h?n:e`
                  <kk-button
                    variant="primary"
                    ?disabled=${m===null}
                    @click=${()=>b(t)}
                  >${d().conferir}</kk-button>
                `}
          </article>

          ${h?u(t):n}
        </div>
      `:(y(t),e`<div class=${f.raiz}>${u(t)}</div>`)},exemplos(t){let i=r(t);return i.length===0?n:e`
        <article class=${f.bloco}>
          <h2 class=${f.secao}>${d().exemplos}</h2>
          <ul class=${f.exemplos}>
            ${i.map(({nome:t,nota:r})=>e`
                <li>
                  <strong>${t}</strong>
                  ${(r??``)===``?n:e`<span>${r}</span>`}
                </li>
              `)}
          </ul>
        </article>
      `}}}export{c as t};