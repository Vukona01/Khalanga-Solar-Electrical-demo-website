/* Khalanga Solar Electrical — shared script (runs on every page) */
const WA_NUMBER = "27848996047";   // change WhatsApp number here
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Mobile menu */
const nav = $(".nav"), burger = $(".burger");
burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
});

/* Photos: show placeholder label if an image file is missing */
$$(".slot[data-img]").forEach(s => {
  const img = new Image();
  img.alt = s.dataset.label || "";
  img.loading = "lazy";
  img.onload = () => s.appendChild(img);
  img.src = s.dataset.img;
});

/* Projects: filter + lightbox */
const gallery = $(".gallery");
if (gallery) {
  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    $$(".filters button").forEach(x => x.classList.toggle("on", x === b));
    $$("figure", gallery).forEach(f => f.hidden = b.dataset.f !== "all" && f.dataset.c !== b.dataset.f);
  }));
  gallery.addEventListener("click", e => {
    const img = e.target.closest(".slot")?.querySelector("img");
    if (!img) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    lb.onclick = () => lb.remove();
    document.body.appendChild(lb);
  });
}

/* Get a quote: form -> WhatsApp, open/closed badge */
const form = $("#quote");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $(".err", form);
    if (!form.name.value.trim() || !form.phone.value.trim()) { err.hidden = false; return; }
    err.hidden = true;
    const text = `Hi Khalanga, I'd like a quote.\nName: ${form.name.value}\nPhone: ${form.phone.value}\nService: ${form.service.value}\nProperty: ${form.type.value}\n${form.msg.value}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
  const el = $("#open-now");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  const open = (d >= 1 && d <= 5 && h >= 8 && h < 17) || (d === 6 && h >= 8 && h < 13);
  el.textContent = open ? "Open now" : "Closed now";
  el.classList.add(open ? "yes" : "no");
}

$("#yr").textContent = new Date().getFullYear();
