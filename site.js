{
const $ = s => document.querySelector(s);
const el = (tag, texto, classe) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; };
const foto = p => { if (!p.foto) return el("div", "Foto de " + p.nome, "vaga"); const i = el("img"); i.src = p.foto; i.alt = p.nome; i.loading = "lazy"; return i; };
const secao = (id, itens, montar, falta, vagas) => {
  const s = $("#" + id), alvo = s.querySelector("div");
  if (itens.length) return alvo.append(...itens.map(montar));
  if (!BETA.rascunho) { s.style.display = "none"; document.querySelectorAll(`a[href="#${id}"]`).forEach(a => a.style.display = "none"); return; }
  for (let i = 0; i < vagas; i++) alvo.append(el("div", falta, vagas > 1 ? "vaga" : ""));
};
const pessoa = (p, linhas) => { const a = el("article"); a.append(foto(p), el("h3", p.nome), ...linhas.filter(Boolean).map(t => el("p", t))); return a; };
secao("numeros", BETA.numeros, n => { const d = el("div"); d.append(el("b", n.valor), el("span", n.texto)); return d; }, "Rascunho: aqui entram os números oficiais de aprovados.", 1);
secao("aprovados", BETA.aprovados, p => pessoa(p, [p.curso, [p.faculdade, p.ano].filter(Boolean).join(", ")]), "Rascunho: foto, nome e curso do aprovado", 4);
secao("equipe", BETA.equipe, p => pessoa(p, [p.materia]), "Rascunho: foto, nome e matéria do professor", 4);
const bloco = t => { const a = el("article"); a.append(el("h3", t.nome), el("p", t.texto)); return a; };
secao("metodologia", BETA.metodologia, bloco, "Rascunho: aqui entram os diferenciais do Beta, como plantão, simulados e redação.", 1);
secao("turmas", BETA.turmas, bloco, "Rascunho: aqui entram as turmas, com horários e público.", 1);
secao("depoimentos", BETA.depoimentos, bloco, "Rascunho: aqui entram depoimentos reais de alunos.", 1);
$("#tel").textContent = BETA.telefone; $("#tel").href = "tel:+" + BETA.whatsapp;
$("#mapa").textContent = BETA.endereco; $("#mapa").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(BETA.endereco);
for (const [nome, url] of [["Instagram", BETA.instagram], ["Facebook", BETA.facebook]]) if (url) { const a = el("a", nome); a.href = url; $("#redes").append(a); }
const abrir = v => { $("#nav").classList.toggle("aberto", v); $("#menu").setAttribute("aria-expanded", v); };
$("#menu").onclick = () => abrir(!$("#nav").classList.contains("aberto"));
$("#nav").onclick = e => e.target.closest("a") && abrir(false);
$("#form").onsubmit = e => { e.preventDefault(); const m = `Olá! Meu nome é ${$("#nome").value}. Quero passar em ${$("#curso").value}. Etapa: ${$("#serie").value}. Gostaria de saber sobre a matrícula no Beta.`; location.href = `https://wa.me/${BETA.whatsapp}?text=${encodeURIComponent(m)}`; };
}
