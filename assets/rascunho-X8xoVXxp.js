import{Lt as e,Mr as t,On as n,Vt as r,_r as i,hr as a}from"./index-j-cRtnq5.js";var o=500;function s(s){let c=``,l;function u(n){clearTimeout(l),l=setTimeout(()=>{(async()=>{let i=s.idDe(n);if(i===void 0)return;let a=c.trim(),o=s.chaveDe(n);a===``?(await r(o),s.lembrete().delete(i)):(await e({origem:s.origem,referencia:s.referenciaDe(n),titulo:s.tituloDe(n),conteudo:a,ref_chave:o}),s.lembrete().set(i,a)),t()})()},o)}return{get texto(){return c},abrir(e){clearTimeout(l),c=e},campo({item:e,id:t,rotulo:r,placeholder:o,apoio:s}){return i`
        <div class="rascunho">
          <div class="rascunho__cabecalho">
            <label for=${t}>${r}</label>
            <a href="#/caderno">${n.caderno.ver}</a>
          </div>
          ${s??a}
          <kk-textarea
            id=${t}
            rows="4"
            resize="vertical"
            placeholder=${o}
            .value=${c}
            @kk-input=${t=>{c=t.target.value,u(e)}}
          ></kk-textarea>
        </div>
      `}}}export{s as t};