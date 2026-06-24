const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const form = document.querySelector(".appointment-form");
const statusText = document.querySelector(".form-status");
const copyAddressButton = document.querySelector(".copy-address");
const copyStatus = document.querySelector(".copy-status");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    menuButton?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

const updateHeaderShadow = () => {
  document.querySelector(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 8);
};

updateHeaderShadow();
window.addEventListener("scroll", updateHeaderShadow, { passive: true });

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  statusText.textContent = "تم استلام طلبك. سيتواصل معك فريق الاستقبال قريبا.";
  form.reset();
});

copyAddressButton?.addEventListener("click", async () => {
  const address = document.querySelector("#clinic-address")?.textContent?.trim();
  if (!address) return;

  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = "تم نسخ العنوان.";
  } catch {
    copyStatus.textContent = address;
  }
});
