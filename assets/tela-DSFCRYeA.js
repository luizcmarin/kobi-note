import{C as e,Dr as t,Fn as n,Gr as r,Hr as i,Sr as a,Tr as o,Un as s,_r as c,br as l,hr as u,mr as d,or as f}from"./index-BA1CMnt4.js";import{v as p}from"./dados-BjbEWx_B.js";var m=4.348,h=[{chave:`publicador`,horasMes:0},{chave:`auxiliar-15`,horasMes:15},{chave:`auxiliar`,horasMes:30},{chave:`regular`,horasMes:50},{chave:`especial`,horasMes:100}];function g(e){return h.find(t=>t.chave===e)??h[0]}function _(e){let t=Math.max(1,e.meses),n=Math.max(0,e.totalHoras),r=e.dias.length,i=n/t,a=i/m,o=r*m,s=r===0?0:a/r;return{porMes:i,porSemana:a,porAno:i*12,porSaida:s,saidasPorMes:o,saidasTotais:Math.round(o*t),inviavel:s>10}}function v(e){if(!Number.isFinite(e)||e<=0)return`0 min`;let t=Math.round(e*60),n=Math.floor(t/60),r=t%60;return n===0?`${r} min`:r===0?`${n} h`:`${n} h ${r} min`}function y(e,t,n){let r=a(new Date(e,t,1)),i=new Set(n);return u(r,0).flat().map(e=>{let t=e.startsWith(r);return{dia:t?Number(e.slice(8)):0,fora:!t,deServico:t&&i.has(d(e))}})}function b(e,t){return n(f(e,t+1))}function x(e,t,n){return y(e,t,n).filter(e=>e.deServico).length}function S(e,t,n=new Date){let r=new Date(n.getFullYear(),n.getMonth()+Math.max(1,e.meses),0);return{titulo:t,item:`min_horas`,ativo_nome:``,data_meta:n.getTime(),prazo_final:l(c(r)),progresso_atual:0,progresso_alvo:Math.round(e.totalHoras),esta_concluida:0}}var C=[0,3],w=`regular`,T=600,E=12,D=[...C],O=0,k=!1,A=!1;function j(){return{totalHoras:T,meses:E,dias:D}}function M(e){w=e;let t=g(e).horasMes;t>0&&(T=t*E),A=!1,i()}function N(e){let t=g(w).horasMes;E=e,t>0&&(T=t*e),A=!1,i()}function P(e){D=D.includes(e)?D.filter(t=>t!==e):[...D,e].sort(),A=!1,i()}function F(e,n,r,i,a,o,s){return t`
    <div class="servico__controle">
      <label class="servico__rotulo">
        <span>${e}</span>
        <strong>${n}</strong>
      </label>
      <input
        type="range"
        min=${r}
        max=${i}
        step=${a}
        .value=${String(o)}
        @input=${e=>s(Number(e.target.value))}
      />
    </div>
  `}function I(){let e=g(w);return t`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${s.servico.modalidade}</h2>
      <div class="servico__modalidades">
        ${h.map(e=>t`
            <button
              class="servico__modalidade ${e.chave===w?`servico__modalidade--ativa`:``}"
              @click=${()=>M(e.chave)}
            >
              <strong>${s.servico.modalidades[e.chave].nome}</strong>
              <span>${e.horasMes===0?s.servico.semCota:s.servico.horasMes(e.horasMes)}</span>
            </button>
          `)}
      </div>
      <p class="servico__nota">${s.servico.modalidades[e.chave].resumo}</p>
    </section>
  `}function L(){let e=s.calendario.semana;return[e[6]??``,...e.slice(0,6)]}function R(){return t`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${s.servico.diasTitulo}</h2>
      <div class="servico__dias">
        ${L().map((e,n)=>t`
            <button
              class="servico__dia ${D.includes(n)?`servico__dia--ativo`:``}"
              aria-pressed=${D.includes(n)}
              @click=${()=>P(n)}
            >${e}</button>
          `)}
      </div>
    </section>
  `}function z(){let e=_(j()),n=(e,n,r=!1)=>t`
    <div class="servico__linha ${r?`servico__linha--destaque`:``}">
      <span>${e}</span>
      <strong>${n}</strong>
    </div>
  `;return t`
    <section class="servico__bloco">
      <h2 class="servico__titulo">${s.servico.gradeTitulo}</h2>

      ${D.length===0?t`<kk-alert variant="warning" open>${s.servico.semDias}</kk-alert>`:n(s.servico.porSaida,v(e.porSaida),!0)}
      ${n(s.servico.porSemana,v(e.porSemana))}
      ${n(s.servico.porMes,v(e.porMes))}
      ${n(s.servico.porAno,v(e.porAno))}
      ${n(s.servico.saidas,s.servico.saidasValor(e.saidasTotais))}

      ${e.inviavel?t`<kk-alert variant="danger" open>${s.servico.inviavel}</kk-alert>`:o}
    </section>
  `}function B(){let e=_(j()),n=new Date,r=new Date(n.getFullYear(),n.getMonth()+O,1),a=r.getFullYear(),c=r.getMonth(),l=x(a,c,D),u=l===0?0:e.porMes/l;return t`
    <section class="servico__bloco">
      <div class="servico__mesbarra">
        <kk-icon-button
          name="chevron-left"
          label=${s.servico.mesAnterior}
          ?disabled=${O===0}
          @click=${()=>{O=Math.max(0,O-1),i()}}
        ></kk-icon-button>
        <strong>${b(a,c)}</strong>
        <kk-icon-button
          name="chevron-right"
          label=${s.servico.mesSeguinte}
          ?disabled=${O>=E-1}
          @click=${()=>{O=Math.min(E-1,O+1),i()}}
        ></kk-icon-button>
      </div>

      <div class="servico__grade">
        ${L().map(e=>t`<span class="servico__cabeca">${e}</span>`)}
        ${y(a,c,D).map(e=>t`
            <span
              class="servico__cela ${e.fora?`servico__cela--fora`:``} ${e.deServico?`servico__cela--servico`:``}"
            >
              ${e.fora?``:e.dia}
              ${e.deServico?t`<small>${v(u)}</small>`:o}
            </span>
          `)}
      </div>

      <p class="servico__nota">
        ${s.servico.resumoDoMes(l,v(e.porMes))}
      </p>
    </section>
  `}function V(){k||(k=!0,i(),(async()=>{try{await p(S(j(),s.servico.tituloDaMeta(s.servico.modalidades[g(w).chave].nome))),A=!0}catch(t){console.error(`servico: o registro da meta falhou.`,t),e(s.servico.naoGravada,`danger`)}finally{k=!1,i()}})())}function H(){return t`
    <section class="servico__bloco">
      <kk-button variant="primary" ?disabled=${k||T<=0} @click=${V}>
        ${k?s.servico.gravando:s.servico.registrar}
      </kk-button>

      ${A?t`
            <kk-alert variant="success" open>
              ${s.servico.gravada}
              <kk-button size="small" variant="success" @click=${()=>r(`metas`)}>
                ${s.servico.verMetas}
              </kk-button>
            </kk-alert>
          `:o}

      <p class="servico__nota servico__nota--fonte">
        ${s.servico.fonteAviso}
        ${s.servico.referencias.map(e=>t`
            <a href=${e.url} target="_blank" rel="noreferrer noopener">${e.rotulo}</a>
          `)}
      </p>
    </section>
  `}var U={voltarPara:()=>`ministerio`,conteudo(e){let n=_(j());return t`
      <div class="servico">
        <p class="servico__intro">${s.servico.intro}</p>

        ${I()}

        <section class="servico__bloco">
          ${F(s.servico.alvo,s.servico.alvoValor(T),0,2400,10,T,e=>{T=e,A=!1,i()})}
          ${F(s.servico.prazo,s.servico.prazoValor(E),1,12,1,E,e=>{N(e),O=Math.min(O,e-1)})}
          <p class="servico__nota">${s.servico.mediaMes(v(n.porMes))}</p>
        </section>

        ${R()}
        ${z()}
        ${B()}
        ${H()}
      </div>
    `}};export{U as telaServico};