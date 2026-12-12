import{D as e,Dr as t,E as n,Ft as r,Gr as i,Hr as a,Lt as o,Tr as s,Un as c,Vt as ee,Wr as te}from"./index-BA1CMnt4.js";import{t as l}from"./chunk.SFG3QYIZ-CsOxtQPf.js";import{t as u}from"./martelada-vevrO_sI.js";import{t as ne}from"./keyed-CZbsqHy-.js";import{t as re}from"./dialogo-F3NtWnQE.js";import{i as ie,n as ae}from"./atividades-DSzeTyoP.js";import{a as oe,n as se,r as ce,t as le}from"./recordes-CJqXsPez.js";import{n as ue,o as de,s as fe}from"./chunk.RYOSMQ77-BVH5zUZC.js";import{t as pe}from"./carga-w_HCzOtO.js";import{n as me}from"./sorteio-pB_F0gl2.js";var d=`kobi`,f=[`nome`,`faro`,`esconde`],he=3*f.length,ge={consoante:{letra:`ㅋ`,som:`k`},vogal:{letra:`ㅗ`,som:`o`}},_e={consoante:{letra:`ㅂ`,som:`b`},vogal:{letra:`ㅣ`,som:`i`}},ve={consoante:{letra:`ㅇ`,som:``},vogal:{letra:`ㅑ`,som:`ya`}},p=[ge,_e],m=[ve],ye=`ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ`,be=`ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ`,xe=`ㅗㅛㅜㅠㅡ`;function h(e){let t=ye.indexOf(e.consoante.letra),n=be.indexOf(e.vogal.letra);return t<0||n<0?``:String.fromCodePoint(44032+(t*21+n)*28)}var Se=p.map(h).join(``),g=[...p,...m].map(h).join(``);function Ce(e){return e.consoante.som+e.vogal.som}function we(e){return xe.includes(e.vogal.letra)?`embaixo`:`lado`}function _(e){return{blocos:e,postas:0,erros:0}}function Te(e){return e.flatMap(e=>[e.consoante,e.vogal])}function Ee(e){return Te(e.blocos)[e.postas]??null}function De(e){return Ee(e)===null}function Oe(e,t){let n=Ee(e);return n===null?e:n.letra===t?{...e,postas:e.postas+1}:{...e,erros:e.erros+1}}function ke(e,t){return Te(e.blocos).slice(0,e.postas).some(e=>e.letra===t)}function Ae(e,t){let n=e.postas-t*2;return n>=2?`pronto`:n===1?`consoante`:`vazio`}function je(e){return e===0?3:e<=2?2:1}var v=[`maca`,`cogumelo`,`gato`];function Me(e,t){let n=Math.abs(e%5-t%5),r=Math.abs(Math.floor(e/5)-Math.floor(t/5));return Math.max(n,r)}function Ne(e,t){return Math.min(4,Me(e,t))}function y(e,t){return{achado:e,esconderijo:Math.min(24,Math.floor(t()*25)),farejadas:new Map}}function Pe(e){return e.farejadas.has(e.esconderijo)}function Fe(e,t){return!Number.isInteger(t)||t<0||t>=25||Pe(e)||e.farejadas.has(t)?e:{...e,farejadas:new Map([...e.farejadas,[t,Ne(t,e.esconderijo)]])}}function Ie(e){return e<=12?3:e<=18?2:1}var Le=1600;function Re(e,t){return Math.min(t-1,Math.floor(e()*t))}function ze(e,t){let n=Array.from({length:6},(e,t)=>t).filter(e=>!t.includes(e));return n[Re(e,n.length)]??0}function Be(e,t){let n=Array.from({length:13},(e,t)=>t+3),r=new Set;for(;r.size<8&&n.length>0;){let[t]=n.splice(Re(e,n.length),1);t!==void 0&&r.add(t)}let i=[],a=-1;for(let n=0;n<16;n++){let o=ze(e,a<0?[]:[a]),s=r.has(n)?ze(e,[o]):null,c=450+Math.round(e()*450);i.push({kobi:o,gato:s,duracao:t?null:Math.round(Le-53.333333333333336*n),pausa:c}),a=o}return i}function Ve(e,t){return Math.max(0,e-t)}function He(e){return e>=14?3:e>=10?2:1}var Ue={nome:[`nome`],faro:[`faro`],esconde:[`esconde`,`esconde-calmo`]};function b(e,t){let n=0;for(let r of t){let t=Ue[e].find(e=>e===r.modo);if(r.jogo!==`kobi`||t===void 0||Number(r.partidas)<=0)continue;let i=Number(r.melhor_pontos)||0,a=e===`esconde`?He(i):Math.min(3,Math.max(1,i));a>n&&(n=a)}return n}function We(e){return f.find(t=>b(t,e)===0)??null}function Ge(e){return e.replace(/<!--[\s\S]*?-->/g,``).replace(/<style>[\s\S]*?<\/style>/g,``).replace(/<title[\s\S]*?<\/title>/g,``).replace(/\s(?:role|aria-labelledby)="[^"]*"/g,``).replace(`<svg`,`<svg aria-hidden="true" focusable="false"`)}var Ke=`./icons/kobi-note-sem-efeitos.svg`;function x(e={}){let{pose:n=`parado`,vez:r=0,animado:i=!1,rotulo:a=``}=e,s=t`<img
    class="kobi__figura"
    src=${i?o():Ke}
    alt=${a}
    draggable="false"
  />`;return i?t`<span class="kobi__ator" data-pose=${n} data-vez=${r%2}>${s}</span>`:t`${ne(r,t`<span class="kobi__ator" data-pose=${n}>${s}</span>`)}`}function S(e){return t`${ne(e,t`<p class="kobi__balao">${e}</p>`)}`}function qe(e,n=3){return t`<span class="kobi__estrelas" role="img" aria-label=${c.kobi.estrelas(e,n)}>
    ${Array.from({length:n},(n,r)=>r<e?t`<kk-icon class="kobi__estrela kobi__estrela--ganha" variant="filled" name="star"></kk-icon>`:t`<kk-icon class="kobi__estrela" name="star"></kk-icon>`)}
  </span>`}function Je(){return t`<svg class="kobi__arbusto" viewBox="0 0 48 34" aria-hidden="true" focusable="false">
    <path
      class="kobi__copa"
      d="M5 33c-4 0-5-6-2-9 1-6 6-9 11-7 2-6 9-9 15-6 5-3 12 0 13 6 5 1 7 7 4 11 1 3-1 5-4 5Z"
    />
    <path class="kobi__brilho" d="M12 21c1-3 4-4 6-3M27 14c2-2 5-2 7 0" />
  </svg>`}var Ye=!1;function Xe(){!Ye&&de()&&(Ye=!0,typeof speechSynthesis.addEventListener==`function`&&speechSynthesis.addEventListener(`voiceschanged`,()=>a()))}function Ze(e){return Xe(),fe(`ko`)?t`<kk-button
    size="small"
    pill
    outline
    class="kobi__ouvir"
    @click=${()=>ue(e,void 0,`ko-KR`)}
  >
    <kk-icon slot="prefix" name="volume"></kk-icon>${c.kobi.ouvir}
  </kk-button>`:s}function Qe(e){return e===null?{estado:`falhou`}:{estado:`gravada`,partida:e}}function $e(e){if(e.estado===`gravando`)return s;if(e.estado===`falhou`)return t`<p class="discreto kobi__resumo">${c.kobi.naoGravou}</p>`;let{bateu:n,anterior:r}=e.partida;return r===0?s:t`<p class="discreto kobi__resumo">
    ${n?c.kobi.melhorou:c.kobi.melhorContinua(r)}
  </p>`}function et(e){let n=f[f.indexOf(e.capitulo)+1];return t`
    <section class="kobi__fim" data-capitulo=${e.capitulo}>
      <h2 class="resultado__titulo">${c.kobi.concluido}</h2>
      <div class="kobi__fim-estrelas">${qe(e.estrelas)}</div>
      <p class="resultado__linha">${e.resultado}</p>
      ${e.recorde}
      <kk-button
        variant="primary"
        class="jogo__jogar kobi__seguir"
        @click=${()=>i(`kobi/${n??`carteirinha`}`)}
      >
        ${n===void 0?c.kobi.verCarteirinha:c.kobi.proximo}
      </kk-button>
      <div class="jogo__controles">
        <kk-button outline @click=${e.aoJogarDeNovo}>
          <kk-icon slot="prefix" name="rotate"></kk-icon>${c.atividades.jogarDeNovo}
        </kk-button>
        <kk-button outline @click=${()=>i(`kobi`)}>
          <kk-icon slot="prefix" name="paw"></kk-icon>${c.kobi.trilha}
        </kk-button>
      </div>
    </section>
  `}var C=[],tt=new pe(d,async()=>{C=await ce(d)});function nt(){return C}async function rt(e,t){try{let n=await oe({jogo:d,modo:e,nivel:1},t);return C=le(C,n.recorde),n}catch(e){return console.error(`kobi: o fim do capítulo não foi gravado.`,e),null}}var it=Ge(u),at=900,ot=650,st=850,ct=450,lt=700,w=`inicio`,T=`pausa`,E=[],D=0,O=0,k=0,A=!1,j,M={estado:`gravando`};function ut(){return A?`esconde-calmo`:`esconde`}function dt(){let e=te();return e.modulo===`kobi`&&e.args[0]===`esconde`}function N(){clearTimeout(j),j=void 0}function P(){N(),w=`inicio`,T=`pausa`}function F(e,t){N(),j=setTimeout(()=>{j=void 0,!dt()||w!==`jogo`?P():t()},e)}function ft(){P(),M={estado:`gravando`}}function pt(){A=r(),E=Be(Math.random,A),D=0,O=0,k=0,T=`pausa`,w=`jogo`,M={estado:`gravando`},F(at,mt),a()}function mt(){let e=E[D];e===void 0?_t():(T=`espiando`,A&&n(e.gato===null?c.kobi.esconde.espiou(e.kobi+1):c.kobi.esconde.espiouComGato(e.kobi+1,e.gato+1)),e.duracao!==null&&F(e.duracao,ht),a())}function ht(){T=`fugiu`,F(ct,I),a()}function gt(e){let t=E[D];if(T===`espiando`&&t!==void 0){if(e===t.kobi)O+=1,T=`achou`,F(ot,I);else if(e===t.gato)k+=1,T=`gato`,ee(80),F(st,I);else return;a()}}function I(){D+=1;let e=E[D];e===void 0?_t():(T=`pausa`,F(e.pausa,mt),a())}function _t(){N(),w=`fim`,T=`pausa`;let e=Ve(O,k);He(e)===3&&l(),M={estado:`gravando`},rt(ut(),e).then(e=>{M=Qe(e),a()}),a()}function vt(){N();let e=T;return T=`pausa`,a(),()=>{dt()&&w===`jogo`&&(e===`pausa`||e===`espiando`?F(lt,mt):F(lt,I))}}async function yt(){let e=vt();await re({titulo:c.atividades.encerrarTitulo,texto:c.kobi.esconde.encerrarTexto,rotuloConfirmar:c.atividades.encerrar})?w===`jogo`&&(P(),a()):e()}var bt=null;document.addEventListener(`visibilitychange`,()=>{if(document.visibilityState===`hidden`){w===`jogo`&&dt()&&j!==void 0&&(bt=vt());return}let e=bt;bt=null,e?.()});function xt(e){return e===null||T===`pausa`||T===`fugiu`?`escondido`:T===`espiando`?`espiando`:T===`achou`?e===`kobi`?`achado`:`escondido`:e===`gato`?`bravo`:`escondido`}function St(e,t,n){let r=e+1;return t!==`espiando`||n===null?c.kobi.esconde.moita(r):n===`kobi`?c.kobi.esconde.moitaComKobi(r):c.kobi.esconde.moitaComGato(r)}function Ct(n){let r=E[D],i=r?.kobi===n?`kobi`:r?.gato===n?`gato`:null,a=xt(i);return t`
    <button
      class="kobi__esconderijo"
      data-quem=${i??s}
      data-estado=${a}
      aria-label=${St(n,a,i)}
      @click=${()=>gt(n)}
    >
      <span class="kobi__toca">
        ${i===`kobi`?t`<img class="kobi__espiao" src=${Ke} alt="" draggable="false" />`:i===`gato`?t`<span class="kobi__espiao kobi__espiao--gato">${e(it)}</span>`:s}
      </span>
      ${Je()}
    </button>
  `}function wt(){let e=T===`achou`?c.kobi.esconde.achou:T===`gato`?c.kobi.esconde.gato:T===`fugiu`?c.kobi.esconde.fugiu:``;return t`<p class="kobi__aviso" data-fase=${T} aria-live="polite">
    ${e===``?s:ne(`${D}-${T}`,t`<span>${e}</span>`)}
  </p>`}function Tt(){return t`
    <div class="kobi__topo">
      <kk-icon-button
        name="x"
        label=${c.atividades.encerrar}
        @click=${()=>void yt()}
      ></kk-icon-button>
      <span class="kobi__vez">${c.kobi.esconde.vez(Math.min(D+1,16),16)}</span>
      <kk-badge pill variant="primary" class="kobi__pontos">
        ${c.kobi.esconde.pontos(Ve(O,k))}
      </kk-badge>
    </div>
    ${wt()}
    <div class="kobi__bosque" data-fase=${T}>
      ${Array.from({length:6},(e,t)=>Ct(t))}
    </div>
  `}function Et(){let n=r(),i=se(nt(),{jogo:d,modo:n?`esconde-calmo`:`esconde`,nivel:1});return t`
    <div class="kobi__palco">
      ${S(c.kobi.esconde.convite)}
      <div class="kobi__lugar">${x({rotulo:c.kobi.mascote})}</div>
    </div>
    <p class="kobi__texto">${c.kobi.esconde.regra}</p>
    <p class="kobi__texto kobi__cuidado">
      <span class="kobi__gato-mini" aria-hidden="true">${e(it)}</span>
      <span>${c.kobi.esconde.cuidado}</span>
    </p>
    ${n?t`<p class="discreto">${c.kobi.esconde.semRelogio}</p>`:s}
    ${ie(i===void 0||Number(i.partidas)===0?c.kobi.esconde.semRecorde:c.kobi.esconde.recorde(Number(i.melhor_pontos),Number(i.partidas)),`kobi__recorde`)}
    <kk-button variant="primary" class="jogo__jogar kobi__comecar" @click=${pt}>
      <kk-icon slot="prefix" name="player-play"></kk-icon>${c.atividades.jogar}
    </kk-button>
  `}function Dt(){if(M.estado===`gravando`)return s;if(M.estado===`falhou`)return t`<p class="discreto kobi__resumo">${c.kobi.naoGravou}</p>`;let{partida:e}=M;return ae(e,`kobi`,c.kobi.esconde.recordeMantido(e.anterior))}function Ot(){let e=Ve(O,k);return t`
    <div class="kobi__palco" data-tamanho="compacto">
      ${S(c.kobi.esconde.falaDoFim)}
      <div class="kobi__lugar">${x({pose:`festa`,vez:1,rotulo:c.kobi.mascote})}</div>
    </div>
    ${et({capitulo:`esconde`,estrelas:He(e),resultado:c.kobi.esconde.resultado(O,16,k),recorde:Dt(),aoJogarDeNovo:pt})}
  `}function kt(){return w===`jogo`?Tt():w===`fim`?Ot():Et()}var At=Ge(u),jt=[1,2,3,4],L=0,R=y(v[0],Math.random),z=0,B={tipo:`comeco`},Mt=`parado`,Nt=0,Pt=!1,V={estado:`gravando`};function Ft(){L=0,R=y(v[0],Math.random),z=0,B={tipo:`comeco`},Mt=`parado`,Pt=!1,V={estado:`gravando`}}function It(){switch(B.tipo){case`comeco`:return c.kobi.faro.comeco[R.achado];case`calor`:return c.kobi.faro.falaDoCalor[B.grau];case`achou`:return c.kobi.faro.achou[B.achado];case`fim`:return c.kobi.faro.falaDoFim}}function H(e){Mt=e,Nt+=1}function U(e){B=e,n(It())}function Lt(e,t){let n=Fe(R,e);if(n===R)return;R=n,z+=1;let r=n.farejadas.get(e);r===0?(H(`festa`),U({tipo:`achou`,achado:n.achado}),l({origem:t.currentTarget,quantidade:40})):(H(r===1?`pulo`:`fareja`),U({tipo:`calor`,grau:r})),a()}function Rt(){let e=v[L+1];e===void 0?zt():(L+=1,R=y(e,Math.random),H(`pulo`),U({tipo:`comeco`}),a())}function zt(){Pt=!0,H(`festa`),U({tipo:`fim`});let e=Ie(z);V={estado:`gravando`},rt(`faro`,e).then(e=>{V=Qe(e),a()}),a()}function Bt(e){switch(e){case 1:return t`<kk-icon class="kobi__icone-do-calor" variant="filled" name="flame"></kk-icon>`;case 2:return t`<kk-icon
        class="kobi__icone-do-calor"
        variant="filled"
        name="temperature-plus"
      ></kk-icon>`;case 3:return t`<kk-icon class="kobi__icone-do-calor" name="temperature"></kk-icon>`;case 4:return t`<kk-icon class="kobi__icone-do-calor" name="snowflake"></kk-icon>`}}function Vt(n){switch(n){case`maca`:return t`<kk-icon class="kobi__achado" data-achado="maca" variant="filled" name="apple"></kk-icon>`;case`cogumelo`:return t`<kk-icon
        class="kobi__achado"
        data-achado="cogumelo"
        variant="filled"
        name="mushroom"
      ></kk-icon>`;case`gato`:return t`<span class="kobi__achado" data-achado="gato">
        ${e(At)}
      </span>`}}function Ht(e,t){let n=e+1;return t===void 0?c.kobi.faro.moita(n):t===0?c.kobi.faro.moitaComAchado(n,c.kobi.faro.nomes[R.achado]):c.kobi.faro.moitaComCalor(n,c.kobi.faro.calor[t])}function Ut(e){let n=R.farejadas.get(e),r=Pe(R);return t`
    <button
      class="kobi__moita"
      data-calor=${n??s}
      ?disabled=${n!==void 0||r}
      aria-label=${Ht(e,n)}
      @click=${t=>Lt(e,t)}
    >
      ${n===void 0?Je():n===0?Vt(R.achado):Bt(n)}
    </button>
  `}function Wt(){return t`
    <div class="kobi__palco" data-tamanho="compacto">
      ${S(It())}
      <div class="kobi__lugar">${x({pose:Mt,vez:Nt,rotulo:c.kobi.mascote})}</div>
    </div>
  `}function Gt(){return t`
    <ul class="kobi__legenda" aria-label=${c.kobi.faro.legenda}>
      ${jt.map(e=>t`<li class="kobi__grau" data-calor=${e}>
          ${Bt(e)}<span>${c.kobi.faro.calor[e]}</span>
        </li>`)}
    </ul>
  `}function Kt(){return t`
    <div class="kobi__cartao-do-gato">
      <span class="kobi__gato-grande">${e(u)}</span>
      <div>
        <h2 class="kobi__titulo">${c.kobi.faro.gatoTitulo}</h2>
        <p class="kobi__texto">${c.kobi.faro.gatoTexto}</p>
      </div>
    </div>
  `}function qt(){let e=Pe(R),n=L===v.length-1;return t`
    ${Wt()}
    <div class="kobi__topo">
      <kk-badge pill variant="neutral">${c.kobi.faro.rodada(L+1,v.length)}</kk-badge>
      <kk-badge pill variant="primary">${c.kobi.faro.farejadas(z)}</kk-badge>
    </div>
    <div class="kobi__campo" style="--kobi-lado: ${5}">
      ${Array.from({length:25},(e,t)=>Ut(t))}
    </div>
    ${e?t`
            ${R.achado===`gato`?Kt():s}
            <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${Rt}>
              ${n?c.kobi.faro.verResultado:c.kobi.faro.proxima}
            </kk-button>
          `:t`<p class="discreto kobi__regra">${c.kobi.faro.regra}</p>
            ${Gt()}`}
  `}function Jt(){return Pt?t`
    ${Wt()}
    ${et({capitulo:`faro`,estrelas:Ie(z),resultado:c.kobi.faro.resultado(z),recorde:$e(V),aoJogarDeNovo:()=>{Ft(),a()}})}
  `:qt()}var W=`nome`,G=_(p),K=_(m),Yt=[],q={tipo:`montar`},Xt=`parado`,Zt=0,J=null,Y={estado:`gravando`};function Qt(e){return me(e.flatMap(e=>[{letra:e.consoante,tipo:`consoante`},{letra:e.vogal,tipo:`vogal`}]))}function $t(){W=`nome`,G=_(p),K=_(m),Yt=Qt(p),q={tipo:`montar`},Xt=`parado`,J=null,Y={estado:`gravando`}}$t();function en(e){return e.som===``?c.kobi.nome.mudo:e.som}function tn(e){return e.blocos[Math.floor(e.postas/2)]}function nn(){let e=W===`chamado`?K:G;switch(q.tipo){case`montar`:{let t=tn(e);return t===void 0?``:c.kobi.nome.montar(h(t),Ce(t))}case`quase`:return c.kobi.nome.quase(q.letra.letra,en(q.letra));case`bloco`:return c.kobi.nome.bloco(h(q.bloco),Ce(q.bloco));case`pronto`:return c.kobi.nome.pronto;case`nariz`:return c.kobi.nome.falaDoNariz;case`respondeu`:return c.kobi.nome.respondeu}}function X(e){Xt=e,Zt+=1}function Z(e){q=e,n(nn())}function rn(e){let t=W===`chamado`,n=t?K:G,r=Ee(n),i=Oe(n,e.letra.letra);if(r===null||i===n)return;if(t?K=i:G=i,i.erros>n.erros){J={letra:e.letra.letra,vez:(J?.vez??0)+1},X(`nao`),ee(60),Z({tipo:`quase`,letra:r}),a();return}J=null;let o=i.postas%2==0,s=i.blocos[i.postas/2-1];De(i)?t?W=`chamar`:(X(`festa`),Z({tipo:`pronto`})):o&&s!==void 0?(X(`pulo`),Z({tipo:`bloco`,bloco:s})):q={tipo:`montar`},a()}function an(){W=`significado`,X(`pulo`),Z({tipo:`nariz`}),a()}function on(){W=`chamado`,Yt=Qt(m),q={tipo:`montar`},J=null,n(c.kobi.nome.fugiu),a()}function sn(e){fe(`ko`)&&ue(g,void 0,`ko-KR`),W=`fim`,X(`festa`),Z({tipo:`respondeu`});let t=je(G.erros+K.erros);t===3&&l({origem:e.currentTarget}),Y={estado:`gravando`},rt(`nome`,t).then(e=>{Y=Qe(e),a()}),a()}function Q(e,n=!1){return t`
    <div class="kobi__palco" data-cena=${W}>
      ${e?t`${S(nn())}
              <div class="kobi__lugar">
                ${x({pose:Xt,vez:Zt,rotulo:c.kobi.mascote})}
                ${n?t`<span class="kobi__nariz" aria-hidden="true"></span>`:s}
              </div>`:t`<p class="kobi__balao kobi__balao--sozinho">${c.kobi.nome.fugiu}</p>
              <div class="kobi__lugar kobi__lugar--vazio" aria-hidden="true">
                <span class="kobi__poeira"></span>
              </div>`}
    </div>
  `}function cn(e,n,r){let i=Ae(e,r);return t`
    <div class="kobi__bloco" data-estado=${i} data-encaixe=${we(n)}>
      <span class="kobi__silaba" lang="ko">
        ${i===`pronto`?h(n):i===`consoante`?t`<span class="kobi__parte">${n.consoante.letra}</span>
                  <span class="kobi__parte kobi__parte--vaga"></span>`:s}
      </span>
      <span class="kobi__som">${i===`pronto`?Ce(n):``}</span>
    </div>
  `}function ln(e){let t={blocos:e,postas:e.length*2,erros:0};return e.map((e,n)=>cn(t,e,n))}function un(e){return t`
    <div class="kobi__bandeja">
      ${Yt.map(n=>t`
          <button
            class="kobi__letra"
            data-tipo=${n.tipo}
            data-tremor=${J?.letra===n.letra.letra?J.vez%2:s}
            ?disabled=${ke(e,n.letra.letra)}
            @click=${()=>rn(n)}
          >
            <span class="kobi__letra-forma" lang="ko">${n.letra.letra}</span>
            <span class="kobi__letra-som">${en(n.letra)}</span>
          </button>
        `)}
    </div>
  `}function dn(){return t`
    ${Q(!0)}
    <p class="kobi__texto">${c.kobi.nome.explica}</p>
    <div class="kobi__blocos">
      ${p.map((e,t)=>cn(G,e,t))}
    </div>
    ${De(G)?t`
            <div class="kobi__acoes">${Ze(Se)}</div>
            <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${an}>
              ${c.kobi.continuar}
            </kk-button>
          `:un(G)}
  `}function fn(){return t`
    ${Q(!0,!0)}
    <div class="kobi__destaque">
      <span class="kobi__destaque-letra" lang="ko">${h(ge)}</span>
      <span class="kobi__destaque-igual" aria-hidden="true">=</span>
      <span class="kobi__destaque-texto">${c.kobi.nome.nariz}</span>
    </div>
    <h2 class="kobi__titulo">${c.kobi.nome.significadoTitulo}</h2>
    <p class="kobi__texto">${c.kobi.nome.significado}</p>
    <kk-button variant="primary" class="jogo__jogar kobi__seguir" @click=${on}>
      ${c.kobi.continuar}
    </kk-button>
  `}function pn(){return t`
    ${Q(!1)}
    <h2 class="kobi__titulo">${c.kobi.nome.chamadoTitulo}</h2>
    <p class="kobi__texto">${c.kobi.nome.chamado}</p>
    <p class="kobi__instrucao">${nn()}</p>
    <div class="kobi__blocos">
      ${ln(p)} ${m.map((e,t)=>cn(K,e,t))}
    </div>
    ${un(K)}
  `}function mn(){return t`
    ${Q(!1)}
    <div class="kobi__blocos">${ln([...p,...m])}</div>
    <p class="kobi__texto">${c.kobi.nome.chamar}</p>
    <button class="kobi__chamar" lang="ko" dir="ltr" @click=${sn}>${g}!</button>
  `}function hn(){let e=G.erros+K.erros;return t`
    ${Q(!0)}
    <div class="kobi__acoes">${Ze(g)}</div>
    ${et({capitulo:`nome`,estrelas:je(e),resultado:c.kobi.nome.resultado(e),recorde:$e(Y),aoJogarDeNovo:()=>{$t(),a()}})}
  `}function gn(){switch(W){case`nome`:return dn();case`significado`:return fn();case`chamado`:return pn();case`chamar`:return mn();case`fim`:return hn()}}var _n={nome:{desenhar:gn,reiniciar:$t},faro:{desenhar:Jt,reiniciar:Ft},esconde:{desenhar:kt,reiniciar:ft}},vn=Ge(u);function yn(e){let t=e.args[0];return f.find(e=>e===t)??null}var bn=null;function xn(e){let t=e.args.join(`/`);if(t===bn)return;bn=t;let n=yn(e);n!==null&&_n[n].reiniciar()}var $=0,Sn=0;function Cn(){$=($+1)%c.kobi.abertura.falas.length,Sn+=1,n(c.kobi.abertura.falas[$]??``),a()}var wn={nome:`alphabet-korean`,faro:`paw`,esconde:`eye-closed`};function Tn(e,n,r){let a=c.kobi.capitulos[e];return t`
    <li>
      <button
        class="kobi__capitulo"
        data-capitulo=${e}
        data-feito=${r>0?`sim`:`nao`}
        @click=${()=>i(`kobi/${e}`)}
      >
        <span class="kobi__medalha" aria-hidden="true">
          <kk-icon name=${wn[e]}></kk-icon>
          <span class="kobi__numero">${n}</span>
        </span>
        <span class="kobi__capitulo-texto">
          <span class="kobi__capitulo-titulo">${a.titulo}</span>
          <span class="kobi__capitulo-resumo">${a.resumo}</span>
        </span>
        <span class="kobi__capitulo-estado">
          ${r>0?qe(r):t`<kk-badge pill variant="primary">${c.kobi.novo}</kk-badge>`}
        </span>
      </button>
    </li>
  `}function En(){let e=nt(),n=We(e),r=f.reduce((t,n)=>t+b(n,e),0),a=n===null?c.kobi.verCarteirinha:n===f[0]?c.atividades.jogar:c.kobi.abertura.continuar;return t`
    <div class="kobi__palco" data-cena="abertura">
      ${S(c.kobi.abertura.falas[$]??``)}
      <button class="kobi__lugar kobi__lugar--botao" aria-label=${c.kobi.abertura.tocar} @click=${Cn}>
        ${x({animado:!0,pose:Sn===0?`parado`:`pulo`,vez:Sn})}
      </button>
    </div>

    <p class="kobi__chamada" lang="ko" dir="ltr">${g}!</p>
    <p class="intro kobi__subtitulo">${c.kobi.abertura.subtitulo}</p>

    <kk-button
      variant="primary"
      class="jogo__jogar kobi__comecar"
      @click=${()=>i(`kobi/${n??`carteirinha`}`)}
    >
      <kk-icon slot="prefix" name="player-play"></kk-icon>${a}
    </kk-button>

    <h2 class="secao">${c.kobi.trilha}</h2>
    <ol class="kobi__trilha">
      ${f.map((t,n)=>Tn(t,n+1,b(t,e)))}
      <li>
        <button class="kobi__capitulo" data-capitulo="carteirinha" @click=${()=>i(`kobi/carteirinha`)}>
          <span class="kobi__medalha" aria-hidden="true"><kk-icon name="id-badge"></kk-icon></span>
          <span class="kobi__capitulo-texto">
            <span class="kobi__capitulo-titulo">${c.kobi.carteirinha.titulo}</span>
            <span class="kobi__capitulo-resumo">${c.kobi.carteirinha.resumo}</span>
          </span>
          <span class="kobi__capitulo-estado">
            <kk-badge pill variant=${r===he?`success`:`neutral`}>
              <kk-icon name="star"></kk-icon>${c.kobi.carteirinha.conta(r,he)}
            </kk-badge>
          </span>
        </button>
      </li>
    </ol>
  `}var Dn=!1;function On(){let n=nt(),r=f.map(e=>[e,b(e,n)]),a=r.reduce((e,[,t])=>e+t,0),o=r.filter(([,e])=>e===0).length,s=c.kobi.carteirinha;return o===0&&!Dn&&(Dn=!0,requestAnimationFrame(()=>l())),t`
    <article class="kobi__cartao" aria-labelledby="kobi-cartao-titulo">
      <header class="kobi__cartao-topo">
        <kk-icon name="id-badge"></kk-icon>
        <h2 class="kobi__cartao-titulo" id="kobi-cartao-titulo">${s.cabecalho}</h2>
      </header>

      <div class="kobi__cartao-corpo">
        <div class="kobi__retrato">${x({animado:!0,rotulo:c.kobi.mascote})}</div>
        <dl class="kobi__ficha">
          <dt>${s.nome}</dt>
          <dd><span lang="ko" dir="ltr">${Se}</span> · Kobi</dd>
          <dt>${s.fala}</dt>
          <dd>${s.pronuncia}</dd>
          <dt>${s.significa}</dt>
          <dd>${s.significado}</dd>
          <dt>${s.chamar}</dt>
          <dd><span lang="ko" dir="ltr">${g}!</span> ${Ze(g)}</dd>
          <dt>${s.jeito}</dt>
          <dd>${s.jeitoTexto}</dd>
        </dl>
      </div>

      <p class="kobi__primo">
        <span class="kobi__gato-mini" aria-hidden="true">${e(vn)}</span>
        <span>${s.primo}</span>
      </p>

      <footer class="kobi__cartao-pe">
        <h3 class="kobi__cartao-subtitulo">${s.suasEstrelas}</h3>
        <ul class="kobi__placar-da-trilha">
          ${r.map(([e,n])=>t`<li>
              <span>${c.kobi.capitulos[e].titulo}</span>${qe(n)}
            </li>`)}
        </ul>
        ${o===0?t`<p class="kobi__selo">
                <kk-icon variant="filled" name="rosette"></kk-icon>${s.selo}
              </p>`:t`<p class="discreto kobi__falta">${s.faltam(o)}</p>`}
        <p class="discreto">${c.kobi.estrelas(a,he)}</p>
      </footer>
    </article>

    <div class="jogo__controles">
      <kk-button outline @click=${()=>i(`kobi`)}>
        <kk-icon slot="prefix" name="paw"></kk-icon>${c.kobi.trilha}
      </kk-button>
      <kk-button @click=${()=>i(`home`)}>
        <kk-icon slot="prefix" name="home"></kk-icon>${c.atividades.inicio}
      </kk-button>
    </div>
  `}var kn={titulo(e){let t=yn(e);return t===null?e.args[0]===`carteirinha`?c.kobi.carteirinha.titulo:void 0:c.kobi.tituloDoCapitulo(f.indexOf(t)+1,c.kobi.capitulos[t].titulo)},voltarPara(e){return e.args.length===0?`home`:`kobi`},conteudo(e){let t=tt.espera();if(t!==null)return t;xn(e);let n=yn(e);return n===null?e.args[0]===`carteirinha`?On():En():_n[n].desenhar()}};export{kn as telaKobi};