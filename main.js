const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const wa = t => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const mt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " MT";
const P = id => PRODUTOS.find(p => p.id === id);

/* WhatsApp geral */
$$("[data-wa]").forEach(a => { a.href = wa("Olá! Vi o site da DS Dripp Superior e quero fazer um pedido."); a.target = "_blank"; a.rel = "noopener"; });

/* fotos que correm no topo */
$("#trilhos").innerHTML = SITE.hero.map(ids =>
  `<div class="trilho"><div class="fita">${[...ids, ...ids].map(id => { const p = P(id); return `<img src="img/peq/${p.id}.webp" width="${p.w}" height="${p.h}" alt="">`; }).join("")}</div></div>`).join("");

/* faixa */
const marca = `<span>Dripp Superior<img src="img/simbolo.png" alt=""></span>`;
$("#pista").innerHTML = marca.repeat(12);

/* coleção */
$("#total").textContent = PRODUTOS.length;
let filtro = "Todas", lista = PRODUTOS;
const cats = ["Todas", ...new Set(PRODUTOS.map(p => p.cat))];
const conta = c => c === "Todas" ? PRODUTOS.length : PRODUTOS.filter(p => p.cat === c).length;
function filtros(){ $("#filtros").innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === filtro}" data-c="${c}">${c}<sup>${conta(c)}</sup></button>`).join(""); }
const nCol = () => innerWidth >= 900 ? 3 : 2;
function card(p, i){ return `
    <button class="card" type="button" data-id="${p.id}" style="--d:${i * 55}ms">
      <div class="foto"><img src="img/peq/${p.id}.webp" width="${p.w}" height="${p.h}" alt="${p.nome}" loading="lazy"><span class="idx">${String(p.n).padStart(2, "0")}</span><span class="ver">Ver peça</span></div>
      <div class="info"><h3>${p.nome}</h3>${p.preco ? `<span class="pr">${mt(p.preco)}</span>` : ""}</div>
    </button>`; }
let colunasAtuais = nCol();
function grelha(){
  lista = PRODUTOS.filter(p => filtro === "Todas" || p.cat === filtro);
  colunasAtuais = nCol();
  const cols = Array.from({length: colunasAtuais}, () => ({h: 0, html: ""}));
  lista.forEach((p, i) => { const c = cols.reduce((a, b) => b.h < a.h ? b : a); c.html += card(p, i); c.h += p.h / p.w + .2; });
  $("#grelha").innerHTML = cols.map(c => `<div class="col">${c.html}</div>`).join("");
}
let tRedim; addEventListener("resize", () => { clearTimeout(tRedim); tRedim = setTimeout(() => { if(nCol() !== colunasAtuais) grelha(); }, 200); });
$("#filtros").addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; filtro = b.dataset.c; filtros(); grelha(); });
$("#grelha").addEventListener("click", e => { const c = e.target.closest(".card"); if(c) abrir(c.dataset.id); });
filtros(); grelha();

/* peça em grande */
const dlg = $("#peca"); let atual = 0;
function mostrar(i){
  atual = (i + lista.length) % lista.length; const p = lista[atual];
  const f = $("#pc-foto"); f.src = "img/" + p.id + ".webp"; f.alt = p.nome;
  $("#pc-n").textContent = String(p.n).padStart(2, "0") + " / " + String(PRODUTOS.length).padStart(2, "0");
  $("#pc-nome").textContent = p.nome; $("#pc-desc").textContent = p.desc;
  $("#pc-preco").textContent = p.preco ? mt(p.preco) : ""; $("#pc-preco").hidden = !p.preco;
  const msg = `Olá! Quero pedir esta peça da DS Dripp Superior:\n*${p.nome}*` + (p.preco ? `\nPreço: ${mt(p.preco)}` : "") +
    `\nPode confirmar ${p.preco ? "tamanhos e disponibilidade" : "preço, tamanhos e disponibilidade"}?`;
  $("#pc-pedir").href = wa(msg);
}
function abrir(id){
  const i = lista.findIndex(p => p.id === id); if(i < 0) return; mostrar(i);
  dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
  document.documentElement.style.overflow = "hidden";
}
function fechar(){ dlg.close ? dlg.close() : dlg.removeAttribute("open"); document.documentElement.style.overflow = ""; }
dlg.addEventListener("close", () => document.documentElement.style.overflow = "");
$("#fecha").onclick = fechar;
dlg.addEventListener("click", e => { if(e.target === dlg) fechar(); });
$("#ant").onclick = () => mostrar(atual - 1); $("#seg").onclick = () => mostrar(atual + 1);
addEventListener("keydown", e => { if(!dlg.open) return; if(e.key === "ArrowLeft") mostrar(atual - 1); if(e.key === "ArrowRight") mostrar(atual + 1); });
let x0 = null;
$("#pc-img").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
$("#pc-img").addEventListener("touchend", e => { if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1)); x0 = null; });

/* texto da marca que se acende com o scroll (*texto* fica a vermelho) */
const TXT = "DS é para quem quer *ser visto*. Cores fortes, cortes largos e o símbolo da casa em cada peça. Não é roupa para passar *despercebido*.";
$("#sobre-txt").innerHTML = TXT.split(/(\*[^*]+\*)/).map(parte => {
  const v = parte.startsWith("*"); const t = v ? parte.slice(1, -1) : parte;
  return t.split(/(\s+)/).map(tok => /^\s*$/.test(tok) ? tok : `<span class="w${v ? " v" : ""}">${tok}</span>`).join("");
}).join("");
const palavras = $$("#sobre .w"), sobre = $("#sobre");

/* redes */
const nomes = {tiktok:"TikTok", facebook:"Facebook", instagram:"Instagram"};
$("#redes").innerHTML = Object.keys(SITE.redes).map(k => { const r = SITE.redes[k];
  const dentro = `<small>${nomes[k]}</small><strong>${r.texto}</strong>`;
  return r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${dentro}</a>` : `<div>${dentro}</div>`; }).join("");

/* revelações (plano B se o navegador não suportar) */
if(!("IntersectionObserver" in window)) $$(".rv").forEach(e => e.classList.add("on"));
else { const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("on"); io.unobserve(e.target); } }), {threshold:.12}); $$(".rv").forEach(el => io.observe(el)); }

/* scroll: topo, progresso, palavras, texto do topo, botão do WhatsApp */
const topo = $("#topo"), prog = $("#prog"), zap = $("#zap"), ht = $("#hero-txt");
let rodando = false;
function ao(){
  rodando = false; const y = scrollY, h = innerHeight;
  topo.classList.toggle("sc", y > 40);
  const total = document.documentElement.scrollHeight - h; prog.style.width = (total > 0 ? y / total * 100 : 0) + "%";
  zap.classList.toggle("ve", y > h * .6);
  if(y < h * 1.2) ht.style.transform = `translateY(${y * .14}px)`;
  const r = sobre.getBoundingClientRect(), p = Math.min(1, Math.max(0, (h * .8 - r.top) / (r.height * .9)));
  const n = Math.round(p * palavras.length * 1.1); palavras.forEach((w, i) => w.classList.toggle("on", i < n));
}
addEventListener("scroll", () => { if(!rodando){ rodando = true; requestAnimationFrame(ao); } }, {passive:true});
ao();
