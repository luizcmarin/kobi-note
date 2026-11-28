import{v as e}from"./dados-BX_Dm8oi.js";import{Mr as t,On as n,Rr as r,Z as i,_r as a,hr as o,q as s,sr as c,ur as l,zn as u}from"./index-j-cRtnq5.js";import{t as d}from"./carga-DB7Q1hpK.js";import{t as f}from"./foco-C3cOM4U_.js";import{n as p}from"./ref-D57eWSjC.js";import{t as m}from"./compartilhar-DY4RdbEx.js";import{t as h}from"./dialogo-Bu_Ag0iW.js";import{A as ee,B as g,C as te,D as _,E as ne,F as re,G as ie,H as v,I as y,J as ae,K as b,M as x,N as oe,P as se,Q as S,R as ce,S as le,T as ue,U as C,V as w,W as de,Y as fe,Z as pe,_ as me,a as he,b as ge,c as _e,d as T,g as ve,h as ye,i as be,j as xe,k as E,l as Se,m as Ce,n as we,o as Te,p as Ee,r as De,s as Oe,u as D,v as ke,w as Ae,x as je,z as Me}from"./dados-DptVnLU0.js";import{t as Ne}from"./martelada-vevrO_sI.js";var O=[],k=[],A=[],j=null,M=[],N=be,P=we,F=null,I=``,L=null,R=null,z=null;function B(e){L!==null&&(L={...L,...e})}function V(e){R!==null&&(R={...R,...e})}function H(e){z!==null&&(z={...z,...e})}async function U(){let e=await Se();O=e.relatorios,k=e.estudos,A=e.registros,j=e.contador,M=e.contadores,N=e.publicador,P=e.secretario,t()}var Pe=new d(`ministerio`,async()=>{await U()});function W(e,t,n,i){return a`
    <button class="atalho" @click=${()=>r(i)}>
      <kk-icon class="atalho__icone" name=${e}></kk-icon>
      <span class="atalho__rotulo">${t}</span>
      <span class="atalho__resumo">${n}</span>
    </button>
  `}function G(e,t,r,i,s,c){return a`
    <div class="tally__linha">
      <span class="tally__nome"><kk-icon name=${t}></kk-icon>${r}</span>
      <kk-icon-button
        name="minus"
        label=${n.ministerio.diminuir(r)}
        @click=${()=>void K(e,-i)}
      ></kk-icon-button>
      <span class="tally__valor">${s}</span>
      <kk-icon-button
        name="plus"
        label=${n.ministerio.aumentar(r)}
        @click=${()=>void K(e,i)}
      ></kk-icon-button>
      ${c??o}
    </div>
  `}async function K(e,n){j!==null&&(j=await C(Te(j,e,n)),t())}async function Fe(){j!==null&&await h({titulo:n.ministerio.zerar,texto:n.ministerio.zerarTexto,rotuloConfirmar:n.ministerio.zerar,variante:`warning`})&&j!==null&&(j=await C(Ee(j)),t())}function q(e,t){return j!==null&&j.mes===e&&j.ano===t?j:M.find(n=>n.mes===e&&n.ano===t)}async function Ie(e){let t=q(e.mes,e.ano);if(t===void 0)return;let n=ee(e.mes,e.ano),r=Ae(t,e.tipo_publicador,q(n.mes,n.ano));for(let e of r){let t=await C(e);j!==null&&t.mes===j.mes&&t.ano===j.ano&&(j=t)}}function Le(e){let t=T(e);return a`
    <div class="tally">
      <div class="tally__topo">
        <kk-icon class="tally__icone" name="stopwatch"></kk-icon>
        <span class="tally__titulo">
          ${n.ministerio.contadores}
          <small>${E(e.mes,e.ano)}</small>
        </span>
        ${t?a`
              <kk-icon-button
                name="rotate-clockwise"
                label=${n.ministerio.zerar}
                @click=${()=>void Fe()}
              ></kk-icon-button>
            `:o}
      </div>

      ${G(`minutos`,`clock`,n.ministerio.tempo,15,D(e.minutos),a`
          <kk-button size="small" outline @click=${()=>void K(`minutos`,60)}>
            ${n.ministerio.maisUmaHora}
          </kk-button>
        `)}
      ${G(`estudos`,`book`,n.ministerio.estudos,1,String(e.estudos))}
      ${G(`revisitas`,`rotate`,n.ministerio.revisitas,1,String(e.revisitas))}
      ${G(`publicacoes`,`books`,n.ministerio.publicacoes,1,String(e.publicacoes))}
      ${G(`videos`,`player-play`,n.ministerio.videos,1,String(e.videos))}

      <kk-button variant="primary" class="tally__gerar" @click=${()=>Re(e)}>
        <kk-icon slot="prefix" name="file-text"></kk-icon>${n.ministerio.gerarRelatorio}
      </kk-button>
    </div>
  `}function Re(e){L=Y(e.mes,e.ano),r(`ministerio/relatorios`)}function ze(e){if(e.id>0)return e;let t=q(e.mes,e.ano),n=t===void 0?``:oe(t,e.tipo);return{...e,horas:t===void 0?0:ue(t.minutos,e.tipo),estudos:t?.estudos??0,observacoes:e.observacoes===e.geradas?n:e.observacoes,geradas:n}}function J(e){if(L===null)return;let n=L.observacoes;L=ze({...L,...e}),L.observacoes!==n&&t()}function Be(){let e=_(O);if(e===null)return;let t=t=>t.mes===e.mes&&t.ano===e.ano,n=O.find(t);if(n!==void 0){Je(n);return}let i=M.find(t);i!==void 0&&T(i)?Re(i):(L=Y(e.mes,e.ano),r(`ministerio/relatorios`))}function Ve(){let e=ke(k,A),t=_(O),r=Me(O),s=S(O);return a`
    ${r.length===0?o:a`
          <kk-alert variant="danger" open>
            <kk-icon slot="icon" name="calendar-x"></kk-icon>
            ${n.ministerio.atrasados(r.length,r.map(e=>E(e.mes,e.ano)).join(`, `))}
            <a href="#/ministerio/relatorios">${n.ministerio.verRelatorios}</a>
          </kk-alert>
        `}
    ${e.length===0?o:a`
          <kk-alert variant="danger" open>
            <kk-icon slot="icon" name="temperature-snow"></kk-icon>
            ${n.ministerio.esfriando(e.length,15)}
            <a href="#/ministerio/estudos">${n.ministerio.verEstudos}</a>
          </kk-alert>
        `}

    ${t===null?o:a`
          <kk-alert variant="warning" open class="lembrete">
            ${a`<span slot="icon" class="lembrete__mascote">${i(Ne)}</span>`}
            ${n.ministerio.lembrete(E(t.mes,t.ano),t.existe)}
            <kk-button size="small" variant="warning" @click=${Be}>
              ${t.existe?n.ministerio.enviar:n.ministerio.preencher}
            </kk-button>
          </kk-alert>
        `}

    <div class="atalhos">
      ${W(`file-text`,n.ministerio.atalhoRelatorios,n.ministerio.atalhoRelatoriosSub(O.length),`ministerio/relatorios`)}
      ${W(`book`,n.ministerio.atalhoEstudos,n.ministerio.atalhoEstudosSub(k.length),`ministerio/estudos`)}
      ${W(`trending-up`,n.ministerio.atalhoServico,n.ministerio.atalhoServicoSub,`servico`)}
    </div>

    ${j===null?o:Le(j)}

    ${s===null?o:a`
          <div class="ultimo">
            <span class="ultimo__rotulo">${n.ministerio.ultimoRelatorio}</span>
            <div class="ultimo__linha">
              <span class="ultimo__mes">
                ${E(s.mes,s.ano)}
                <small>
                  ${s.participacao===1?n.ministerio.participou:n.ministerio.naoParticipou}
                  · ${n.ministerio.estudosDoRelatorio(s.estudos)}
                </small>
              </span>
              <kk-badge variant=${s.relatorio_enviado===1?`success`:`neutral`} pill>
                ${s.relatorio_enviado===1?n.ministerio.enviado:n.ministerio.pendente}
              </kk-badge>
            </div>
          </div>
        `}

    ${We()}
  `}function He(e,t,r,i){let s=new Date(new Date().getFullYear(),new Date().getMonth(),1),c=t.map(e=>e.relatorio===null?null:Math.max(0,Number(r(e.relatorio))||0)),l=Math.max(0,...c.map(e=>e??0)),u=l>0?c.indexOf(l):-1;return a`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${e}</figcaption>
      <div class="anual__colunas">
        ${t.map((e,t)=>{let r=c[t]??null,d=E(e.mes,e.ano),f=new Date(e.ano,e.mes-1,1)>=s,p=r===null?f?`aberto`:`vazio`:`relatado`,m=r===null?f?n.ministerio.mesEmAberto(d):n.ministerio.mesSemRelatorio(d):n.ministerio.valorNoMes(d,i(r)),h=r===null||r<=0?0:Math.max(4,r/l*100);return a`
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
                  ${r===null?o:a`<span class="anual__valor">${i(r)}</span>`}
                </span>
              </span>
              <span class="anual__mes" aria-hidden="true">${x(e.mes).slice(0,3)}</span>
            </div>
          `})}
      </div>
    </figure>
  `}function Ue(e){return a`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${n.ministerio.graficoParticipacao}</figcaption>
      <div class="anual__colunas anual__colunas--faixa">
        ${e.map(e=>{let t=E(e.mes,e.ano),r=e.relatorio?.participacao===1,i=e.relatorio===null?n.ministerio.mesSemRelatorio(t):n.ministerio.participacaoNoMes(t,r);return a`
            <div
              class="anual__sinal"
              role="img"
              aria-label=${i}
              title=${i}
              data-estado=${e.relatorio===null?`vazio`:r?`sim`:`nao`}
            >
              ${e.relatorio===null?o:a`<kk-icon name=${r?`circle-check`:`circle-x`}></kk-icon>`}
              <span class="anual__mes" aria-hidden="true">${x(e.mes).slice(0,3)}</span>
            </div>
          `})}
      </div>
    </figure>
  `}function We(){let e=g(O),r=e.map(e=>e.anoServico),i=F!==null&&r.includes(F)?F:r[0],s=e.find(e=>e.anoServico===i);if(i===void 0||s===void 0)return o;let c=r.indexOf(i),l=r[c+1],u=r[c-1],d=xe(O,i),f=d.some(e=>(Number(e.relatorio?.horas)||0)>0),p=e=>{e!==void 0&&(F=e,t())};return a`
    <section class="anual">
      <header class="anual__topo">
        <kk-icon-button
          name="chevron-left"
          label=${n.ministerio.anoAnterior}
          ?disabled=${l===void 0}
          @click=${()=>p(l)}
        ></kk-icon-button>
        <h2 class="anual__titulo">
          ${n.ministerio.anoDeServico(i)}
          <small>${n.ministerio.periodoDoAno(i)}</small>
        </h2>
        <kk-icon-button
          name="chevron-right"
          label=${n.ministerio.anoSeguinte}
          ?disabled=${u===void 0}
          @click=${()=>p(u)}
        ></kk-icon-button>
      </header>
      <p class="anual__resumo">${n.ministerio.resumoDoAno(s)}</p>

      ${He(n.ministerio.graficoEstudos,d,e=>e.estudos,e=>String(e))}
      ${f?He(n.ministerio.graficoHoras,d,e=>e.horas,e=>n.ministerio.emHoras(e)):o}
      ${Ue(d)}
      ${Ge(i)}
    </section>
  `}function Ge(e){let t=j===null?M:[...M.filter(e=>e.mes!==j?.mes||e.ano!==j?.ano),j],r=Ce(t,e);if(r.meses===0)return o;let i=[[n.ministerio.tempo,D(r.minutos)],[n.ministerio.revisitas,String(r.revisitas)],[n.ministerio.publicacoes,String(r.publicacoes)],[n.ministerio.videos,String(r.videos)]];return a`
    <figure class="anual__grafico">
      <figcaption class="anual__legenda">${n.ministerio.contagemDoAno}</figcaption>
      <dl class="anual__contagem">
        ${i.map(([e,t])=>a`
            <div class="anual__numero">
              <dt>${e}</dt>
              <dd>${t}</dd>
            </div>
          `)}
      </dl>
      <p class="anual__nota">${n.ministerio.contagemNota}</p>
    </figure>
  `}function Y(e,t){let n=q(e,t);return ze({id:0,mes:e,ano:t,horas:0,estudos:0,participacao:n===void 0||T(n)?1:0,tipo:S(O)?.tipo_publicador??`publicador`,metaHoras:0,observacoes:``,geradas:``,enviado:0,dataEnvio:0})}async function Ke(){let e=L;e!==null&&(await b({...e.id>0?{id:e.id}:{},mes:Number(e.mes),ano:Number(e.ano),ano_servico:0,horas:Math.max(0,Number(e.horas)||0),estudos:Math.max(0,Number(e.estudos)||0),participacao:+(e.participacao===1),tipo_publicador:e.tipo,meta_horas:Math.max(0,Number(e.metaHoras)||0),notas_publicacoes:e.observacoes,telefone_dirigente:``,nome_dirigente:``,relatorio_enviado:+(e.enviado===1),data_envio_relatorio:e.dataEnvio}),L=null,s(n.ministerio.relatorioSalvo),await U())}function qe(e){return a`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?n.ministerio.editarRelatorio:n.ministerio.novoRelatorio}
      </h2>

      <div class="formulario__par">
        <kk-select
          label=${n.ministerio.mes}
          .value=${String(e.mes)}
          @kk-change=${e=>{J({mes:Number(e.target.value)})}}
        >
          ${n.calendario.meses.map((e,t)=>a`<kk-option value=${t+1}>${e}</kk-option>`)}
        </kk-select>

        <kk-input
          type="number"
          label=${n.ministerio.ano}
          .value=${String(e.ano)}
          @kk-input=${e=>{J({ano:Number(e.target.value)})}}
        ></kk-input>
      </div>

      <kk-select
        label=${n.ministerio.tipoPublicador}
        .value=${e.tipo}
        @kk-change=${e=>{J({tipo:e.target.value})}}
      >
        ${he.map(e=>a`<kk-option value=${e}>${v(e)}</kk-option>`)}
      </kk-select>

      <kk-switch
        ?checked=${e.participacao===1}
        @kk-change=${e=>{B({participacao:+!!e.target.checked})}}
      >
        ${n.ministerio.participacao}
      </kk-switch>

      <kk-textarea
        rows="6"
        label=${n.ministerio.observacoes}
        .value=${e.observacoes}
        @kk-input=${e=>{B({observacoes:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void Ke()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{L=null,t()}}
        >
          ${n.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}function X(){return e(P.telefone)!==``}async function Je(e){let t=n.ministerio.relatorioDe(E(e.mes,e.ano)),r=fe(e,N),i;X()?(window.open(me(P,r),`_blank`,`noopener`),i=await h({titulo:n.ministerio.confirmarEnvioTitulo,texto:n.ministerio.confirmarEnvio(P.nome.trim()),rotuloConfirmar:n.ministerio.foiEnviado})):i=await m(t,r,n.ministerio.copiadoParaEnviar)===`compartilhado`,i&&e.relatorio_enviado!==1&&(await b({...e,relatorio_enviado:1,data_envio_relatorio:Date.now()}),await Ie(e),s(n.ministerio.marcadoEnviado),await U())}async function Ye(e){await h({titulo:n.ministerio.excluirRelatorio,texto:n.acervo.excluirTexto,rotuloConfirmar:n.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await te(e.id),s(n.ministerio.relatorioExcluido),await U())}function Xe(e){let r=e.relatorio_enviado===1,i=v(e.tipo_publicador);return a`
    <div class="registro" data-status=${r?`enviado`:`pendente`}>
      <span class="registro__avatar">${x(e.mes).slice(0,3)}</span>

      <button
        class="registro__alvo"
        @click=${()=>{L={id:e.id??0,mes:e.mes,ano:e.ano,horas:e.horas,estudos:e.estudos,participacao:e.participacao,tipo:e.tipo_publicador,metaHoras:e.meta_horas,observacoes:e.notas_publicacoes,geradas:``,enviado:e.relatorio_enviado,dataEnvio:e.data_envio_relatorio},t()}}
      >
        <span class="registro__topo">
          <span class="registro__titulo">${E(e.mes,e.ano)}</span>
          <kk-badge variant=${r?`success`:`warning`} pill>
            ${r?n.ministerio.enviado:n.ministerio.pendente}
          </kk-badge>
        </span>
        <span class="registro__resumo">
          ${n.ministerio.resumoRelatorio(i,e.participacao===1,e.estudos,ce(e.tipo_publicador)?n.ministerio.sufixoHoras(...re(e.horas)):``)}
        </span>
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name=${X()?`brand-whatsapp`:`share`}
          label=${X()?n.ministerio.enviarAo(P.nome.trim()):n.ministerio.compartilhar}
          @click=${()=>void Je(e)}
        ></kk-icon-button>
        <kk-icon-button
          name=${r?`arrow-back-up`:`circle-check`}
          label=${r?n.ministerio.marcarPendente:n.ministerio.marcarEnviado}
          @click=${async()=>{await Oe(e),r||await Ie(e),await U()}}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${n.ministerio.excluirRelatorio}
          @click=${()=>void Ye(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function Z(){return a`
    ${N.nome.trim()===``?a`
          <kk-alert variant="warning" open>
            <kk-icon slot="icon" name="user"></kk-icon>
            ${n.ministerio.semPublicador}
            <a href="#/perfil">${n.ministerio.irAoPerfil}</a>
          </kk-alert>
        `:o}
    ${X()?o:a`
          <kk-alert variant="neutral" open>
            <kk-icon slot="icon" name="brand-whatsapp"></kk-icon>
            ${n.ministerio.semSecretario}
            <a href="#/perfil">${n.ministerio.irAoPerfil}</a>
          </kk-alert>
        `}
  `}function Ze(){if(L!==null)return qe(L);let e=se(O);if(e.length===0)return a`
      ${Z()}
      <div class="vazio">
        <kk-icon class="vazio__icone" name="file-text"></kk-icon>
        <p>${n.ministerio.semRelatorios}</p>
      </div>
    `;let t=g(e);return a`
    ${Z()}
    ${t.map(t=>a`
        <section class="ano-servico">
          <header class="ano-servico__topo">
            <h3 class="ano-servico__titulo">${n.ministerio.anoDeServico(t.anoServico)}</h3>
            <p class="ano-servico__resumo">${n.ministerio.resumoDoAno(t)}</p>
          </header>
          <div class="registros">
            ${e.filter(e=>_e(e.mes,e.ano)===t.anoServico).map(e=>Xe(e))}
          </div>
        </section>
      `)}
  `}function Qe(){return{id:0,nome:``,contato:``,endereco:``,publicacao:``,dia:``,horario:`19:00`,notas:``}}async function $e(){let e=R;e!==null&&(e.nome.trim()===``?s(n.ministerio.informeNome,`warning`):(await de({...e.id>0?{id:e.id}:{},nome:e.nome.trim(),contato:e.contato,endereco:e.endereco,publicacao_atual:e.publicacao,dia_semana:e.dia,horario_minutos:ve(e.horario),notas:e.notas}),R=null,s(n.ministerio.estudoSalvo),await U()))}function et(e){return a`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?n.ministerio.editarEstudo:n.ministerio.novoEstudo}
      </h2>

      <kk-input
        ${p(f)}
        label=${n.ministerio.nome}
        .value=${e.nome}
        @kk-input=${e=>{V({nome:e.target.value})}}
      ></kk-input>

      <div class="formulario__par">
        <kk-input
          label=${n.ministerio.contato}
          placeholder=${n.ministerio.contatoPlaceholder}
          .value=${e.contato}
          @kk-input=${e=>{V({contato:e.target.value})}}
        ></kk-input>
        <kk-input
          label=${n.ministerio.endereco}
          .value=${e.endereco}
          @kk-input=${e=>{V({endereco:e.target.value})}}
        ></kk-input>
      </div>

      <kk-input
        label=${n.ministerio.publicacaoAtual}
        placeholder=${n.ministerio.publicacaoPlaceholder}
        .value=${e.publicacao}
        @kk-input=${e=>{V({publicacao:e.target.value})}}
      ></kk-input>

      <div class="formulario__par">
        <kk-select
          label=${n.ministerio.diaSemana}
          .value=${e.dia}
          @kk-change=${e=>{V({dia:e.target.value})}}
        >
          <kk-option value="">${n.ministerio.escolhaDia}</kk-option>
          ${De.map(e=>a`<kk-option value=${e}>${w(e)}</kk-option>`)}
        </kk-select>

        <kk-input
          type="time"
          label=${n.ministerio.horario}
          .value=${e.horario}
          @kk-change=${e=>{V({horario:e.target.value})}}
        ></kk-input>
      </div>

      <kk-textarea
        rows="2"
        label=${n.ministerio.notas}
        .value=${e.notas}
        @kk-input=${e=>{V({notas:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void $e()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{R=null,t()}}
        >
          ${n.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function tt(e){await h({titulo:n.ministerio.excluirEstudo,texto:n.ministerio.excluirEstudoTexto,rotuloConfirmar:n.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await je(e.id,A),s(n.ministerio.estudoExcluido),await U())}function nt(e){let i=pe(A,e),s=i.tom===`frio`||i.tom===`nunca`,c=y(A,e.id)[0],l=ye(e);return a`
    <div class="registro" data-status=${s?`frio`:`ok`}>
      <span
        class="registro__avatar"
        style=${`background:color-mix(in oklab, ${l} 15%, transparent);color:color-mix(in oklab, ${l} 55%, var(--kk-color-neutral-1000))`}
      >
        ${ne(e)}
      </span>

      <button class="registro__alvo" @click=${()=>r(`ministerio/estudos/${e.id??``}`)}>
        <span class="registro__topo">
          <span class="registro__titulo">
            ${e.nome===``?n.ministerio.semNome:e.nome}
          </span>
          ${s?a`
                <kk-badge variant="danger" pill>
                  <kk-icon name="temperature-snow"></kk-icon>${n.ministerio.seloEsfriando}
                </kk-badge>
              `:o}
        </span>

        ${e.publicacao_atual===``?o:a`
              <span class="registro__resumo">
                <kk-icon name="book"></kk-icon>${e.publicacao_atual}
              </span>
            `}
        ${e.dia_semana===``?o:a`
              <span class="registro__resumo">
                <kk-icon name="calendar-week"></kk-icon>
                ${w(e.dia_semana)} · ${D(e.horario_minutos)}
              </span>
            `}

        <span class="registro__relativo" data-tom=${i.tom}>
          <kk-icon name="history"></kk-icon>${n.ministerio.ultimoEstudo} ${i.texto}
        </span>

        ${c===void 0?o:a`
              <span class="registro__parou">
                <kk-icon name="bookmark"></kk-icon>${n.ministerio.parouEm} ${c.onde_parou}
              </span>
            `}
      </button>

      <div class="registro__acoes">
        <kk-icon-button
          name="pencil"
          label=${n.ministerio.editarEstudo}
          @click=${()=>{R={id:e.id??0,nome:e.nome,contato:e.contato,endereco:e.endereco,publicacao:e.publicacao_atual,dia:e.dia_semana,horario:D(e.horario_minutos),notas:e.notas},t()}}
        ></kk-icon-button>
        <kk-icon-button
          name="share"
          label=${n.ministerio.compartilhar}
          @click=${()=>void m(n.ministerio.estudoDe(e.nome),ae(e,A))}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${n.ministerio.excluirEstudo}
          @click=${()=>void tt(e)}
        ></kk-icon-button>
      </div>
    </div>
  `}function rt(){if(R!==null)return et(R);let e=ge(k,A,I);return a`
    <div class="filtros">
      <kk-input
        class="filtros__busca"
        type="search"
        clearable
        placeholder=${n.ministerio.buscarEstudos}
        .value=${I}
        @kk-input=${e=>{I=e.target.value,t()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
    </div>

    ${e.length===0?a`
          <div class="vazio">
            <kk-icon class="vazio__icone" name="book"></kk-icon>
            <p>${k.length===0?n.ministerio.semEstudos:n.ministerio.semEstudosFiltro}</p>
          </div>
        `:a`<div class="registros">${e.map(e=>nt(e))}</div>`}
  `}function Q(e){let t=Number.parseInt(e.args[1]??``,10);return Number.isNaN(t)?void 0:k.find(e=>e.id===t)}async function it(){let e=z;e!==null&&(e.ondeParou.trim()===``?(H({erro:!0}),t()):(await ie({...e.id>0?{id:e.id}:{},estudo_id:e.estudoId,registrado_em:e.data===``?Date.now():l(e.data),onde_parou:e.ondeParou.trim(),comentario:e.comentario.trim()}),z=null,s(n.ministerio.registroSalvo),await U()))}function at(e){return a`
    <div class="formulario formulario--cartao">
      <h2 class="formulario__titulo">
        ${e.id>0?n.ministerio.editarRegistro:n.ministerio.registrarEstudo}
      </h2>

      <kk-input
        type="date"
        label=${n.ministerio.data}
        .value=${e.data}
        @kk-change=${e=>{H({data:e.target.value})}}
      ></kk-input>

      <kk-input
        label=${n.ministerio.ondeParou}
        placeholder=${n.ministerio.ondeParouPlaceholder}
        .value=${e.ondeParou}
        help-text=${e.erro?n.ministerio.informeOndeParou:``}
        @kk-input=${e=>{H({ondeParou:e.target.value,erro:!1})}}
      ></kk-input>

      <kk-textarea
        rows="2"
        label=${n.ministerio.comentario}
        placeholder=${n.ministerio.comentarioPlaceholder}
        .value=${e.comentario}
        @kk-input=${e=>{H({comentario:e.target.value})}}
      ></kk-textarea>

      <div class="editor__acoes">
        <kk-button variant="primary" @click=${()=>void it()}>
          <kk-icon slot="prefix" name="check"></kk-icon>${n.acoes.salvar}
        </kk-button>
        <kk-button
          @click=${()=>{z=null,t()}}
        >
          ${n.acoes.cancelar}
        </kk-button>
      </div>
    </div>
  `}async function ot(e){await h({titulo:n.ministerio.excluirRegistro,texto:n.acervo.excluirTexto,rotuloConfirmar:n.acoes.excluir,variante:`danger`})&&e.id!==void 0&&(await le(e.id),s(n.ministerio.registroExcluido),await U())}function st(e){if(z!==null)return at(z);let r=y(A,e.id);return r.length===0?a`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="history"></kk-icon>
        <p>${n.ministerio.semRegistros}</p>
      </div>
    `:a`
    <div class="registros">
      ${r.map(e=>a`
          <div class="sessao">
            <span class="sessao__texto">
              <span class="sessao__data">${u(e.registrado_em)}</span>
              <span class="sessao__parou">
                <kk-icon name="bookmark"></kk-icon>${e.onde_parou}
              </span>
              ${e.comentario===``?o:a`<span class="sessao__comentario">${e.comentario}</span>`}
            </span>

            <div class="registro__acoes">
              <kk-icon-button
                name="pencil"
                label=${n.acoes.editar}
                @click=${()=>{z={id:e.id??0,estudoId:e.estudo_id,data:e.registrado_em===0?c():c(e.registrado_em),ondeParou:e.onde_parou,comentario:e.comentario,erro:!1},t()}}
              ></kk-icon-button>
              <kk-icon-button
                name="trash"
                label=${n.ministerio.excluirRegistro}
                @click=${()=>void ot(e)}
              ></kk-icon-button>
            </div>
          </div>
        `)}
    </div>
  `}function $(e){return e.args[0]===`relatorios`?`relatorios`:e.args[0]===`estudos`?e.args[1]===void 0?`estudos`:`linha`:`home`}var ct={voltarPara(e){let t=$(e);return t===`home`?`home`:t===`linha`?`ministerio/estudos`:`ministerio`},titulo(e){let t=$(e);if(t===`relatorios`)return n.ministerio.atalhoRelatorios;if(t===`estudos`)return n.ministerio.atalhoEstudos;if(t===`linha`)return Q(e)?.nome??n.ministerio.linhaDoTempo},acoes(e){let r=$(e);if(r===`relatorios`&&L===null)return a`
        <kk-icon-button
          name="plus"
          label=${n.ministerio.novoRelatorio}
          @click=${()=>{let e=new Date;L=Y(e.getMonth()+1,e.getFullYear()),t()}}
        ></kk-icon-button>
      `;if(r===`estudos`&&R===null)return a`
        <kk-icon-button
          name="plus"
          label=${n.ministerio.novoEstudo}
          @click=${()=>{R=Qe(),t()}}
        ></kk-icon-button>
      `;if(r===`linha`&&z===null){let r=Q(e);return r?.id===void 0?void 0:a`
        <kk-icon-button
          name="plus"
          label=${n.ministerio.registrarEstudo}
          @click=${()=>{z={id:0,estudoId:r.id??0,data:c(),ondeParou:``,comentario:``,erro:!1},t()}}
        ></kk-icon-button>
      `}},conteudo(e){let t=Pe.espera();if(t!==null)return t;let n=$(e);if(n===`relatorios`)return Ze();if(n===`estudos`)return rt();if(n===`linha`){let t=Q(e);return t===void 0?(r(`ministerio/estudos`),a`<div class="carregando"><kk-spinner></kk-spinner></div>`):st(t)}return Ve()}};export{ct as telaMinisterio};