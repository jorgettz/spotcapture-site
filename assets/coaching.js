(() => {
const $ = id => document.getElementById(id), S = window.SITE;
const T = {
 el: {title:"Coaching για τουρνουά | SpotCapture",h1:"Coaching για τουρνουά",lead:"Μαθαίνεις το γιατί πίσω από κάθε απόφαση, και πότε αλλάζεις πλάνο ανάλογα με τον αντίπαλο. Ξεκίνα με ένα flop.",
  free:"Ανοιχτά μαθήματα",locked:"Για μαθητές",lockedText:"Τα υπόλοιπα μαθήματα τα δίνω απευθείας στους μαθητές μου.",contact:"Ζήτα πρόσβαση",
  q:"BTN, 48bb. Το BB έκανε check. Πόσο συχνά ποντάρει το GTO;",a:["Σχεδόν πάντα","Περίπου μισά","Λίγες φορές"],bet:"Ποντάρω",check:"Check",right:"Σωστά.",wrong:"Λάθος.",next:"Επόμενο flop",see:"Δες το γιατί στο μάθημα",open:"Άνοιξε το μάθημα",tag:"Μόνο για μαθητές"},
 en: {title:"Tournament coaching | SpotCapture",h1:"Tournament coaching",lead:"Learn the why behind each decision, and when to change the plan for the opponent in front of you. Start with one flop.",
  free:"Open lessons",locked:"For students",lockedText:"I give the other lessons directly to my students.",contact:"Ask for access",
  q:"BTN, 48bb. The BB checked. How often does GTO bet?",a:["Almost always","About half","Rarely"],bet:"Bet",check:"Check",right:"Correct.",wrong:"Not quite.",next:"Next flop",see:"See why in the lesson",open:"Open the lesson",tag:"Students only"}
};
// Συχνότητες GTO από το μάθημα flop-study (σύνολο bet %, στρογγυλεμένο)
const Q = [
 ["Kh7d5d",55,1,"k75","Εδώ ο αντίπαλος αλλάζει το πλάνο.","Here the opponent changes the plan."],
 ["As8h3d",100,0,"a83","Ποντάρω 25% με όλα, όποιος κι αν είναι απέναντι.","I bet 25% with everything, whoever I face."],
 ["6s5h3d",23,2,"653","Κυρίως check, και ποντάρω όσα θέλουν προστασία.","Mostly check, and I bet what needs protection."],
 ["Jh7h4h",94,0,"j74","Τρεις κούπες: μικρό bet με σχεδόν όλα.","Three hearts: small bet with almost everything."],
 ["9d8h7s",47,1,"987","Το board είναι του BB: check συχνά, bet έως 40%.","The board belongs to the BB: check often, bet up to 40%."],
 ["QsQh6d",87,0,"qq6","Μικρό bet σχεδόν πάντα, γιατί σχεδόν κανείς δεν έχει κάτι.","Small bet almost always, because almost nobody has anything."]
];
const SU = {s:"♠",h:"♥",d:"♦",c:"♣"}, cards = b => `<span class="cards" role="img" aria-label="${b.match(/../g).map(x=>x[0]+SU[x[1]]).join(" ")}">${b.match(/../g).map(x=>`<span class="c ${x[1]}"><b>${x[0]}</b><i>${SU[x[1]]}</i></span>`).join("")}</span>`;
let L = document.documentElement.lang, i = 0, pick = null;
function spot() {
 const t = T[L], [b,f,ok,id,el,en] = Q[i], done = pick !== null;
 $("spot").innerHTML = cards(b) + `<p class="q">${t.q}</p><div class="ans">${t.a.map((x,k)=>`<button type="button" data-a="${k}" ${done?"disabled":""} class="${done?(k===ok?"ok":k===pick?"no":""):""}">${x}</button>`).join("")}</div><div class="res" aria-live="polite">${done?`<div class="freq"><span class="b" style="flex:${f}">${t.bet} ${f}%</span>${f<100?`<span class="k" style="flex:${100-f}">${t.check} ${100-f}%</span>`:""}</div><p>${pick===ok?t.right:t.wrong} ${L==="el"?el:en}</p><div class="go"><button type="button" class="btn main" data-next>${t.next}</button><a href="flop-study/index.html#${id}-board">${t.see}</a></div>`:""}</div>`;
}
function draw() {
 const t = T[L]; document.title = t.title;
 document.querySelectorAll("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
 const by = a => S.lessons.filter(x => x.access === a);
 $("freeList").innerHTML = by("free").map(x => `<article class="ls"><div><h3>${x[L].title}</h3><p>${x[L].text}</p></div><div class="bds">${(x.boards||[]).map(cards).join("")}</div><a class="btn main" href="${x.url}">${t.open}</a></article>`).join("");
 $("lockedList").innerHTML = by("locked").map(x => `<article class="ls lk"><div><h3>${x[L].title}</h3><p>${x[L].text}</p></div><span class="tag">${t.tag}</span></article>`).join("");
 $("lockedList").hidden = !by("locked").length;
 if (S.contact) { $("contact").href = S.contact; $("contact").hidden = false; }
 spot();
}
document.addEventListener("click", e => {
 const a = e.target.closest("[data-a]");
 if (a) { pick = +a.dataset.a; spot(); $("spot").querySelector("[data-next]").focus({preventScroll:true}); }
 else if (e.target.closest("[data-next]")) { i = (i+1) % Q.length; pick = null; spot(); $("spot").querySelector("[data-a]").focus({preventScroll:true}); }
});
addEventListener("langchange", () => { L = document.documentElement.lang; draw(); });
draw();
})();
