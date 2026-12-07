import type { Lang } from "./translations";

type PrivacyCopy = {
  title: string;
  updated: string;
  intro: string;
  sections: { title: string; body: string[] }[];
  manage: string;
  back: string;
};

export const PRIVACY: Record<Lang, PrivacyCopy> = {
  pt: {
    title: "Privacidade",
    updated: "Atualizada em 7 de dezembro de 2026",
    intro:
      "Este é o meu portfólio pessoal. Ele coleta o mínimo possível, e esta página explica o quê, para quê e como você controla isso.",
    sections: [
      {
        title: "Quem responde pelos dados",
        body: [
          "Wendel Campos Bezerra, responsável por este site. Para qualquer pedido sobre os seus dados, escreva para {email}.",
        ],
      },
      {
        title: "Formulário de contato",
        body: [
          "Quando você envia uma mensagem, recebo o nome, o e-mail, o assunto e o texto que você escreveu. Eles chegam à minha caixa de e-mail e servem só para eu responder.",
          "Para barrar spam, o formulário usa o Cloudflare Turnstile, que verifica se o envio vem de uma pessoa, e o servidor usa o seu endereço IP por alguns minutos para limitar envios repetidos.",
        ],
      },
      {
        title: "Análise de uso (Microsoft Clarity)",
        body: [
          "Só com o seu aceite, o site carrega o Microsoft Clarity. Ele registra como a página é usada (cliques, rolagem, movimento do mouse, páginas visitadas, tipo de aparelho e navegador) e gera mapas de calor e gravações de sessão, usando cookies próprios. O que você digita em campos de formulário é mascarado.",
          "Uso essas informações apenas para entender o que funciona e melhorar o site. Os dados são processados pela Microsoft e guardados pelos prazos definidos por ela. Se você recusar, o Clarity não é carregado.",
        ],
      },
      {
        title: "O que fica no seu navegador",
        body: [
          "O site guarda no armazenamento local do navegador o idioma escolhido e a sua resposta sobre a análise de uso. Com o aceite, o Clarity grava também os cookies dele.",
        ],
      },
      {
        title: "Hospedagem",
        body: [
          "O site é hospedado na Vercel, que registra dados técnicos de acesso, como endereço IP e navegador, para entregar as páginas e manter o serviço seguro.",
        ],
      },
      {
        title: "Seus direitos",
        body: [
          "Pela LGPD, você pode pedir confirmação, acesso, correção ou exclusão dos seus dados, e pode retirar o consentimento quando quiser. Basta escrever para {email}.",
        ],
      },
    ],
    manage: "Rever a escolha sobre análise de uso",
    back: "Voltar ao início",
  },
  en: {
    title: "Privacy",
    updated: "Updated on December 7, 2026",
    intro:
      "This is my personal portfolio. It collects as little as possible, and this page explains what, why and how you control it.",
    sections: [
      {
        title: "Who is responsible",
        body: ["Wendel Campos Bezerra, who runs this site. For any request about your data, write to {email}."],
      },
      {
        title: "Contact form",
        body: [
          "When you send a message, I receive the name, email, subject and text you wrote. They arrive in my inbox and are used only to reply to you.",
          "To block spam, the form uses Cloudflare Turnstile, which checks that a person is sending it, and the server uses your IP address for a few minutes to limit repeated submissions.",
        ],
      },
      {
        title: "Usage analytics (Microsoft Clarity)",
        body: [
          "Only if you accept, the site loads Microsoft Clarity. It records how the page is used (clicks, scrolling, mouse movement, pages visited, device and browser type) and produces heatmaps and session recordings, using its own cookies. What you type into form fields is masked.",
          "I use this only to understand what works and improve the site. The data is processed by Microsoft and kept for the periods it defines. If you decline, Clarity is not loaded.",
        ],
      },
      {
        title: "What stays in your browser",
        body: [
          "The site keeps your chosen language and your answer about usage analytics in the browser’s local storage. If you accept, Clarity also sets its cookies.",
        ],
      },
      {
        title: "Hosting",
        body: [
          "The site is hosted on Vercel, which logs technical access data, such as IP address and browser, to deliver the pages and keep the service secure.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "Under Brazil’s LGPD, you can ask for confirmation, access, correction or deletion of your data, and withdraw consent at any time. Just write to {email}.",
        ],
      },
    ],
    manage: "Review my usage analytics choice",
    back: "Back to home",
  },
  es: {
    title: "Privacidad",
    updated: "Actualizada el 7 de diciembre de 2026",
    intro:
      "Este es mi portafolio personal. Recoge lo mínimo posible, y esta página explica qué, para qué y cómo lo controlas.",
    sections: [
      {
        title: "Quién responde por los datos",
        body: [
          "Wendel Campos Bezerra, responsable de este sitio. Para cualquier solicitud sobre tus datos, escribe a {email}.",
        ],
      },
      {
        title: "Formulario de contacto",
        body: [
          "Cuando envías un mensaje, recibo el nombre, el correo, el asunto y el texto que escribiste. Llegan a mi bandeja de correo y sirven solo para responderte.",
          "Para frenar el spam, el formulario usa Cloudflare Turnstile, que verifica que el envío viene de una persona, y el servidor usa tu dirección IP durante unos minutos para limitar envíos repetidos.",
        ],
      },
      {
        title: "Análisis de uso (Microsoft Clarity)",
        body: [
          "Solo si aceptas, el sitio carga Microsoft Clarity. Registra cómo se usa la página (clics, desplazamiento, movimiento del ratón, páginas visitadas, tipo de dispositivo y navegador) y genera mapas de calor y grabaciones de sesión, usando sus propias cookies. Lo que escribes en campos de formulario se enmascara.",
          "Uso esta información solo para entender qué funciona y mejorar el sitio. Los datos son procesados por Microsoft y se guardan por los plazos que ella define. Si rechazas, Clarity no se carga.",
        ],
      },
      {
        title: "Qué queda en tu navegador",
        body: [
          "El sitio guarda en el almacenamiento local del navegador el idioma elegido y tu respuesta sobre el análisis de uso. Si aceptas, Clarity también guarda sus cookies.",
        ],
      },
      {
        title: "Alojamiento",
        body: [
          "El sitio está alojado en Vercel, que registra datos técnicos de acceso, como dirección IP y navegador, para entregar las páginas y mantener el servicio seguro.",
        ],
      },
      {
        title: "Tus derechos",
        body: [
          "Según la LGPD de Brasil, puedes pedir confirmación, acceso, corrección o eliminación de tus datos, y retirar el consentimiento cuando quieras. Solo escribe a {email}.",
        ],
      },
    ],
    manage: "Revisar mi elección sobre el análisis de uso",
    back: "Volver al inicio",
  },
};
