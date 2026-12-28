(() => {
const D = document, $ = id => D.getElementById(id), pane = $("pane"), lang = () => D.documentElement.lang, t = (el, en) => lang() === "en" ? en : el;
const SU = {s:"♠",h:"♥",d:"♦",c:"♣"}, card = x => `<span class="c ${x[1] === "c" ? "c cl" : x[1]}"><b>${x[0]}</b><i>${SU[x[1]]}</i></span>`, cards = (s, k) => `<div class="${k}">${s.match(/../g).map(card).join("")}</div>`;
// Παραδείγματα. Κάθε οικογένεια: [id, τίτλος, θέση hero, θέση αντιπάλου, stacks]
const FAM = [
 {id:"cbet", el:"BTN εναντίον BB, single raised pot", en:"BTN versus BB, single raised pot", me:"BTN", vs:"BB", lesson:1},
 {id:"3bet", el:"SB εναντίον BB, 3-bet pot", en:"SB versus BB, 3-bet pot", me:"SB", vs:"BB"},
 {id:"turn", el:"CO εναντίον BTN, turn", en:"CO versus BTN, turn", me:"CO", vs:"BTN"}];
const mk = (f, b, h, st, pot, q, ctx, rv) => ({f, b, h, st, pot, q, ctx, rv, street:b.length === 6 ? 1 : b.length === 8 ? 2 : 3, note:""});
const S = [
 mk(0,"As8h3d","KdQc",48,5.7,0,0,1),mk(0,"9d8h7s","AcAh",48,5.7,1,0,1),mk(0,"QsQh6d","JcTc",42,5.5,0,1,0),mk(0,"6s5h3d","AhJd",48,5.7,0,0,0),mk(0,"Jh7h4h","AcKd",50,5.7,1,0,1),mk(0,"Kc7s2d","QhTh",38,5.5,0,1,0),mk(0,"Td9d4s","Ad5d",45,5.7,2,1,0),mk(0,"Ac7h7d","9s9c",48,5.7,1,0,0),mk(0,"8c6c2h","KhTs",40,5.5,0,0,0),
 mk(1,"Qd8s3c","AhKh",31,18.5,0,0,1),mk(1,"Th9h5c","JsJd",28,17,1,1,0),mk(1,"Ks6d2h","AcTc",33,18.5,0,0,0),mk(1,"7s5s4d","QcQh",30,18,2,0,0),mk(1,"AdJc6s","KsQs",26,16.5,0,1,0),
 mk(2,"Kd9s4cTc","AdQd",36,14,0,0,1),mk(2,"8h7c2s5h","TsTd",40,13.5,1,1,0),mk(2,"QhJd3s3c","AsKc",35,14,0,0,0)];
const TABLES = [mk(0,"Kh7d5d","AsQc",48,5.7,0,0,0),mk(1,"Jc8d4h","AsKd",30,18,0,0,0),mk(2,"Ah9c5s2d","KcQc",38,14,0,0,0)];
const ST = ["Preflop","Flop","Turn","River"], Q = ["Decision","Sizing","Range"], LS = [["Kh7d5d","k75","Εδώ ο αντίπαλος αλλάζει το πλάνο","Here the opponent changes the plan"],["As8h3d","a83","Ποντάρω 25% με όλα","I bet 25% with everything"],["9d8h7s","987","Το board είναι του BB","The board belongs to the BB"]];
let tab = "table", ti = 0, mode = "idle", sel = null, street = 1, open = null, fresh = null, seen = true, leak = {}, bells = {0:{10:1}, 1:{}}, ov = {g:5000, b:50, f:5, n:80, h:2.5, r:25};
const T0 = Date.now(), EV = [{n:"Evening 55", s:14 * 60 + 58, k:"late"}, {n:"Sunday Main 108", s:52 * 60 + 20, k:"start"}];

const table = s => { const f = FAM[s.f], P = ["UTG","HJ","CO","BTN","SB","BB"], XY = [[24,13],[50,8],[76,13],[89,46],[76,82],[24,82],[11,46]];
 const o = P.filter(p => p !== f.me && p !== f.vs), pos = [[50,92,f.me,1],[50,9,f.vs,2],[14,30,o[0]],[86,30,o[1]],[13,70,o[2]],[87,70,o[3]]];
 return `<div class="oval"></div>${pos.map(([x,y,n,k]) => `<div class="seat ${k === 1 ? "me" : k ? "" : "out"}" style="left:${x}%;top:${y}%">${n}<small>${k ? s.st + "bb" : "fold"}</small></div>`).join("")}<div class="pt">Pot ${s.pot}bb</div>${cards(s.b,"brd")}<div class="act">${s.f ? t("Παίζεις πρώτος","You act first") : f.vs + ": check"}</div>${cards(s.h,"hand")}`; };
const shot = (s, k = "") => `<div class="shot ${k}" role="img" aria-label="${t("Τραπέζι","Table")}: ${FAM[s.f].me} ${t("εναντίον","versus")} ${FAM[s.f].vs}, board ${s.b.match(/../g).map(x => x[0] + SU[x[1]]).join(" ")}">${table(s)}</div>`;
const count = f => S.filter(x => x.f === f).length, name = f => t(FAM[f].el, FAM[f].en), meta = s => `${ST[s.street]}, ${Q[s.q]}, ${s.ctx ? "Chip EV" : "ICM"}`;
const toast = m => { const e = $("toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 3200); };

const V = {
 table() { const s = TABLES[ti];
  return `<div class="play"><div class="shot big ${mode === "aim" ? "aim" : ""}" id="big">${table(s)}${mode === "aim" ? `<div class="veil" id="veil">${t("Σύρε πάνω από το τραπέζι","Drag over the table")}</div>` : ""}</div>
  <div class="ctl"><button class="key" type="button" data-cap><kbd>F9</kbd>${mode === "aim" ? t("Πιάσε όλο το τραπέζι","Capture the whole table") : t("Πιάσε το spot","Capture the spot")}</button><p>${t("Παίζεις κανονικά. Δεν είσαι σίγουρος για αυτό το χέρι; Πιάσε το και συνέχισε.","You are playing. Not sure about this hand? Capture it and carry on.")}</p></div></div>
  ${mode === "ask" ? `<div class="pop" role="dialog" aria-label="${t("Αποθήκευση spot","Save spot")}"><div><h3>${t("Σε ποιο street;","Which street?")}</h3><div class="four">${ST.map((x, i) => `<button type="button" data-st="${i}" aria-pressed="${street === i}">${x}</button>`).join("")}</div><h3>${t("Τι σε προβλημάτισε;","What was the question?")}</h3><div class="half">${Q.map((x, i) => `<div>${x}<button type="button" class="icm" data-q="${i}0">ICM</button><button type="button" class="cev" data-q="${i}1">Chip EV</button></div>`).join("")}</div></div></div>` : ""}`; },
 library() {
  if (open !== null) { const s = S[open]; return `<div class="one"><div class="nv"><button class="sm" type="button" data-back>${t("Όλα τα spots","All spots")}</button><button class="sm" type="button" data-mv="-1" aria-label="${t("Προηγούμενο","Previous")}">‹</button><button class="sm" type="button" data-mv="1" aria-label="${t("Επόμενο","Next")}">›</button><span>${open + 1} / ${S.length}</span></div>${shot(s)}<div><h3>${name(s.f)}</h3><p class="sub">${meta(s)}</p></div><textarea id="note" aria-label="${t("Σημείωση","Note")}" placeholder="${t("Γράψε τι σκέφτηκες","Write what you were thinking")}"></textarea><div class="ctl"><button class="sm" type="button" data-rv aria-pressed="${!!s.rv}">${s.rv ? t("Το μελέτησα","Reviewed") : t("Σημείωσέ το ως μελετημένο","Mark as reviewed")}</button><button class="sm" type="button" data-tab="patterns">${t("Δες το pattern","See the pattern")}</button></div></div>`; }
  return `<h3>Library</h3><p class="sub">${t("Τα spots σου, χωρισμένα ανά κατάσταση. Πάτα ένα για να το ανοίξεις.","Your spots, grouped by situation. Select one to open it.")}</p>${FAM.map((f, i) => `<div class="fam"><h4>${name(i)}<span>${count(i)} spots</span></h4><div class="ths">${S.map((s, k) => s.f === i ? `<button class="th ${k === fresh ? "me" : ""}" type="button" data-open="${k}">${shot(s)}<span>${k === fresh ? t("Μόλις μπήκε","Just added") : ST[s.street]}${s.rv ? `<b class="ok" aria-label="${t("Μελετημένο","Reviewed")}">✓</b>` : ""}</span></button>` : "").join("")}</div></div>`).join("")}`; },
 patterns() { return `<h3>Patterns</h3><p class="sub">${t("Όσο πιο συχνά σώζεις ένα spot, τόσο πιο σίγουρο είναι ότι σε δυσκολεύει. Leak γίνεται μόνο όταν το επιβεβαιώσεις εσύ.","The more often you save a spot, the more likely it troubles you. It becomes a leak only when you confirm it.")}</p>${FAM.map((f, i) => ({f, i, n:count(i)})).sort((a, b) => b.n - a.n).map(({f, i, n}) => `<div class="pt2"><div><b>${name(i)}</b><p>${n} spots. ${leak[i] === 1 ? t("Επιβεβαιωμένο leak.","Confirmed leak.") : leak[i] === 0 ? t("Το απέρριψες.","Dismissed.") : n >= 10 ? t("Επαναλαμβάνεται. Είναι leak;","It keeps repeating. Is it a leak?") : t(`Ακόμα ${10 - n} για να θεωρηθεί pattern.`, `${10 - n} more to count as a pattern.`)}</p></div><div class="ctl">${leak[i] === 1 && f.lesson ? `<button class="btn main" type="button" data-tab="coaching">${t("Δούλεψέ το","Work on it")}</button>` : n >= 10 && leak[i] === undefined ? `<button class="sm lk2" type="button" data-lk="${i}1">${t("Είναι leak","It is a leak")}</button><button class="sm" type="button" data-lk="${i}0">${t("Δεν είναι","It is not")}</button>` : n < 10 ? `<button class="sm" type="button" data-play="${i}">${t("Πιάσε κι άλλο","Capture another")}</button>` : `<button class="sm" type="button" data-un="${i}">${t("Αναίρεση","Undo")}</button>`}</div><div class="mt"><i style="width:${Math.min(100, n * 2)}%"></i>${[10,25,50].map(x => `<u style="left:${x === 50 ? 99.7 : x * 2}%"></u><em style="left:${x === 50 ? 98.5 : x * 2}%">${x}</em>`).join("")}</div></div>`).join("")}`; },
 events() { return `<h3>${t("Τουρνουά","Tournaments")}</h3><p class="sub">${t("Βάλε καμπανάκι και σε ειδοποιεί πριν αρχίσει ή πριν κλείσει το late reg.","Set a bell and get an alert before the start or before late reg closes.")}</p>${EV.map((e, i) => `<div class="ev"><div><b>${e.n}</b><p>${e.k === "late" ? t("Κλείνει το late reg σε","Late reg closes in") : t("Αρχίζει σε","Starts in")}</p></div><time data-cd="${i}"></time><div class="bl">${[30,15,10,5,2].map(m => `<button class="sm" type="button" data-bell="${i}-${m}" aria-pressed="${!!bells[i][m]}">${m}′</button>`).join("")}<button class="sm" type="button" data-ring="${i}">${t("Δοκίμασε την ειδοποίηση","Test the alert")}</button></div></div>`).join("")}`; },
 overlay() { const F = [["g",t("Guarantee ($)","Guarantee ($)")],["b",t("Buy-in στο prize pool ($)","Buy-in to the prize pool ($)")],["f",t("Fee ($)","Fee ($)")],["n",t("Εγγραφές που περιμένεις","Entries you expect")],["h",t("Ώρες που γλιτώνεις με late reg","Hours saved by late reg")],["r",t("Το hourly σου ($)","Your hourly ($)")]];
  return `<h3>Overlay</h3><p class="sub">${t("Πόσα προσθέτει το guarantee σε κάθε εγγραφή, όταν δεν μαζευτεί αρκετός κόσμος.","How much the guarantee adds to each entry when the field falls short.")}</p><div class="ov"><div>${F.map(([k, l]) => `<label for="o-${k}">${l}<input id="o-${k}" type="number" min="0" step="any" inputmode="decimal" value="${ov[k]}" data-ov="${k}"></label>`).join("")}</div><div class="sum" id="out" aria-live="polite"></div></div>`; },
 coaching() { return `<h3>Coaching</h3><p class="sub">${leak[0] === 1 ? t("Βρήκες το leak σου: BTN εναντίον BB. Ξεκίνα από το flop που μόλις έπιασες.","You found your leak: BTN versus BB. Start with the flop you just captured.") : t("Μαθήματα πάνω στα spots που πιάνεις, με πλέγμα χεριών και εξάσκηση.","Lessons on the spots you capture, with a hand grid and a trainer.")}</p><div class="les">${LS.map(([b, id, el, en], i) => `<a class="${leak[0] === 1 && !i ? "hot" : ""}" href="coaching/flop-study/index.html#${id}-board"><span class="cards">${b.match(/../g).map(card).join("")}</span>${t(el, en)}</a>`).join("")}</div><a class="btn main" href="coaching/index.html">${t("Όλο το Coaching","All of Coaching")}</a>`; }
};
const money = x => (x < 0 ? "−$" : "$") + Math.abs(x).toLocaleString(lang() === "en" ? "en-US" : "el-GR", {minimumFractionDigits:2, maximumFractionDigits:2});
function calc() { const o = $("out"); if (!o) return; const {g, b, f, n, h, r} = ov;
 if (!(n > 0) || !(b > 0)) { o.innerHTML = `<p>${t("Βάλε buy-in και εγγραφές πάνω από μηδέν.","Enter a buy-in and entries above zero.")}</p>`; return; }
 const pool = Math.max(g, n * b), v = pool / n - b - f, miss = Math.max(0, g - n * b);
 o.innerHTML = `<p>${t("Κέρδος ανά εγγραφή, μετά το fee","Gain per entry, after the fee")}</p><strong class="${v < 0 ? "neg" : ""}">${money(v)}</strong><p>${miss ? t(`Λείπουν ${money(miss)} για να καλυφθεί το guarantee.`, `The field is ${money(miss)} short of the guarantee.`) : t("Δεν υπάρχει overlay με τόσες εγγραφές.","No overlay with this many entries.")}</p><p>${t(`Ο χρόνος που γλιτώνεις με late reg αξίζει ${money(h * r)}.`, `The time you save with late reg is worth ${money(h * r)}.`)}</p><p>${t("Ο υπολογισμός θεωρεί όλους τους παίκτες ίσους.","This assumes all players are equal.")}</p>`; }
function tick() { D.querySelectorAll("[data-cd]").forEach(e => { let s = EV[e.dataset.cd].s - Math.floor((Date.now() - T0) / 1000); s = Math.max(0, s); e.textContent = `${String(Math.floor(s / 60)).padStart(2,"0")}:${String(s % 60).padStart(2,"0")}`; }); }
function draw(keep) {
 const tabs = [["table",t("Τραπέζι","Table")],["library","Library",S.length],["patterns","Patterns"],["events",t("Τουρνουά","Tournaments")],["overlay","Overlay"],["coaching","Coaching"]];
 const tb = $("tabs"), sx = tb.scrollLeft;
 tb.innerHTML = tabs.map(([k, l, n]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}">${l}${n ? `<i class="${seen ? "" : "new"}">${n}</i>` : ""}</button>`).join(""); tb.scrollLeft = sx;
 const a = tb.querySelector("[aria-selected=true]"); if (a.offsetLeft < tb.scrollLeft || a.offsetLeft + a.offsetWidth > tb.scrollLeft + tb.clientWidth) tb.scrollLeft = a.offsetLeft - 20;
 const y = pane.scrollTop; pane.innerHTML = V[tab](); pane.scrollTop = keep ? y : 0;
 if ($("note")) $("note").value = S[open].note; calc(); tick();
}
function go(k) { $("toast").classList.remove("on"); tab = k; mode = "idle"; open = null; if (k === "library") seen = true; draw(); }
function start() { if (tab !== "table") go("table"); if (mode === "aim") return ask(); if (mode === "idle") { mode = "aim"; draw(); } }
function ask() { mode = "ask"; sel = null; street = TABLES[ti].street; draw(); pane.querySelector(".half button").focus({preventScroll:true}); }
function save(q, c) { S.push({...TABLES[ti], q, ctx:c, street, rv:0, note:""}); fresh = S.length - 1; const f = TABLES[ti].f, n = count(f); if (n === 10) delete leak[f]; ti = (ti + 1) % TABLES.length; mode = "idle"; tab = "library"; seen = true; draw();
 const e = pane.querySelector(".th.me"); if (e) { const r = e.getBoundingClientRect(), p = pane.getBoundingClientRect(); if (r.bottom > p.bottom) pane.scrollTop += r.bottom - p.bottom + 20; }
 toast(n === 10 ? t("Αποθηκεύτηκε. 10 φορές το ίδιο spot, δες τα Patterns.","Saved. Same spot 10 times, check Patterns.") : t("Αποθηκεύτηκε στη Library.","Saved to your Library.")); }
D.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset, inApp = b.closest(".win");
 if (d.tab) { go(d.tab); if (!inApp) $("app").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); }
 else if ("cap" in d) start();
 else if (d.st) { street = +d.st; draw(1); pane.querySelector(`[data-st="${street}"]`).focus(); }
 else if (d.q) save(+d.q[0], +d.q[1]);
 else if (d.open) { open = +d.open; $("toast").classList.remove("on"); draw(); }
 else if ("back" in d) { open = null; draw(); }
 else if (d.mv) { open = (open + +d.mv + S.length) % S.length; draw(); pane.querySelector(`[data-mv="${d.mv}"]`).focus(); }
 else if ("rv" in d) { S[open].rv = !S[open].rv; draw(1); pane.querySelector("[data-rv]").focus({preventScroll:true}); }
 else if (d.lk) { leak[d.lk[0]] = +d.lk[1]; draw(1); if (d.lk[1] === "1") toast(t("Τώρα ξέρεις τι να δουλέψεις.","Now you know what to work on.")); }
 else if (d.un) { delete leak[d.un]; draw(1); }
 else if (d.play) { ti = +d.play; go("table"); }
 else if (d.bell) { const [i, m] = d.bell.split("-"); bells[i][m] = !bells[i][m]; draw(1); pane.querySelector(`[data-bell="${d.bell}"]`).focus(); }
 else if (d.ring) { const x = EV[d.ring]; toast(x.k === "late" ? t(`${x.n}: το late reg κλείνει σε 10 λεπτά.`, `${x.n}: late reg closes in 10 minutes.`) : t(`${x.n}: αρχίζει σε 10 λεπτά.`, `${x.n}: starts in 10 minutes.`)); }
});
D.addEventListener("input", e => { if (e.target.id === "note") S[open].note = e.target.value; const k = e.target.dataset.ov; if (k) { ov[k] = Math.max(0, parseFloat(e.target.value) || 0); calc(); } });
D.addEventListener("keydown", e => { const r = $("app").getBoundingClientRect(), vis = r.top < innerHeight * .8 && r.bottom > 80;
 if (e.key === "F9" && vis) { e.preventDefault(); start(); }
 else if (e.key === "Escape" && mode !== "idle") { mode = "idle"; draw(); }
 else if (open !== null && tab === "library" && vis && /^Arrow(Left|Right)$/.test(e.key) && !/TEXTAREA|INPUT/.test(e.target.tagName)) { open = (open + (e.key === "ArrowRight" ? 1 : -1) + S.length) % S.length; draw(); } });
pane.addEventListener("pointerdown", e => { const g = $("big"); if (mode !== "aim" || !g || !g.contains(e.target)) return; e.preventDefault(); const r = g.getBoundingClientRect(), x0 = e.clientX - r.left, y0 = e.clientY - r.top;
 $("veil").remove(); const q = D.createElement("div"); q.className = "sel"; g.append(q); let w = 0, h = 0;
 const mv = v => { const x = Math.min(r.width, Math.max(0, v.clientX - r.left)), y = Math.min(r.height, Math.max(0, v.clientY - r.top)); w = Math.abs(x - x0); h = Math.abs(y - y0); Object.assign(q.style, {left:Math.min(x, x0) + "px", top:Math.min(y, y0) + "px", width:w + "px", height:h + "px"}); };
 const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); ask(); };
 mv(e); addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); });
addEventListener("langchange", () => draw(1)); setInterval(tick, 1000); draw();
})();
