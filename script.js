// IMPORTANT: Replace this with your WhatsApp number in international format.
 // Example for Sri Lanka: 947XXXXXXXX (no +, spaces or leading 0).
const WHATSAPP_NUMBER = "94XXXXXXXXX";

const waUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const directMessage = "Hello Old Memories Studio! I'd like to restore an old photograph. Please share the details.";
document.getElementById("whatsapp-direct").href = waUrl(directMessage);
document.getElementById("whatsapp-float").href = waUrl(directMessage);
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

document.getElementById("order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name");
  const phone = data.get("phone");
  const service = data.get("service");
  const details = data.get("details") || "No additional details";
  const file = data.get("photo");
  const message = [
    "OLD MEMORIES STUDIO — NEW ORDER REQUEST",
    `Name: ${name}`,
    `Customer WhatsApp: ${phone}`,
    `Service: ${service}`,
    `Details: ${details}`,
    file && file.name ? `Photo file selected: ${file.name} (I will attach it in this chat)` : "Photo: I will send it in this chat",
    "",
    "Please confirm the price and estimated delivery time. Thank you!"
  ].join("\\n");
  document.getElementById("form-status").textContent =
    "Your order details are ready. WhatsApp will open so you can review and send the request. Please attach your photo in that chat.";
  if (WHATSAPP_NUMBER === "94XXXXXXXXX") {
    alert("Setup needed: open script.js and replace 94XXXXXXXXX with your WhatsApp number before accepting orders.");
    return;
  }
  window.open(waUrl(message), "_blank", "noopener");
});
