(() => {
const D = document, H = D.documentElement, S = window.SITE, $ = id => D.getElementById(id);
function set(l) {
 H.lang = l;
 D.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
 if ($("fl")) $("fl").value = l;
 dispatchEvent(new Event("langchange"));
}
let l = "el"; try { l = localStorage.getItem("fs-l") === "en" ? "en" : "el"; } catch {}
set(l);
D.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) { try { localStorage.setItem("fs-l", b.dataset.lang); } catch {} set(b.dataset.lang); } });
D.querySelectorAll("[data-c]").forEach(e => { if (S[e.dataset.c]) e.textContent = S[e.dataset.c]; });
if ($("dl") && S.download) { $("dla").href = S.download; $("dl").hidden = false; $("wait").hidden = true; }
if ($("gal") && S.screens.length) {
 S.screens.forEach(s => { const f = D.createElement("figure"), i = new Image(), c = D.createElement("figcaption"); i.src = s.src; i.alt = s.el; ["el","en"].forEach(k => { const x = D.createElement("span"); x.lang = k; x.textContent = s[k]; c.append(x); }); f.append(i, c); $("gal").append(f); });
 $("screens").hidden = false;
}
const F = $("beta");
if (F) F.addEventListener("submit", async e => {
 e.preventDefault(); const b = F.querySelector("button"), m = $("fm"); b.disabled = true; m.textContent = "";
 try {
  const r = await fetch(location.pathname, {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:new URLSearchParams(new FormData(F)).toString()});
  if (!r.ok) throw 0; location.href = "thanks.html";
 } catch { b.disabled = false; m.textContent = H.lang === "el" ? "Η εγγραφή δεν ολοκληρώθηκε. Δοκίμασε ξανά σε λίγο." : "Sign-up did not go through. Try again in a moment."; }
});
})();
