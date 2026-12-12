import{Bn as e,D as t,Dr as n,Gr as r,Jn as i,Pn as a,Qr as o,Tr as s,Un as c,Vn as l,ei as u,n as d,t as f,zn as p}from"./index-BA1CMnt4.js";import{t as m}from"./carga-w_HCzOtO.js";import{a as h,i as g,n as _,o as v,s as y}from"./tela-Cyl6ZpwS.js";import{t as b}from"./dominio-Xh2X_HB6.js";function x(e,t={}){return f(e===void 0?t:{"--kk-guia-cor":e,...t})}function S(e){let{progresso:t}=e,n=t===void 0||t.total===0?0:Math.min(t.lidos/t.total,1);return o`
    <header class="kk-guia-capa" style=${x(e.cor)}>
      <span class="kk-guia-capa__selo"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <h2 class="kk-guia-capa__titulo">${e.titulo}</h2>
        <p class="kk-guia-capa__texto">${e.texto}</p>
      </div>
      ${t===void 0?u:o`
            <div class="kk-guia-capa__progresso">
              <span>${t.rotulo}</span>
              <span
                class="kk-guia-barra"
                role="progressbar"
                aria-label=${t.rotulo}
                aria-valuemin="0"
                aria-valuemax=${t.total}
                aria-valuenow=${t.lidos}
              >
                <span
                  class="kk-guia-barra__cheio"
                  style=${f({"--kk-guia-progresso":`${Math.round(n*100)}%`})}
                ></span>
              </span>
            </div>
          `}
    </header>
  `}function C(e){return o`<h2 class="kk-guia-secao">${e}</h2>`}function w(e){let t=e.lido!==void 0;return o`
    <button
      class="kk-guia-cartao"
      style=${x(e.cor)}
      data-topico=${e.id}
      ?data-lido=${t}
      @click=${()=>e.aoTocar()}
    >
      <span class="kk-guia-cartao__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <span class="kk-guia-cartao__texto">
        ${e.sobre===void 0?u:o`<span class="kk-guia-cartao__sobre">${e.sobre}</span>`}
        <span class="kk-guia-cartao__titulo">${e.titulo}</span>
        ${e.resumo===void 0||e.resumo===``?u:o`<span class="kk-guia-cartao__resumo">${e.resumo}</span>`}
      </span>
      ${t?o`<kk-icon class="kk-guia-cartao__marca" name="circle-check" label=${e.lido??``}></kk-icon>`:o`<kk-icon class="kk-guia-cartao__marca" name="chevron-right"></kk-icon>`}
    </button>
  `}function T(e){return o`
    <header class="kk-guia-cabeca">
      <span class="kk-guia-cabeca__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <p class="kk-guia-cabeca__resumo">${e.resumo}</p>
        ${e.meta===void 0||e.meta.length===0?u:o`<div class="kk-guia-cabeca__meta">${e.meta.map(e=>o`<span>${e}</span>`)}</div>`}
      </div>
    </header>
  `}function E(e){return x(e)}function D(e){let t=e.trim();return t===``?1:Math.max(1,Math.ceil(t.split(/\s+/).length/200))}var O=class{constructor(e){this.chave=e}chave;ler(){try{let e=JSON.parse(localStorage.getItem(this.chave)??`[]`);return new Set(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}catch{return new Set}}tem(e){return this.ler().has(e)}quantos(e){let t=this.ler();return e.filter(e=>t.has(e)).length}marcar(e){let t=this.ler();if(t.has(e))return!1;t.add(e);try{localStorage.setItem(this.chave,JSON.stringify([...t]))}catch{}return!0}},k=()=>a(`tutorial`);async function A(){let e=await k().todos().catch(()=>[]);return[...e.length===0?b:e].filter(e=>e.publicar!==0).sort((e,t)=>(e.ordem??0)-(t.ordem??0))}function j(e){return e.find(e=>e.modulo_id===``)}function M(e){return new Map(e.filter(e=>e.modulo_id!==``).map(e=>[e.modulo_id,e]))}var N={id:`guia`,title:`Guia do Usuário`,icon:`book-2`,subtitle:`Como aproveitar o Kobi Note, seu companheiro pessoal offline-first.`,blocks:[y(`1. O que é o Kobi Note`),v(`O Kobi Note é um aplicativo pessoal que reúne, num só lugar, ferramentas de estudo, organização e preparo — funcionando `,`inteiramente no seu dispositivo`,`, mesmo sem internet. Tudo o que você cria fica guardado localmente e é só seu.`),y(`2. Instalar no aparelho`),h(`O Kobi Note é um app instalável. Instalar deixa tudo mais rápido e disponível offline:`),{type:`list`,items:[[{text:`Celular (Android/Chrome): `,strong:!0},{text:`abra o menu do navegador e toque em "Instalar app" ou "Adicionar à tela inicial".`}],[{text:`iPhone/iPad (Safari): `,strong:!0},{text:`toque em Compartilhar e depois em "Adicionar à Tela de Início".`}],[{text:`Computador (Chrome/Edge): `,strong:!0},{text:`clique no ícone de instalar na barra de endereço.`}]]},v(`Na primeira vez, abra o app `,`com internet`,` por alguns segundos: ele baixa o conteúdo de estudo e guarda tudo para uso offline. Depois disso, funciona sem rede.`),y(`3. Navegando pelo app`),{type:`list`,items:[[{text:`Tela inicial: `,strong:!0},{text:`mostra os módulos em uma grade e um resumo do dia. Toque em um card para abrir.`}],[{text:`Seções: `,strong:!0},{text:`os cards são agrupados por assunto (Estudo Pessoal, Trilhas, Atividades, Esteja Preparado, Extras, Pessoal, O Aplicativo). Não há tela intermediária: o card abre a área direto.`}],[{text:`Números do mês: `,strong:!0},{text:`a faixa logo abaixo do dia mostra o tempo de estudo do mês, as contas vencidas e as que vencem hoje, os estudos bíblicos esfriando e os relatórios a entregar, quando houver. O card Minhas Metas está sempre lá — toque nele para abrir seus objetivos.`}],[{text:`Voltar: `,strong:!0},{text:`use a seta no topo de cada tela para retornar.`}],[{text:`Barra de topo: `,strong:!0},{text:`os botões à direita abrem, de qualquer tela, o cartão de contato e a ficha de emergência, e trocam o tema claro ou escuro.`}],[{text:`Ajuda: `,strong:!0},{text:`o Tutorial, na seção O Aplicativo, tem um tópico por módulo. Este guia é a primeira leitura dele.`}],[{text:`Sobre o Kobi Note: `,strong:!0},{text:`o rodapé leva à tela Sobre, com os documentos legais e o contato.`}]]},y(`4. Os módulos`),h(`Na ordem em que aparecem na tela inicial:`),{type:`definitions`,items:[{term:`Anotações`,text:`Escreva e organize suas notas pessoais, em pastas.`},{term:`Calendário`,text:`Registre eventos e compromissos, em cinco vistas.`},{term:`Meu Ministério`,text:`O contador do mês, o relatório enviado ao secretário pelo WhatsApp, o resumo do ano de serviço e os estudos bíblicos com a linha do tempo de cada um. Por dentro dele fica o "Quero Fazer Mais", que transforma uma meta de horas em compromisso semanal.`},{term:`Minhas Metas`,text:`Defina objetivos e acompanhe o progresso. Abre pelo card de metas na faixa de números da tela inicial.`},{term:`Leitura da Bíblia`,text:`Acompanhe sua leitura capítulo por capítulo, em quatro visões.`},{term:`Meu Estudo Pessoal`,text:`Sessões de estudo com tempo de alvo e cronômetro, que continuam de onde você parou mesmo se o app for fechado. No fim, a pérola, que pode ir também para as Anotações e para o Caderno.`},{term:`Imite a Sua Fé`,text:`Atritos da convivência vistos por outras lentes, até enxergar a boa intenção do outro.`},{term:`Princípios Bíblicos`,text:`Consulta: o que a Bíblia diz sobre as decisões do dia a dia.`},{term:`Respostas Frequentes`,text:`Treino para responder, com base na Bíblia, o que perguntam a você.`},{term:`Relatório Mundial`,text:`Os números do relatório anual das Testemunhas de Jeová desde 2017, em gráficos: o mundo ano a ano, a classificação dos países, comparações e frases prontas para um discurso.`},{term:`Cronologia Comparada`,text:`A linha do tempo bíblica, mundial e histórica, lado a lado.`},{term:`Vidas Cruzadas`,text:`Os personagens da Bíblia numa linha só de tempo: quem viveu na mesma época que quem, a comparação de duas pessoas e os lugares por onde cada uma passou.`},{term:`Caderno de Estudo`,text:`Tudo o que você escreveu nos módulos de estudo, com suas palavras, num lugar só.`},{term:`O Nome Divino`,text:`Uma trilha de dezoito capítulos sobre o nome de Deus, cada um com um jeito próprio de aprender, e um selo para cada capítulo concluído.`},{term:`Jesus Cristo`,text:`Uma trilha sobre o Filho de Deus: quem ele é, os passos dele na Terra, o que ensinou, o resgate e o Reino, cada capítulo com um jeito próprio de aprender e um selo no fim.`},{term:`A Organização de Jeová`,text:`Uma trilha sobre o povo de Jeová, do primeiro século aos nossos dias: o corpo governante, a congregação, as reuniões e o que cada um faz.`},{term:`Você se lembra?`,text:`Um jogo de perguntas para aprender e fixar, com base no estudo das Escrituras.`},{term:`Entenda Melhor`,text:`Explicações com gráficos para assuntos que pedem mais do que um parágrafo.`},{term:`Teve um Projeto?`,text:`Desafios interativos que mostram o design na criação por meio da matemática — sequências, geometria dos favos, órbitas, DNA e mais.`},{term:`A Verdade`,text:`Uma coletânea de poesias para leitura e meditação, e as que você escrever. O app marca as que você já leu e lembra onde você parou em cada uma.`},{term:`Conheça os Personagens`,text:`O álbum dos personagens da Bíblia: leia a história, responda a três perguntas e ganhe o selo.`},{term:`Livros da Bíblia`,text:`Um jogo de pôr os 66 livros da Bíblia em ordem, ou cada um no grupo dele.`},{term:`Conexões`,text:`Um jogo de achar os quatro grupos escondidos entre 16 nomes da Bíblia.`},{term:`Conheça o Kobi`,text:`Três brincadeiras com o mascote do app: o nome dele em coreano, o faro e o esconde-esconde.`},{term:`Esteja Preparado`,text:`Preparo pessoal e familiar (detalhado abaixo).`},{term:`Guias Táticos`,text:`Checklists e guias práticos, com os conteúdos básicos e os que você mesmo criar.`},{term:`Receitas`,text:`Guarde e consulte suas receitas preferidas.`},{term:`Financeiro`,text:`Acompanhe receitas e despesas por categoria, com o saldo realizado e o previsto.`},{term:`Perfil / ICE / Acessibilidade`,text:`Seus dados, as informações de emergência (ICE — In Case of Emergency), úteis a quem precisar ajudá-lo, e a acessibilidade: texto maior, contraste, menos movimento, jogos sem relógio.`},{term:`Tutorial`,text:`Este guia e um tópico por módulo, explicando o que ele faz e como usar.`},{term:`Sobre`,text:`Os documentos do app, o backup e a opção de apagar tudo deste aparelho.`}]},y(`5. Esteja Preparado`),h(`O módulo de preparo tem sub-telas próprias:`),{type:`list`,items:[[{text:`Kits — `,strong:!0},{text:`checklists de itens (mochila de emergência, primeiros socorros, documentos...). Marque cada item conforme reúne, e acompanhe o percentual de cada kit. Você pode editar, criar e apagar seus próprios kits; se apagar todos, os kits padrão retornam.`}],[{text:`Estoque — `,strong:!0},{text:`controle de alimentos e itens, com validade.`}],[{text:`Cofre — `,strong:!0},{text:`um espaço cifrado para guardar documentos e informações sensíveis, sempre no seu aparelho. Ele só abre com a biometria (a chave de acesso do aparelho) e se tranca de novo quando você sai. Não há senha de reserva: perder a chave de acesso é perder o cofre.`}]]},v(`Kits, Estoque e Cofre são cards da própria tela inicial, na seção "Esteja Preparado", e o `,`índice de prontidão`,` que abre essa seção resume o quanto você está preparado.`),y(`6. Conteúdo e atualizações`),h(`Os conteúdos básicos (guias, poesias, receitas, perguntas e afins) são baixados quando você abre o app com internet e ficam guardados para uso offline. Quando houver novidades, elas chegam automaticamente na próxima vez que você abrir o app conectado — ou quando você toca em "Sincronizar", na tela inicial.`),y(`7. Seus dados`),v(`Tudo o que você cria fica `,`somente no seu aparelho`,` — nada é enviado para servidores. Isso significa que:`),g(`Você tem privacidade total: ninguém além de você acessa seus dados.`,`A responsabilidade pela preservação é sua: como não há backup em nuvem, desinstalar o app, limpar os dados do navegador ou perder o aparelho apaga tudo de forma definitiva.`,`O caminho de volta é o backup: em Sobre → "Backup e restauração" você baixa um arquivo com tudo o que é seu e, no mesmo lugar, o restaura neste ou em outro aparelho. Guarde o arquivo fora do aparelho.`,`O endereço do app é note.luizcmarin.com.br. Quem ainda o abre pelo endereço antigo vê a tela "Novo endereço", que leva os dados para lá dentro do próprio aparelho.`,`Para apagar seus dados, use "Apagar todos os dados deste aparelho", no Sobre — ver a Política de Privacidade.`),{type:`see`,documents:[`termos`,`privacidade`,`terceiros`,`licenca`]}]},P=/<(h[2-4])[^>]*>(.*?)<\/\1>|<p[^>]*>\s*<strong>([^<]+)\.<\/strong>/gs;function F(e){let t=[];return{html:e.replace(P,(e,...n)=>{let r=p(n[1]??n[2]??``).trim();if(r===``)return e;let i=`topico-${t.length}`;return t.push({id:i,label:r}),e.replace(/^<\w+/,e=>`${e} id="${i}"`)}),secoes:t}}var I=`visao-geral`,L=`guia`,R=[],z=new O(`note_tutorial_lidos`),B=new m(`tutorial`,async()=>{R=await A()});function V(e){return e===`visao-geral`?j(R):M(R).get(e)}function H(e){return e.modulo_id===``?I:e.modulo_id}function U(e,t){let n=l(e.modulo_id),i=H(e);return w({id:i,icone:n?.icone??`help-circle`,titulo:e.titulo,resumo:e.resumo,...n===void 0?{}:{cor:n.cor},...t===void 0?{}:{sobre:t},...z.tem(i)?{lido:c.guia.lido}:{},aoTocar:()=>r(`tutorial/${i}`)})}function W(){return w({id:L,icone:N.icon,titulo:N.title,resumo:N.subtitle,...z.tem(`guia`)?{lido:c.guia.lido}:{},aoTocar:()=>r(`tutorial/${L}`)})}function G(){let t=M(R);return e.map(e=>t.get(e.id)).filter(e=>e!==void 0).sort((e,t)=>i(e.titulo,t.titulo))}function K(){let e=j(R);return[...e===void 0?[]:[e],...G()]}function q(){if(R.length===0)return n`
      <kk-empty-state icon="help-circle">
        ${c.tutorial.vazio}
      </kk-empty-state>
    `;let e=j(R),t=l(`tutorial`),r=[...K().map(H),L],i=z.quantos(r);return n`
    ${S({titulo:t?.rotulo??c.tutorial.visaoGeral,texto:c.tutorial.intro,icone:t?.icone??`help-circle`,...t===void 0?{}:{cor:t.cor},progresso:{lidos:i,total:r.length,rotulo:i===r.length?c.guia.tudoLido:c.guia.lidos(i,r.length)}})}

    ${C(c.tutorial.visaoGeral)}
    <div class="kk-guia-grade">
      ${e===void 0?s:U(e)} ${W()}
    </div>

    ${C(c.tutorial.modulos)}
    <div class="kk-guia-grade">${G().map(e=>U(e))}</div>
  `}function J(e){let i=l(e.modulo_id),a=K(),o=a[a.indexOf(e)+1],{html:u,secoes:f}=F(d(e.conteudo));return z.marcar(H(e)),n`
    <article class="kk-guia-topico" style=${E(i?.cor??l(`tutorial`)?.cor)}>
      ${e.resumo===``?s:T({icone:i?.icone??`help-circle`,resumo:e.resumo,meta:[c.guia.leitura(D(p(u)))]})}
      <div class="kk-guia-corpo">
        ${f.length<3?s:n`<kk-scrollspy
                variant="pills"
                below=".barra"
                label=${c.guia.nesteTopico}
                .items=${f}
              ></kk-scrollspy>`}
        ${t(u)}
      </div>

      <div class="kk-guia-acoes">
        ${i===void 0?s:n`
              <kk-button variant="primary" name="abrir" @click=${()=>r(i.id)}>
                <kk-icon slot="prefix" name=${i.icone}></kk-icon>${c.guia.abrir(i.rotulo)}
              </kk-button>
            `}
        <kk-button name="indice" @click=${()=>r(`tutorial`)}>
          <kk-icon slot="prefix" name="list"></kk-icon>${c.guia.todos}
        </kk-button>
      </div>

      ${o===void 0?s:n`<div class="kk-guia-proximo">${U(o,c.guia.proximo)}</div>`}
    </article>
  `}var Y={voltarPara(e){return e.args.length===0?`home`:`tutorial`},aoVoltar(e){return e.args.length!==0&&(history.back(),!0)},titulo(e){let[t]=e.args;if(t!==void 0)return t===`guia`?N.title:V(t)?.titulo},conteudo(e){let t=B.falhou();if(t!==null)return t;let[r]=e.args;if(r===void 0)return q();if(r===`guia`)return z.marcar(L),_(N);let i=V(r);if(i!==void 0)return J(i);let a=B.espera();return a===null?n`
      <kk-empty-state icon="help-circle">
        ${c.tutorial.semTopico}
      </kk-empty-state>
    `:a}};export{Y as telaTutorial};