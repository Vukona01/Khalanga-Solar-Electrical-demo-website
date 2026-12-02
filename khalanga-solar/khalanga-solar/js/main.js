/* Khalanga Solar Electrical — tabs, gallery, contact form */
const WA_NUMBER = "27848996047";            // change WhatsApp number here
const tabs = [...document.querySelectorAll(".tab")];
const links = [...document.querySelectorAll("[data-tab]")];
const nav = document.querySelector(".nav");
const burger = document.querySelector(".burger");

function show(id){
  if(!tabs.some(t => t.id === id)) id = "home";
  tabs.forEach(t => t.hidden = t.id !== id);
  document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("active", a.dataset.tab === id));
  nav.classList.remove("open"); burger.setAttribute("aria-expanded","false");
  document.title = id === "home" ? "Khalanga Solar Electrical | Solar & Backup Power, Kempton Park"
                                 : id[0].toUpperCase()+id.slice(1)+" | Khalanga Solar Electrical";
  window.scrollTo(0,0);
}
links.forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  history.pushState(null,"","#"+a.dataset.tab);
  show(a.dataset.tab);
}));
window.addEventListener("popstate", () => show(location.hash.slice(1)));
burger.addEventListener("click", () => {
  const o = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
});
show(location.hash.slice(1) || "home");

/* Images: loads each data-img; placeholder label stays visible if file is missing */
document.querySelectorAll(".slot[data-img]").forEach(s => {
  const img = new Image();
  img.alt = s.dataset.label || "";
  img.loading = "lazy";
  img.onload = () => s.appendChild(img);
  img.src = s.dataset.img;
});

/* Gallery filter */
const figs = [...document.querySelectorAll(".gallery figure")];
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
  figs.forEach(f => f.hidden = b.dataset.f !== "all" && f.dataset.c !== b.dataset.f);
}));

/* Lightbox */
document.querySelector(".gallery").addEventListener("click", e => {
  const img = e.target.closest(".slot")?.querySelector("img");
  if(!img) return;
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
  lb.onclick = () => lb.remove();
  document.body.appendChild(lb);
});

/* Quote form -> WhatsApp */
document.getElementById("quote").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, err = f.querySelector(".err");
  if(!f.name.value.trim() || !f.phone.value.trim()){ err.hidden = false; return; }
  err.hidden = true;
  const text = `Hi Khalanga, I'd like a quote.\nName: ${f.name.value}\nPhone: ${f.phone.value}\nService: ${f.service.value}\nProperty: ${f.type.value}\n${f.msg.value}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

/* Open / closed indicator (South Africa time) */
(function(){
  const el = document.getElementById("open-now");
  const now = new Date(new Date().toLocaleString("en-US",{timeZone:"Africa/Johannesburg"}));
  const d = now.getDay(), h = now.getHours() + now.getMinutes()/60;
  const open = (d>=1 && d<=5 && h>=8 && h<17) || (d===6 && h>=8 && h<13);
  el.textContent = open ? "Open now" : "Closed now";
  el.classList.add(open ? "yes" : "no");
})();

document.getElementById("yr").textContent = new Date().getFullYear();
