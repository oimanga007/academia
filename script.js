// MENU MOBILE
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// ANO AUTOMÁTICO NO RODAPÉ
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// CONFIGURAÇÃO DO WHATSAPP
// Troque pelo número real: DDI + DDD + número, sem espaços.
const whatsappNumber = "5511999999999";

function openWhatsApp(message) {
  const phone = whatsappNumber.replace(/\D/g, "");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// FILTRO DOS PLANOS (funciona na página de planos)
const filterButtons = document.querySelectorAll("[data-filter]");
const planCards = document.querySelectorAll(".plan-card[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    planCards.forEach((card) => {
      const shouldShow =
        selectedFilter === "todos" ||
        card.dataset.category === selectedFilter;

      card.hidden = !shouldShow;
    });
  });
});

// INTERESSE EM UM PLANO
document.querySelectorAll(".plan-cta").forEach((button) => {
  button.addEventListener("click", () => {
    const planName = button.dataset.plan;
    openWhatsApp(`Olá! Tenho interesse no ${planName}. Poderia me passar mais informações?`);
  });
});

// BOTÕES DE CONTATO PELO WHATSAPP
document.querySelectorAll("#contact-whatsapp").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp("Olá! Gostaria de conhecer melhor a academia, os planos e as modalidades disponíveis.");
  });
});

// FORMULÁRIO: prepara a mensagem e abre o WhatsApp
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = formData.get("nome").trim();
    const phone = formData.get("telefone").trim();
    const subject = formData.get("assunto");
    const message = formData.get("mensagem").trim();

    const whatsappMessage =
      `Olá! Meu nome é ${name}.\\n` +
      `Meu telefone: ${phone}.\\n` +
      `Assunto: ${subject}.\\n` +
      `Mensagem: ${message}`;

    const feedback = document.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent = "Abrindo o WhatsApp para você revisar e enviar sua mensagem...";
    }

    openWhatsApp(whatsappMessage);
    contactForm.reset();
  });
}

/* =================================
   ANIMAÇÕES AO ROLAR A PÁGINA
================================= */

// Selecionar os elementos que receberão animações

const elementosAnimados = new Set([
  ...document.querySelectorAll(
    "main section .container > *:not([class*='grid'])"
  ),

  ...document.querySelectorAll(
    "main section [class*='grid'] > *"
  ),

  ...document.querySelectorAll(
    "main section article, main section img, main section form"
  )
]);

// Transformar o conjunto em uma lista

const listaAnimacoes = [...elementosAnimados];

// Direções das animações

const direcoes = [
  "reveal-left",
  "reveal-right",
  "reveal-top",
  "reveal-bottom"
];

// Observar quando os elementos aparecem na tela

const observador = new IntersectionObserver(
  (entradas) => {

    entradas.forEach((entrada) => {

      if (entrada.isIntersecting) {

        entrada.target.classList.add("reveal-visible");

      } else {

        entrada.target.classList.remove("reveal-visible");

      }

    });

  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
  }
);

// Aplicar animações nos elementos

listaAnimacoes.forEach((elemento, index) => {

  const direcao = direcoes[index % direcoes.length];

  elemento.classList.add("reveal", direcao);

  // Criar pequenos atrasos entre os elementos

  elemento.style.setProperty(
    "--reveal-delay",
    `${(index % 4) * 120}ms`
  );

  observador.observe(elemento);

});
