// Número da barbearia: 55 + DDD + número, só dígitos
const WHATSAPP = "5500000000000";

// Avisa o CSS que o JavaScript está funcionando
document.documentElement.classList.add("js");

/* ---------- MENU DE CELULAR ---------- */
const botaoMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});

/* ---------- ANIMAÇÃO AO ROLAR ---------- */
const observador = new IntersectionObserver(function (itens) {
  itens.forEach(function (item) {
    if (item.isIntersecting) {
      item.target.classList.add("visivel");
      observador.unobserve(item.target); // anima só uma vez
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".revelar").forEach(function (el) {
  observador.observe(el);
});

/* ---------- FORMULÁRIO DE AGENDAMENTO ---------- */
const form = document.getElementById("form-agenda");
const campoData = document.getElementById("data");

// Não deixa escolher um dia que já passou
const hoje = new Date();
campoData.min = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const servico = form.elements["servico"].value;
  const nome = form.elements["nome"].value.trim();
  const [ano, mes, dia] = form.elements["data"].value.split("-");
  const hora = form.elements["hora"].value;

  const mensagem =
    "Olá! Quero agendar um horário na Navalha 27.\n" +
    "Serviço: " + servico + "\n" +
    "Nome: " + nome + "\n" +
    "Dia: " + dia + "/" + mes + "/" + ano + "\n" +
    "Hora: " + hora;

  const link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
  window.open(link, "_blank");
});
