window.BRIEFING = {
  id: "orcamento", base: "../", title: "Solicitar orçamento", subject: "Pedido de orçamento",
  accessKey: "COLE_AQUI_A_CHAVE_DO_WEB3FORMS",
  sheetUrl: "https://script.google.com/macros/s/AKfycbwbhIcz33-iB44_8EEtwCiuezXQf4efVhpSEAecvOO73Hy0n49okaVtC6zoPHmHDv17iA/exec",
  tag: "Solicitar orçamento",
  heroTitle: "Deixa seu contato e <em>a gente te chama.</em>",
  heroText: "Leva menos de um minuto. Depois você pode contar o que precisa, se quiser, e a IVUS monta um orçamento ou um diagnóstico do tamanho da sua empresa.",
  how: [["1. Seus dados", "Nome e WhatsApp são o suficiente para começar."], ["2. O que você precisa", "Na tela seguinte você marca os serviços, se quiser."], ["3. A gente chama", "Retornamos pelo WhatsApp ou pelo e-mail."]],
  warn: "Sem compromisso. Pedir orçamento não obriga a contratar.",
  secSub: "", identSub: "Como podemos te chamar.",
  ident: [
    { id: "responsavel", label: "Seu nome", req: 1, ac: "name" },
    { id: "whatsapp", label: "WhatsApp", type: "tel", req: 1, ac: "tel", ph: "(31) 90000-0000" },
    { id: "email", label: "E-mail", type: "email", ac: "email", ph: "voce@empresa.com.br" }
  ],
  twoStep: true,
  sendTitle: "Pronto?", sendLabel: "Enviar",
  sendText2: "Seu contato já está com a gente. Se quiser, conte o que você precisa para o primeiro papo já sair personalizado.",
  sendTitle2: "Quase lá", sendLabel2: "Enviar",
  sections: [{ title: "O que você precisa", sub: "Tudo opcional. Pode pular se preferir.", q: [
    { n: 1, t: "Qual é o nome da sua empresa?", pair: [{ k: "_empresa", label: "Empresa", ph: "Nome da sua empresa" }] },
    { n: 2, t: "Quais serviços te interessam?", chips: ["Estruturação do Instagram", "Gestão de redes sociais", "Logo ou marca", "Site ou página de vendas", "Edição de vídeos", "Materiais gráficos", "Google Meu Negócio", "Anúncios", "Ainda não sei"], ph: "Quer contar mais sobre sua necessidade? (opcional)" }
  ]}],
  sendText: "A IVUS recebe seu contato e te chama pelo WhatsApp ou pelo e-mail.",
  thanksText: "Recebemos seu pedido. A IVUS vai te chamar pelo WhatsApp.",
  next: ["Lemos o que você enviou.", "Chamamos você pelo WhatsApp para conversar.", "Montamos a proposta sob medida."],
  thanksCta: { title: "Quer receber a proposta mais rápido?", text: "Responda o briefing comercial. Seus dados já vão preenchidos e leva uns 8 minutos.", label: "Responder o briefing comercial", href: "../briefing-comercial/" },
  contacts: [["WhatsApp (31) 99340-8614", "https://wa.me/5531993408614"], ["@ivus.marketing", "https://instagram.com/ivus.marketing"]],
  footer: "IVUS Marketing · Solicitar orçamento"
};
