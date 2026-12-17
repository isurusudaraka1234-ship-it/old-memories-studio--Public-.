// Old Memories Studio — WhatsApp order flow with photo sharing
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
  orderForm.addEventListener("submit", async (event) => {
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
      photo ? `Attached photo: ${photo.name}` : "No photo selected. I will send the photo separately.",
      "",
      "Please review my photo and confirm the price and estimated delivery time. Thank you!"
    ].join("\n");

    const status = document.getElementById("form-status");

    // File sharing works on supported mobile browsers (including many Android phones).
    // The customer chooses WhatsApp from the native share sheet and presses Send.
    if (photo && navigator.share && navigator.canShare) {
      try {
        const shareData = { title: "Old Memories Studio Order", text: message, files: [photo] };
        if (navigator.canShare({ files: [photo] })) {
          if (status) status.textContent = "Share menu eka open wenawa. WhatsApp thorala photo ekai order details tikai Send karanna.";
          await navigator.share(shareData);
          if (status) status.textContent = "Share menu eka close una. WhatsApp eken order eka send kala nam thank you!";
          return;
        }
      } catch (error) {
        // If the customer cancels the share sheet, do not send a second message automatically.
        if (error && error.name === "AbortError") {
          if (status) status.textContent = "Sharing cancelled. Order eka yawanna aye Prepare My Order click karanna.";
          return;
        }
      }
    }

    // Fallback: open WhatsApp with order text and download the image for manual attachment.
    if (status) status.textContent = photo
      ? "WhatsApp open wenawa. Photo eka download wenawa. WhatsApp chat eke attachment icon eken Downloads folder eken photo eka attach karala Send karanna."
      : "WhatsApp open wenawa. Photo ekak attach karala Send karanna.";

    window.open(waUrl(message), "_blank", "noopener,noreferrer");
    if (photo) {
      const objectUrl = URL.createObjectURL(photo);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = photo.name || "old-memories-photo";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    }
  });
}
