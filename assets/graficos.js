// Funções compartilhadas: faixas de percentil, formatação e tooltip.
(function () {
  const fmt = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt1 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function faixa(p) { return p >= 70 ? "f-alto" : p >= 40 ? "f-medio" : "f-baixo"; }

  function formata(v, tipo) {
    if (tipo === "pct") return fmt1.format(v) + "%";
    if (tipo === "n2s") return (v > 0 ? "+" : "") + fmt.format(v);
    return fmt.format(v);
  }

  const tip = document.createElement("div");
  tip.className = "tooltip";
  tip.setAttribute("role", "tooltip");
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(tip));

  function mostra(html, x, y) {
    tip.innerHTML = html;
    tip.classList.add("on");
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y + 14;
    if (left + r.width > innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > innerHeight - 8) top = y - r.height - 14;
    tip.style.left = Math.max(8, left) + "px";
    tip.style.top = Math.max(8, top) + "px";
  }
  function esconde() { tip.classList.remove("on"); }

  // Liga tooltip a um elemento (mouse, toque e foco por teclado).
  function liga(el, html) {
    el.addEventListener("mousemove", (e) => mostra(html(), e.clientX, e.clientY));
    el.addEventListener("mouseleave", esconde);
    el.addEventListener("focus", () => { const r = el.getBoundingClientRect(); mostra(html(), r.right, r.top); });
    el.addEventListener("blur", esconde);
    el.addEventListener("touchstart", (e) => { const t = e.touches[0]; mostra(html(), t.clientX, t.clientY); }, { passive: true });
  }

  // Barras verticais de atributo (nota 1–99 = média dos percentis do grupo).
  function atributos(el, d) {
    el.innerHTML = "";
    d.grupos.forEach((g) => {
      const a = document.createElement("div");
      a.className = "atributo";
      a.tabIndex = 0;
      a.setAttribute("aria-label", `${g.nome}: ${g.nota}`);
      a.innerHTML = `<span class="nota">${g.nota}</span>
        <span class="trilho"><span class="barra ${faixa(g.nota)}" style="height:${Math.max(g.nota, 3)}%"></span></span>
        <span class="sigla">${g.sigla}</span>`;
      liga(a, () => `<b>${g.nome} · ${g.nota}</b>` + g.metricas.map((k) => {
        const m = d.metricas[k];
        return `<div class="l"><span>${m.rotulo}</span><span>P${m.percentil}</span></div>`;
      }).join(""));
      el.appendChild(a);
    });
  }

  window.VS = { faixa, formata, liga, atributos, fmt };
})();
