"""Gera dados/demo_jogador.js para a demonstracao de dashboard (base ficticia Liga Scout).
Modelo estrela: fato estatisticas_jogadores -> dimensoes jogadores, jogos, times.
Uso: python gerar_demo_liga_scout.py [id_jogador]
"""
import json, sys
from pathlib import Path
import pandas as pd

ID = int(sys.argv[1]) if len(sys.argv) > 1 else 19
CORTE_MIN = 900
BASE = Path(__file__).resolve().parents[2] / "Dados" / "Base_Liga_Scout" / "2_dados_limpos"
OUT = Path(__file__).resolve().parents[1] / "dados" / "demo_jogador.js"

ler = lambda f: pd.read_csv(BASE / f, sep=";", decimal=",", encoding="utf-8-sig")
fato, jog, jogos, times, res = (ler(f) for f in
    ["estatisticas_jogadores.csv", "jogadores.csv", "jogos.csv", "times.csv", "resultados_times.csv"])

# fato + dimensoes (chaves: id_jogador, id_jogo, id_time)
f = (fato.merge(jog[["id_jogador", "jogador", "posicao"]], on="id_jogador", how="left", validate="m:1")
         .merge(jogos[["id_jogo", "rodada", "data_jogo"]], on="id_jogo", how="left", validate="m:1")
         .merge(times[["id_time", "time"]], on="id_time", how="left", validate="m:1"))
assert f[["jogador", "rodada", "time"]].notna().all().all()

soma = ["minutos", "gols", "assistencias", "xg", "xa", "finalizacoes", "finalizacoes_no_alvo",
        "passes_tentados", "passes_certos", "passes_progressivos", "passes_decisivos",
        "dribles_tentados", "dribles_certos", "duelos", "duelos_ganhos", "desarmes",
        "interceptacoes", "recuperacoes", "faltas_cometidas", "faltas_sofridas",
        "cartoes_amarelos", "cartoes_vermelhos"]
ag = f.groupby(["id_jogador", "posicao"])[soma].sum().reset_index()
ag["jogos"] = f.groupby("id_jogador").size().values if False else ag.id_jogador.map(f.groupby("id_jogador").size())
ag["titular"] = ag.id_jogador.map(f[f.titular == "Sim"].groupby("id_jogador").size()).fillna(0).astype(int)

p90 = lambda c: ag[c] / ag.minutos * 90
pct = lambda a, b: (ag[a] / ag[b].where(ag[b] > 0)) * 100
M = {  # chave: (rotulo, serie, formato, maior_e_melhor)
    "gols90": ("Gols", p90("gols"), "n2", True),
    "xg90": ("xG (gols esperados)", p90("xg"), "n2", True),
    "fin90": ("Finalizações", p90("finalizacoes"), "n2", True),
    "alvo_pct": ("Finalizações no alvo (%)", pct("finalizacoes_no_alvo", "finalizacoes"), "pct", True),
    "gxg90": ("Gols acima do xG", (ag.gols - ag.xg) / ag.minutos * 90, "n2s", True),
    "xa90": ("xA (assist. esperadas)", p90("xa"), "n2", True),
    "pdec90": ("Passes decisivos", p90("passes_decisivos"), "n2", True),
    "ast90": ("Assistências", p90("assistencias"), "n2", True),
    "pcert_pct": ("Passes certos (%)", pct("passes_certos", "passes_tentados"), "pct", True),
    "pprog90": ("Passes progressivos", p90("passes_progressivos"), "n2", True),
    "pcert90": ("Passes certos", p90("passes_certos"), "n2", True),
    "drib90": ("Dribles certos", p90("dribles_certos"), "n2", True),
    "drib_pct": ("Dribles certos (%)", pct("dribles_certos", "dribles_tentados"), "pct", True),
    "fsof90": ("Faltas sofridas", p90("faltas_sofridas"), "n2", True),
    "duel90": ("Duelos vencidos", p90("duelos_ganhos"), "n2", True),
    "duel_pct": ("Duelos vencidos (%)", pct("duelos_ganhos", "duelos"), "pct", True),
    "des90": ("Desarmes", p90("desarmes"), "n2", True),
    "int90": ("Interceptações", p90("interceptacoes"), "n2", True),
    "rec90": ("Recuperações", p90("recuperacoes"), "n2", True),
    "fcom90": ("Faltas cometidas", p90("faltas_cometidas"), "n2", False),
}
GRUPOS = [
    ("FIN", "Finalização", ["gols90", "xg90", "fin90", "alvo_pct", "gxg90"]),
    ("CRI", "Criação", ["xa90", "pdec90", "ast90"]),
    ("PAS", "Passe", ["pcert_pct", "pprog90", "pcert90"]),
    ("DRI", "Drible", ["drib90", "drib_pct", "fsof90"]),
    ("DUE", "Duelos", ["duel90", "duel_pct"]),
    ("DEF", "Defesa", ["des90", "int90", "rec90", "fcom90"]),
]
for k, (_, s, _, _) in M.items():
    ag[k] = s

pos = ag.loc[ag.id_jogador == ID, "posicao"].iloc[0]
amostra = ag[(ag.posicao == pos) & (ag.minutos >= CORTE_MIN)].copy()
assert ID in amostra.id_jogador.values, "jogador abaixo do corte de minutos"
for k, (_, _, _, maior) in M.items():
    r = amostra[k].rank(pct=True, method="average")
    amostra["p_" + k] = ((r if maior else 1 - r + 1 / len(amostra)) * 100).round().clip(1, 99)
    amostra["med_" + k] = amostra[k].median()

lin = amostra[amostra.id_jogador == ID].iloc[0]
cad = jog[jog.id_jogador == ID].iloc[0]
fj = f[f.id_jogador == ID].sort_values("rodada")
ultima = pd.to_datetime(fj.data_jogo, dayfirst=True).max()
nasc = pd.to_datetime(cad.data_nascimento, dayfirst=True)
idade = ultima.year - nasc.year - ((ultima.month, ultima.day) < (nasc.month, nasc.day))

# classificacao final do time (dimensao resultados_times)
tab = res.groupby("id_time").agg(pts=("pontos", "sum"), sg=("gols_pro", "sum"), gc=("gols_contra", "sum"))
tab["saldo"] = tab.sg - tab.gc
tab = tab.sort_values(["pts", "saldo", "sg"], ascending=False)
posicao_time = int(list(tab.index).index(int(cad.id_time)) + 1)

metricas = {k: {"rotulo": M[k][0], "valor": round(float(lin[k]), 3), "mediana": round(float(lin["med_" + k]), 3),
                "percentil": int(lin["p_" + k]), "formato": M[k][2], "maior_melhor": M[k][3]} for k in M}
grupos = [{"sigla": s, "nome": n, "metricas": ks,
           "nota": int(round(sum(metricas[k]["percentil"] for k in ks) / len(ks)))} for s, n, ks in GRUPOS]
rodadas = [{"rodada": int(r.rodada), "min": int(r.minutos), "xg": round(float(r.xg), 2), "xa": round(float(r.xa), 2),
            "gols": int(r.gols), "ast": int(r.assistencias)} for r in fj.itertuples()]

dados = {
    "fonte": "Base Liga Scout 2026 (fictícia, curso Power BI para Futebol)",
    "jogador": cad.jogador, "posicao": pos, "time": cad.time, "posicao_time": posicao_time,
    "nacionalidade": cad.nacionalidade, "pe": cad.pe_dominante, "altura": int(cad.altura_cm),
    "idade": int(idade), "valor_mi": float(cad.valor_mercado_mi),
    "jogos": int(lin.jogos), "titular": int(lin.titular), "minutos": int(lin.minutos),
    "gols": int(lin.gols), "assistencias": int(lin.assistencias), "xg": round(float(lin.xg), 2), "xa": round(float(lin.xa), 2),
    "amostra": {"n": int(len(amostra)), "corte_min": CORTE_MIN, "posicao": pos},
    "grupos": grupos, "metricas": metricas, "rodadas": rodadas,
}
OUT.write_text("window.DEMO_JOGADOR = " + json.dumps(dados, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(json.dumps({k: v for k, v in dados.items() if k not in ("rodadas", "metricas")}, ensure_ascii=False, indent=1))
for k, m in sorted(metricas.items(), key=lambda x: -x[1]["percentil"]):
    print(f'{m["percentil"]:>3}  {m["rotulo"]:<28} {m["valor"]:>8}  mediana {m["mediana"]}')
