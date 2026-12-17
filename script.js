// Old Memories Studio — direct WhatsApp chat order flow (no share menu)
const WHATSAPP_NUMBER = "94712172474"; // Country code + number, without + or leading 0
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
    const photoInput = orderForm.querySelector('input[name="photo"]');
    const photo = photoInput && photoInput.files ? photoInput.files[0] : null;
    const message = [
      "HELLO OLD MEMORIES STUDIO — NEW ORDER ENQUIRY",
      `Name: ${data.get("name") || "Not provided"}`,
      `Customer WhatsApp: ${data.get("phone") || "Not provided"}`,
      `Service: ${data.get("service") || "Not selected"}`,
      `Number of photos: ${data.get("quantity") || (photo ? "1" : "Not specified")}`,
      `Details: ${data.get("details") || "No extra details"}`,
      photo ? `Photo selected: ${photo.name} (please attach the downloaded photo in this chat)` : "No photo selected.",
      "",
      "Please review my photo and confirm the price and estimated delivery time. Thank you!"
    ].join("\n");

    const status = document.getElementById("form-status");

    // Directly navigate to the studio's WhatsApp chat. No native share sheet is used.
    // WhatsApp's wa.me link cannot attach a local file automatically, so download it for manual attachment.
    if (photo) {
      const objectUrl = URL.createObjectURL(photo);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = photo.name || "old-memories-photo";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    }

    if (status) {
      status.textContent = photo
        ? "WhatsApp chat eka open wenawa. Download una photo eka chat eke attach karala message eka Send karanna."
        : "WhatsApp chat eka open wenawa. Message eka Send karanna.";
    }

    // Same-tab navigation avoids popup blockers and opens the exact phone number without saving it.
    window.location.href = waUrl(message);
  });
}
