import{At as e,Dr as t,Et as n,Hr as r,Tr as i,Un as a}from"./index-BA1CMnt4.js";var o=500;function s(s){let c=``,l;function u(t){clearTimeout(l),l=setTimeout(()=>{(async()=>{let i=s.idDe(t);if(i===void 0)return;let a=c.trim(),o=s.chaveDe(t);a===``?(await e(o),s.lembrete().delete(i)):(await n({origem:s.origem,referencia:s.referenciaDe(t),titulo:s.tituloDe(t),conteudo:a,ref_chave:o}),s.lembrete().set(i,a)),r()})()},o)}return{get texto(){return c},abrir(e){clearTimeout(l),c=e},campo({item:e,id:n,rotulo:r,placeholder:o,apoio:s}){return t`
        <div class="rascunho">
          <div class="rascunho__cabecalho">
            <label for=${n}>${r}</label>
            <a href="#/caderno">${a.caderno.ver}</a>
          </div>
          ${s??i}
          <kk-textarea
            id=${n}
            rows="4"
            resize="vertical"
            placeholder=${o}
            .value=${c}
            @kk-input=${t=>{c=t.target.value,u(e)}}
          ></kk-textarea>
        </div>
      `}}}export{s as t};