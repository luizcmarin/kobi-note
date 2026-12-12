import{v as e}from"./dados-B0lX104Q.js";import{C as t,D as n,Dr as r,Gr as i,Hr as a,Tr as o,Un as s,_r as c,br as l,er as u}from"./index-BA1CMnt4.js";import{t as d}from"./carga-w_HCzOtO.js";import{t as f}from"./foco-C3cOM4U_.js";import{n as p}from"./ref-CDuiUamX.js";import{t as m}from"./compartilhar-C7L8Ko0o.js";import{r as h,t as ee}from"./dialogo-F3NtWnQE.js";import{A as te,B as g,C as ne,D as _,E as re,F as ie,G as ae,H as v,I as oe,J as se,K as y,M as b,N as ce,P as le,Q as x,R as ue,S as de,T as fe,U as S,V as C,W as pe,Y as me,Z as he,_ as ge,a as _e,b as ve,c as ye,d as w,g as be,h as xe,i as Se,j as Ce,k as T,l as we,m as Te,n as Ee,o as De,p as Oe,r as ke,s as Ae,u as E,v as je,w as Me,x as Ne,z as Pe}from"./dados-zeSBt9v1.js";import{t as Fe}from"./martelada-vevrO_sI.js";var D=[],O=[],k=[],A=null,j=[],M=Se,N=Ee,P=null,F=``,I=null,L=null,R=null;function z(e){I!==null&&(I={...I,...e})}function B(e){L!==null&&(L={...L,...e})}function V(e){R!==null&&(R={...R,...e})}async function H(){let e=await we();D=e.relatorios,O=e.estudos,k=e.registros,A=e.contador,j=e.contadores,M=e.publicador,N=e.secretario,a()}var Ie=new d(`ministerio`,async()=>{await H()});function U(e,t,n,a){return r`
    <button class="atalho" @click=${()=>i(a)}>
      <kk-icon class="atalho__icone" name=${e}></kk-icon>
      <span class="atalho__rotulo">${t}</span>
      <span class="atalho__resumo">${n}</span>
    </button>
  `}function W(e,t,n,i,a,c){return r`
    <div class="tally__linha">
      <span class="tally__nome"><kk-icon name=${t}></kk-icon>${n}</span>
      <kk-icon-button
        name="minus"
        label=${s.ministerio.diminuir(n)}
        @click=${()=>void G(e,-i)}
      ></kk-icon-button>
      <span class="tally__valor">${a}</span>
      <kk-icon-button
        name="plus"
        label=${s.ministerio.aumentar(n)}
        @click=${()=>void G(e,i)}
      ></kk-icon-button>
      ${c??o}
    </div>
  `}async function G(e,t){A!==null&&(A=await S(De(A,e,t)),a())}async function Le(){A!==null&&await ee({titulo:s.ministerio.zerar,texto:s.ministerio.zerarTexto,rotuloConfirmar:s.ministerio.zerar,variante:`warning`})&&A!==null&&(A=await S(Oe(A)),a())}function K(e,t){return A!==null&&A.mes===e&&A.ano===t?A:j.find(n=>n.mes===e&&n.ano===t)}async function q(e){let t=K(e.mes,e.ano);if(t===void 0)return;let n=te(e.mes,e.ano),r=Me(t,e.tipo_publicador,K(n.mes,n.ano));for(let e of r){let t=await S(e);A!==null&&t.mes===A.mes&&t.ano===A.ano&&(A=t)}}function Re(e){let t=w(e);return r`
    <div class="tally">
      <div class="tally__topo">
        <kk-icon class="tally__icone" name="stopwatch"></kk-icon>
        <span class="tally__titulo">
          ${s.ministerio.contadores}
          <small>${T(e.mes,e.ano)}</small>
        </span>
        ${t?r`
              <kk-icon-button
                name="rotate-clockwise"
                label=${s.ministerio.zerar}
                @click=${()=>void Le()}
              ></kk-icon-button>
            `:o}
      </div>

      ${W(`minutos`,`clock`,s.ministerio.tempo,15,E(e.minutos),r`
          <kk-button size="small" outline @click=${()=>void G(`minutos`,60)}>
            ${s.ministerio.maisUmaHora}
          </kk-button>
        `)}
      ${W(`estudos`,`book`,s.ministerio.estudos,1,String(e.estudos))}
      ${W(`revisitas`,`rotate`,s.ministerio.revisitas,1,String(e.revisitas))}
      ${W(`publicacoes`,`books`,s.ministerio.publicacoes,1,String(e.publicacoes))}
      ${W(`videos`,`player-play`,s.ministerio.videos,1,String(e.videos))}

      <kk-button variant="primary" class="tally__gerar" @click=${()=>J(e)}>
        <kk-icon slot="prefix" name="file-text"></kk-icon>${s.ministerio.gerarRelatorio}
      </kk-button>
    </div>
  `}function J(e){I=X(e.mes,e.ano),i(`ministerio/relatorios`)}function ze(e){if(e.id>0)return e;let t=K(e.mes,e.ano),n=t===void 0?``:ce(t,e.tipo);return{...e,horas:t===void 0?0:fe(t.minutos,e.tipo),estudos:t?.estudos??0,observacoes:e.observacoes===e.geradas?n:e.observacoes,geradas:n}}function Y(e){if(I===null)return;let t=I.observacoes;I=ze({...I,...e}),I.observacoes!==t&&a()}function Be(){let e=_(D);if(e===null)return;let t=t=>t.mes===e.mes&&t.ano===e.ano,n=D.find(t);if(n!==void 0){Je(n);return}let r=j.find(t);r!==void 0&&w(r)?J(r):(I=X(e.mes,e.ano),i(`ministerio/relatorios`))}function Ve(){let e=je(O,k),t=_(D),i=Pe(D),a=x(D);return r`
    ${i.length===0?o:r`
          <kk-alert variant="danger" open>
            <kk-icon slot="icon" name="calendar-x"></kk-icon>
            ${s.ministerio.atrasados(i.length,i.map(e=>T(e.mes,e.ano)).join(`, `))}
            <a href="#/ministerio/relatorios">${s.ministerio.verRelatorios}</a>
          </kk-alert>
        `}
    ${e.length===0?o:r`
          <kk-alert variant="danger" open>
            <kk-icon slot="icon" name="temperature-snow"></kk-icon>
            ${s.ministerio.esfriando(e.length,15)}
            <a href="#/ministerio/estudos">${s.ministerio.verEstudos}</a>
          </kk-alert>
        `}

    ${t===null?o:r`
          <kk-alert variant="warning" open class="lembrete">
            ${r`<span slot="icon" class="lembrete__mascote">${n(Fe)}</span>`}
            ${s.ministerio.lembrete(T(t.mes,t.ano),t.existe)}
            <kk-button size="small" variant="warning" @click=${Be}>
              ${t.existe?s.ministerio.enviar:s.ministerio.preencher}
            </kk-button>
          </kk-alert>
        `}

    <div class="atalhos">
      ${U(`file-text`,s.ministerio.atalhoRelatorios,s.ministerio.atalhoRelatoriosSub(D.length),`ministerio/relatorios`)}
      ${U(`book`,s.ministerio.atalhoEstudos,s.ministerio.atalhoEstudosSub(O.length),`ministerio/estudos`)}
      ${U(`trending-up`,s.ministerio.atalhoServico,s.ministerio.atalhoServicoSub,`servico`)}
    </div>

    ${A===null?o:Re(A)}

    ${a===null?o:r`
          <div class="ultimo">
            <span class="ultimo__rotulo">${s.ministerio.ultimoRelatorio}</span>
            <div class="ultimo__linha">
              <span class="ultimo__mes">
                ${T(a.mes,a.ano)}
                <small>
                  ${a.participacao===1?s.ministerio.participou:s.ministerio.naoParticipou}
                  · ${s.ministerio.estudosDoRelatorio(a.estudos)}
                </small>
              </span>
              <kk-badge variant=${a.relatorio_enviado===1?`success`:`neutral`} pill>
                ${a.relatorio_enviado===1?s.ministerio.enviado:s.ministerio.pendente}
              </kk-badge>
            </div>
          </div>
        `}

    ${We()}
  `}function He(e,t,n,i){let a=new Date(new Date().getFullYear(),new Date().getMonth(),1),c=t.map(e=>e.relatorio===null?null:Math.max(0,Number(n(e.relatorio))||0)),l=Math.max(0,...c.map(e=>e??0)),u=l>0?c.indexOf(l):-1;return r`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${e}</figcaption>
      <div class="anual__colunas">
        ${t.map((e,t)=>{let n=c[t]??null,d=T(e.mes,e.ano),f=new Date(e.ano,e.mes-1,1)>=a,p=n===null?f?`aberto`:`vazio`:`relatado`,m=n===null?f?s.ministerio.mesEmAberto(d):s.ministerio.mesSemRelatorio(d):s.ministerio.valorNoMes(d,i(n)),h=n===null||n<=0?0:Math.max(4,n/l*100);return r`
            <div
              class="anual__coluna"
              tabindex="0"
              role="img"
              aria-label=${m}
              title=${m}
              data-estado=${p}
              ?data-maior=${t===u}
            >
              <span class="anual__area">
                <span class="anual__barra" style=${`block-size:${h}%`}>
                  ${n===null?o:r`<span class="anual__valor">${i(n)}</span>`}
                </span>
              </span>
              <span class="anual__mes" aria-hidden="true">${b(e.mes).slice(0,3)}</span>
            </div>
          `})}
      </div>
    </figure>
  `}function Ue(e){return r`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${s.ministerio.graficoParticipacao}</figcaption>
      <div class="anual__colunas anual__colunas--faixa">
        ${e.map(e=>{let t=T(e.mes,e.ano),n=e.relatorio?.participacao===1,i=e.relatorio===null?s.ministerio.mesSemRelatorio(t):s.ministerio.participacaoNoMes(t,n);return r`
            <div
              class="anual__sinal"
              role="img"
              aria-label=${i}
              title=${i}
              data-estado=${e.relatorio===null?`vazio`:n?`sim`:`nao`}
            >
              ${e.relatorio===null?o:r`<kk-icon name=${n?`circle-check`:`circle-x`}></kk-icon>`}
              <span class="anual__mes" aria-hidden="true">${b(e.mes).slice(0,3)}</span>
            </div>
          `})}
      </div>
    </figure>
  `}function We(){let e=g(D),t=e.map(e=>e.anoServico),n=P!==null&&t.includes(P)?P:t[0],i=e.find(e=>e.anoServico===n);if(n===void 0||i===void 0)return o;let c=t.indexOf(n),l=t[c+1],u=t[c-1],d=Ce(D,n),f=d.some(e=>(Number(e.relatorio?.horas)||0)>0),p=e=>{e!==void 0&&(P=e,a())};return r`
    <section class="anual">
      <header class="anual__topo">
        <kk-icon-button
          name="chevron-left"
          label=${s.ministerio.anoAnterior}
          ?disabled=${l===void 0}
          @click=${()=>p(l)}
        ></kk-icon-button>
        <h2 class="anual__titulo">
          ${s.ministerio.anoDeServico(n)}
          <small>${s.ministerio.periodoDoAno(n)}</small>
        </h2>
        <kk-icon-button
          name="chevron-right"
          label=${s.ministerio.anoSeguinte}
          ?disabled=${u===void 0}
          @click=${()=>p(u)}
        ></kk-icon-button>
      </header>
      <p class="anual__resumo">${s.ministerio.resumoDoAno(i)}</p>

      ${He(s.ministerio.graficoEstudos,d,e=>e.estudos,e=>String(e))}
      ${f?He(s.ministerio.graficoHoras,d,e=>e.horas,e=>s.ministerio.emHoras(e)):o}
      ${Ue(d)}
      ${Ge(n)}
    </section>
  `}function Ge(e){let t=A===null?j:[...j.filter(e=>e.mes!==A?.mes||e.ano!==A?.ano),A],n=Te(t,e);if(n.meses===0)return o;let i=[[s.ministerio.tempo,E(n.minutos)],[s.ministerio.revisitas,String(n.revisitas)],[s.ministerio.publicacoes,String(n.publicacoes)],[s.ministerio.videos,String(n.videos)]];return r`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${s.ministerio.contagemDoAno}</figcaption>
      <dl class="anual__contagem">
        ${i.map(([e,t])=>r`
            <div class="anual__numero">
              <dt>${e}</dt>
              <dd>${t}</dd>
            </div>
          `)}
      </dl>
      <p class="anual__nota">${s.ministerio.contagemNota}</p>
    </figure>
  `}function X(e,t){let n=K(e,t);return ze({id:0,mes:e,ano:t,horas:0,estudos:0,participacao:n===void 0||w(n)?1:0,tipo:x(D)?.tipo_publicador??`publicador`,metaHoras:0,observacoes:``,geradas:``,enviado:0,dataEnvio:0})}async function Ke(){let e=I;e!==null&&(await y({...e.id>0?{id:e.id}:{},mes:Number(e.mes),ano:Number(e.ano),ano_servico:0,horas:Math.max(0,Number(e.horas)||0),estudos:Math.max(0,Number(e.estudos)||0),participacao:+(e.participacao===1),tipo_publicador:e.tipo,meta_horas:Math.max(0,Number(e.metaHoras)||0),notas_publicacoes:e.observacoes,telefone_dirigente:``,nome_dirigente:``,relatorio_enviado:+(e.enviado===1),data_envio_relatorio:e.dataEnvio}),I=null,t(s.ministerio.relatorioSalvo),await H())}function qe(e){return r`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?s.ministerio.editarRelatorio:s.ministerio.novoRelatorio}
      </h2>

      <div class="formulario__par">
        <kk-select
          label=${s.ministerio.mes}
          .value=${String(e.mes)}
          @kk-change=${e=>{Y({mes:Number(e.target.value)})}}
        >
          ${s.calendario.meses.map((e,t)=>r`<kk-option value=${t+1}>${e}</kk-option>`)}
        </kk-select>

        <kk-input
          type="number"
          label=${s.ministerio.ano}
          .value=${String(e.ano)}
          @kk-input=${e=>{Y({ano:Number(e.target.value)})}}
        ></kk-input>
      </div>

      <kk-select
        label=${s.ministerio.tipoPublicador}
        .value=${e.tipo}
        @kk-change=${e=>{Y({tipo:e.target.value})}}
      >
        ${_e.map(e=>r`<kk-option value=${e}>${v(e)}</kk-option>`)}
      </kk-select>

      <kk-switch
        ?checked=${e.participacao===1}
        @kk-change=${e=>{z({participacao:+!!e.target.checked})}}
      >
        ${s.ministerio.participacao}
      </kk-switch>

      <kk-textarea
        rows="6"
        label=${s.ministerio.observacoes}
        .value=${e.observacoes}
        @kk-input=${e=>{z({observacoes:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Ke()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${s.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{I=null,a()}}
        >
          ${s.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function Z(){return e(N.telefone)!==``}async function Je(e){let n=s.ministerio.relatorioDe(T(e.mes,e.ano)),r=me(e,M),i;Z()?(window.open(ge(N,r),`_blank`,`noopener`),i=await ee({titulo:s.ministerio.confirmarEnvioTitulo,texto:s.ministerio.confirmarEnvio(N.nome.trim()),rotuloConfirmar:s.ministerio.foiEnviado})):i=await m(n,r,s.ministerio.copiadoParaEnviar)===`compartilhado`,i&&e.relatorio_enviado!==1&&(await y({...e,relatorio_enviado:1,data_envio_relatorio:Date.now()}),await q(e),t(s.ministerio.marcadoEnviado),await H())}async function Ye(e){let t=e.id;t!==void 0&&await h({titulo:s.ministerio.excluirRelatorio,operacao:()=>ne(t),feito:s.ministerio.relatorioExcluido})&&await H()}function Xe(e){let t=e.relatorio_enviado===1,n=v(e.tipo_publicador);return r`
    <div class="registro" data-status=${t?`enviado`:`pendente`}>
      <span class="registro__avatar">${b(e.mes).slice(0,3)}</span>

      <button
        class="registro__alvo"
        @click=${()=>{I={id:e.id??0,mes:e.mes,ano:e.ano,horas:e.horas,estudos:e.estudos,participacao:e.participacao,tipo:e.tipo_publicador,metaHoras:e.meta_horas,observacoes:e.notas_publicacoes,geradas:``,enviado:e.relatorio_enviado,dataEnvio:e.data_envio_relatorio},a()}}
      >
        <span class="registro__topo">
          <span class="registro__titulo">${T(e.mes,e.ano)}</span>
          <kk-badge variant=${t?`success`:`warning`} pill>
            ${t?s.ministerio.enviado:s.ministerio.pendente}
          </kk-badge>
        </span>
        <span class="registro__resumo">
          ${s.ministerio.resumoRelatorio(n,e.participacao===1,e.estudos,ue(e.tipo_publicador)?s.ministerio.sufixoHoras(...ie(e.horas)):``)}
        </span>
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name=${Z()?`brand-whatsapp`:`share`}
          label=${Z()?s.ministerio.enviarAo(N.nome.trim()):s.ministerio.compartilhar}
          @click=${()=>void Je(e)}
        ></kk-icon-button>
        <kk-icon-button
          name=${t?`arrow-back-up`:`circle-check`}
          label=${t?s.ministerio.marcarPendente:s.ministerio.marcarEnviado}
          @click=${async()=>{await Ae(e),t||await q(e),await H()}}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${s.ministerio.excluirRelatorio}
          @click=${()=>void Ye(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function Ze(){return r`
    ${M.nome.trim()===``?r`
          <kk-alert variant="warning" open>
            <kk-icon slot="icon" name="user"></kk-icon>
            ${s.ministerio.semPublicador}
            <a href="#/perfil">${s.ministerio.irAoPerfil}</a>
          </kk-alert>
        `:o}
    ${Z()?o:r`
          <kk-alert variant="neutral" open>
            <kk-icon slot="icon" name="brand-whatsapp"></kk-icon>
            ${s.ministerio.semSecretario}
            <a href="#/perfil">${s.ministerio.irAoPerfil}</a>
          </kk-alert>
        `}
  `}function Qe(){if(I!==null)return qe(I);let e=le(D);if(e.length===0)return r`
      ${Ze()}
      <kk-empty-state icon="file-text">
        ${s.ministerio.semRelatorios}
      </kk-empty-state>
    `;let t=g(e);return r`
    ${Ze()}
    ${t.map(t=>r`
        <section class="ano-servico">
          <header class="ano-servico__topo">
            <h3 class="ano-servico__titulo">${s.ministerio.anoDeServico(t.anoServico)}</h3>
            <p class="ano-servico__resumo">${s.ministerio.resumoDoAno(t)}</p>
          </header>
          <div class="registros">
            ${e.filter(e=>ye(e.mes,e.ano)===t.anoServico).map(e=>Xe(e))}
          </div>
        </section>
      `)}
  `}function $e(){return{id:0,nome:``,contato:``,endereco:``,publicacao:``,dia:``,horario:`19:00`,notas:``}}async function et(){let e=L;e!==null&&(e.nome.trim()===``?t(s.ministerio.informeNome,`warning`):(await pe({...e.id>0?{id:e.id}:{},nome:e.nome.trim(),contato:e.contato,endereco:e.endereco,publicacao_atual:e.publicacao,dia_semana:e.dia,horario_minutos:be(e.horario),notas:e.notas}),L=null,t(s.ministerio.estudoSalvo),await H()))}function tt(e){return r`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?s.ministerio.editarEstudo:s.ministerio.novoEstudo}
      </h2>

      <kk-input
        ${p(f)}
        label=${s.ministerio.nome}
        .value=${e.nome}
        @kk-input=${e=>{B({nome:e.target.value})}}
      ></kk-input>

      <div class="formulario__par">
        <kk-input
          label=${s.ministerio.contato}
          placeholder=${s.ministerio.contatoPlaceholder}
          .value=${e.contato}
          @kk-input=${e=>{B({contato:e.target.value})}}
        ></kk-input>
        <kk-input
          label=${s.ministerio.endereco}
          .value=${e.endereco}
          @kk-input=${e=>{B({endereco:e.target.value})}}
        ></kk-input>
      </div>

      <kk-input
        label=${s.ministerio.publicacaoAtual}
        placeholder=${s.ministerio.publicacaoPlaceholder}
        .value=${e.publicacao}
        @kk-input=${e=>{B({publicacao:e.target.value})}}
      ></kk-input>

      <div class="formulario__par">
        <kk-select
          label=${s.ministerio.diaSemana}
          .value=${e.dia}
          @kk-change=${e=>{B({dia:e.target.value})}}
        >
          <kk-option value="">${s.ministerio.escolhaDia}</kk-option>
          ${ke.map(e=>r`<kk-option value=${e}>${C(e)}</kk-option>`)}
        </kk-select>

        <kk-input
          type="time"
          label=${s.ministerio.horario}
          .value=${e.horario}
          @kk-change=${e=>{B({horario:e.target.value})}}
        ></kk-input>
      </div>

      <kk-textarea
        rows="2"
        label=${s.ministerio.notas}
        .value=${e.notas}
        @kk-input=${e=>{B({notas:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void et()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${s.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{L=null,a()}}
        >
          ${s.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function nt(e){let t=e.id;t!==void 0&&await h({titulo:s.ministerio.excluirEstudo,texto:s.ministerio.excluirEstudoTexto,operacao:()=>Ne(t,k),feito:s.ministerio.estudoExcluido})&&await H()}function rt(e){let t=he(k,e),n=t.tom===`frio`||t.tom===`nunca`,c=oe(k,e.id)[0],l=xe(e);return r`
    <div class="registro" data-status=${n?`frio`:`ok`}>
      <span
        class="registro__avatar"
        style=${`background:color-mix(in oklab, ${l} 15%, transparent);color:color-mix(in oklab, ${l} 55%, var(--kk-color-neutral-1000))`}
      >
        ${re(e)}
      </span>

      <button class="registro__alvo" @click=${()=>i(`ministerio/estudos/${e.id??``}`)}>
        <span class="registro__topo">
          <span class="registro__titulo">
            ${e.nome===``?s.ministerio.semNome:e.nome}
          </span>
          ${n?r`
                <kk-badge variant="danger" pill>
                  <kk-icon name="temperature-snow"></kk-icon>${s.ministerio.seloEsfriando}
                </kk-badge>
              `:o}
        </span>

        ${e.publicacao_atual===``?o:r`
              <span class="registro__resumo">
                <kk-icon name="book"></kk-icon>${e.publicacao_atual}
              </span>
            `}
        ${e.dia_semana===``?o:r`
              <span class="registro__resumo">
                <kk-icon name="calendar-week"></kk-icon>
                ${C(e.dia_semana)} · ${E(e.horario_minutos)}
              </span>
            `}

        <span class="registro__relativo" data-tom=${t.tom}>
          <kk-icon name="history"></kk-icon>${s.ministerio.ultimoEstudo} ${t.texto}
        </span>

        ${c===void 0?o:r`
              <span class="registro__parou">
                <kk-icon name="bookmark"></kk-icon>${s.ministerio.parouEm} ${c.onde_parou}
              </span>
            `}
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name="pencil"
          label=${s.ministerio.editarEstudo}
          @click=${()=>{L={id:e.id??0,nome:e.nome,contato:e.contato,endereco:e.endereco,publicacao:e.publicacao_atual,dia:e.dia_semana,horario:E(e.horario_minutos),notas:e.notas},a()}}
        ></kk-icon-button>
        <kk-icon-button
          name="share"
          label=${s.ministerio.compartilhar}
          @click=${()=>void m(s.ministerio.estudoDe(e.nome),se(e,k))}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${s.ministerio.excluirEstudo}
          @click=${()=>void nt(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function it(){if(L!==null)return tt(L);let e=ve(O,k,F);return r`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${s.ministerio.buscarEstudos}
        .value=${F}
        @kk-input=${e=>{F=e.target.value,a()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${e.length===0?r`
          <kk-empty-state icon="book">
            ${O.length===0?s.ministerio.semEstudos:s.ministerio.semEstudosFiltro}
          </kk-empty-state>
        `:r`<div class="registros">${e.map(e=>rt(e))}</div>`}
  `}function Q(e){let t=Number.parseInt(e.args[1]??``,10);return Number.isNaN(t)?void 0:O.find(e=>e.id===t)}async function at(){let e=R;e!==null&&(e.ondeParou.trim()===``?(V({erro:!0}),a()):(await ae({...e.id>0?{id:e.id}:{},estudo_id:e.estudoId,registrado_em:e.data===``?Date.now():l(e.data),onde_parou:e.ondeParou.trim(),comentario:e.comentario.trim()}),R=null,t(s.ministerio.registroSalvo),await H()))}function ot(e){return r`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?s.ministerio.editarRegistro:s.ministerio.registrarEstudo}
      </h2>

      <kk-input
        type="date"
        label=${s.ministerio.data}
        .value=${e.data}
        @kk-change=${e=>{V({data:e.target.value})}}
      ></kk-input>

      <kk-input
        label=${s.ministerio.ondeParou}
        placeholder=${s.ministerio.ondeParouPlaceholder}
        .value=${e.ondeParou}
        help-text=${e.erro?s.ministerio.informeOndeParou:``}
        @kk-input=${e=>{V({ondeParou:e.target.value,erro:!1})}}
      ></kk-input>

      <kk-textarea
        rows="2"
        label=${s.ministerio.comentario}
        placeholder=${s.ministerio.comentarioPlaceholder}
        .value=${e.comentario}
        @kk-input=${e=>{V({comentario:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void at()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${s.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{R=null,a()}}
        >
          ${s.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function st(e){let t=e.id;t!==void 0&&await h({titulo:s.ministerio.excluirRegistro,operacao:()=>de(t),feito:s.ministerio.registroExcluido})&&await H()}function ct(e){if(R!==null)return ot(R);let t=oe(k,e.id);return t.length===0?r`
      <kk-empty-state icon="history">
        ${s.ministerio.semRegistros}
      </kk-empty-state>
    `:r`
    <div class="registros">
      ${t.map(e=>r`
          <div class="sessao">
            <span class="sessao__texto">
              <span class="sessao__data">${u(e.registrado_em)}</span>
              <span class="sessao__parou">
                <kk-icon name="bookmark"></kk-icon>${e.onde_parou}
              </span>
              ${e.comentario===``?o:r`<span class="sessao__comentario">${e.comentario}</span>`}
            </span>

            <div class="registro__acoes">
              <kk-icon-button
                name="pencil"
                label=${s.acoes.editar}
                @click=${()=>{R={id:e.id??0,estudoId:e.estudo_id,data:e.registrado_em===0?c():c(e.registrado_em),ondeParou:e.onde_parou,comentario:e.comentario,erro:!1},a()}}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${s.ministerio.excluirRegistro}
                @click=${()=>void st(e)}
              ></kk-icon-button>
            </div>
          </div>
        `)}
    </div>
  `}function $(e){return e.args[0]===`relatorios`?`relatorios`:e.args[0]===`estudos`?e.args[1]===void 0?`estudos`:`linha`:`home`}var lt={voltarPara(e){let t=$(e);return t===`home`?`home`:t===`linha`?`ministerio/estudos`:`ministerio`},titulo(e){let t=$(e);if(t===`relatorios`)return s.ministerio.atalhoRelatorios;if(t===`estudos`)return s.ministerio.atalhoEstudos;if(t===`linha`)return Q(e)?.nome??s.ministerio.linhaDoTempo},acoes(e){let t=$(e);if(t===`relatorios`&&I===null)return r`
        <kk-icon-button
          name="plus"
          label=${s.ministerio.novoRelatorio}
          @click=${()=>{let e=new Date;I=X(e.getMonth()+1,e.getFullYear()),a()}}
        ></kk-icon-button>
      `;if(t===`estudos`&&L===null)return r`
        <kk-icon-button
          name="plus"
          label=${s.ministerio.novoEstudo}
          @click=${()=>{L=$e(),a()}}
        ></kk-icon-button>
      `;if(t===`linha`&&R===null){let t=Q(e);return t?.id===void 0?void 0:r`
        <kk-icon-button
          name="plus"
          label=${s.ministerio.registrarEstudo}
          @click=${()=>{R={id:0,estudoId:t.id??0,data:c(),ondeParou:``,comentario:``,erro:!1},a()}}
        ></kk-icon-button>
      `}},conteudo(e){let t=Ie.espera();if(t!==null)return t;let n=$(e);if(n===`relatorios`)return Qe();if(n===`estudos`)return it();if(n===`linha`){let t=Q(e);return t===void 0?(i(`ministerio/estudos`),r`<div class="carregando"><kk-spinner></kk-spinner></div>`):ct(t)}return Ve()}};export{lt as telaMinisterio};