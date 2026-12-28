(() => {
const D = document, H = D.documentElement, S = window.SITE, $ = id => D.getElementById(id);
function set(l) {
 H.lang = l;
 D.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
 dispatchEvent(new Event("langchange"));
}
let l = "el"; try { l = localStorage.getItem("fs-l") === "en" ? "en" : "el"; } catch {}
set(l);
D.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) { try { localStorage.setItem("fs-l", b.dataset.lang); } catch {} set(b.dataset.lang); } });
if ($("gal") && S.screens.length) {
 S.screens.forEach(s => { const f = D.createElement("figure"), i = new Image(), c = D.createElement("figcaption"); i.src = s.src; i.alt = s.el; ["el","en"].forEach(k => { const x = D.createElement("span"); x.lang = k; x.textContent = s[k]; c.append(x); }); f.append(i, c); $("gal").append(f); });
 $("screens").hidden = false;
}
})();
