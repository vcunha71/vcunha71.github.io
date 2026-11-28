// Monta o dashboard a partir de window.DEMO_JOGADOR (gerado por scripts/gerar_demo_liga_scout.py).
(function () {
  const d = window.DEMO_JOGADOR;
  const M = d.metricas;
  const $ = (id) => document.getElementById(id);
  const v = (k) => VS.formata(M[k].valor, M[k].formato);
  const med = (k) => VS.formata(M[k].mediana, M[k].formato);
  const P = (k) => "P" + M[k].percentil;
  const n = (x) => x.toLocaleString("pt-BR");

  // Ficha
  $("iniciais").textContent = d.jogador.split(" ").map((s) => s[0]).slice(0, 2).join("");
  $("nome").textContent = d.jogador;
  $("meta").textContent = `${d.posicao} · pé ${d.pe.toLowerCase()} · ${d.nacionalidade} · ${d.time} · ${d.idade} anos · ${d.altura} cm`;
  $("recomendacao").textContent = "Não indicado como titular · opção de elenco";
  $("numeros").innerHTML = [
    [d.jogos, `jogos (${d.titular} titular)`], [n(d.minutos), "minutos"],
    [`${d.gols} / ${d.assistencias}`, "gols / assist."], [`${VS.fmt.format(d.xg)} / ${VS.fmt.format(d.xa)}`, "xG / xA"],
  ].map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`).join("");

  // Resumo em 3 linhas
  $("resumo").innerHTML = `
    <p>Ponta de ${d.idade} anos, titular em ${d.titular} dos ${d.jogos} jogos do ${d.time} (${d.posicao_time}º na liga).</p>
    <p>O melhor do jogo dele está sem a bola: recupera ${v("rec90")} bolas por 90 (${P("rec90")}) e é um dos pontas que menos fazem falta (${P("fcom90")}).</p>
    <p>Com a bola, produz abaixo da mediana da posição em finalização, criação e duelos. <b style="color:var(--ink)">Recomendação: não indicado como titular para um time que precisa de ponta decisivo; pode ser opção de elenco em modelo de pressão alta.</b></p>`;

  // Atributos
  VS.atributos($("atributos"), d);

  // Destaque, fortes e a melhorar
  $("destaque").innerHTML = `<span class="p">${P("rec90")}</span>
    <span><b style="color:var(--ink)">Recuperação de bola.</b> ${v("rec90")} recuperações por 90, acima de ${M.rec90.percentil}% dos pontas da amostra (mediana ${med("rec90")}).</span>`;

  const item = (sim, t, txt) => `<li><span class="ic">${sim}</span><div><b>${t}</b><span>${txt}</span></div></li>`;
  $("fortes").innerHTML = [
    item("+", "Recupera bolas", `${v("rec90")} por 90 (${P("rec90")}). Ajuda a pressão logo após a perda.`),
    item("+", "Pouca falta", `${v("fcom90")} faltas cometidas por 90 (${P("fcom90")}). Defende sem dar bola parada.`),
    item("+", "Drible eficiente", `${v("drib_pct")} de acerto (${P("drib_pct")}; mediana ${med("drib_pct")}). Tenta pouco, mas erra pouco.`),
  ].join("");
  $("atencao").innerHTML = [
    item("!", "Duelos", `Vence ${v("duel_pct")} dos duelos (${P("duel_pct")}; mediana ${med("duel_pct")}).`),
    item("!", "Finalização", `${v("fin90")} finalizações por 90 (${P("fin90")}) e ${v("alvo_pct")} no alvo (${P("alvo_pct")}).`),
    item("!", "Participação com bola", `${v("pcert90")} passes certos por 90 (${P("pcert90")}) e ${v("pprog90")} progressivos (${P("pprog90")}).`),
  ].join("");

  // Métricas por grupo
  $("grupos").innerHTML = "";
  d.grupos.forEach((g) => {
    const box = document.createElement("div");
    box.className = "grupo";
    box.innerHTML = `<h3>${g.nome}<span>nota ${g.nota}</span></h3>`;
    g.metricas.forEach((k) => {
      const m = M[k];
      const linha = document.createElement("div");
      linha.className = "metrica";
      linha.tabIndex = 0;
      linha.innerHTML = `
        <div class="topo-m"><span class="nome">${m.rotulo}</span><span class="valor">${v(k)}<span class="badge">P${m.percentil}</span></span></div>
        <div class="trilho-h"><span class="barra ${VS.faixa(m.percentil)}" style="width:${Math.max(m.percentil, 2)}%"></span><span class="med"></span></div>`;
      VS.liga(linha, () => `<b>${m.rotulo}</b>
        <div class="l"><span>${d.jogador.split(" ")[0]}</span><span>${v(k)}</span></div>
        <div class="l"><span>Mediana dos pontas</span><span>${med(k)}</span></div>
        <div class="l"><span>Percentil</span><span>${m.percentil}</span></div>
        ${m.maior_melhor ? "" : '<div class="l"><span>Aqui, menos é melhor</span><span></span></div>'}`);
      box.appendChild(linha);
    });
    $("grupos").appendChild(box);
  });

  // Produção por rodada: barras empilhadas xG + xA (SVG)
  (function rodadas() {
    const el = $("rodadas");
    const W = 1000, H = 240, ml = 34, mr = 8, mt = 10, mb = 26;
    const total = 38;
    const porRodada = Object.fromEntries(d.rodadas.map((r) => [r.rodada, r]));
    const maxV = Math.max(0.6, ...d.rodadas.map((r) => r.xg + r.xa));
    const topo = Math.ceil(maxV * 5) / 5;
    const iw = (W - ml - mr) / total, bw = Math.max(6, iw - 8);
    const y = (val) => mt + (H - mt - mb) * (1 - val / topo);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "xG e xA por rodada");
    let s = "";
    for (let t = 0; t <= topo + 1e-9; t += topo / 4) {
      s += `<line x1="${ml}" x2="${W - mr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)" stroke-width="1"/>`;
      s += `<text x="${ml - 6}" y="${y(t) + 4}" text-anchor="end">${VS.fmt.format(t).replace(/0$/, "")}</text>`;
    }
    const raio = (x, yt, w, h) => { // retângulo com cantos de 4px só no topo
      const r = Math.min(4, h, w / 2);
      return `M${x},${yt + h}V${yt + r}Q${x},${yt} ${x + r},${yt}H${x + w - r}Q${x + w},${yt} ${x + w},${yt + r}V${yt + h}Z`;
    };
    for (let i = 1; i <= total; i++) {
      const x = ml + (i - 1) * iw + (iw - bw) / 2;
      if (i === 1 || i % 5 === 0 || i === total) s += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${i}</text>`;
      const r = porRodada[i];
      if (!r) { s += `<rect x="${x}" y="${y(0) - 2}" width="${bw}" height="2" fill="var(--line-strong)"/>`; continue; }
      const hg = y(0) - y(r.xg), ha = y(0) - y(r.xa);
      const gap = r.xg > 0 && r.xa > 0 ? 2 : 0;
      if (r.xg > 0) s += r.xa > 0
        ? `<rect x="${x}" y="${y(r.xg)}" width="${bw}" height="${hg}" fill="var(--serie-xg)"/>`
        : `<path d="${raio(x, y(r.xg), bw, hg)}" fill="var(--serie-xg)"/>`;
      if (r.xa > 0) s += `<path d="${raio(x, y(r.xg) - ha, bw, Math.max(ha - gap, 1))}" fill="var(--serie-xa)"/>`;
      if (r.gols > 0) s += `<circle cx="${x + bw / 2}" cy="${y(r.xg + r.xa) - 9}" r="4" fill="var(--ink)" stroke="var(--surface)" stroke-width="2"/>`;
      s += `<rect class="hit" data-r="${i}" x="${ml + (i - 1) * iw}" y="${mt}" width="${iw}" height="${H - mt - mb}" fill="transparent"/>`;
    }
    s += `<line x1="${ml}" x2="${W - mr}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line-strong)" stroke-width="1"/>`;
    svg.innerHTML = s;
    el.appendChild(svg);
    svg.querySelectorAll(".hit").forEach((h) => {
      const r = porRodada[h.dataset.r];
      VS.liga(h, () => `<b>Rodada ${r.rodada}</b>
        <div class="l"><span>Minutos</span><span>${r.min}</span></div>
        <div class="l"><span>xG</span><span>${VS.fmt.format(r.xg)}</span></div>
        <div class="l"><span>xA</span><span>${VS.fmt.format(r.xa)}</span></div>
        <div class="l"><span>Gols / assist.</span><span>${r.gols} / ${r.ast}</span></div>`);
    });
    const nota = document.createElement("p");
    nota.className = "metodo";
    nota.style.marginTop = "8px";
    nota.textContent = `Ponto branco = rodada com gol. Traço cinza = rodada sem jogar (${total - d.rodadas.length} de ${total}).`;
    el.appendChild(nota);

    $("tabela-rodadas").innerHTML = "<tr><th>Rodada</th><th>Min</th><th>xG</th><th>xA</th><th>Gols</th><th>Assist.</th></tr>" +
      d.rodadas.map((r) => `<tr><td>${r.rodada}</td><td>${r.min}</td><td>${VS.fmt.format(r.xg)}</td><td>${VS.fmt.format(r.xa)}</td><td>${r.gols}</td><td>${r.ast}</td></tr>`).join("");
  })();

  // Encaixe e conclusão
  $("encaixe").innerHTML = `
    <p>Rende mais num time de bloco médio-alto, com pressão logo após a perda, jogando como ponta de equilíbrio: fecha o corredor, recupera e devolve a bola rápido para quem cria.</p>
    <p>Precisa de um lateral ou de um meia que assuma a criação do lado dele, porque o volume de passes (${P("pcert90")}) e de passes decisivos (${P("pdec90")}) é baixo.</p>
    <p>Não combina com um modelo que depende do ponta para ganhar o 1x1 e finalizar: duelos (${P("duel_pct")}) e finalizações (${P("fin90")}) estão entre os mais baixos da posição.</p>`;
  $("conclusao").innerHTML = `
    <p>Jogador regular (${d.titular} jogos como titular), disciplinado e útil sem a bola, mas com produção ofensiva abaixo da mediana dos pontas: ${VS.fmt.format(d.xg)} de xG e ${VS.fmt.format(d.xa)} de xA em ${n(d.minutos)} minutos.</p>
    <p><b style="color:var(--ink)">Recomendação:</b> não indicado como titular para um time que busca ponta decisivo. Pode ser opção de elenco para equipe que pressiona alto e precisa de um ponta que trabalhe sem a bola.</p>
    <p>Próximo passo num caso real: ver em vídeo os duelos perdidos (onde e contra quem) e as recuperações (se viram ataque ou só posse).</p>`;

  $("metodo").innerHTML = `
    <p><b style="color:var(--ink-2)">Metodologia.</b> Métricas somadas na temporada e convertidas para cada 90 minutos. Comparação só com jogadores da mesma posição (${d.amostra.posicao}) com pelo menos ${n(d.amostra.corte_min)} minutos: amostra de ${d.amostra.n} jogadores.</p>
    <p>Percentil = posição do jogador nessa amostra (P50 = mediana). Em faltas cometidas, menos é melhor. A nota de cada atributo é a média dos percentis das métricas do grupo.</p>
    <p>Esta demonstração não tem análise de vídeo, porque a base é fictícia e não tem imagens. Num relatório real, cada ponto vem com partida e minuto do lance.</p>`;
  $("fonte").textContent = d.fonte;
})();
