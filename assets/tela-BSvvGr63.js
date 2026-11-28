import{Gn as e,Mr as t,On as n,Rr as r,_r as i,ar as a,bn as o,fr as s,hr as c,ir as l,q as u,sr as d,ur as f}from"./index-j-cRtnq5.js";import{v as p}from"./dados-Boe32OYk.js";var m=4.348,h=[{chave:`publicador`,horasMes:0},{chave:`auxiliar-15`,horasMes:15},{chave:`auxiliar`,horasMes:30},{chave:`regular`,horasMes:50},{chave:`especial`,horasMes:100}];function g(e){return h.find(t=>t.chave===e)??h[0]}function _(e){let t=Math.max(1,e.meses),n=Math.max(0,e.totalHoras),r=e.dias.length,i=n/t,a=i/m,o=r*m,s=r===0?0:a/r;return{porMes:i,porSemana:a,porAno:i*12,porSaida:s,saidasPorMes:o,saidasTotais:Math.round(o*t),inviavel:s>10}}function v(e){if(!Number.isFinite(e)||e<=0)return`0 min`;let t=Math.round(e*60),n=Math.floor(t/60),r=t%60;return n===0?`${r} min`:r===0?`${n} h`:`${n} h ${r} min`}function y(e,t,n){let r=s(new Date(e,t,1)),i=new Set(n);return a(r,0).flat().map(e=>{let t=e.startsWith(r);return{dia:t?Number(e.slice(8)):0,fora:!t,deServico:t&&i.has(l(e))}})}function b(t,n){return o(e(t,n+1))}function x(e,t,n){return y(e,t,n).filter(e=>e.deServico).length}function S(e,t,n=new Date){let r=new Date(n.getFullYear(),n.getMonth()+Math.max(1,e.meses),0);return{titulo:t,item:`min_horas`,ativo_nome:``,data_meta:n.getTime(),prazo_final:f(d(r)),progresso_atual:0,progresso_alvo:Math.round(e.totalHoras),esta_concluida:0}}var C=[0,3],w=`regular`,T=600,E=12,D=[...C],O=0,k=!1,A=!1;function j(){return{totalHoras:T,meses:E,dias:D}}function M(e){w=e;let n=g(e).horasMes;n>0&&(T=n*E),A=!1,t()}function N(e){let n=g(w).horasMes;E=e,n>0&&(T=n*e),A=!1,t()}function P(e){D=D.includes(e)?D.filter(t=>t!==e):[...D,e].sort(),A=!1,t()}function F(e,t,n,r,a,o,s){return i`
    <div class="servico__controle">
      <label class="servico__rotulo">
        <span>${e}</span>
        <strong>${t}</strong>
      </label>
      <input
        type="range"
        min=${n}
        max=${r}
        step=${a}
        .value=${String(o)}
        @input=${e=>s(Number(e.target.value))}
      />
    </div>
  `}function I(){let e=g(w);return i`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${n.servico.modalidade}</h2>
      <div class="servico__modalidades">
        ${h.map(e=>i`
            <button
              class="servico__modalidade ${e.chave===w?`servico__modalidade--ativa`:``}"
              @click=${()=>M(e.chave)}
            >
              <strong>${n.servico.modalidades[e.chave].nome}</strong>
              <span>${e.horasMes===0?n.servico.semCota:n.servico.horasMes(e.horasMes)}</span>
            </button>
          `)}
      </div>
      <p class="servico__nota">${n.servico.modalidades[e.chave].resumo}</p>
    </section>
  `}function L(){let e=n.calendario.semana;return[e[6]??``,...e.slice(0,6)]}function R(){return i`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${n.servico.diasTitulo}</h2>
      <div class="servico__dias">
        ${L().map((e,t)=>i`
            <button
              class="servico__dia ${D.includes(t)?`servico__dia--ativo`:``}"
              aria-pressed=${D.includes(t)}
              @click=${()=>P(t)}
            >${e}</button>
          `)}
      </div>
    </section>
  `}function z(){let e=_(j()),t=(e,t,n=!1)=>i`
    <div class="servico__linha ${n?`servico__linha--destaque`:``}">
      <span>${e}</span>
      <strong>${t}</strong>
    </div>
  `;return i`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${n.servico.gradeTitulo}</h2>

      ${D.length===0?i`<kk-alert variant="warning" open>${n.servico.semDias}</kk-alert>`:t(n.servico.porSaida,v(e.porSaida),!0)}
      ${t(n.servico.porSemana,v(e.porSemana))}
      ${t(n.servico.porMes,v(e.porMes))}
      ${t(n.servico.porAno,v(e.porAno))}
      ${t(n.servico.saidas,n.servico.saidasValor(e.saidasTotais))}

      ${e.inviavel?i`<kk-alert variant="danger" open>${n.servico.inviavel}</kk-alert>`:c}
    </section>
  `}function B(){let e=_(j()),r=new Date,a=new Date(r.getFullYear(),r.getMonth()+O,1),o=a.getFullYear(),s=a.getMonth(),l=x(o,s,D),u=l===0?0:e.porMes/l;return i`
    <section class="servico__bloco">
      <div class="servico__mesbarra">
        <kk-icon-button
          name="chevron-left"
          label=${n.servico.mesAnterior}
          ?disabled=${O===0}
          @click=${()=>{O=Math.max(0,O-1),t()}}
        ></kk-icon-button>
        <strong>${b(o,s)}</strong>
        <kk-icon-button
          name="chevron-right"
          label=${n.servico.mesSeguinte}
          ?disabled=${O>=E-1}
          @click=${()=>{O=Math.min(E-1,O+1),t()}}
        ></kk-icon-button>
      </div>

      <div class="servico__grade">
        ${L().map(e=>i`<span class="servico__cabeca">${e}</span>`)}
        ${y(o,s,D).map(e=>i`
            <span
              class="servico__cela ${e.fora?`servico__cela--fora`:``} ${e.deServico?`servico__cela--servico`:``}"
            >
              ${e.fora?``:e.dia}
              ${e.deServico?i`<small>${v(u)}</small>`:c}
            </span>
          `)}
      </div>

      <p class="servico__nota">
        ${n.servico.resumoDoMes(l,v(e.porMes))}
      </p>
    </section>
  `}function V(){k||(k=!0,t(),(async()=>{try{await p(S(j(),n.servico.tituloDaMeta(n.servico.modalidades[g(w).chave].nome))),A=!0}catch(e){console.error(`servico: o registro da meta falhou.`,e),u(n.servico.naoGravada,`danger`)}finally{k=!1,t()}})())}function H(){return i`
    <section class="servico__bloco">
      <kk-button variant="primary" ?disabled=${k||T<=0} @click=${V}>
        ${k?n.servico.gravando:n.servico.registrar}
      </kk-button>

      ${A?i`
            <kk-alert variant="success" open>
              ${n.servico.gravada}
              <kk-button size="small" variant="success" @click=${()=>r(`metas`)}>
                ${n.servico.verMetas}
              </kk-button>
            </kk-alert>
          `:c}

      <p class="servico__nota servico__nota--fonte">
        ${n.servico.fonteAviso}
        ${n.servico.referencias.map(e=>i`
            <a href=${e.url} target="_blank" rel="noreferrer noopener">${e.rotulo}</a>
          `)}
      </p>
    </section>
  `}var U={voltarPara:()=>`ministerio`,conteudo(e){let r=_(j());return i`
      <div class="servico">
        <p class="servico__intro">${n.servico.intro}</p>

        ${I()}

        <section class="servico__bloco">
          ${F(n.servico.alvo,n.servico.alvoValor(T),0,2400,10,T,e=>{T=e,A=!1,t()})}
          ${F(n.servico.prazo,n.servico.prazoValor(E),1,12,1,E,e=>{N(e),O=Math.min(O,e-1)})}
          <p class="servico__nota">${n.servico.mediaMes(v(r.porMes))}</p>
        </section>

        ${R()}
        ${z()}
        ${B()}
        ${H()}
      </div>
    `}};export{U as telaServico};