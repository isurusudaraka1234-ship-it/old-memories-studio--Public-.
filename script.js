// Old Memories Studio — WhatsApp order flow
const WHATSAPP_NUMBER = "94712172474"; // Sri Lanka format: country code, no + or leading 0
const waUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const directMessage = "Hello Old Memories Studio! I'd like to restore an old photograph. Please let me know how to get started.";
const directLink = document.getElementById("whatsapp-direct");
const floatingLink = document.getElementById("whatsapp-float");
if (directLink) directLink.href = waUrl(directMessage);
if (floatingLink) floatingLink.href = waUrl(directMessage);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  }));
}


document.querySelectorAll(".price-link").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector('#order-form select[name="service"]');
    if (select) select.value = link.dataset.service;
  });
});
const orderForm = document.getElementById("order-form");
if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const data = new FormData(orderForm);
    const photo = data.get("photo");
    const message = [
      "HELLO OLD MEMORIES STUDIO — NEW ORDER ENQUIRY",
      `Name: ${data.get("name")}`,
      `Customer WhatsApp: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Number of photos: ${data.get("quantity") || "Not specified"}`,
      `Details: ${data.get("details") || "No extra details"}`,
      photo && photo.name ? `Photo selected on website: ${photo.name} (I will attach it in this WhatsApp chat)` : "I will attach my photo in this WhatsApp chat.",
      "",
      "Please review my photo and confirm the price and estimated delivery time. Thank you!"
    ].join("\n");

    const status = document.getElementById("form-status");
    if (status) status.textContent = "WhatsApp is opening. Please attach your photo in the chat, review the message, and press Send.";
    window.open(waUrl(message), "_blank", "noopener,noreferrer");
  });
}
