export type Lang = "pt" | "en" | "es";

export const translations = {
  pt: {
    meta: {
      role: "forward deployed engineer",
      location: "BR · GMT-3",
      copy: "copiar",
      copied: "copiado ✓",
      copyAria: "Copiar e-mail",
    },
    nav: {
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      resume: "Currículo",
      back: "Voltar",
      home: "Ir para o início",
      langAria: "Idioma atual: Português. Clique para trocar.",
      menuAria: "Navegação do site",
      menu: "Menu",
      close: "Fechar",
      navigation: "Navegação",
      socials: "Redes",
      language: "Idioma",
    },
    about: {
      title: "Sobre",
      p1Prefix: "Sou Forward Deployed Engineer: trabalho junto de quem vai usar o sistema, entendo o processo real e entrego ",
      p1Highlight: "IA e automação funcionando em produção",
      p1Suffix:
        ". Do levantamento com o usuário ao deploy, o ciclo inteiro é meu. E também desenho: interfaces, animações e marcas.",
      servicesTitle: "O que eu faço",
      services: {
        sites: {
          title: "Criação de sites",
          desc: "Landing pages, sites institucionais e sistemas web rápidos, responsivos e feitos para converter.",
        },
        chatbots: {
          title: "Chatbots",
          desc: "Atendimento automatizado no WhatsApp e na web, integrado aos sistemas da empresa e funcionando 24h.",
        },
        rag: {
          title: "RAG aplicado",
          desc: "IA que responde com base nos documentos e dados da sua empresa, com respostas confiáveis e fontes citadas.",
        },
        automation: {
          title: "Automação de engenharia",
          desc: "Rotinas em C# para AutoCAD, E3D e ZWCAD e apps que trocam horas de planilha por minutos, validados com quem usa.",
        },
        motion: {
          title: "Animações",
          desc: "Motion para interfaces e marcas: transições, microinterações e aberturas que dão ritmo sem atrapalhar a leitura.",
        },
        branding: {
          title: "Redesign de marca e branding",
          desc: "Identidade visual de ponta a ponta: logo, tipografia, cor e guia de marca, para reposicionar o que já existe.",
        },
      },
      personalTitle: "Fora do código",
      personal: {
        agePre: "Tenho ",
        ageHl: "22 anos",
        agePost: " e estou no último semestre de Engenharia de Software.",
        dogPre: "Meu maior amor é o ",
        dogHl: "Luffy",
        dogPost: ", meu cachorro.",
        boxPre: "E o ",
        boxHl: "boxe mudou a minha vida",
        boxPost:
          ": me ensinou disciplina, constância e a levantar depois de cada queda.",
      },
      resumeTitle: "Currículo",
      tabs: {
        experience: "Experiência",
        education: "Formação",
      },
      present: "atual",
      promoted: "promovido",
      fullResume: "Currículo completo",
      jobs: {
        gpEngineer: "Forward Deployed Engineer · IA e Automação",
        gpIntern: "Engenheiro de Software",
        facilize: "Desenvolvedor Full Stack",
      },
      education: {
        degree: "Engenharia de Software",
        status: "Bacharelado · jul. 2022 — dez. 2026 (previsão)",
        school: "Universidade Católica do Salvador (UCSAL)",
        certTitle: "Residência em Software: Cloud Computing (AWS + Azure)",
        certMeta: "CEPEDI · 300h · jul. — dez. 2024",
      },
      stackTitle: "Stack",
      contactTitle: "Contato",
      stack: {
        ai: "ia & automação",
        backend: "back-end",
        frontend: "front-end",
        design: "design & motion",
        database: "banco de dados",
        devops: "devops & ferramentas",
      },
    },
    projects: {
      title: "Projetos",
      moreOnGithub: "Ver mais no GitHub",
      kinds: {
        site: "Site",
        code: "Código",
        oss: "Contribuição",
        redesign: "Redesign",
      },
      shots: { light: "Tema claro", dark: "Tema escuro" },
      items: {
        pgi: {
          title: "Portal de Gestão Integrada",
          description:
            "Redesign do portal interno da GP Consultoria e Engenharia, a porta de entrada para os sistemas da empresa. A tela inicial passou a receber cada pessoa pelo nome, com os favoritos no topo e os módulos liberados logo abaixo, em tema claro e escuro.",
        },
        botCrossing: {
          title: "Bot Crossing",
          description:
            "Contribuição open source num jogo para agentes de IA: fiz a parte de Windows de abrir uma conversa no lugar certo. Se ela já está num terminal, a janela é trazida para a frente, subindo pela árvore de processos; se não, abre um terminal novo (Windows Terminal, com cmd.exe de reserva). Tudo via PowerShell codificado e argv validado, sem nenhuma string de shell.",
        },
        imperio: {
          title: "Império do Samba",
          description:
            "Landing page do Império do Samba, bar de pagode em Salvador: programação do Soft Open, contagem regressiva para a abertura e confirmação de presença direto pelo WhatsApp.",
        },
        despesas: {
          title: "Saldo",
          description:
            "App de finanças pessoais: dashboard, despesas por categoria, controle de investimentos, relatórios em gráfico e exportação dos dados.",
        },
        facilize: {
          title: "Facilize",
          description:
            "Plataforma de gestão integrada que conecta prestadores de serviços a clientes: agendamentos, pagamentos e gestão financeira. +100 beta testers ativos.",
        },
        ajb: {
          title: "Advocacia AJB",
          description:
            "Site institucional para escritório de advocacia: serviços, áreas de atuação e contato, moderno e responsivo.",
        },
        travelTracker: {
          title: "Travel Tracker",
          description: "Rastreamento de viagens e locais visitados, com marcação de lugares no mapa.",
        },
        betTracker: {
          title: "Bet Tracker",
          description: "Acompanhamento de apostas esportivas, estatísticas e gestão de resultados.",
        },
      },
    },
    contactPage: {
      title: "Contato",
      description:
        "Envie uma mensagem por aqui e eu retorno o quanto antes. Se preferir, você também pode mandar direto pelo email.",
      name: "Nome",
      email: "Email",
      subject: "Assunto (opcional)",
      message: "Mensagem",
      placeholders: {
        name: "Seu nome",
        email: "seuemail@exemplo.com",
        subject: "Ex: Orçamento / Proposta / Parceria",
        message: "Escreva sua mensagem...",
      },
      send: "Enviar mensagem",
      sending: "Enviando...",
      sent: "Enviado ✓",
      toastSentTitle: "Mensagem enviada",
      toastSentDesc: "Obrigado! Vou te responder o mais rápido possível.",
      toastFailTitle: "Falha ao enviar",
      toastFailDesc: "Tente novamente em instantes.",
      captchaMissingKey: "Captcha não configurado. Defina VITE_TURNSTILE_SITE_KEY no ambiente.",
      captchaLoadError: "Não foi possível carregar o captcha. Verifique domínio permitido, rede e bloqueadores.",
      captchaPending: "Confirme o captcha antes de enviar.",
      captchaInlineError: "Erro ao carregar captcha. Confirme se o domínio atual foi adicionado no Turnstile.",
      validation: {
        nameMin: "Informe seu nome.",
        nameMax: "Nome muito longo.",
        emailInvalid: "Email inválido.",
        emailMax: "Email muito longo.",
        subjectMax: "Assunto muito longo.",
        messageMin: "Escreva uma mensagem um pouco maior.",
        messageMax: "Mensagem muito longa.",
      },
    },
    notFound: {
      title: "Página não encontrada",
      description: "O endereço acessado não existe ou foi movido.",
      back: "Voltar ao início",
    },
    footer: {
      copyright: "© {year} wendel bezerra",
      art: "Arte",
      privacy: "Privacidade",
      cookies: "Cookies",
    },
    consent: {
      label: "Aviso de privacidade",
      text: "Posso usar o Microsoft Clarity para ver como o site é usado e melhorá-lo? Ele grava cliques, rolagem e a sessão.",
      more: "Saiba mais",
      accept: "Aceitar",
      decline: "Recusar",
    },
  },
  en: {
    meta: {
      role: "forward deployed engineer",
      location: "BR · GMT-3",
      copy: "copy",
      copied: "copied ✓",
      copyAria: "Copy email",
    },
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact",
      resume: "Resume",
      back: "Back",
      home: "Go to home",
      langAria: "Current language: English. Click to switch.",
      menuAria: "Site navigation",
      menu: "Menu",
      close: "Close",
      navigation: "Navigation",
      socials: "Socials",
      language: "Language",
    },
    about: {
      title: "About",
      p1Prefix: "I’m a Forward Deployed Engineer: I work next to the people who will use the system, learn the real process and ship ",
      p1Highlight: "AI and automation running in production",
      p1Suffix:
        ". From discovery with the user to deploy, the whole cycle is mine. I design too: interfaces, animation and brands.",
      servicesTitle: "What I do",
      services: {
        sites: {
          title: "Websites",
          desc: "Landing pages, company websites and web systems that are fast, responsive and built to convert.",
        },
        chatbots: {
          title: "Chatbots",
          desc: "Automated support on WhatsApp and the web, integrated with the company’s systems and running 24/7.",
        },
        rag: {
          title: "Applied RAG",
          desc: "AI that answers from your company’s own documents and data, with reliable answers and cited sources.",
        },
        automation: {
          title: "Engineering automation",
          desc: "C# routines for AutoCAD, E3D and ZWCAD, and apps that turn hours of spreadsheet work into minutes, validated with the people who use them.",
        },
        motion: {
          title: "Animation",
          desc: "Motion for interfaces and brands: transitions, microinteractions and openers that add rhythm without getting in the way.",
        },
        branding: {
          title: "Brand redesign and branding",
          desc: "Visual identity end to end: logo, type, colour and brand guide, to reposition what already exists.",
        },
      },
      personalTitle: "Outside the code",
      personal: {
        agePre: "I’m ",
        ageHl: "22 years old",
        agePost: " and in the final semester of my Software Engineering degree.",
        dogPre: "My greatest love is ",
        dogHl: "Luffy",
        dogPost: ", my dog.",
        boxPre: "And ",
        boxHl: "boxing changed my life",
        boxPost:
          ": it taught me discipline, consistency and how to get back up after every fall.",
      },
      resumeTitle: "Résumé",
      tabs: {
        experience: "Experience",
        education: "Education",
      },
      present: "present",
      promoted: "promoted",
      fullResume: "Full résumé",
      jobs: {
        gpEngineer: "Forward Deployed Engineer · AI and Automation",
        gpIntern: "Software Engineer",
        facilize: "Full Stack Developer",
      },
      education: {
        degree: "Software Engineering",
        status: "Bachelor’s · Jul 2022 — Dec 2026 (expected)",
        school: "Catholic University of Salvador (UCSAL)",
        certTitle: "Software Residency: Cloud Computing (AWS + Azure)",
        certMeta: "CEPEDI · 300h · Jul — Dec 2024",
      },
      stackTitle: "Stack",
      contactTitle: "Contact",
      stack: {
        ai: "ai & automation",
        backend: "back-end",
        frontend: "front-end",
        design: "design & motion",
        database: "database",
        devops: "devops & tools",
      },
    },
    projects: {
      title: "Projects",
      moreOnGithub: "See more on GitHub",
      kinds: {
        site: "Site",
        code: "Code",
        oss: "Contribution",
        redesign: "Redesign",
      },
      shots: { light: "Light theme", dark: "Dark theme" },
      items: {
        pgi: {
          title: "Portal de Gestão Integrada",
          description:
            "Redesign of the internal portal at GP Consultoria e Engenharia, the front door to the company’s systems. The home screen now greets each person by name, with favourites on top and their modules right below, in light and dark themes.",
        },
        botCrossing: {
          title: "Bot Crossing",
          description:
            "Open source contribution to a video game for AI agents: I built the Windows side of opening a thread in the right place. If it already lives in a terminal, its window is brought to the front by walking up the process tree; if not, a new terminal opens (Windows Terminal, with cmd.exe as fallback). All through encoded PowerShell and a validated argv, with no shell string parsed anywhere.",
        },
        imperio: {
          title: "Império do Samba",
          description:
            "Landing page for Império do Samba, a pagode bar in Salvador: Soft Open lineup, opening countdown and RSVP straight through WhatsApp.",
        },
        despesas: {
          title: "Saldo",
          description:
            "Personal finance app: dashboard, expenses by category, investment tracking, chart-based reports, and data export.",
        },
        facilize: {
          title: "Facilize",
          description:
            "Integrated management platform connecting service providers to clients: scheduling, payments, and financial management. 100+ active beta testers.",
        },
        ajb: {
          title: "AJB Law Firm",
          description:
            "Institutional website for a law firm: services, practice areas, and contact, modern and responsive.",
        },
        travelTracker: {
          title: "Travel Tracker",
          description: "Tracks trips and visited places, pinning locations on a map.",
        },
        betTracker: {
          title: "Bet Tracker",
          description: "Tracks sports bets, statistics, and results management.",
        },
      },
    },
    contactPage: {
      title: "Contact",
      description: "Send a message here and I’ll get back to you soon. If you prefer, you can email me directly.",
      name: "Name",
      email: "Email",
      subject: "Subject (optional)",
      message: "Message",
      placeholders: {
        name: "Your name",
        email: "you@example.com",
        subject: "E.g. Quote / Proposal / Partnership",
        message: "Write your message...",
      },
      send: "Send message",
      sending: "Sending...",
      sent: "Sent ✓",
      toastSentTitle: "Message sent",
      toastSentDesc: "Thanks! I’ll reply as soon as possible.",
      toastFailTitle: "Send failed",
      toastFailDesc: "Please try again in a moment.",
      captchaMissingKey: "Captcha is not configured. Set VITE_TURNSTILE_SITE_KEY in the environment.",
      captchaLoadError: "Could not load the captcha. Check the allowed domain, your network, and blockers.",
      captchaPending: "Please complete the captcha before sending.",
      captchaInlineError: "Failed to load the captcha. Make sure this domain is allowed in Turnstile.",
      validation: {
        nameMin: "Please enter your name.",
        nameMax: "Name is too long.",
        emailInvalid: "Invalid email.",
        emailMax: "Email is too long.",
        subjectMax: "Subject is too long.",
        messageMin: "Please write a slightly longer message.",
        messageMax: "Message is too long.",
      },
    },
    notFound: {
      title: "Page not found",
      description: "This address doesn’t exist or has been moved.",
      back: "Back to home",
    },
    footer: {
      copyright: "© {year} wendel bezerra",
      art: "Artwork",
      privacy: "Privacy",
      cookies: "Cookies",
    },
    consent: {
      label: "Privacy notice",
      text: "May I use Microsoft Clarity to see how the site is used and improve it? It records clicks, scrolling and the session.",
      more: "Learn more",
      accept: "Accept",
      decline: "Decline",
    },
  },
  es: {
    meta: {
      role: "forward deployed engineer",
      location: "BR · GMT-3",
      copy: "copiar",
      copied: "copiado ✓",
      copyAria: "Copiar correo",
    },
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto",
      resume: "Currículum",
      back: "Volver",
      home: "Ir al inicio",
      langAria: "Idioma actual: Español. Haz clic para cambiar.",
      menuAria: "Navegación del sitio",
      menu: "Menú",
      close: "Cerrar",
      navigation: "Navegación",
      socials: "Redes",
      language: "Idioma",
    },
    about: {
      title: "Sobre mí",
      p1Prefix: "Soy Forward Deployed Engineer: trabajo junto a quien va a usar el sistema, entiendo el proceso real y entrego ",
      p1Highlight: "IA y automatización funcionando en producción",
      p1Suffix:
        ". Del levantamiento con el usuario al deploy, el ciclo entero es mío. Y también diseño: interfaces, animaciones y marcas.",
      servicesTitle: "Lo que hago",
      services: {
        sites: {
          title: "Creación de sitios web",
          desc: "Landing pages, sitios institucionales y sistemas web rápidos, responsivos y pensados para convertir.",
        },
        chatbots: {
          title: "Chatbots",
          desc: "Atención automatizada en WhatsApp y en la web, integrada a los sistemas de la empresa y funcionando 24h.",
        },
        rag: {
          title: "RAG aplicado",
          desc: "IA que responde con base en los documentos y datos de tu empresa, con respuestas confiables y fuentes citadas.",
        },
        automation: {
          title: "Automatización de ingeniería",
          desc: "Rutinas en C# para AutoCAD, E3D y ZWCAD y apps que cambian horas de planilla por minutos, validadas con quien las usa.",
        },
        motion: {
          title: "Animaciones",
          desc: "Motion para interfaces y marcas: transiciones, microinteracciones y aperturas que dan ritmo sin estorbar la lectura.",
        },
        branding: {
          title: "Rediseño de marca y branding",
          desc: "Identidad visual de punta a punta: logo, tipografía, color y guía de marca, para reposicionar lo que ya existe.",
        },
      },
      personalTitle: "Fuera del código",
      personal: {
        agePre: "Tengo ",
        ageHl: "22 años",
        agePost: " y estoy en el último semestre de Ingeniería de Software.",
        dogPre: "Mi mayor amor es ",
        dogHl: "Luffy",
        dogPost: ", mi perro.",
        boxPre: "Y el ",
        boxHl: "boxeo cambió mi vida",
        boxPost:
          ": me enseñó disciplina, constancia y a levantarme después de cada caída.",
      },
      resumeTitle: "Currículum",
      tabs: {
        experience: "Experiencia",
        education: "Formación",
      },
      present: "actual",
      promoted: "ascendido",
      fullResume: "Currículum completo",
      jobs: {
        gpEngineer: "Forward Deployed Engineer · IA y Automatización",
        gpIntern: "Ingeniero de Software",
        facilize: "Desarrollador Full Stack",
      },
      education: {
        degree: "Ingeniería de Software",
        status: "Grado · jul. 2022 — dic. 2026 (previsto)",
        school: "Universidad Católica de Salvador (UCSAL)",
        certTitle: "Residencia en Software: Cloud Computing (AWS + Azure)",
        certMeta: "CEPEDI · 300h · jul. — dic. 2024",
      },
      stackTitle: "Stack",
      contactTitle: "Contacto",
      stack: {
        ai: "ia & automatización",
        backend: "back-end",
        frontend: "front-end",
        design: "diseño & motion",
        database: "base de datos",
        devops: "devops & herramientas",
      },
    },
    projects: {
      title: "Proyectos",
      moreOnGithub: "Ver más en GitHub",
      kinds: {
        site: "Sitio",
        code: "Código",
        oss: "Contribución",
        redesign: "Rediseño",
      },
      shots: { light: "Tema claro", dark: "Tema oscuro" },
      items: {
        pgi: {
          title: "Portal de Gestão Integrada",
          description:
            "Rediseño del portal interno de GP Consultoria e Engenharia, la puerta de entrada a los sistemas de la empresa. La pantalla inicial ahora recibe a cada persona por su nombre, con los favoritos arriba y sus módulos justo debajo, en tema claro y oscuro.",
        },
        botCrossing: {
          title: "Bot Crossing",
          description:
            "Contribución open source a un videojuego para agentes de IA: hice la parte de Windows de abrir una conversación en el lugar correcto. Si ya está en una terminal, su ventana pasa al frente recorriendo el árbol de procesos; si no, se abre una terminal nueva (Windows Terminal, con cmd.exe de respaldo). Todo vía PowerShell codificado y argv validado, sin interpretar ningún string de shell.",
        },
        imperio: {
          title: "Império do Samba",
          description:
            "Landing page de Império do Samba, bar de pagode en Salvador: programación del Soft Open, cuenta regresiva para la apertura y confirmación de asistencia directo por WhatsApp.",
        },
        despesas: {
          title: "Saldo",
          description:
            "App de finanzas personales: dashboard, gastos por categoría, control de inversiones, informes con gráficos y exportación de datos.",
        },
        facilize: {
          title: "Facilize",
          description:
            "Plataforma de gestión integrada que conecta prestadores de servicios con clientes: reservas, pagos y gestión financiera. +100 beta testers activos.",
        },
        ajb: {
          title: "Abogacía AJB",
          description:
            "Sitio institucional para un estudio jurídico: servicios, áreas de práctica y contacto, moderno y adaptable.",
        },
        travelTracker: {
          title: "Travel Tracker",
          description: "Registro de viajes y lugares visitados, marcando puntos en el mapa.",
        },
        betTracker: {
          title: "Bet Tracker",
          description: "Seguimiento de apuestas deportivas, estadísticas y gestión de resultados.",
        },
      },
    },
    contactPage: {
      title: "Contacto",
      description:
        "Envíame un mensaje por aquí y te responderé lo antes posible. Si lo prefieres, también puedes escribirme directamente por email.",
      name: "Nombre",
      email: "Email",
      subject: "Asunto (opcional)",
      message: "Mensaje",
      placeholders: {
        name: "Tu nombre",
        email: "tuemail@ejemplo.com",
        subject: "Ej: Presupuesto / Propuesta / Colaboración",
        message: "Escribe tu mensaje...",
      },
      send: "Enviar mensaje",
      sending: "Enviando...",
      sent: "Enviado ✓",
      toastSentTitle: "Mensaje enviado",
      toastSentDesc: "¡Gracias! Te responderé lo antes posible.",
      toastFailTitle: "Error al enviar",
      toastFailDesc: "Inténtalo de nuevo en un momento.",
      captchaMissingKey: "Captcha no configurado. Define VITE_TURNSTILE_SITE_KEY en el entorno.",
      captchaLoadError: "No se pudo cargar el captcha. Revisa el dominio permitido, la red y los bloqueadores.",
      captchaPending: "Completa el captcha antes de enviar.",
      captchaInlineError: "Error al cargar el captcha. Confirma que este dominio esté permitido en Turnstile.",
      validation: {
        nameMin: "Por favor, ingresa tu nombre.",
        nameMax: "El nombre es demasiado largo.",
        emailInvalid: "Email inválido.",
        emailMax: "El email es demasiado largo.",
        subjectMax: "El asunto es demasiado largo.",
        messageMin: "Por favor, escribe un mensaje un poco más largo.",
        messageMax: "El mensaje es demasiado largo.",
      },
    },
    notFound: {
      title: "Página no encontrada",
      description: "La dirección no existe o fue movida.",
      back: "Volver al inicio",
    },
    footer: {
      copyright: "© {year} wendel bezerra",
      art: "Arte",
      privacy: "Privacidad",
      cookies: "Cookies",
    },
    consent: {
      label: "Aviso de privacidad",
      text: "¿Puedo usar Microsoft Clarity para ver cómo se usa el sitio y mejorarlo? Graba clics, desplazamiento y la sesión.",
      more: "Saber más",
      accept: "Aceptar",
      decline: "Rechazar",
    },
  },
} as const;
