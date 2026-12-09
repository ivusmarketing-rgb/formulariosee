window.BRIEFING = {
  id: "briefing-comercial",
  base: "../",
  title: "Briefing Comercial",
  subject: "Briefing Comercial",
  accessKey: "COLE_AQUI_A_CHAVE_DO_WEB3FORMS",
  sheetUrl: "https://script.google.com/macros/s/AKfycbwbhIcz33-iB44_8EEtwCiuezXQf4efVhpSEAecvOO73Hy0n49okaVtC6zoPHmHDv17iA/exec",
  tag: "Briefing comercial",
  heroTitle: "Vamos montar uma proposta <em>do seu tamanho.</em>",
  heroText: "Cada empresa tem uma necessidade diferente, então a proposta da IVUS é feita sob medida. Estas respostas nos ajudam a entender o que você precisa e a chegar num valor justo.",
  how: [
    ["1. Leva uns 8 minutos", "Responda o que souber. Se não sabe ou não se aplica, escreva “não sei” ou “não se aplica”."],
    ["2. As perguntas se ajustam", "Ao escolher os serviços de interesse, aparecem só as perguntas que fazem sentido para eles."],
    ["3. Sem compromisso", "Responder não obriga a contratar. É só para a proposta sair certeira."]
  ],
  warn: "Não existe resposta certa. Quanto mais detalhe, mais justa fica a proposta.",
  secSub: "Preencha o que souber.",
  ident: [
    { id: "empresa", label: "Empresa / marca", req: 1, ac: "organization" },
    { id: "responsavel", label: "Seu nome", req: 1, ac: "name" },
    { id: "whatsapp", label: "WhatsApp para contato", type: "tel", req: 1, ac: "tel", ph: "(31) 90000-0000" },
    { id: "email", label: "E-mail", type: "email", ac: "email" },
    { id: "perfil", label: "@ do Instagram ou site da empresa", ph: "@suaempresa ou www.suaempresa.com.br" }
  ],
  sections: [
    { title: "Sobre a empresa", q: [
      { n: 1, t: "Qual é o segmento da empresa e em que cidade ou região ela atua?", h: "Ex.: clínica odontológica em Belo Horizonte." },
      { n: 2, t: "Há quanto tempo a empresa existe?", single: 1, chips: ["Ainda vai abrir", "Menos de 1 ano", "1 a 3 anos", "3 a 10 anos", "Mais de 10 anos"], ph: "Quer contar mais? (opcional)" },
      { n: 3, t: "Quantas pessoas trabalham na empresa, contando com você?", single: 1, chips: ["Só eu", "2 a 5", "6 a 20", "Mais de 20"], ph: "Observação (opcional)" },
      { n: 4, t: "Quantas unidades, filiais ou marcas vão entrar no trabalho?", h: "Cada unidade ou marca costuma exigir material e rotina próprios.", single: 1, chips: ["1", "2 a 3", "Mais de 3", "Atende só online"], ph: "Observação (opcional)" },
      { n: 5, t: "Qual é a faixa de faturamento mensal da empresa?", h: "Opcional. Ajuda a calibrar a proposta ao tamanho do negócio.", single: 1, chips: ["Até R$ 10 mil", "R$ 10 a 30 mil", "R$ 30 a 100 mil", "Acima de R$ 100 mil", "Prefiro não informar"], ph: "Observação (opcional)" }
    ]},
    { title: "O que você precisa", q: [
      { n: 6, t: "Quais serviços despertam seu interesse?", h: "Marque todos os que quiser. Aparecem perguntas específicas de cada um logo abaixo.", chips: ["Estruturação do Instagram", "Gestão de conteúdo", "Google Meu Negócio", "Site ou página de vendas", "Vídeos e reels", "Anúncios", "Identidade visual", "Ainda não sei"], ph: "Outro serviço ou detalhe? (opcional)" },
      { n: 7, t: "Qual é o principal problema ou objetivo que te trouxe até aqui?", h: "O que não está funcionando hoje, ou onde você quer chegar." },
      { n: 8, t: "Que resultado você espera e em quanto tempo?", h: "Ex.: mais contatos pelo WhatsApp em 3 meses, perfil profissional até o fim do mês." },
      { n: 9, t: "Você já contratou agência ou freelancer de marketing antes? Como foi?", h: "Conte o que funcionou e o que você não quer repetir." },
      { n: 10, t: "Você precisa de um trabalho pontual ou de acompanhamento mensal?", single: 1, chips: ["Pontual", "Mensal", "Pontual e depois mensal", "Não sei"], ph: "Observação (opcional)" }
    ]},
    { title: "Prazo e investimento", sub: "Isso não limita a proposta. Serve para a gente sugerir o formato que cabe no seu momento.", q: [
      { n: 11, t: "Para quando você precisa do trabalho pronto ou iniciado?", single: 1, chips: ["Urgente, até 7 dias", "Até 15 dias", "Até 30 dias", "Sem pressa"], ph: "Existe alguma data fixa? (opcional)" },
      { n: 12, t: "Qual faixa de investimento você tem em mente?", h: "Pode ser por mês ou pelo projeto todo. Se não tem ideia, tudo bem.", single: 1, chips: ["Até R$ 500", "R$ 500 a 1.500", "R$ 1.500 a 3.000", "R$ 3.000 a 6.000", "Acima de R$ 6.000", "Prefiro avaliar a proposta"], ph: "Observação (opcional)" },
      { n: 13, t: "Quantas pessoas participam da decisão e aprovam o material?", h: "Quanto mais gente aprovando, mais tempo e ajustes o projeto costuma pedir.", single: 1, chips: ["Só eu", "Eu e mais uma pessoa", "3 ou mais pessoas"], ph: "Observação (opcional)" },
      { n: 14, t: "Como prefere pagar?", chips: ["À vista", "Parcelado", "Mensalidade"], ph: "Observação (opcional)" }
    ]},
    { title: "Seu ponto de partida", q: [
      { n: 15, t: "Onde a empresa aparece hoje na internet?", h: "Cole links: Instagram, site, Google, LinkedIn, Facebook, WhatsApp Business." },
      { n: 16, t: "O que você já tem pronto?", chips: ["Logo", "Manual de marca", "Fotos profissionais", "Vídeos", "Textos", "Catálogo ou lista de serviços", "Depoimentos de clientes", "Nada ainda"], ph: "Quer detalhar? (opcional)" },
      { n: 17, t: "Quem cuida do marketing hoje?", chips: ["Eu mesmo", "Um funcionário", "Outra agência ou freelancer", "Ninguém"], ph: "Observação (opcional)" },
      { n: 18, t: "Cite concorrentes ou marcas que você admira.", h: "Links ou @ de até cinco, se souber." }
    ]},

    { title: "Estruturação do Instagram", tagn: "A", when: "Estruturação do Instagram", sub: "Perguntas sobre este serviço.", q: [
      { n: "A1", t: "Quantos perfis entram no trabalho?", single: 1, chips: ["1", "2", "3 ou mais"] },
      { n: "A2", t: "Como está a identidade visual hoje?", single: 1, chips: ["Completa, com manual", "Só o logo", "Não tenho nada"] },
      { n: "A3", t: "O que você quer que a estruturação entregue?", chips: ["Bio", "Destaques e capas", "Posts fixados", "Modelos de posts", "Modelos de stories", "Guia de uso do perfil"], ph: "Outro item? (opcional)" },
      { n: "A4", t: "O perfil já tem muito conteúdo que precisa ser reorganizado?", single: 1, chips: ["Perfil novo", "Pouco conteúdo", "Muito conteúdo"] }
    ]},
    { title: "Gestão de conteúdo", tagn: "B", when: "Gestão de conteúdo", sub: "Perguntas sobre este serviço.", q: [
      { n: "B1", t: "Em quais redes você quer estar presente?", chips: ["Instagram", "LinkedIn", "Facebook", "TikTok", "YouTube"] },
      { n: "B2", t: "Quantas publicações por semana você imagina?", single: 1, chips: ["1 a 2", "3 a 4", "5 a 7", "Mais de 7", "Não sei"] },
      { n: "B3", t: "Quais formatos você quer?", chips: ["Posts estáticos", "Carrosséis", "Reels", "Stories", "Textos para LinkedIn"] },
      { n: "B4", t: "Quem fornece fotos e vídeos?", single: 1, chips: ["Eu gravo e fotografo", "Minha equipe", "Preciso de gravação feita pela IVUS", "Banco de imagens"], ph: "Observação (opcional)" },
      { n: "B5", t: "Você quer que a IVUS responda comentários e mensagens?", single: 1, chips: ["Não, eu respondo", "Sim, comentários", "Sim, comentários e mensagens"] },
      { n: "B6", t: "Como você prefere aprovar e acompanhar os resultados?", single: 1, chips: ["Aprovo cada peça", "Aprovo a semana inteira", "Confio e acompanho o relatório"], ph: "Frequência de relatório desejada? (opcional)" }
    ]},
    { title: "Google Meu Negócio", tagn: "C", when: "Google Meu Negócio", sub: "Perguntas sobre este serviço.", q: [
      { n: "C1", t: "Quantos endereços ou unidades terão perfil no Google?", single: 1, chips: ["1", "2 a 3", "Mais de 3"] },
      { n: "C2", t: "Qual é a situação do perfil hoje?", single: 1, chips: ["Não tenho perfil", "Tenho e está ativo", "Tenho, mas está suspenso ou com problema", "Não sei"], ph: "Cole o link do perfil, se tiver (opcional)" },
      { n: "C3", t: "Como a empresa atende?", single: 1, chips: ["Atende em endereço fixo", "Vai até o cliente", "Os dois"] },
      { n: "C4", t: "O que você quer contratar?", chips: ["Criação ou recuperação do perfil", "Fotos profissionais", "Gestão de avaliações", "Publicações mensais"], ph: "Observação (opcional)" }
    ]},
    { title: "Site ou página de vendas", tagn: "D", when: "Site ou página de vendas", sub: "Perguntas sobre este serviço.", q: [
      { n: "D1", t: "Que tipo de site você precisa?", single: 1, chips: ["Página única de vendas", "Site institucional", "Loja virtual", "Outro tipo"], ph: "Quer explicar? (opcional)" },
      { n: "D2", t: "Quantas páginas você imagina?", single: 1, chips: ["1", "2 a 5", "6 a 10", "Mais de 10", "Não sei"] },
      { n: "D3", t: "O que já está pronto para o site?", chips: ["Textos", "Fotos e vídeos", "Logo e cores", "Nada ainda"] },
      { n: "D4", t: "Você tem domínio e hospedagem?", single: 1, chips: ["Tenho os dois", "Só o domínio", "Não tenho", "Não sei"] },
      { n: "D5", t: "O site precisa de alguma integração?", chips: ["Botão de WhatsApp", "Formulário de contato", "Agendamento", "Pagamento online", "Blog", "Google Analytics"], ph: "Outra necessidade? (opcional)" },
      { n: "D6", t: "Algum site que você admira como referência?", h: "Cole o link e diga o que gosta." },
      { n: "D7", t: "Depois de pronto, você quer que a IVUS cuide de atualizações e manutenção?", single: 1, chips: ["Sim, mensalmente", "Só quando eu pedir", "Não precisa"] }
    ]},
    { title: "Vídeos e reels", tagn: "E", when: "Vídeos e reels", sub: "Perguntas sobre este serviço.", q: [
      { n: "E1", t: "Quantos vídeos por mês você imagina?", single: 1, chips: ["1 a 4", "5 a 8", "9 a 12", "Mais de 12", "Não sei"] },
      { n: "E2", t: "Que tipos de vídeo?", chips: ["Reels curtos", "Institucional", "Depoimentos", "Tutoriais", "Vídeos para anúncios"] },
      { n: "E3", t: "Como seria a captação das imagens?", single: 1, chips: ["Eu envio o material gravado", "Eu gravo com orientação da IVUS", "Preciso de gravação presencial feita pela IVUS"], ph: "Onde seria a gravação? (opcional)" },
      { n: "E4", t: "O que a IVUS precisa fazer?", chips: ["Roteiro", "Edição", "Legendas", "Capa", "Trilha ou locução"] }
    ]},
    { title: "Anúncios", tagn: "F", when: "Anúncios", sub: "Perguntas sobre este serviço.", q: [
      { n: "F1", t: "Em quais plataformas você quer anunciar?", chips: ["Instagram e Facebook", "Google", "LinkedIn", "TikTok", "Não sei"] },
      { n: "F2", t: "Quanto você pretende investir por mês só na verba dos anúncios?", h: "É o valor pago às plataformas, separado do serviço da IVUS.", single: 1, chips: ["Até R$ 1.000", "R$ 1.000 a 3.000", "R$ 3.000 a 10.000", "Acima de R$ 10.000", "Não sei"] },
      { n: "F3", t: "Qual é o objetivo dos anúncios?", chips: ["Receber mensagens no WhatsApp", "Vender online", "Captar cadastros", "Divulgar a marca"] },
      { n: "F4", t: "Você já anunciou antes? O que aconteceu?", h: "Conte o que funcionou e o que não funcionou." },
      { n: "F5", t: "O que você já tem configurado?", chips: ["Página de vendas ou site", "Pixel ou Google Analytics", "Conta de anúncios", "Atendimento para receber os contatos", "Nada ainda"] },
      { n: "F6", t: "Você precisa que a IVUS crie as artes e os vídeos dos anúncios?", single: 1, chips: ["Sim, tudo", "Só alguns", "Não, eu envio"] }
    ]},
    { title: "Identidade visual", tagn: "G", when: "Identidade visual", sub: "Perguntas sobre este serviço.", q: [
      { n: "G1", t: "O que você precisa criar?", chips: ["Logo", "Manual de marca", "Papelaria", "Artes para redes sociais", "Embalagem", "Apresentação comercial"], ph: "Outro item? (opcional)" },
      { n: "G2", t: "Já existe alguma marca ou logo que deve ser aproveitado?", single: 1, chips: ["Começar do zero", "Reformular o que existe", "Só organizar o que já tenho"] },
      { n: "G3", t: "Você já registrou a marca?", single: 1, chips: ["Sim", "Ainda não", "Estou providenciando"] }
    ]},

    { title: "Para fechar", q: [
      { n: 19, t: "Qual o melhor dia e horário para conversarmos sobre a proposta?", h: "Pode ser por ligação ou videochamada." },
      { n: 20, t: "Como você conheceu a IVUS?", single: 1, chips: ["Indicação", "Instagram", "LinkedIn", "Google", "Outro"], ph: "Quem indicou ou detalhe (opcional)" },
      { n: 21, t: "Tem mais alguma informação importante?", h: "Use este espaço para qualquer observação." }
    ]}
  ],
  sendText: "A IVUS analisa suas respostas e prepara uma proposta sob medida. Nada é cobrado nem contratado ao enviar.",
  thanksText: "Obrigada por contar sobre a sua empresa. Agora a IVUS monta a proposta com base no que você respondeu.",
  next: ["Analisamos suas respostas.", "Montamos uma proposta sob medida para a sua demanda.", "Entramos em contato pelo WhatsApp para apresentar."],
  contacts: [["WhatsApp (31) 99340-8614", "https://wa.me/5531993408614"], ["@ivus.marketing", "https://instagram.com/ivus.marketing"]],
  footer: "IVUS Marketing · Briefing Comercial"
};
