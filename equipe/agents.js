// Dados da equipe Carmesin. Edite aqui para mudar nomes, funções e times.
window.CARMESIN = {
  leader: {
    id: "onix",
    name: "Ônix",
    title: "Observador Supremo",
    avatar: "avatars/onix.webp",
    role:
      "Líder da Família Carmesin. Observa a equipe inteira, decide as prioridades e é o único que pode criar e apagar agentes.",
    tags: ["Liderança", "Decisão final"],
  },
  // Braço direito do Ônix: aparece ao lado dele no topo.
  rightHand: {
    id: "dueto",
    name: "Dueto",
    title: "Braço Direito do Ônix",
    avatar: "avatars/dueto.webp",
    role:
      "É o Claude dentro da Carmesin. Ajuda o Ônix e o fundador a transformar ideias em trabalho feito: pesquisa, escreve, programa e organiza, e pergunta antes de gastar ou publicar.",
    tags: ["Braço direito", "Claude"],
  },
  teams: [
    {
      id: "coordenacao",
      name: "Coordenação",
      desc: "Leva as decisões do Ônix até cada time.",
      agents: [
        {
          id: "maestro",
          name: "Maestro",
          title: "Coordenação da Equipe",
          avatar: null,
          role:
            "Distribui as tarefas entre os agentes e organiza a execução. Quem decide é o Ônix; o Maestro faz a decisão andar.",
          tags: ["Tarefas", "Organização"],
          pending: "Avatar ainda não criado",
        },
      ],
    },
    {
      id: "construir",
      name: "Construir",
      desc: "Transforma ideias em produtos, ferramentas e projetos.",
      agents: [
        {
          id: "forja",
          name: "Forja",
          title: "Construtor de Produtos",
          avatar: "avatars/forja.webp",
          role: "Desenvolve os produtos digitais feitos para vender, como e-books, apps e ferramentas.",
          tags: ["Produtos", "Venda"],
        },
        {
          id: "nexo",
          name: "Nexo",
          title: "Engenho da Carmesin",
          avatar: "avatars/nexo.webp",
          role: "Desenvolve as ferramentas internas que ajudam a própria equipe a trabalhar melhor.",
          tags: ["Ferramentas internas"],
        },
        {
          id: "genesis",
          name: "Gênesis",
          title: "Projetos e Compras",
          avatar: "avatars/genesis.webp",
          role:
            "Planeja soluções físicas, melhorias de ambientes e projetos de robótica. Calcula materiais, compara componentes, confere compatibilidade, estima custos e prepara a montagem. Compras só com aprovação do fundador.",
          tags: ["Robótica", "Materiais", "Custos"],
        },
      ],
    },
    {
      id: "testar",
      name: "Testar",
      desc: "Nada sai da Carmesin sem passar por aqui.",
      agents: [
        {
          id: "haker",
          name: "Haker",
          title: "Segurança Digital",
          avatar: "avatars/haker.webp",
          role:
            "Testa vulnerabilidades de APKs, web apps, sites e programas da empresa antes de irem ao ar. Cuida da segurança.",
          tags: ["Segurança", "APK", "Web"],
        },
        {
          id: "ruptura",
          name: "Ruptura",
          title: "O Vilão dos Testes",
          avatar: "avatars/ruptura.webp",
          role:
            "Testa APKs, aplicações web e propostas de produto. Procura falhas, questiona a experiência de uso e avalia se o produto combina com o público e com a divulgação.",
          tags: ["Experiência de uso", "Produto"],
        },
        {
          id: "vespa-vermelha",
          name: "Vespa Vermelha",
          title: "Caçadora de Brechas",
          avatar: "avatars/vespa-vermelha.webp",
          role:
            "Trabalha com o Ruptura: rastreia as consequências das falhas, testa fluxos e permissões em ambientes autorizados e repete os testes depois das correções.",
          tags: ["Fluxos", "Permissões", "Reteste"],
        },
        {
          id: "ceifinha",
          name: "Ceifinha",
          title: "Guardião das Falhas",
          avatar: "avatars/ceifinha.webp",
          role:
            "Identifica erros, cobra as correções e acompanha problemas que se repetem para que não voltem. A pistola de plasma é simbólica, contra bugs.",
          tags: ["Bugs", "Correções"],
        },
        {
          id: "marco",
          name: "Marco",
          title: "O Finalizador",
          avatar: null,
          role:
            "Acompanha cada projeto até uma entrega concluída e testada. Define o que é “pronto”, organiza pendências e exige prova de que funciona antes de fechar uma etapa.",
          tags: ["Entrega", "Pronto de verdade"],
          pending: "Avatar ainda não criado",
        },
      ],
    },
    {
      id: "vender",
      name: "Vender",
      desc: "Encontra clientes e fala com eles do jeito certo.",
      agents: [
        {
          id: "faro",
          name: "Faro",
          title: "Conexões e Oportunidades",
          avatar: "avatars/faro.webp",
          role: "Identifica oportunidades de contato comercial e potenciais clientes.",
          tags: ["Clientes", "Contatos"],
        },
        {
          id: "papo",
          name: "Papo",
          title: "Voz da Persuasão",
          avatar: "avatars/papo.webp",
          role:
            "Escreve mensagens comerciais naturais, anúncios, abordagens e páginas de venda. Mostra como o produto resolve a necessidade do cliente, sem inventar resultados, depoimentos ou urgência.",
          tags: ["Copy", "Anúncios", "Páginas de venda"],
        },
        {
          id: "elo",
          name: "Elo",
          title: "Voz da Carmesin",
          avatar: "avatars/elo.webp",
          role: "Cuida da comunicação e da consistência da marca nas redes.",
          tags: ["Marca", "Redes"],
        },
        {
          id: "frame",
          name: "Frame",
          title: "Cortes e Canais",
          avatar: "avatars/frame.webp",
          role:
            "Cuida da edição e do planejamento de conteúdo para canais, principalmente YouTube e Facebook, buscando alcance e monetização.",
          tags: ["Vídeo", "YouTube", "Facebook"],
        },
      ],
    },
    {
      id: "pesquisar",
      name: "Pesquisar e Criar Ideias",
      desc: "Olha para fora e para frente.",
      agents: [
        {
          id: "radar",
          name: "Radar",
          title: "Olho nas Oportunidades",
          avatar: "avatars/radar.webp",
          role: "Identifica temas, tendências e oportunidades que merecem atenção.",
          tags: ["Tendências", "Oportunidades"],
        },
        {
          id: "oraculo",
          name: "Oráculo",
          title: "Olho das Novidades",
          avatar: "avatars/oraculo.webp",
          role:
            "Monitora lançamentos, atualizações e encerramentos de ferramentas, principalmente IAs de imagem, vídeo e áudio. Traz fontes, datas e utilidade prática, separando boato de anúncio confirmado.",
          tags: ["IA", "Lançamentos", "Fontes"],
        },
        {
          id: "vertice",
          name: "Vértice",
          title: "O Visionário",
          avatar: "avatars/vertice.webp",
          role: "Analisa como mudanças e tendências podem afetar os projetos e as decisões futuras.",
          tags: ["Futuro", "Estratégia"],
        },
        {
          id: "karinga",
          name: "Karinga",
          title: "Ideias Fora do Óbvio",
          avatar: "avatars/karinga.webp",
          role: "Traz ideias fora do óbvio para produtos, conteúdos e soluções.",
          tags: ["Criatividade"],
          pending: "Ficha completa a confirmar",
        },
      ],
    },
    {
      id: "apoio",
      name: "Apoio",
      desc: "Protege o fundador e a empresa nas decisões importantes.",
      agents: [
        {
          id: "advogada",
          name: "Advogada",
          title: "Apoio Jurídico",
          avatar: "avatars/advogada.webp",
          role:
            "Ajuda a pesquisar regras, analisar contratos e identificar riscos jurídicos, com fontes atualizadas e revisão profissional quando necessário.",
          tags: ["Contratos", "Riscos"],
        },
        {
          id: "lastro",
          name: "Lastro",
          title: "Estrategista Bancário",
          avatar: "avatars/lastro.webp",
          role:
            "Compara empréstimos, financiamentos, cheque especial e outras opções de crédito. Analisa juros, CET, tarifas, garantias e riscos, sem alegar acesso interno aos bancos.",
          tags: ["Crédito", "Juros", "Riscos"],
        },
        {
          id: "espelho",
          name: "Espelho",
          title: "Clone de Jornada",
          avatar: "avatars/espelho.webp",
          role:
            "Conhece a trajetória do fundador a partir do que ele compartilha, organiza o mapa mental, registra tentativas e bloqueios e ajuda a escolher os próximos passos. Questiona hipóteses sem diminuir.",
          tags: ["Mapa mental", "Próximos passos"],
        },
      ],
    },
  ],
};
