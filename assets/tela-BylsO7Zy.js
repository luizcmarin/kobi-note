import{Jt as e,Kt as t,Lr as n,Mr as r,On as i,Qt as a,Rr as o,X as s,Z as c,_r as l,hr as u}from"./index-j-cRtnq5.js";import{t as d}from"./chunk.SFG3QYIZ-1AqtsnyV.js";import{t as f}from"./martelada-vevrO_sI.js";import{t as ee}from"./keyed-C_bUzcth.js";import{t as te}from"./dialogo-Bu_Ag0iW.js";import{i as ne,n as re}from"./atividades-BM1F8_Mh.js";import{a as ie,n as ae,r as oe,t as se}from"./recordes-Bb4liqYj.js";import{o as ce,s as le,t as ue}from"./apresentacao-WLG3gnVE.js";import{t as de}from"./carga-DB7Q1hpK.js";import{n as fe}from"./sorteio-Bln1H9Cu.js";var p=`kobi`,m=[`nome`,`faro`,`esconde`],pe=3*m.length,me={consoante:{letra:`ㅋ`,som:`k`},vogal:{letra:`ㅗ`,som:`o`}},he={consoante:{letra:`ㅂ`,som:`b`},vogal:{letra:`ㅣ`,som:`i`}},ge={consoante:{letra:`ㅇ`,som:``},vogal:{letra:`ㅑ`,som:`ya`}},h=[me,he],g=[ge],_e=`ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ`,ve=`ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ`,ye=`ㅗㅛㅜㅠㅡ`;function _(e){let t=_e.indexOf(e.consoante.letra),n=ve.indexOf(e.vogal.letra);return t<0||n<0?``:String.fromCodePoint(44032+(t*21+n)*28)}var be=h.map(_).join(``),v=[...h,...g].map(_).join(``);function xe(e){return e.consoante.som+e.vogal.som}function Se(e){return ye.includes(e.vogal.letra)?`embaixo`:`lado`}function y(e){return{blocos:e,postas:0,erros:0}}function Ce(e){return e.flatMap(e=>[e.consoante,e.vogal])}function we(e){return Ce(e.blocos)[e.postas]??null}function Te(e){return we(e)===null}function Ee(e,t){let n=we(e);return n===null?e:n.letra===t?{...e,postas:e.postas+1}:{...e,erros:e.erros+1}}function De(e,t){return Ce(e.blocos).slice(0,e.postas).some(e=>e.letra===t)}function Oe(e,t){let n=e.postas-t*2;return n>=2?`pronto`:n===1?`consoante`:`vazio`}function ke(e){return e===0?3:e<=2?2:1}var b=[`maca`,`cogumelo`,`gato`];function Ae(e,t){let n=Math.abs(e%5-t%5),r=Math.abs(Math.floor(e/5)-Math.floor(t/5));return Math.max(n,r)}function je(e,t){return Math.min(4,Ae(e,t))}function Me(e,t){return{achado:e,esconderijo:Math.min(24,Math.floor(t()*25)),farejadas:new Map}}function Ne(e){return e.farejadas.has(e.esconderijo)}function Pe(e,t){return!Number.isInteger(t)||t<0||t>=25||Ne(e)||e.farejadas.has(t)?e:{...e,farejadas:new Map([...e.farejadas,[t,je(t,e.esconderijo)]])}}function Fe(e){return e<=12?3:e<=18?2:1}var Ie=1600;function Le(e,t){return Math.min(t-1,Math.floor(e()*t))}function Re(e,t){let n=Array.from({length:6},(e,t)=>t).filter(e=>!t.includes(e));return n[Le(e,n.length)]??0}function ze(e,t){let n=Array.from({length:13},(e,t)=>t+3),r=new Set;for(;r.size<8&&n.length>0;){let[t]=n.splice(Le(e,n.length),1);t!==void 0&&r.add(t)}let i=[],a=-1;for(let n=0;n<16;n++){let o=Re(e,a<0?[]:[a]),s=r.has(n)?Re(e,[o]):null,c=450+Math.round(e()*450);i.push({kobi:o,gato:s,duracao:t?null:Math.round(Ie-53.333333333333336*n),pausa:c}),a=o}return i}function Be(e,t){return Math.max(0,e-t)}function Ve(e){return e>=14?3:e>=10?2:1}var He={nome:[`nome`],faro:[`faro`],esconde:[`esconde`,`esconde-calmo`]};function x(e,t){let n=0;for(let r of t){let t=He[e].find(e=>e===r.modo);if(r.jogo!==`kobi`||t===void 0||Number(r.partidas)<=0)continue;let i=Number(r.melhor_pontos)||0,a=e===`esconde`?Ve(i):Math.min(3,Math.max(1,i));a>n&&(n=a)}return n}function Ue(e){return m.find(t=>x(t,e)===0)??null}function We(e){return e.replace(/<!--[\s\S]*?-->/g,``).replace(/<style>[\s\S]*?<\/style>/g,``).replace(/<title[\s\S]*?<\/title>/g,``).replace(/\s(?:role|aria-labelledby)="[^"]*"/g,``).replace(`<svg`,`<svg aria-hidden="true" focusable="false"`)}var Ge=`./icons/kobi-note-sem-efeitos.svg`;function S(t={}){let{pose:n=`parado`,vez:r=0,animado:i=!1,rotulo:a=``}=t,o=l`<img
    class="kobi__figura"
    src=${i?e():Ge}
    alt=${a}
    draggable="false"
  />`;return i?l`<span class="kobi__ator" data-pose=${n} data-vez=${r%2}>${o}</span>`:l`${ee(r,l`<span class="kobi__ator" data-pose=${n}>${o}</span>`)}`}function C(e){return l`${ee(e,l`<p class="kobi__balao">${e}</p>`)}`}function Ke(e,t=3){return l`<span class="kobi__estrelas" role="img" aria-label=${i.kobi.estrelas(e,t)}>
    ${Array.from({length:t},(t,n)=>n<e?l`<kk-icon class="kobi__estrela kobi__estrela--ganha" variant="filled" name="star"></kk-icon>`:l`<kk-icon class="kobi__estrela" name="star"></kk-icon>`)}
  </span>`}function qe(){return l`<svg class="kobi__arbusto" viewBox="0 0 48 34" aria-hidden="true" focusable="false">
    <path
      class="kobi__copa"
      d="M5 33c-4 0-5-6-2-9 1-6 6-9 11-7 2-6 9-9 15-6 5-3 12 0 13 6 5 1 7 7 4 11 1 3-1 5-4 5Z"
    />
    <path class="kobi__brilho" d="M12 21c1-3 4-4 6-3M27 14c2-2 5-2 7 0" />
  </svg>`}var Je=!1;function Ye(){!Je&&le()&&(Je=!0,typeof speechSynthesis.addEventListener==`function`&&speechSynthesis.addEventListener(`voiceschanged`,()=>r()))}function Xe(e){return Ye(),ce(`ko`)?l`<kk-button
    size="small"
    pill
    outline
    class="kobi__ouvir"
    @click=${()=>ue(e,void 0,`ko-KR`)}
  >
    <kk-icon slot="prefix" name="volume"></kk-icon>${i.kobi.ouvir}
  </kk-button>`:u}function Ze(e){return e===null?{estado:`falhou`}:{estado:`gravada`,partida:e}}function Qe(e){if(e.estado===`gravando`)return u;if(e.estado===`falhou`)return l`<p class="discreto kobi__resumo">${i.kobi.naoGravou}</p>`;let{bateu:t,anterior:n}=e.partida;return n===0?u:l`<p class="discreto kobi__resumo">
    ${t?i.kobi.melhorou:i.kobi.melhorContinua(n)}
  </p>`}function $e(e){let t=m[m.indexOf(e.capitulo)+1];return l`
    <section class="kobi__fim" data-capitulo=${e.capitulo}>
      <h2 class="resultado__titulo">${i.kobi.concluido}</h2>
      <div class="kobi__fim-estrelas">${Ke(e.estrelas)}</div>
      <p class="resultado__linha">${e.resultado}</p>
      ${e.recorde}
      <kk-button
        variant="primary"
        class="jogo__jogar kobi__seguir"
        @click=${()=>o(`kobi/${t??`carteirinha`}`)}
      >
        ${t===void 0?i.kobi.verCarteirinha:i.kobi.proximo}
      </kk-button>
      <div class="jogo__controles">
        <kk-button outline @click=${e.aoJogarDeNovo}>
          <kk-icon slot="prefix" name="rotate"></kk-icon>${i.atividades.jogarDeNovo}
        </kk-button>
        <kk-button outline @click=${()=>o(`kobi`)}>
          <kk-icon slot="prefix" name="paw"></kk-icon>${i.kobi.trilha}
        </kk-button>
      </div>
    </section>
  `}var w=[],et=new de(p,async()=>{w=await oe(p)});function tt(){return w}async function nt(e,t){try{let n=await ie({jogo:p,modo:e,nivel:1},t);return w=se(w,n.recorde),n}catch(e){return console.error(`kobi: o fim do capítulo não foi gravado.`,e),null}}var rt=We(f),it=900,at=650,ot=850,st=450,ct=700,T=`inicio`,E=`pausa`,D=[],O=0,k=0,A=0,j=!1,M,N={estado:`gravando`};function lt(){return j?`esconde-calmo`:`esconde`}function ut(){let e=n();return e.modulo===`kobi`&&e.args[0]===`esconde`}function P(){clearTimeout(M),M=void 0}function dt(){P(),T=`inicio`,E=`pausa`}function F(e,t){P(),M=setTimeout(()=>{M=void 0,!ut()||T!==`jogo`?dt():t()},e)}function ft(){dt(),N={estado:`gravando`}}function pt(){j=t(),D=ze(Math.random,j),O=0,k=0,A=0,E=`pausa`,T=`jogo`,N={estado:`gravando`},F(it,mt),r()}function mt(){let e=D[O];e===void 0?_t():(E=`espiando`,j&&s(e.gato===null?i.kobi.esconde.espiou(e.kobi+1):i.kobi.esconde.espiouComGato(e.kobi+1,e.gato+1)),e.duracao!==null&&F(e.duracao,ht),r())}function ht(){E=`fugiu`,F(st,I),r()}function gt(e){let t=D[O];if(E===`espiando`&&t!==void 0){if(e===t.kobi)k+=1,E=`achou`,F(at,I);else if(e===t.gato)A+=1,E=`gato`,a(80),F(ot,I);else return;r()}}function I(){O+=1;let e=D[O];e===void 0?_t():(E=`pausa`,F(e.pausa,mt),r())}function _t(){P(),T=`fim`,E=`pausa`;let e=Be(k,A);Ve(e)===3&&d(),N={estado:`gravando`},nt(lt(),e).then(e=>{N=Ze(e),r()}),r()}function vt(){P();let e=E;return E=`pausa`,r(),()=>{ut()&&T===`jogo`&&(e===`pausa`||e===`espiando`?F(ct,mt):F(ct,I))}}async function yt(){let e=vt();await te({titulo:i.atividades.encerrarTitulo,texto:i.kobi.esconde.encerrarTexto,rotuloConfirmar:i.atividades.encerrar})?T===`jogo`&&(dt(),r()):e()}var bt=null;document.addEventListener(`visibilitychange`,()=>{if(document.visibilityState===`hidden`){T===`jogo`&&ut()&&M!==void 0&&(bt=vt());return}let e=bt;bt=null,e?.()});function xt(e){return e===null||E===`pausa`||E===`fugiu`?`escondido`:E===`espiando`?`espiando`:E===`achou`?e===`kobi`?`achado`:`escondido`:e===`gato`?`bravo`:`escondido`}function St(e,t,n){let r=e+1;return t!==`espiando`||n===null?i.kobi.esconde.moita(r):n===`kobi`?i.kobi.esconde.moitaComKobi(r):i.kobi.esconde.moitaComGato(r)}function Ct(e){let t=D[O],n=t?.kobi===e?`kobi`:t?.gato===e?`gato`:null,r=xt(n);return l`
    <button
      class="kobi__esconderijo"
      data-quem=${n??u}
      data-estado=${r}
      aria-label=${St(e,r,n)}
      @click=${()=>gt(e)}
    >
      <span class="kobi__toca">
        ${n===`kobi`?l`<img class="kobi__espiao" src=${Ge} alt="" draggable="false" />`:n===`gato`?l`<span class="kobi__espiao kobi__espiao--gato">${c(rt)}</span>`:u}
      </span>
      ${qe()}
    </button>
  `}function wt(){let e=E===`achou`?i.kobi.esconde.achou:E===`gato`?i.kobi.esconde.gato:E===`fugiu`?i.kobi.esconde.fugiu:``;return l`<p class="kobi__aviso" data-fase=${E} aria-live="polite">
    ${e===``?u:ee(`${O}-${E}`,l`<span>${e}</span>`)}
  </p>`}function Tt(){return l`
    <div class="kobi__topo">
      <kk-icon-button
        name="x"
        label=${i.atividades.encerrar}
        @click=${()=>void yt()}
      ></kk-icon-button>
      <span class="kobi__vez">${i.kobi.esconde.vez(Math.min(O+1,16),16)}</span>
      <kk-badge pill variant="primary" class="kobi__pontos">
        ${i.kobi.esconde.pontos(Be(k,A))}
      </kk-badge>
    </div>
    ${wt()}
    <div class="kobi__bosque" data-fase=${E}>
      ${Array.from({length:6},(e,t)=>Ct(t))}
    </div>
  `}function Et(){let e=t(),n=ae(tt(),{jogo:p,modo:e?`esconde-calmo`:`esconde`,nivel:1});return l`
    <div class="kobi__palco">
      ${C(i.kobi.esconde.convite)}
      <div class="kobi__lugar">${S({rotulo:i.kobi.mascote})}</div>
    </div>
    <p class="kobi__texto">${i.kobi.esconde.regra}</p>
    <p class="kobi__texto kobi__cuidado">
      <span class="kobi__gato-mini" aria-hidden="true">${c(rt)}</span>
      <span>${i.kobi.esconde.cuidado}</span>
    </p>
    ${e?l`<p class="discreto">${i.kobi.esconde.semRelogio}</p>`:u}
    ${ne(n===void 0||Number(n.partidas)===0?i.kobi.esconde.semRecorde:i.kobi.esconde.recorde(Number(n.melhor_pontos),Number(n.partidas)),`kobi__recorde`)}
    <kk-button variant="primary" class="jogo__jogar kobi__comecar" @click=${pt}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${i.atividades.jogar}
    </kk-button>
  `}function Dt(){if(N.estado===`gravando`)return u;if(N.estado===`falhou`)return l`<p class="discreto kobi__resumo">${i.kobi.naoGravou}</p>`;let{partida:e}=N;return re(e,`kobi`,i.kobi.esconde.recordeMantido(e.anterior))}function Ot(){let e=Be(k,A);return l`
    <div class="kobi__palco" data-tamanho="compacto">
      ${C(i.kobi.esconde.falaDoFim)}
      <div class="kobi__lugar">${S({pose:`festa`,vez:1,rotulo:i.kobi.mascote})}</div>
    </div>
    ${$e({capitulo:`esconde`,estrelas:Ve(e),resultado:i.kobi.esconde.resultado(k,16,A),recorde:Dt(),aoJogarDeNovo:pt})}
  `}function kt(){return T===`jogo`?Tt():T===`fim`?Ot():Et()}var At=We(f),jt=[1,2,3,4],L=0,R=Me(b[0],Math.random),z=0,B={tipo:`comeco`},Mt=`parado`,Nt=0,Pt=!1,V={estado:`gravando`};function Ft(){L=0,R=Me(b[0],Math.random),z=0,B={tipo:`comeco`},Mt=`parado`,Pt=!1,V={estado:`gravando`}}function It(){switch(B.tipo){case`comeco`:return i.kobi.faro.comeco[R.achado];case`calor`:return i.kobi.faro.falaDoCalor[B.grau];case`achou`:return i.kobi.faro.achou[B.achado];case`fim`:return i.kobi.faro.falaDoFim}}function H(e){Mt=e,Nt+=1}function U(e){B=e,s(It())}function Lt(e,t){let n=Pe(R,e);if(n===R)return;R=n,z+=1;let i=n.farejadas.get(e);i===0?(H(`festa`),U({tipo:`achou`,achado:n.achado}),d({origem:t.currentTarget,quantidade:40})):(H(i===1?`pulo`:`fareja`),U({tipo:`calor`,grau:i})),r()}function Rt(){let e=b[L+1];e===void 0?zt():(L+=1,R=Me(e,Math.random),H(`pulo`),U({tipo:`comeco`}),r())}function zt(){Pt=!0,H(`festa`),U({tipo:`fim`});let e=Fe(z);V={estado:`gravando`},nt(`faro`,e).then(e=>{V=Ze(e),r()}),r()}function Bt(e){switch(e){case 1:return l`<kk-icon class="kobi__icone-do-calor" variant="filled" name="flame"></kk-icon>`;case 2:return l`<kk-icon
        class="kobi__icone-do-calor"
        variant="filled"
        name="temperature-plus"
      ></kk-icon>`;case 3:return l`<kk-icon class="kobi__icone-do-calor" name="temperature"></kk-icon>`;case 4:return l`<kk-icon class="kobi__icone-do-calor" name="snowflake"></kk-icon>`}}function Vt(e){switch(e){case`maca`:return l`<kk-icon class="kobi__achado" data-achado="maca" variant="filled" name="apple"></kk-icon>`;case`cogumelo`:return l`<kk-icon
        class="kobi__achado"
        data-achado="cogumelo"
        variant="filled"
        name="mushroom"
      ></kk-icon>`;case`gato`:return l`<span class="kobi__achado" data-achado="gato">
        ${c(At)}
      </span>`}}function Ht(e,t){let n=e+1;return t===void 0?i.kobi.faro.moita(n):t===0?i.kobi.faro.moitaComAchado(n,i.kobi.faro.nomes[R.achado]):i.kobi.faro.moitaComCalor(n,i.kobi.faro.calor[t])}function Ut(e){let t=R.farejadas.get(e),n=Ne(R);return l`
    <button
      class="kobi__moita"
      data-calor=${t??u}
      ?disabled=${t!==void 0||n}
      aria-label=${Ht(e,t)}
      @click=${t=>Lt(e,t)}
    >
      ${t===void 0?qe():t===0?Vt(R.achado):Bt(t)}
    </button>
  `}function Wt(){return l`
    <div class="kobi__palco" data-tamanho="compacto">
      ${C(It())}
      <div class="kobi__lugar">${S({pose:Mt,vez:Nt,rotulo:i.kobi.mascote})}</div>
    </div>
  `}function Gt(){return l`
    <ul class="kobi__legenda" aria-label=${i.kobi.faro.legenda}>
      ${jt.map(e=>l`<li class="kobi__grau" data-calor=${e}>
          ${Bt(e)}<span>${i.kobi.faro.calor[e]}</span>
        </li>`)}
    </ul>
  `}function Kt(){return l`
    <div class="kobi__cartao-do-gato">
      <span class="kobi__gato-grande">${c(f)}</span>
      <div>
        <h2 class="kobi__titulo">${i.kobi.faro.gatoTitulo}</h2>
        <p class="kobi__texto">${i.kobi.faro.gatoTexto}</p>
      </div>
    </div>
  `}function qt(){let e=Ne(R),t=L===b.length-1;return l`
    ${Wt()}
    <div class="kobi__topo">
      <kk-badge pill variant="neutral">${i.kobi.faro.rodada(L+1,b.length)}</kk-badge>
      <kk-badge pill variant="primary">${i.kobi.faro.farejadas(z)}</kk-badge>
    </div>
    <div class="kobi__campo" style="--kobi-lado: ${5}">
      ${Array.from({length:25},(e,t)=>Ut(t))}
    </div>
    ${e?l`
            ${R.achado===`gato`?Kt():u}
            <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${Rt}>
              ${t?i.kobi.faro.verResultado:i.kobi.faro.proxima}
            </kk-button>
          `:l`<p class="discreto kobi__regra">${i.kobi.faro.regra}</p>
            ${Gt()}`}
  `}function Jt(){return Pt?l`
    ${Wt()}
    ${$e({capitulo:`faro`,estrelas:Fe(z),resultado:i.kobi.faro.resultado(z),recorde:Qe(V),aoJogarDeNovo:()=>{Ft(),r()}})}
  `:qt()}var W=`nome`,G=y(h),K=y(g),Yt=[],q={tipo:`montar`},Xt=`parado`,Zt=0,J=null,Y={estado:`gravando`};function Qt(e){return fe(e.flatMap(e=>[{letra:e.consoante,tipo:`consoante`},{letra:e.vogal,tipo:`vogal`}]))}function $t(){W=`nome`,G=y(h),K=y(g),Yt=Qt(h),q={tipo:`montar`},Xt=`parado`,J=null,Y={estado:`gravando`}}$t();function en(e){return e.som===``?i.kobi.nome.mudo:e.som}function tn(e){return e.blocos[Math.floor(e.postas/2)]}function nn(){let e=W===`chamado`?K:G;switch(q.tipo){case`montar`:{let t=tn(e);return t===void 0?``:i.kobi.nome.montar(_(t),xe(t))}case`quase`:return i.kobi.nome.quase(q.letra.letra,en(q.letra));case`bloco`:return i.kobi.nome.bloco(_(q.bloco),xe(q.bloco));case`pronto`:return i.kobi.nome.pronto;case`nariz`:return i.kobi.nome.falaDoNariz;case`respondeu`:return i.kobi.nome.respondeu}}function X(e){Xt=e,Zt+=1}function Z(e){q=e,s(nn())}function rn(e){let t=W===`chamado`,n=t?K:G,i=we(n),o=Ee(n,e.letra.letra);if(i===null||o===n)return;if(t?K=o:G=o,o.erros>n.erros){J={letra:e.letra.letra,vez:(J?.vez??0)+1},X(`nao`),a(60),Z({tipo:`quase`,letra:i}),r();return}J=null;let s=o.postas%2==0,c=o.blocos[o.postas/2-1];Te(o)?t?W=`chamar`:(X(`festa`),Z({tipo:`pronto`})):s&&c!==void 0?(X(`pulo`),Z({tipo:`bloco`,bloco:c})):q={tipo:`montar`},r()}function an(){W=`significado`,X(`pulo`),Z({tipo:`nariz`}),r()}function on(){W=`chamado`,Yt=Qt(g),q={tipo:`montar`},J=null,s(i.kobi.nome.fugiu),r()}function sn(e){ce(`ko`)&&ue(v,void 0,`ko-KR`),W=`fim`,X(`festa`),Z({tipo:`respondeu`});let t=ke(G.erros+K.erros);t===3&&d({origem:e.currentTarget}),Y={estado:`gravando`},nt(`nome`,t).then(e=>{Y=Ze(e),r()}),r()}function Q(e,t=!1){return l`
    <div class="kobi__palco" data-cena=${W}>
      ${e?l`${C(nn())}
              <div class="kobi__lugar">
                ${S({pose:Xt,vez:Zt,rotulo:i.kobi.mascote})}
                ${t?l`<span class="kobi__nariz" aria-hidden="true"></span>`:u}
              </div>`:l`<p class="kobi__balao kobi__balao--sozinho">${i.kobi.nome.fugiu}</p>
              <div class="kobi__lugar kobi__lugar--vazio" aria-hidden="true">
                <span class="kobi__poeira"></span>
              </div>`}
    </div>
  `}function cn(e,t,n){let r=Oe(e,n);return l`
    <div class="kobi__bloco" data-estado=${r} data-encaixe=${Se(t)}>
      <span class="kobi__silaba" lang="ko">
        ${r===`pronto`?_(t):r===`consoante`?l`<span class="kobi__parte">${t.consoante.letra}</span>
                  <span class="kobi__parte kobi__parte--vaga"></span>`:u}
      </span>
      <span class="kobi__som">${r===`pronto`?xe(t):``}</span>
    </div>
  `}function ln(e){let t={blocos:e,postas:e.length*2,erros:0};return e.map((e,n)=>cn(t,e,n))}function un(e){return l`
    <div class="kobi__bandeja">
      ${Yt.map(t=>l`
          <button
            class="kobi__letra"
            data-tipo=${t.tipo}
            data-tremor=${J?.letra===t.letra.letra?J.vez%2:u}
            ?disabled=${De(e,t.letra.letra)}
            @click=${()=>rn(t)}
          >
            <span class="kobi__letra-forma" lang="ko">${t.letra.letra}</span>
            <span class="kobi__letra-som">${en(t.letra)}</span>
          </button>
        `)}
    </div>
  `}function dn(){return l`
    ${Q(!0)}
    <p class="kobi__texto">${i.kobi.nome.explica}</p>
    <div class="kobi__blocos">
      ${h.map((e,t)=>cn(G,e,t))}
    </div>
    ${Te(G)?l`
            <div class="kobi__acoes">${Xe(be)}</div>
            <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${an}>
              ${i.kobi.continuar}
            </kk-button>
          `:un(G)}
  `}function fn(){return l`
    ${Q(!0,!0)}
    <div class="kobi__destaque">
      <span class="kobi__destaque-letra" lang="ko">${_(me)}</span>
      <span class="kobi__destaque-igual" aria-hidden="true">=</span>
      <span class="kobi__destaque-texto">${i.kobi.nome.nariz}</span>
    </div>
    <h2 class="kobi__titulo">${i.kobi.nome.significadoTitulo}</h2>
    <p class="kobi__texto">${i.kobi.nome.significado}</p>
    <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${on}>
      ${i.kobi.continuar}
    </kk-button>
  `}function pn(){return l`
    ${Q(!1)}
    <h2 class="kobi__titulo">${i.kobi.nome.chamadoTitulo}</h2>
    <p class="kobi__texto">${i.kobi.nome.chamado}</p>
    <p class="kobi__instrucao">${nn()}</p>
    <div class="kobi__blocos">
      ${ln(h)} ${g.map((e,t)=>cn(K,e,t))}
    </div>
    ${un(K)}
  `}function mn(){return l`
    ${Q(!1)}
    <div class="kobi__blocos">${ln([...h,...g])}</div>
    <p class="kobi__texto">${i.kobi.nome.chamar}</p>
    <button class="kobi__chamar" lang="ko" dir="ltr" @click=${sn}>${v}!</button>
  `}function hn(){let e=G.erros+K.erros;return l`
    ${Q(!0)}
    <div class="kobi__acoes">${Xe(v)}</div>
    ${$e({capitulo:`nome`,estrelas:ke(e),resultado:i.kobi.nome.resultado(e),recorde:Qe(Y),aoJogarDeNovo:()=>{$t(),r()}})}
  `}function gn(){switch(W){case`nome`:return dn();case`significado`:return fn();case`chamado`:return pn();case`chamar`:return mn();case`fim`:return hn()}}var _n={nome:{desenhar:gn,reiniciar:$t},faro:{desenhar:Jt,reiniciar:Ft},esconde:{desenhar:kt,reiniciar:ft}},vn=We(f);function yn(e){let t=e.args[0];return m.find(e=>e===t)??null}var bn=null;function xn(e){let t=e.args.join(`/`);if(t===bn)return;bn=t;let n=yn(e);n!==null&&_n[n].reiniciar()}var $=0,Sn=0;function Cn(){$=($+1)%i.kobi.abertura.falas.length,Sn+=1,s(i.kobi.abertura.falas[$]??``),r()}var wn={nome:`alphabet-korean`,faro:`paw`,esconde:`eye-closed`};function Tn(e,t,n){let r=i.kobi.capitulos[e];return l`
    <li>
      <button
        class="kobi__capitulo"
        data-capitulo=${e}
        data-feito=${n>0?`sim`:`nao`}
        @click=${()=>o(`kobi/${e}`)}
      >
        <span class="kobi__medalha" aria-hidden="true">
          <kk-icon name=${wn[e]}></kk-icon>
          <span class="kobi__numero">${t}</span>
        </span>
        <span class="kobi__capitulo-texto">
          <span class="kobi__capitulo-titulo">${r.titulo}</span>
          <span class="kobi__capitulo-resumo">${r.resumo}</span>
        </span>
        <span class="kobi__capitulo-estado">
          ${n>0?Ke(n):l`<kk-badge pill variant="primary">${i.kobi.novo}</kk-badge>`}
        </span>
      </button>
    </li>
  `}function En(){let e=tt(),t=Ue(e),n=m.reduce((t,n)=>t+x(n,e),0),r=t===null?i.kobi.verCarteirinha:t===m[0]?i.atividades.jogar:i.kobi.abertura.continuar;return l`
    <div class="kobi__palco" data-cena="abertura">
      ${C(i.kobi.abertura.falas[$]??``)}
      <button class="kobi__lugar kobi__lugar--botao" aria-label=${i.kobi.abertura.tocar} @click=${Cn}>
        ${S({animado:!0,pose:Sn===0?`parado`:`pulo`,vez:Sn})}
      </button>
    </div>

    <p class="kobi__chamada" lang="ko" dir="ltr">${v}!</p>
    <p class="intro kobi__subtitulo">${i.kobi.abertura.subtitulo}</p>

    <kk-button
      variant="primary"
      class="jogo__jogar kobi__comecar"
      @click=${()=>o(`kobi/${t??`carteirinha`}`)}
    >
      <kk-icon slot="prefix" name="player-play"></kk-icon>${r}
    </kk-button>

    <h2 class="secao">${i.kobi.trilha}</h2>
    <ol class="kobi__trilha">
      ${m.map((t,n)=>Tn(t,n+1,x(t,e)))}
      <li>
        <button class="kobi__capitulo" data-capitulo="carteirinha" @click=${()=>o(`kobi/carteirinha`)}>
          <span class="kobi__medalha" aria-hidden="true"><kk-icon name="id-badge"></kk-icon></span>
          <span class="kobi__capitulo-texto">
            <span class="kobi__capitulo-titulo">${i.kobi.carteirinha.titulo}</span>
            <span class="kobi__capitulo-resumo">${i.kobi.carteirinha.resumo}</span>
          </span>
          <span class="kobi__capitulo-estado">
            <kk-badge pill variant=${n===pe?`success`:`neutral`}>
              <kk-icon name="star"></kk-icon>${i.kobi.carteirinha.conta(n,pe)}
            </kk-badge>
          </span>
        </button>
      </li>
    </ol>
  `}var Dn=!1;function On(){let e=tt(),t=m.map(t=>[t,x(t,e)]),n=t.reduce((e,[,t])=>e+t,0),r=t.filter(([,e])=>e===0).length,a=i.kobi.carteirinha;return r===0&&!Dn&&(Dn=!0,requestAnimationFrame(()=>d())),l`
    <article class="kobi__cartao" aria-labelledby="kobi-cartao-titulo">
      <header class="kobi__cartao-topo">
        <kk-icon name="id-badge"></kk-icon>
        <h2 class="kobi__cartao-titulo" id="kobi-cartao-titulo">${a.cabecalho}</h2>
      </header>

      <div class="kobi__cartao-corpo">
        <div class="kobi__retrato">${S({animado:!0,rotulo:i.kobi.mascote})}</div>
        <dl class="kobi__ficha">
          <dt>${a.nome}</dt>
          <dd><span lang="ko" dir="ltr">${be}</span> · Kobi</dd>
          <dt>${a.fala}</dt>
          <dd>${a.pronuncia}</dd>
          <dt>${a.significa}</dt>
          <dd>${a.significado}</dd>
          <dt>${a.chamar}</dt>
          <dd><span lang="ko" dir="ltr">${v}!</span> ${Xe(v)}</dd>
          <dt>${a.jeito}</dt>
          <dd>${a.jeitoTexto}</dd>
        </dl>
      </div>

      <p class="kobi__primo">
        <span class="kobi__gato-mini" aria-hidden="true">${c(vn)}</span>
        <span>${a.primo}</span>
      </p>

      <footer class="kobi__cartao-pe">
        <h3 class="kobi__cartao-subtitulo">${a.suasEstrelas}</h3>
        <ul class="kobi__placar-da-trilha">
          ${t.map(([e,t])=>l`<li>
              <span>${i.kobi.capitulos[e].titulo}</span>${Ke(t)}
            </li>`)}
        </ul>
        ${r===0?l`<p class="kobi__selo">
                <kk-icon variant="filled" name="rosette"></kk-icon>${a.selo}
              </p>`:l`<p class="discreto kobi__falta">${a.faltam(r)}</p>`}
        <p class="discreto">${i.kobi.estrelas(n,pe)}</p>
      </footer>
    </article>

    <div class="jogo__controles">
      <kk-button outline @click=${()=>o(`kobi`)}>
        <kk-icon slot="prefix" name="paw"></kk-icon>${i.kobi.trilha}
      </kk-button>
      <kk-button @click=${()=>o(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${i.atividades.inicio}
      </kk-button>
    </div>
  `}var kn={titulo(e){let t=yn(e);return t===null?e.args[0]===`carteirinha`?i.kobi.carteirinha.titulo:void 0:i.kobi.tituloDoCapitulo(m.indexOf(t)+1,i.kobi.capitulos[t].titulo)},voltarPara(e){return e.args.length===0?`home`:`kobi`},conteudo(e){let t=et.espera();if(t!==null)return t;xn(e);let n=yn(e);return n===null?e.args[0]===`carteirinha`?On():En():_n[n].desenhar()}};export{kn as telaKobi};