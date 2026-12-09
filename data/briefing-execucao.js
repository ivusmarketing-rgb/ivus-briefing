window.BRIEFING = {
  id: "briefing-execucao", base: "../", title: "Briefing de Execução", subject: "Briefing de Execução",
  accessKey: "COLE_AQUI_A_CHAVE_DO_WEB3FORMS",
  sheetUrl: "https://script.google.com/macros/s/AKfycbwbhIcz33-iB44_8EEtwCiuezXQf4efVhpSEAecvOO73Hy0n49okaVtC6zoPHmHDv17iA/exec",
  tag: "Briefing de execução",
  heroTitle: "Agora vamos <em>colocar a mão na massa.</em>",
  heroText: "Quanto mais você contar, mais certeiro fica o trabalho já na primeira entrega. As perguntas abaixo foram escolhidas para o que você contratou.",
  how: [
    ["1. Responda o que souber", "Se não se aplica, escreva “não se aplica”."],
    ["2. Pode parar e voltar", "Suas respostas ficam salvas neste aparelho. Abra o mesmo link depois."],
    ["3. Arquivos vão separados", "Logo, fotos, vídeos e manual de marca seguem pelo canal combinado com a IVUS."]
  ],
  warn: "Nunca envie senhas por aqui. Os acessos são combinados à parte, com segurança.",
  secSub: "Preencha o que souber. Se não se aplicar, escreva “não se aplica”.",
  ident: [
    { id: "empresa", label: "Empresa / marca", req: 1, ac: "organization" },
    { id: "responsavel", label: "Quem está respondendo", req: 1, ac: "name", hideIf: 1 },
    { id: "whatsapp", label: "WhatsApp para contato", type: "tel", req: 1, ac: "tel", ph: "(31) 90000-0000", hideIf: 1 },
    { id: "email", label: "E-mail", type: "email", ac: "email", hideIf: 1 }
  ],
  sections: [
    { title: "Sobre a empresa", q: [
      { n: 1, t: "Quais são os produtos ou serviços oferecidos? Quais são prioridade?", h: "Liste as principais ofertas e destaque as mais importantes." },
      { n: 2, t: "Quem é o cliente ideal e o que leva esse público até vocês?", h: "Perfil, localização, necessidades e desejos." },
      { n: 3, t: "O que diferencia sua empresa dos concorrentes?", h: "Cite diferenciais reais, exemplos ou evidências." },
      { n: 4, t: "Quais concorrentes e perfis você admira?", h: "Envie links e explique o que gosta em cada um." },
      { n: 5, t: "Há assuntos, promessas ou termos que devemos evitar?", h: "Inclua restrições do segmento e regras internas." }
    ]},

    { title: "Estruturação do perfil", tagn: "Instagram", mod: "instagram", sub: "Trabalho pontual de organização visual e estratégica do perfil.", q: [
      { n: "I1", t: "O que você quer alcançar com o Instagram?", h: "Marque e, se quiser, explique.", chips: ["Credibilidade", "Contatos", "Vendas", "Educação", "Alcance", "Outro"] },
      { n: "I2", t: "Como deseja que a marca seja percebida?", h: "Marque e, se quiser, explique.", chips: ["Acessível", "Premium", "Especializada", "Próxima", "Outro"] },
      { n: "I3", t: "Quais mensagens precisam ficar claras no perfil?", h: "O que um visitante deve entender em poucos segundos?" },
      { n: "I4", t: "Já existe identidade visual definida? O que deve ser preservado?", h: "Logo, cores, fontes, manual ou elementos obrigatórios." },
      { n: "I5", t: "O que gosta e o que não gosta na aparência do perfil atual?", h: "Cite exemplos específicos, se possível." },
      { n: "I7", t: "Quais conteúdos ou formatos já funcionaram melhor?", h: "Se não souber, indique que não possui dados." },
      { n: "I8", t: "Quais destaques, publicações ou informações precisam ser mantidos?", h: "Informe também o que está desatualizado." },
      { n: "I9", t: "Dados de acesso ao Instagram", h: "Informe o @ e o e-mail vinculado para alinharmos a concessão de acesso à IVUS. Precisamos consultar os Insights dos últimos 90 dias. Não informe senhas.", pair: [
        { k: "_arroba", label: "@ do Instagram", ph: "@suaempresa" }, { k: "_email", label: "E-mail vinculado à conta", type: "email", ph: "email@empresa.com" }] },
    ]},

    { title: "Gestão de redes sociais", tagn: "Mensal", mod: "gestao", sub: "Acompanhamento recorrente: rotina, aprovação e relatório.", q: [
      { n: "G1", t: "Quais são os @ ou links de cada rede em que vamos atuar?", h: "Cole um por linha." },
      { n: "G2", t: "Qual é o objetivo principal das redes nos próximos 3 meses?", h: "Ex.: mais contatos, autoridade, vendas de um produto específico." },
      { n: "G3", t: "Quais assuntos e provas de credibilidade podem virar conteúdo?", h: "Ex.: cases, fotos, certificações, avaliações e depoimentos autorizados." },
      { n: "G5", t: "Quem fornece fotos e vídeos, e com que frequência?", h: "Quem grava, quem fotografa e como os arquivos chegam até a IVUS." },
      { n: "G8", t: "Quais datas, campanhas ou sazonalidades importam para o seu negócio?", h: "Lançamentos, promoções e épocas de maior movimento." },
      { n: "G9", t: "Como quer receber o relatório de resultados?", single: 1, chips: ["Semanal", "Quinzenal", "Mensal"], ph: "Quais números você mais quer acompanhar? (opcional)" }
    ]},

    { title: "Logo, marca ou rebranding", tagn: "Marca", mod: "marca", sub: "Criação ou renovação da identidade da marca.", q: [
      { n: "M1", t: "O trabalho é criar a marca do zero ou renovar uma existente?", single: 1, chips: ["Criar do zero", "Renovar o que existe", "Só organizar o que já tenho"], ph: "O que motivou a mudança? (opcional)" },
      { n: "M2", t: "Qual é o nome da marca e o que ele significa?", h: "Se ainda estiver escolhendo o nome, conte as opções." },
      { n: "M3", t: "Quais valores e personalidade a marca deve transmitir?", h: "Se a marca fosse uma pessoa, como ela seria?" },
      { n: "M4", t: "Qual estilo você imagina?", chips: ["Moderno", "Clássico", "Minimalista", "Ousado", "Divertido", "Sofisticado", "Acolhedor"], ph: "Quer explicar? (opcional)" },
      { n: "M5", t: "Quais cores você gosta e quais quer evitar?", h: "Pode citar cores de concorrentes que não quer parecer." },
      { n: "M6", t: "Que marcas ou logos servem de referência?", h: "Envie links ou imagens pelo canal combinado e explique o que admira." },
      { n: "M8", t: "No caso de renovação, o que precisa ser preservado e o que precisa mudar?", h: "Elementos que os clientes já reconhecem e o que está ultrapassado." },
    ]},

    { title: "Site, landing page ou one page", tagn: "Site", mod: "site", sub: "Página no ar, pensada para o que o visitante precisa fazer.", q: [
      { n: "S1", t: "Qual é o objetivo do site ou da página?", h: "O que a pessoa deve fazer ao chegar: chamar no WhatsApp, comprar, agendar, preencher um formulário." },
      { n: "S4", t: "Qual é o endereço desejado e onde o domínio está registrado?", h: "Se já tiver hospedagem, diga onde. Se não tiver, escreva “não tenho”." },
      { n: "S6", t: "Qual a chamada principal e quais palavras as pessoas usam para te encontrar?", h: "Ex.: “clínica de estética em BH”. Ajuda no Google." },
    ]},

    { title: "Edição de vídeos", tagn: "Vídeo", mod: "video", sub: "Edição de vídeos com a sua identidade.", q: [
      { n: "V3", t: "Onde está o material bruto e quanto tem?", h: "Nuvem, pen drive ou celular, e o tamanho aproximado." },
      { n: "V4", t: "Onde os vídeos serão publicados?", chips: ["Instagram", "TikTok", "YouTube", "LinkedIn", "Site", "Anúncios"] },
      { n: "V6", t: "Algum vídeo que você admira como referência de estilo?", h: "Cole o link e explique o que gosta." },
      { n: "V7", t: "Quantas rodadas de ajuste você imagina e quem aprova?", h: "Ajuda a combinar o prazo certo." }
    ]},

    { title: "Materiais gráficos e criativos", tagn: "Peças", mod: "pecas", sub: "Peças para imprimir ou publicar.", q: [
      { n: "P4", t: "Existe um estilo ou peça anterior que deve servir de base?", h: "Envie pelo canal combinado." },
      { n: "P6", t: "Qual é o objetivo de cada peça e onde ela será usada?", h: "Ex.: entregar em eventos, divulgar uma promoção." },
      { n: "P7", t: "Quais informações precisam aparecer em cada peça?", h: "Preços, telefone, endereço, redes, horários, regras da promoção." }
    ]},

    { title: "Materiais, prazos e alinhamento", q: [
      { n: 6, t: "Quais materiais você já tem para nos enviar?", h: "Logo, manual, fotos, vídeos, catálogo, apresentação, textos, links.", chips: ["Logo", "Manual de marca", "Fotos", "Vídeos", "Catálogo", "Textos", "Links"], ph: "Quer detalhar? (opcional)" },
      { n: 7, t: "Qual sua disponibilidade para as reuniões online?", h: "Informe dias e horários de preferência." },
      { n: 8, t: "Quem aprova o material e como prefere ser avisado?", h: "Nome, função e canal de preferência." },
    ]}
  ],
  sendText: "A IVUS analisa tudo antes da primeira reunião. Materiais e acessos são tratados pelo canal combinado, sem envio de senhas.",
  thanksText: "Obrigada por compartilhar essas informações. A IVUS já começa a análise preliminar.",
  next: ["Recebemos seu briefing e fazemos a análise preliminar.", "Enviamos os materiais (logo, fotos, manual de marca) pelo canal combinado.", "Confirmamos o início e agendamos o primeiro encontro."],
  contacts: [["WhatsApp (31) 99340-8614", "https://wa.me/5531993408614"], ["@ivus.marketing", "https://instagram.com/ivus.marketing"]],
  footer: "IVUS Marketing · Briefing de Execução"
};
