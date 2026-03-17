const CONFIG = {
  checkoutUrl: "https://pay.kiwify.com.br/jF8KydI?afid=XsGOSOov",
  whatsappPhoneE164: "5582982107078", // Ex.: 5511999999999
  whatsappMessage:
    "Olá! Tenho interesse no curso. Pode me tirar uma dúvida?",
};

function withUtm(url) {
  try {
    const u = new URL(url);
    const params = new URLSearchParams(window.location.search);
    // repassa UTMs comuns se existirem
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
      if (params.has(k) && !u.searchParams.has(k)) u.searchParams.set(k, params.get(k));
    });
    return u.toString();
  } catch {
    return url;
  }
}

function buildWhatsappLink() {
  const base = `https://wa.me/${CONFIG.whatsappPhoneE164}`;
  const text = encodeURIComponent(CONFIG.whatsappMessage || "");
  return `${base}?text=${text}`;
}

function wireLinks() {
  const checkout = document.querySelectorAll("[data-checkout]");
  checkout.forEach((a) => {
    a.setAttribute("href", withUtm(CONFIG.checkoutUrl));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });

  const wpp = document.querySelectorAll("[data-whatsapp]");
  wpp.forEach((a) => {
    a.setAttribute("href", buildWhatsappLink());
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
}

function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function accordionSingleOpen() {
  const root = document.querySelector("[data-accordion]");
  if (!root) return;
  const items = Array.from(root.querySelectorAll("details"));
  items.forEach((d) => {
    d.addEventListener("toggle", () => {
      if (!d.open) return;
      items.forEach((other) => {
        if (other !== d) other.removeAttribute("open");
      });
    });
  });
}

setYear();
wireLinks();
accordionSingleOpen();

