import{$n as e,B as t,C as n,Cn as r,Dr as i,En as a,F as o,G as s,H as c,Hr as l,I as u,L as d,M as f,N as p,P as ee,Qr as m,R as h,Sn as te,Tn as ne,U as g,Un as _,Ur as v,V as y,W as b,an as x,bn as S,dn as C,ei as w,fn as T,gn as E,hn as D,ln as O,lr as k,mn as A,on as j,pn as re,rn as ie,sn as M,un as N,vn as P,wn as F,xn as ae,yn as oe,z as I}from"./index-BA1CMnt4.js";import{t as L}from"./chunk.CYEPOZEY-P2ZOpT6H.js";import{t as R}from"./carga-w_HCzOtO.js";import{a as se,i as z,n as B,r as V,t as H}from"./dados-CliwaK2I.js";function U(e){return e.target.value}function W({frases:e,acoes:n,tipos:r,eventos:i,salvarEvento:a,excluirEvento:c,salvarTipo:te,excluirTipo:ne,tipoFixo:g=()=>{},recarregar:_,notificar:v}){let x=null,S=!1,C=null;function E(e){x=e,l()}function D(e){C=e,l()}function O(e){S=e,D(null)}function k(e){x!==null&&(x={...x,...e})}function A(e){C!==null&&(C={...C,...e})}function j(e,t){E(o(e,d(r()),t))}function re(){return x===null?S?(C===null?O(!1):D(null),!0):!1:(E(null),!0)}async function ie(){if(x===null)return;let t=u({...x,tipoId:x.tipoId??d(r())},e().semTitulo);if(t===null)v(e().dataInvalida,`warning`);else{try{await a(t)}catch(t){console.error(`Calendário: a gravação do evento falhou.`,t),v(e().eventoNaoSalvo,`danger`);return}x=null,v(e().eventoSalvo),await _()}}async function M(t){await b(n(),{titulo:e().excluirEvento,texto:e().excluirTexto,rotuloConfirmar:n().excluir,variante:`danger`,operacao:()=>c(t),feito:e().eventoExcluido,falha:e().eventoNaoExcluido,avisar:v})&&(x=null,await _())}function N(e,t,n,r){return e?w:m`
      <kk-input
        type="time"
        label=${t}
        .value=${n}
        @kk-change=${e=>r(U(e))}
      ></kk-input>
    `}function P(t){return m`
      <kk-dialog
        open
        label=${t.id>0?e().editarEvento:e().novoEvento}
        has-form
        @kk-after-hide=${()=>E(null)}
      >
        <div class="formulario">
          <kk-input
            label=${e().titulo}
            placeholder=${e().tituloPlaceholder}
            .value=${t.titulo}
            @kk-input=${e=>k({titulo:U(e)})}
          ></kk-input>

          <div>
            <span class="kk-agenda__rotulo">${e().tipo}</span>
            <div class="kk-agenda__escolha">
              ${r().map(e=>m`
                  <button
                    class="kk-agenda__chip"
                    ?data-ativo=${t.tipoId===e.id}
                    @click=${()=>{k({tipoId:e.id??null}),l()}}
                  >
                    ${F(e)} ${e.nome}
                  </button>
                `)}
            </div>
          </div>

          <kk-switch
            ?checked=${t.diaInteiro}
            @kk-change=${e=>{k({diaInteiro:e.target.checked}),l()}}
          >
            ${e().diaInteiro}
          </kk-switch>

          <div class="formulario__par">
            <kk-input
              type="date"
              label=${e().dataInicio}
              .value=${t.dataInicio}
              @kk-change=${e=>{let n=U(e),r=x?.dataFim??t.dataFim;k({dataInicio:n,dataFim:r<n?n:r}),l()}}
            ></kk-input>
            ${N(t.diaInteiro,e().horaInicio,t.horaInicio,e=>k({horaInicio:e}))}
          </div>

          <div class="formulario__par">
            <kk-input
              type="date"
              label=${e().dataFim}
              min=${t.dataInicio}
              .value=${t.dataFim}
              @kk-change=${e=>k({dataFim:U(e)})}
            ></kk-input>
            ${N(t.diaInteiro,e().horaFim,t.horaFim,e=>k({horaFim:e}))}
          </div>

          <kk-textarea
            rows="2"
            label=${e().descricao}
            placeholder=${e().descricaoPlaceholder}
            .value=${t.descricao}
            @kk-input=${e=>k({descricao:U(e)})}
          ></kk-textarea>
        </div>

        <div slot="footer" class="kk-agenda__rodape">
          ${t.id>0?m`
                <kk-button variant="danger" outline @click=${()=>{M(t.id)}}>
                  <kk-icon slot="prefix" name="trash"></kk-icon>${n().excluir}
                </kk-button>
              `:w}
          <kk-button @click=${()=>E(null)}>${n().cancelar}</kk-button>
          <kk-button variant="primary" @click=${()=>{ie()}}>
            <kk-icon slot="prefix" name="check"></kk-icon>${n().salvar}
          </kk-button>
        </div>
      </kk-dialog>
    `}function F(e){return m`<span
      class="kk-agenda__cor"
      style=${`background:${h[e.cor_chave]??``}`}
    ></span>`}async function ae(){if(C===null)return;let{id:t,nome:n,cor:i,icone:a}=C,o=t>0?y(r(),t):void 0;try{await te({...t>0?{id:t}:{},nome:n.trim()===``?e().tipoSemNome:n.trim(),cor_chave:i,icone:a,ordem:o?.ordem??f(r())},o)}catch(t){console.error(`Calendário: a gravação do tipo falhou.`,t),v(e().tipoNaoSalvo,`danger`);return}C=null,await _()}async function oe(t){let r=t.id;r!==void 0&&(p(i(),r)?await s(n(),{titulo:e().tipoEmUsoTitulo,texto:e().tipoEmUsoTexto,rotuloConfirmar:n().fechar}):await b(n(),{titulo:e().excluirTipo,texto:e().excluirTexto,rotuloConfirmar:n().excluir,variante:`danger`,operacao:()=>ne(r),falha:e().tipoNaoExcluido,avisar:v})&&await _())}function I(r){return m`
      <div class="formulario kk-agenda__cartao">
        <kk-input
          label=${e().tipoNome}
          .value=${r.nome}
          @kk-input=${e=>A({nome:U(e)})}
        ></kk-input>

        <div>
          <span class="kk-agenda__rotulo">${e().cor}</span>
          <div class="kk-agenda__escolha">
            ${Object.entries(h).map(([e,t])=>m`
                <button
                  class="kk-agenda__chip-de-cor"
                  ?data-ativo=${r.cor===e}
                  style=${`background:${t}`}
                  aria-label=${e}
                  @click=${()=>{A({cor:e}),l()}}
                ></button>
              `)}
          </div>
        </div>

        <div>
          <span class="kk-agenda__rotulo">${e().icone}</span>
          <div class="kk-agenda__escolha">
            ${Object.entries(t).map(([e,t])=>m`
                <button
                  class="kk-agenda__chip"
                  ?data-ativo=${r.icone===e}
                  aria-label=${e}
                  @click=${()=>{A({icone:e}),l()}}
                >
                  <kk-icon name=${t}></kk-icon>
                </button>
              `)}
          </div>
        </div>

        <div class="kk-agenda__acoes">
          <kk-button variant="primary" @click=${()=>{ae()}}>
            <kk-icon slot="prefix" name="check"></kk-icon>${n().salvar}
          </kk-button>
          <kk-button @click=${()=>D(null)}>${n().cancelar}</kk-button>
        </div>
      </div>
    `}function L(r){let i=g(r);return m`
      <div class="kk-agenda__tipo">
        ${F(r)}
        <kk-icon name=${t[r.icone]??`calendar-event`}></kk-icon>
        <span class="kk-agenda__nome">${r.nome}</span>
        <kk-icon-button
          name="pencil"
          label=${n().editar}
          @click=${()=>D({id:r.id??0,nome:r.nome,cor:r.cor_chave,icone:r.icone})}
        ></kk-icon-button>
        ${i===void 0?m`
              <kk-icon-button
                name="trash"
                label=${e().excluirTipo}
                @click=${()=>{oe(r)}}
              ></kk-icon-button>
            `:m`<kk-icon class="kk-agenda__fixo" name="lock" label=${i}></kk-icon>`}
      </div>
    `}function R(){return m`
      <kk-dialog
        open
        label=${e().tipos}
        ?has-form=${C!==null}
        @kk-after-hide=${()=>O(!1)}
      >
        ${C===null?m`
              <div class="kk-agenda__tipos">${r().map(L)}</div>

              <kk-button
                slot="footer"
                variant="primary"
                outline
                @click=${()=>D({id:0,nome:``,cor:`primary`,icone:`evento`})}
              >
                <kk-icon slot="prefix" name="plus"></kk-icon>${e().novoTipo}
              </kk-button>
            `:I(C)}
      </kk-dialog>
    `}return{novoEm:j,editar:e=>E(ee(e)),botoes:()=>m`
      <kk-icon-button
        name="tags"
        label=${e().tipos}
        @click=${()=>O(!0)}
      ></kk-icon-button>
      <kk-icon-button
        name="plus"
        label=${e().novoEvento}
        @click=${()=>j(T())}
      ></kk-icon-button>
    `,dialogos:()=>m`
      ${x===null?w:P(x)}
      ${S?R():w}
    `,aoVoltar:re}}function ce(){let e=e=>{e.stopPropagation(),e.preventDefault()};addEventListener(`click`,e,{capture:!0,once:!0}),setTimeout(()=>removeEventListener(`click`,e,{capture:!0}),0)}var le=5,ue=4,de=8,fe=350;function G({modulo:e,frases:t,periodo:n,dataLonga:i,eventos:o,tipo:s,abrirEvento:c,novoEm:u,trocar:d,gravar:f,recarregar:p,notificar:ee,redimensionavel:h=()=>!0}){let g=`semana`,_=new Date;function y(){let e=new Date().getFullYear(),t=new Set;for(let n=e-le;n<=e+le;n+=1)t.add(n);return t.add(_.getFullYear()),[...t].sort((e,t)=>e-t)}function b(e,t){_=new Date(e,t,1),l()}function k(){return m`
      <div class="chips" role="group" aria-label=${t().vista}>
        ${ae.map(e=>m`
            <button
              class="chip"
              ?data-ativo=${g===e}
              @click=${()=>{g=e,l()}}
            >
              ${t().vistas[e]}
            </button>
          `)}
      </div>

      <div class="calendario__salto">
        <kk-select
          label=${t().mes}
          size="small"
          .value=${String(_.getMonth())}
          @kk-change=${e=>b(_.getFullYear(),Number(e.target.value))}
        >
          ${t().meses.map((e,t)=>m`<kk-option value=${t}>${e}</kk-option>`)}
        </kk-select>

        <kk-select
          label=${t().ano}
          size="small"
          .value=${String(_.getFullYear())}
          @kk-change=${e=>b(Number(e.target.value),_.getMonth())}
        >
          ${y().map(e=>m`<kk-option value=${e}>${e}</kk-option>`)}
        </kk-select>
      </div>

      <div class="calendario__nav">
        <kk-icon-button
          name="chevron-left"
          label=${t().anterior}
          @click=${()=>{_=D(g,_,-1),l()}}
        ></kk-icon-button>
        <kk-button
          size="small"
          outline
          @click=${()=>{_=new Date,l()}}
        >
          ${t().hoje}
        </kk-button>
        <kk-icon-button
          name="chevron-right"
          label=${t().proximo}
          @click=${()=>{_=D(g,_,1),l()}}
        ></kk-icon-button>
        <span class="calendario__periodo">${n(g,_)}</span>
      </div>
    `}function I(e){return e.dia_inteiro===1?`${t().diaInteiro} \u2014 ${e.titulo}`:`${M(e.hora_inicio_min)} \u2013 ${M(e.hora_fim_min)} \u2014 ${e.titulo}`}function R(e){let t=s(e).cor;return m`
      <button
        class="pastilha"
        style=${`--cor-evento:${t};--cor-evento-texto:${L(t)}`}
        title=${I(e)}
        @click=${()=>c(e)}
      >
        ${e.dia_inteiro===1?w:m`<span class="pastilha__hora">${M(e.hora_inicio_min)}</span>`}
        <span class="pastilha__titulo">${e.titulo}</span>
      </button>
    `}function se(e){let n=s(e).cor,{nome:r,icone:i}=s(e);return m`
      <button class="evento" style=${`--cor-evento:${n}`} @click=${()=>c(e)}>
        <span class="evento__quando">
          ${e.dia_inteiro===1?t().diaInteiro:`${M(e.hora_inicio_min)} \u2013 ${M(e.hora_fim_min)}`}
        </span>
        <span class="evento__titulo">
          <kk-icon name=${i}></kk-icon>${e.titulo}
        </span>
        ${r===void 0?w:m`<span class="evento__tipo">${r}</span>`}
        ${e.descricao===``?w:m`<span class="evento__descricao">${e.descricao}</span>`}
      </button>
    `}function z(e){return e.id!==void 0&&e.dia_inteiro===0&&x(e)===ie(e)}function B(e){return z(e)&&h(e)}let V=null,H;function U(e,t,n){let r=A(t);return{...e,data_inicio_epoch:r,data_fim_epoch:r,hora_inicio_min:n.inicioMin,hora_fim_min:n.fimMin}}function W(e){return{inicioMin:e.hora_inicio_min,fimMin:e.hora_fim_min}}function G(e,t){return e.data_inicio_epoch===t.data_inicio_epoch&&e.hora_inicio_min===t.hora_inicio_min&&e.hora_fim_min===t.hora_fim_min}function K(){if(V===null||!V.ativo)return o();let{previa:e}=V;return o().map(t=>t.id===e.id?e:t)}function q(e,t){if(V!==null||!t.isPrimary||t.button!==0||!z(e))return;let n=t.currentTarget,r=n.closest(`.grade__coluna`),i=n.closest(`.grade`);if(r===null||i===null)return;let a=[...i.querySelectorAll(`.grade__coluna`)].map(e=>{let t=e.getBoundingClientRect();return{dia:e.dataset.dia??``,esquerda:t.left,direita:t.right}});V={evento:e,modo:t.target.closest(`.grade__evento-alca`)===null||!B(e)?`mover`:`redimensionar`,ponteiro:t.pointerId,toque:t.pointerType===`touch`,x:t.clientX,y:t.pageY,alturaDaColuna:r.getBoundingClientRect().height,colunas:a,ativo:!1,desfeito:!1,previa:e},addEventListener(`pointermove`,J),addEventListener(`pointerup`,Y),addEventListener(`pointercancel`,X),addEventListener(`keydown`,Z),V.toque&&(H=setTimeout(()=>{V!==null&&(V.ativo=!0,l())},fe))}function J(e){if(V===null||e.pointerId!==V.ponteiro||V.desfeito)return;let t=e.clientX-V.x,n=e.pageY-V.y,r=!1;if(!V.ativo){if(V.toque){Math.hypot(t,n)>de&&Q();return}if(Math.hypot(t,n)<ue)return;V.ativo=!0,r=!0}e.preventDefault();let{evento:i}=V,o=a(n,V.alturaDaColuna),s;s=V.modo===`redimensionar`?U(i,x(i),C(W(i),o)):U(i,V.colunas[re(V.colunas,e.clientX)]?.dia||x(i),S(W(i),o)),!r&&G(s,V.previa)||(V.previa=s,l())}function Y(e){if(V===null||e.pointerId!==V.ponteiro)return;let{ativo:t,evento:n,previa:r}=V;if(Q(),t){if(ce(),G(r,n)){l();return}_e(r,!1)}}function X(e){if(V===null||e.pointerId!==V.ponteiro)return;let t=V.ativo;Q(),t&&l()}function Z(e){e.key!==`Escape`||V===null||!V.ativo||(e.preventDefault(),V.desfeito=!0,V.previa=V.evento,l())}function Q(){clearTimeout(H),removeEventListener(`pointermove`,J),removeEventListener(`pointerup`,Y),removeEventListener(`pointercancel`,X),removeEventListener(`keydown`,Z),V=null}let pe={handleEvent(e){V?.ativo===!0&&e.preventDefault()},passive:!1};function me(e){V?.toque===!0&&e.preventDefault()}function he(e,t){if(!t.altKey||V!==null||!z(e)||t.key!==`ArrowUp`&&t.key!==`ArrowDown`||t.shiftKey&&!B(e))return;t.preventDefault();let n=t.key===`ArrowUp`?-15:15,r=t.shiftKey?C(W(e),n):S(W(e),n),i=U(e,x(e),r);G(i,e)||_e(i,!0)}function ge(e){e!==void 0&&queueMicrotask(()=>{document.querySelector(`.grade__evento[data-id="${e}"]`)?.focus()})}async function _e(e,n){d(e),l(),n&&ge(e.id);try{await f(e)}catch(e){console.error(`Calendário: a gravação do novo horário falhou.`,e),ee(t().eventoNaoMovido,`danger`)}try{await p(),n&&ge(e.id)}catch(e){console.error(`Calendário: a releitura depois de mover o evento falhou.`,e)}}function ve(e,n,r){let i=r.get(e.dia)??[];return m`
      <div class="mes__celula" ?data-fora=${!e.doMes} ?data-hoje=${e.dia===n}>
        <button
          class="mes__numero"
          aria-label=${t().novoEm(e.dia)}
          @click=${()=>u(e.dia)}
        >
          ${e.numero}
        </button>
        <div class="mes__eventos">${i.map(e=>R(e))}</div>
      </div>
    `}function ye(){let e=T(),n=j(O(_)),r=E(o(),n.map(e=>e.dia));return m`
      <div class="mes">
        ${t().semana.map(e=>m`<span class="mes__cabecalho">${e}</span>`)}
        ${n.map(t=>ve(t,e,r))}
      </div>
    `}let $=null;v(e,()=>{$=null});function be(){return document.querySelector(`.barra`)?.getBoundingClientRect().height??0}function xe(e){let t=`${g}:${e.map(e=>e.dia).join(`,`)}`;if($===t)return;$=t;let n=T();if(!e.some(e=>e.dia===n))return;let r=P();r!==null&&queueMicrotask(()=>{let e=document.querySelector(`.grade__coluna`);if(e===null)return;let t=e.getBoundingClientRect(),n=t.top+scrollY+t.height*r-be()-innerHeight/3;scrollTo({top:Math.max(n,0),behavior:`smooth`})})}function Se(e){let n=te(),r=T(),i=E(K(),e.map(e=>e.dia)),a=P(),o=V?.ativo===!0?V.evento.id:void 0;return xe(e),m`
      <div
        class="grade"
        style=${`--colunas:${e.length}`}
        ?data-arrastando=${o!==void 0}
      >
        <span class="grade__canto"></span>
        ${e.map(e=>m`
            <span class="grade__dia" ?data-hoje=${e.dia===r}>
              ${t().semana[e.semana]} ${e.numero}
            </span>
          `)}

        <div class="grade__horas">
          ${n.map(e=>m`<span class="grade__hora">${M(e*60)}</span>`)}
        </div>

        ${e.map(e=>{let l=i.get(e.dia)??[],d=l.filter(e=>e.dia_inteiro===1),f=l.filter(e=>e.dia_inteiro===0),p=F(f.map(e=>({inicioMin:e.hora_inicio_min,fimMin:e.hora_fim_min})));return m`
            <div class="grade__coluna" data-dia=${e.dia}>
              ${a===null||e.dia!==r?w:m`<span class="grade__agora" style=${`top:${a*100}%`}></span>`}

              ${n.map(n=>m`
                  <button
                    class="grade__vaga"
                    aria-label=${t().novoAs(t().semana[e.semana]??``,M(n*60))}
                    @click=${()=>u(e.dia,n*60)}
                  ></button>
                `)}

              ${d.length===0?w:m`
                    <div class="grade__inteiros">
                      ${d.map(e=>R(e))}
                    </div>
                  `}

              ${f.map((e,n)=>{let r=p[n];if(r===void 0)return w;let i=100/r.colunas,a=z(e);return m`
                  <button
                    class="grade__evento"
                    style=${`--cor-evento:${s(e).cor};--cor-evento-texto:${L(s(e).cor)};top:${r.topo*100}%;height:${r.altura*100}%;inset-inline-start:calc(${r.coluna*i}% + 1px);width:calc(${i}% - 2px)`}
                    data-id=${e.id??w}
                    ?data-movel=${a}
                    ?data-arrastando=${o!==void 0&&e.id===o}
                    title=${a?`${I(e)}
${t().dicaDoArraste}`:I(e)}
                    aria-keyshortcuts=${a?`Alt+ArrowUp Alt+ArrowDown Alt+Shift+ArrowUp Alt+Shift+ArrowDown`:w}
                    @click=${()=>c(e)}
                    @pointerdown=${t=>q(e,t)}
                    @keydown=${t=>he(e,t)}
                    @touchmove=${pe}
                    @contextmenu=${me}
                  >
                    <span class="grade__evento-hora">${M(e.hora_inicio_min)}</span>
                    <span class="grade__evento-titulo">${e.titulo}</span>
                    ${B(e)?m`<span class="grade__evento-alca" aria-hidden="true"></span>`:w}
                  </button>
                `})}
            </div>
          `})}
      </div>
    `}function Ce(){let e=T(_);return Se(r(_).filter(t=>t.dia===e))}function we(){return Se(r(_))}function Te(){let e=T(),n=ne(_.getFullYear()),r=E(o(),n.flatMap(e=>e.celulas.map(e=>e.dia)));return m`
      <div class="ano">
        ${n.map((n,i)=>m`
            <div class="ano__mes">
              <button
                class="ano__titulo"
                @click=${()=>{_=new Date(A(`${n.mes}-01`)),g=`mes`,l()}}
              >
                ${t().meses[i]}
              </button>

              <div class="ano__grade">
                ${t().semanaInicial.map(e=>m`<span class="ano__cabecalho">${e}</span>`)}
                ${n.celulas.map(n=>{let i=(r.get(n.dia)??[]).length;return m`
                    <button
                      class="ano__dia"
                      ?data-fora=${!n.doMes}
                      ?data-hoje=${n.dia===e}
                      ?data-com-evento=${i>0}
                      title=${i===0?``:t().eventos(i)}
                      @click=${()=>{_=new Date(A(n.dia)),g=`dia`,l()}}
                    >
                      ${n.numero}
                    </button>
                  `})}
              </div>
            </div>
          `)}
      </div>
    `}function Ee(){let e=[...E(o(),N(oe(`agenda`,_))).entries()].filter(([,e])=>e.length>0);return e.length===0?m`
        <kk-empty-state icon="calendar">
          ${t().semEventos}
        </kk-empty-state>
      `:m`
      <div class="calendario-agenda">
        ${e.map(([e,t])=>m`
            <div class="calendario-agenda__dia">
              <span class="calendario-agenda__data">${i(e)}</span>
              ${t.map(e=>se(e))}
            </div>
          `)}
      </div>
    `}function De(){return g===`dia`?Ce():g===`semana`?we():g===`mes`?ye():g===`ano`?Te():Ee()}return{barra:k,vistaAtual:De}}var K=[],q=[];async function J(){let e=await H();K=e.tipos,q=e.eventos,l()}var Y=new R(`Calendário`,J),X=W({frases:()=>({..._.calendario,semTitulo:_.acervo.semTitulo,excluirTexto:_.acervo.excluirTexto}),acoes:()=>_.acoes,tipos:()=>K,eventos:()=>q,salvarEvento:e=>z({...e}),excluirEvento:B,salvarTipo:(e,t)=>se({...t,...e}),excluirTipo:V,recarregar:J,notificar:n}),Z=G({modulo:`calendario`,frases:()=>_.calendario,periodo:k,dataLonga:e,eventos:()=>q,tipo:e=>({cor:g(K,e.tipo_id),icone:I(K,e.tipo_id),nome:y(K,e.tipo_id)?.nome}),abrirEvento:X.editar,novoEm:X.novoEm,trocar:e=>{q=q.map(t=>t.id===e.id?e:t)},gravar:async e=>{await z({...c(e)})},recarregar:J,notificar:n}),Q={aoVoltar:X.aoVoltar,acoes(){return Y.terminou?X.botoes():void 0},conteudo(){let e=Y.espera();return e===null?i`${Z.barra()} ${Z.vistaAtual()} ${X.dialogos()}`:e}};export{Q as telaCalendario};