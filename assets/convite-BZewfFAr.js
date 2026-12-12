import{C as e,Dr as t,Gn as n,Lt as r,Qr as i,Un as a,q as o,ti as s}from"./index-BA1CMnt4.js";import{t as c}from"./qr-B1TxREQc.js";function l(e){let{nome:t,notificar:n}=e,r=async(e,t)=>{try{await navigator.clipboard.writeText(e),n(t.copiado)}catch{n(t.naoCopiou,`warning`)}},a=async(e,n,i)=>{if(typeof navigator.share!=`function`)await r(n,i);else try{await navigator.share({title:t,text:i.mensagem,url:e})}catch{}};return()=>{let t=e.frases(),n=`${e.enderecoPublico}/instalar.html#${e.idioma()}`,s=`${t.mensagem}

${n}`,c=`https://wa.me/?text=${encodeURIComponent(s)}`;return e.carregarQrCode().catch(()=>{}),o(t.titulo,void 0,o=>i`
        <div class="convite">
          ${e.topo()}
          <p class="convite__lema">${t.lema}</p>

          <kk-qr-code
            class="convite__qr"
            value=${n}
            size="224"
            error-correction="M"
            label=${t.qrAlt}
          ></kk-qr-code>

          <p class="convite__dica">${t.dica}</p>

          <div class="convite__acoes">
            <kk-button variant="success" href=${c} target="_blank">
              <kk-icon slot="prefix" name="brand-whatsapp"></kk-icon>${t.whatsapp}
            </kk-button>
            <kk-button variant="primary" @click=${()=>{a(n,s,t)}}>
              <kk-icon slot="prefix" name="share"></kk-icon>${t.compartilhar}
            </kk-button>
            <kk-button @click=${()=>{r(s,t)}}>
              <kk-icon slot="prefix" name="copy"></kk-icon>${t.copiar}
            </kk-button>
          </div>

          <kk-button class="convite__fechar" @click=${()=>o(void 0)}>
            ${t.fechar}
          </kk-button>
        </div>
      `,{semCabecalho:!0,classe:`dialogo-convite`})}}var u=l({nome:s.displayName,enderecoPublico:`https://note.luizcmarin.com.br`,idioma:n,frases:()=>({...a.convite,fechar:a.acoes.fechar}),topo:()=>t`
    <img class="convite__mascote" src=${r()} alt=${a.convite.mascote} width="160" height="160" />
    <h2 class="convite__nome">
      <img class="escrito" src="./icons/kobi-note-escrito.svg" alt=${s.displayName} />
    </h2>
  `,carregarQrCode:c,notificar:e});export{u as abrirConvite};