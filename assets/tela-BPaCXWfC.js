import{$n as e,A as t,B as n,C as r,D as i,E as a,Fr as o,I as ee,Ir as te,Jn as s,L as c,M as l,Mr as u,N as d,Nr as f,O as ne,On as p,P as m,R as h,Rn as re,S as ie,T as ae,U as oe,W as se,_r as g,b as _,er as v,hr as y,j as ce,k as le,nr as b,or as x,q as S,rr as C,sr as ue,tr as w,ur as T,w as de,x as fe}from"./index-j-cRtnq5.js";import{t as pe}from"./chunk.CYEPOZEY-P2ZOpT6H.js";import{t as E}from"./carga-DB7Q1hpK.js";import{n as D,t as O}from"./dialogo-Bu_Ag0iW.js";import{a as me,c as k,d as A,f as j,i as M,l as N,n as P,o as F,p as I,r as L,s as R,t as z,u as he}from"./dados-Cd0LIc1c.js";function ge(){let e=e=>{e.stopPropagation(),e.preventDefault()};addEventListener(`click`,e,{capture:!0,once:!0}),setTimeout(()=>removeEventListener(`click`,e,{capture:!0}),0)}var _e=5,ve=4,ye=8,be=350;function B({modulo:e,frases:s,periodo:p,dataLonga:re,eventos:g,tipo:v,abrirEvento:y,novoEm:b,trocar:x,gravar:S,recarregar:C,notificar:ue,redimensionavel:w=()=>!0}){let T=`semana`,E=new Date;function D(){let e=new Date().getFullYear(),t=new Set;for(let n=e-_e;n<=e+_e;n+=1)t.add(n);return t.add(E.getFullYear()),[...t].sort((e,t)=>e-t)}function O(e,t){E=new Date(e,t,1),u()}function me(){return f`
      <div class="chips" role="group" aria-label=${s().vista}>
        ${fe.map(e=>f`
            <button
              class="chip"
              ?data-ativo=${T===e}
              @click=${()=>{T=e,u()}}
            >
              ${s().vistas[e]}
            </button>
          `)}
      </div>

      <div class="calendario__salto">
        <kk-select
          label=${s().mes}
          size="small"
          .value=${String(E.getMonth())}
          @kk-change=${e=>O(E.getFullYear(),Number(e.target.value))}
        >
          ${s().meses.map((e,t)=>f`<kk-option value=${t}>${e}</kk-option>`)}
        </kk-select>

        <kk-select
          label=${s().ano}
          size="small"
          .value=${String(E.getFullYear())}
          @kk-change=${e=>O(Number(e.target.value),E.getMonth())}
        >
          ${D().map(e=>f`<kk-option value=${e}>${e}</kk-option>`)}
        </kk-select>
      </div>

      <div class="calendario__nav">
        <kk-icon-button
          name="chevron-left"
          label=${s().anterior}
          @click=${()=>{E=a(T,E,-1),u()}}
        ></kk-icon-button>
        <kk-button
          size="small"
          outline
          @click=${()=>{E=new Date,u()}}
        >
          ${s().hoje}
        </kk-button>
        <kk-icon-button
          name="chevron-right"
          label=${s().proximo}
          @click=${()=>{E=a(T,E,1),u()}}
        ></kk-icon-button>
        <span class="calendario__periodo">${p(T,E)}</span>
      </div>
    `}function k(e){return e.dia_inteiro===1?`${s().diaInteiro} \u2014 ${e.titulo}`:`${r(e.hora_inicio_min)} \u2013 ${r(e.hora_fim_min)} \u2014 ${e.titulo}`}function A(e){let t=v(e).cor;return f`
      <button
        class="pastilha"
        style=${`--cor-evento:${t};--cor-evento-texto:${pe(t)}`}
        title=${k(e)}
        @click=${()=>y(e)}
      >
        ${e.dia_inteiro===1?o:f`<span class="pastilha__hora">${r(e.hora_inicio_min)}</span>`}
        <span class="pastilha__titulo">${e.titulo}</span>
      </button>
    `}function j(e){let t=v(e).cor,{nome:n,icone:i}=v(e);return f`
      <button class="evento" style=${`--cor-evento:${t}`} @click=${()=>y(e)}>
        <span class="evento__quando">
          ${e.dia_inteiro===1?s().diaInteiro:`${r(e.hora_inicio_min)} \u2013 ${r(e.hora_fim_min)}`}
        </span>
        <span class="evento__titulo">
          <kk-icon name=${i}></kk-icon>${e.titulo}
        </span>
        ${n===void 0?o:f`<span class="evento__tipo">${n}</span>`}
        ${e.descricao===``?o:f`<span class="evento__descricao">${e.descricao}</span>`}
      </button>
    `}function M(e){return e.id!==void 0&&e.dia_inteiro===0&&_(e)===oe(e)}function N(e){return M(e)&&w(e)}let P=null,F;function I(e,t,n){let r=d(t);return{...e,data_inicio_epoch:r,data_fim_epoch:r,hora_inicio_min:n.inicioMin,hora_fim_min:n.fimMin}}function L(e){return{inicioMin:e.hora_inicio_min,fimMin:e.hora_fim_min}}function R(e,t){return e.data_inicio_epoch===t.data_inicio_epoch&&e.hora_inicio_min===t.hora_inicio_min&&e.hora_fim_min===t.hora_fim_min}function z(){if(P===null||!P.ativo)return g();let{previa:e}=P;return g().map(t=>t.id===e.id?e:t)}function he(e,t){if(P!==null||!t.isPrimary||t.button!==0||!M(e))return;let n=t.currentTarget,r=n.closest(`.grade__coluna`),i=n.closest(`.grade`);if(r===null||i===null)return;let a=[...i.querySelectorAll(`.grade__coluna`)].map(e=>{let t=e.getBoundingClientRect();return{dia:e.dataset.dia??``,esquerda:t.left,direita:t.right}});P={evento:e,modo:t.target.closest(`.grade__evento-alca`)===null||!N(e)?`mover`:`redimensionar`,ponteiro:t.pointerId,toque:t.pointerType===`touch`,x:t.clientX,y:t.pageY,alturaDaColuna:r.getBoundingClientRect().height,colunas:a,ativo:!1,desfeito:!1,previa:e},addEventListener(`pointermove`,B),addEventListener(`pointerup`,V),addEventListener(`pointercancel`,H),addEventListener(`keydown`,U),P.toque&&(F=setTimeout(()=>{P!==null&&(P.ativo=!0,u())},be))}function B(e){if(P===null||e.pointerId!==P.ponteiro||P.desfeito)return;let t=e.clientX-P.x,n=e.pageY-P.y,r=!1;if(!P.ativo){if(P.toque){Math.hypot(t,n)>ye&&W();return}if(Math.hypot(t,n)<ve)return;P.ativo=!0,r=!0}e.preventDefault();let{evento:i}=P,a=ce(n,P.alturaDaColuna),o;o=P.modo===`redimensionar`?I(i,_(i),le(L(i),a)):I(i,P.colunas[c(P.colunas,e.clientX)]?.dia||_(i),de(L(i),a)),!r&&R(o,P.previa)||(P.previa=o,u())}function V(e){if(P===null||e.pointerId!==P.ponteiro)return;let{ativo:t,evento:n,previa:r}=P;if(W(),t){if(ge(),R(r,n)){u();return}Y(r,!1)}}function H(e){if(P===null||e.pointerId!==P.ponteiro)return;let t=P.ativo;W(),t&&u()}function U(e){e.key!==`Escape`||P===null||!P.ativo||(e.preventDefault(),P.desfeito=!0,P.previa=P.evento,u())}function W(){clearTimeout(F),removeEventListener(`pointermove`,B),removeEventListener(`pointerup`,V),removeEventListener(`pointercancel`,H),removeEventListener(`keydown`,U),P=null}let G={handleEvent(e){P?.ativo===!0&&e.preventDefault()},passive:!1};function K(e){P?.toque===!0&&e.preventDefault()}function q(e,t){if(!t.altKey||P!==null||!M(e)||t.key!==`ArrowUp`&&t.key!==`ArrowDown`||t.shiftKey&&!N(e))return;t.preventDefault();let n=t.key===`ArrowUp`?-15:15,r=t.shiftKey?le(L(e),n):de(L(e),n),i=I(e,_(e),r);R(i,e)||Y(i,!0)}function J(e){e!==void 0&&queueMicrotask(()=>{document.querySelector(`.grade__evento[data-id="${e}"]`)?.focus()})}async function Y(e,t){x(e),u(),t&&J(e.id);try{await S(e)}catch(e){console.error(`Calendário: a gravação do novo horário falhou.`,e),ue(s().eventoNaoMovido,`danger`)}try{await C(),t&&J(e.id)}catch(e){console.error(`Calendário: a releitura depois de mover o evento falhou.`,e)}}function X(e,t,n){let r=n.get(e.dia)??[];return f`
      <div class="mes__celula" ?data-fora=${!e.doMes} ?data-hoje=${e.dia===t}>
        <button
          class="mes__numero"
          aria-label=${s().novoEm(e.dia)}
          @click=${()=>b(e.dia)}
        >
          ${e.numero}
        </button>
        <div class="mes__eventos">${r.map(e=>A(e))}</div>
      </div>
    `}function Z(){let e=m(),t=l(ae(E)),n=h(g(),t.map(e=>e.dia));return f`
      <div class="mes">
        ${s().semana.map(e=>f`<span class="mes__cabecalho">${e}</span>`)}
        ${t.map(t=>X(t,e,n))}
      </div>
    `}let Q=null;te(e,()=>{Q=null});function xe(){return document.querySelector(`.barra`)?.getBoundingClientRect().height??0}function Se(e){let t=`${T}:${e.map(e=>e.dia).join(`,`)}`;if(Q===t)return;Q=t;let n=m();if(!e.some(e=>e.dia===n))return;let r=ne();r!==null&&queueMicrotask(()=>{let e=document.querySelector(`.grade__coluna`);if(e===null)return;let t=e.getBoundingClientRect(),n=t.top+scrollY+t.height*r-xe()-innerHeight/3;scrollTo({top:Math.max(n,0),behavior:`smooth`})})}function $(e){let n=t(),i=m(),a=h(z(),e.map(e=>e.dia)),te=ne(),c=P?.ativo===!0?P.evento.id:void 0;return Se(e),f`
      <div
        class="grade"
        style=${`--colunas:${e.length}`}
        ?data-arrastando=${c!==void 0}
      >
        <span class="grade__canto"></span>
        ${e.map(e=>f`
            <span class="grade__dia" ?data-hoje=${e.dia===i}>
              ${s().semana[e.semana]} ${e.numero}
            </span>
          `)}

        <div class="grade__horas">
          ${n.map(e=>f`<span class="grade__hora">${r(e*60)}</span>`)}
        </div>

        ${e.map(e=>{let t=a.get(e.dia)??[],l=t.filter(e=>e.dia_inteiro===1),u=t.filter(e=>e.dia_inteiro===0),d=ee(u.map(e=>({inicioMin:e.hora_inicio_min,fimMin:e.hora_fim_min})));return f`
            <div class="grade__coluna" data-dia=${e.dia}>
              ${te===null||e.dia!==i?o:f`<span class="grade__agora" style=${`top:${te*100}%`}></span>`}

              ${n.map(t=>f`
                  <button
                    class="grade__vaga"
                    aria-label=${s().novoAs(s().semana[e.semana]??``,r(t*60))}
                    @click=${()=>b(e.dia,t*60)}
                  ></button>
                `)}

              ${l.length===0?o:f`
                    <div class="grade__inteiros">
                      ${l.map(e=>A(e))}
                    </div>
                  `}

              ${u.map((e,t)=>{let n=d[t];if(n===void 0)return o;let i=100/n.colunas,a=M(e);return f`
                  <button
                    class="grade__evento"
                    style=${`--cor-evento:${v(e).cor};--cor-evento-texto:${pe(v(e).cor)};top:${n.topo*100}%;height:${n.altura*100}%;inset-inline-start:calc(${n.coluna*i}% + 1px);width:calc(${i}% - 2px)`}
                    data-id=${e.id??o}
                    ?data-movel=${a}
                    ?data-arrastando=${c!==void 0&&e.id===c}
                    title=${a?`${k(e)}
${s().dicaDoArraste}`:k(e)}
                    aria-keyshortcuts=${a?`Alt+ArrowUp Alt+ArrowDown Alt+Shift+ArrowUp Alt+Shift+ArrowDown`:o}
                    @click=${()=>y(e)}
                    @pointerdown=${t=>he(e,t)}
                    @keydown=${t=>q(e,t)}
                    @touchmove=${G}
                    @contextmenu=${K}
                  >
                    <span class="grade__evento-hora">${r(e.hora_inicio_min)}</span>
                    <span class="grade__evento-titulo">${e.titulo}</span>
                    ${N(e)?f`<span class="grade__evento-alca" aria-hidden="true"></span>`:o}
                  </button>
                `})}
            </div>
          `})}
      </div>
    `}function Ce(){let e=m(E);return $(n(E).filter(t=>t.dia===e))}function we(){return $(n(E))}function Te(){let e=m(),t=se(E.getFullYear()),n=h(g(),t.flatMap(e=>e.celulas.map(e=>e.dia)));return f`
      <div class="ano">
        ${t.map((t,r)=>f`
            <div class="ano__mes">
              <button
                class="ano__titulo"
                @click=${()=>{E=new Date(d(`${t.mes}-01`)),T=`mes`,u()}}
              >
                ${s().meses[r]}
              </button>

              <div class="ano__grade">
                ${s().semanaInicial.map(e=>f`<span class="ano__cabecalho">${e}</span>`)}
                ${t.celulas.map(t=>{let r=(n.get(t.dia)??[]).length;return f`
                    <button
                      class="ano__dia"
                      ?data-fora=${!t.doMes}
                      ?data-hoje=${t.dia===e}
                      ?data-com-evento=${r>0}
                      title=${r===0?``:s().eventos(r)}
                      @click=${()=>{E=new Date(d(t.dia)),T=`dia`,u()}}
                    >
                      ${t.numero}
                    </button>
                  `})}
              </div>
            </div>
          `)}
      </div>
    `}function Ee(){let e=[...h(g(),ie(i(`agenda`,E))).entries()].filter(([,e])=>e.length>0);return e.length===0?f`
        <div class="vazio">
          <kk-icon class="vazio__icone" name="calendar"></kk-icon>
          <p>${s().semEventos}</p>
        </div>
      `:f`
      <div class="calendario-agenda">
        ${e.map(([e,t])=>f`
            <div class="calendario-agenda__dia">
              <span class="calendario-agenda__data">${re(e)}</span>
              ${t.map(e=>j(e))}
            </div>
          `)}
      </div>
    `}function De(){return T===`dia`?Ce():T===`semana`?we():T===`mes`?Z():T===`ano`?Te():Ee()}return{barra:me,vistaAtual:De}}var V=[],H=[],U=null,W=!1,G=null;async function K(){let e=await L();V=e.tipos,H=e.eventos,u()}var q=new E(`Calendário`,async()=>{await K()});function J(t){U={id:t.id??0,titulo:t.titulo,tipoId:t.tipo_id,diaInteiro:t.dia_inteiro===1,dataInicio:v(t),horaInicio:b(t.hora_inicio_min),dataFim:e(t),horaFim:b(t.hora_fim_min),descricao:t.descricao},u()}function Y(e,t){let n=t??480;U={id:0,titulo:``,tipoId:j(V),diaInteiro:t===void 0,dataInicio:e,horaInicio:b(n),horaFim:b(Math.min(n+60,w)),dataFim:e,descricao:``},u()}var X=B({modulo:`calendario`,frases:()=>p.calendario,periodo:s,dataLonga:re,eventos:()=>H,tipo:e=>({cor:M(V,e.tipo_id),icone:R(V,e.tipo_id),nome:I(V,e.tipo_id)?.nome}),abrirEvento:J,novoEm:Y,trocar:e=>{H=H.map(t=>t.id===e.id?e:t)},gravar:async e=>{await N({...e.id===void 0?{}:{id:e.id},titulo:e.titulo,tipo_id:e.tipo_id,data_inicio_epoch:e.data_inicio_epoch,hora_inicio_min:e.hora_inicio_min,data_fim_epoch:e.data_fim_epoch,hora_fim_min:e.hora_fim_min,dia_inteiro:e.dia_inteiro,descricao:e.descricao})},recarregar:K,notificar:S});function Z(e){U!==null&&(U={...U,...e})}function Q(e){G!==null&&(G={...G,...e})}async function xe(e){if(!x(e.dataInicio)){S(p.calendario.dataInvalida,`warning`);return}let t=!x(e.dataFim)||e.dataFim<e.dataInicio?e.dataInicio:e.dataFim,n=+!!e.diaInteiro,r=C(e.horaInicio),i=C(e.horaFim),a=t===e.dataInicio&&i<r?r:i;try{await N({...e.id>0?{id:e.id}:{},titulo:e.titulo.trim()===``?p.acervo.semTitulo:e.titulo.trim(),tipo_id:e.tipoId??j(V),data_inicio_epoch:T(e.dataInicio),hora_inicio_min:n===1?0:r,data_fim_epoch:T(t),hora_fim_min:n===1?w:a,dia_inteiro:n,descricao:e.descricao.trim()})}catch(e){console.error(`Calendário: a gravação do evento falhou.`,e),S(p.calendario.eventoNaoSalvo,`danger`);return}U=null,S(p.calendario.eventoSalvo),await K()}async function Se(e){await D({titulo:p.calendario.excluirEvento,texto:p.acervo.excluirTexto,rotuloConfirmar:p.acoes.excluir,variante:`danger`,operacao:()=>me(e.id),feito:p.calendario.eventoExcluido,falha:p.calendario.eventoNaoExcluido})&&(U=null,await K())}function $(e){return g`
    <kk-dialog
      open
      label=${e.id>0?p.calendario.editarEvento:p.calendario.novoEvento}
      has-form
      @kk-after-hide=${()=>{U=null,u()}}
    >
      <div class="formulario">
        <kk-input
          label=${p.calendario.titulo}
          placeholder=${p.calendario.tituloPlaceholder}
          .value=${e.titulo}
          @kk-input=${e=>{Z({titulo:e.target.value})}}
        ></kk-input>

        <div>
          <span class="formulario__rotulo">${p.calendario.tipo}</span>
          <div class="tipos-escolha">
            ${V.map(t=>g`
                <button
                  class="tipo-chip"
                  ?data-ativo=${e.tipoId===t.id}
                  @click=${()=>{Z({tipoId:t.id??null}),u()}}
                >
                  <span
                    class="tipo-chip__cor"
                    style=${`background:${z[t.cor_chave]??``}`}
                  ></span>
                  ${t.nome}
                </button>
              `)}
          </div>
        </div>

        <kk-switch
          ?checked=${e.diaInteiro}
          @kk-change=${e=>{Z({diaInteiro:e.target.checked}),u()}}
        >
          ${p.calendario.diaInteiro}
        </kk-switch>

        <div class="formulario__par">
          <kk-input
            type="date"
            label=${p.calendario.dataInicio}
            .value=${e.dataInicio}
            @kk-change=${t=>{let n=t.target.value,r=U?.dataFim??e.dataFim;Z({dataInicio:n,dataFim:r<n?n:r}),u()}}
          ></kk-input>
          ${e.diaInteiro?y:g`
                <kk-input
                  type="time"
                  label=${p.calendario.horaInicio}
                  .value=${e.horaInicio}
                  @kk-change=${e=>{Z({horaInicio:e.target.value})}}
                ></kk-input>
              `}
        </div>

        <div class="formulario__par">
          <kk-input
            type="date"
            label=${p.calendario.dataFim}
            min=${e.dataInicio}
            .value=${e.dataFim}
            @kk-change=${e=>{Z({dataFim:e.target.value})}}
          ></kk-input>
          ${e.diaInteiro?y:g`
                <kk-input
                  type="time"
                  label=${p.calendario.horaFim}
                  .value=${e.horaFim}
                  @kk-change=${e=>{Z({horaFim:e.target.value})}}
                ></kk-input>
              `}
        </div>

        <kk-textarea
          rows="2"
          label=${p.calendario.descricao}
          placeholder=${p.calendario.descricaoPlaceholder}
          .value=${e.descricao}
          @kk-input=${e=>{Z({descricao:e.target.value})}}
        ></kk-textarea>
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${e.id>0?g`
              <kk-button variant="danger" outline @click=${()=>void Se(e)}>
                <kk-icon slot="prefix" name="trash"></kk-icon>${p.acoes.excluir}
              </kk-button>
            `:y}
        <kk-button
          @click=${()=>{U=null,u()}}
        >
          ${p.acoes.cancelar}
        </kk-button>
        <kk-button
          variant="primary"
          @click=${()=>{U!==null&&xe(U)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${p.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}async function Ce(e){let t=e.nome.trim()===``?p.calendario.tipoSemNome:e.nome.trim(),n=e.id>0?I(V,e.id):void 0;try{await he({...n??{ordem:k(V)},...e.id>0?{id:e.id}:{},nome:t,cor_chave:e.cor,icone:e.icone})}catch(e){console.error(`Calendário: a gravação do tipo falhou.`,e),S(p.calendario.tipoNaoSalvo,`danger`);return}G=null,await K()}async function we(e){let t=e.id;t!==void 0&&(A(H,t)?await O({titulo:p.calendario.tipoEmUsoTitulo,texto:p.calendario.tipoEmUsoTexto,rotuloConfirmar:p.acoes.fechar}):await D({titulo:p.calendario.excluirTipo,texto:p.acervo.excluirTexto,rotuloConfirmar:p.acoes.excluir,variante:`danger`,operacao:()=>F(t),falha:p.calendario.tipoNaoExcluido})&&await K())}function Te(e){return g`
    <div class="formulario formulario--cartao">
      <kk-input
        label=${p.calendario.tipoNome}
        .value=${e.nome}
        @kk-input=${e=>{Q({nome:e.target.value})}}
      ></kk-input>

      <div>
        <span class="formulario__rotulo">${p.calendario.cor}</span>
        <div class="tipos-escolha">
          ${Object.entries(z).map(([t,n])=>g`
              <button
                class="cor-chip"
                ?data-ativo=${e.cor===t}
                style=${`background:${n}`}
                aria-label=${t}
                @click=${()=>{Q({cor:t}),u()}}
              ></button>
            `)}
        </div>
      </div>

      <div>
        <span class="formulario__rotulo">${p.calendario.icone}</span>
        <div class="tipos-escolha">
          ${Object.entries(P).map(([t,n])=>g`
              <button
                class="tipo-chip"
                ?data-ativo=${e.icone===t}
                aria-label=${t}
                @click=${()=>{Q({icone:t}),u()}}
              >
                <kk-icon name=${n}></kk-icon>
              </button>
            `)}
        </div>
      </div>

      <div class="editor__acoes">
        <kk-button
          variant="primary"
          @click=${()=>{G!==null&&Ce(G)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${p.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{G=null,u()}}
        >
          ${p.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function Ee(){return g`
    <kk-dialog
      open
      label=${p.calendario.tipos}
      ?has-form=${G!==null}
      @kk-after-hide=${()=>{W=!1,G=null,u()}}
    >
      ${G===null?g`
            <div class="tipos-lista">
              ${V.map(e=>g`
                  <div class="tipo-linha">
                    <span
                      class="tipo-chip__cor"
                      style=${`background:${z[e.cor_chave]??``}`}
                    ></span>
                    <kk-icon name=${P[e.icone]??`calendar-event`}></kk-icon>
                    <span class="tipo-linha__nome">${e.nome}</span>
                    <kk-icon-button
                      name="pencil"
                      label=${p.acoes.editar}
                      @click=${()=>{G={id:e.id??0,nome:e.nome,cor:e.cor_chave,icone:e.icone},u()}}
                    ></kk-icon-button>
                    <kk-icon-button
                      name="trash"
                      label=${p.calendario.excluirTipo}
                      @click=${()=>void we(e)}
                    ></kk-icon-button>
                  </div>
                `)}
            </div>

            <kk-button
              slot="footer"
              variant="primary"
              outline
              @click=${()=>{G={id:0,nome:``,cor:`primary`,icone:`evento`},u()}}
            >
              <kk-icon slot="prefix" name="plus"></kk-icon>${p.calendario.novoTipo}
            </kk-button>
          `:Te(G)}
    </kk-dialog>
  `}var De={aoVoltar(){return U===null?W?(G===null?W=!1:G=null,u(),!0):!1:(U=null,u(),!0)},acoes(){if(q.terminou)return g`
      <kk-icon-button
        name="tags"
        label=${p.calendario.tipos}
        @click=${()=>{W=!0,G=null,u()}}
      ></kk-icon-button>
      <kk-icon-button
        name="plus"
        label=${p.calendario.novoEvento}
        @click=${()=>Y(ue())}
      ></kk-icon-button>
    `},conteudo(){let e=q.espera();return e===null?g`
      ${X.barra()}
      ${X.vistaAtual()}
      ${U===null?y:$(U)}
      ${W?Ee():y}
    `:e}};export{De as telaCalendario};