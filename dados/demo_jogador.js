window.DEMO_JOGADOR = {
 "fonte": "Base Liga Scout 2026 (fictícia, curso Power BI para Futebol)",
 "jogador": "Tomás Álvarez",
 "posicao": "Ponta",
 "time": "Estrela do Norte FC",
 "posicao_time": 10,
 "nacionalidade": "Paraguai",
 "pe": "Direito",
 "altura": 176,
 "idade": 29,
 "valor_mi": 1.4,
 "jogos": 35,
 "titular": 26,
 "minutos": 2323,
 "gols": 3,
 "assistencias": 2,
 "xg": 3.25,
 "xa": 2.71,
 "amostra": {
  "n": 58,
  "corte_min": 900,
  "posicao": "Ponta"
 },
 "grupos": [
  {
   "sigla": "FIN",
   "nome": "Finalização",
   "metricas": [
    "gols90",
    "xg90",
    "fin90",
    "alvo_pct",
    "gxg90"
   ],
   "nota": 27
  },
  {
   "sigla": "CRI",
   "nome": "Criação",
   "metricas": [
    "xa90",
    "pdec90",
    "ast90"
   ],
   "nota": 26
  },
  {
   "sigla": "PAS",
   "nome": "Passe",
   "metricas": [
    "pcert_pct",
    "pprog90",
    "pcert90"
   ],
   "nota": 17
  },
  {
   "sigla": "DRI",
   "nome": "Drible",
   "metricas": [
    "drib90",
    "drib_pct",
    "fsof90"
   ],
   "nota": 43
  },
  {
   "sigla": "DUE",
   "nome": "Duelos",
   "metricas": [
    "duel90",
    "duel_pct"
   ],
   "nota": 2
  },
  {
   "sigla": "DEF",
   "nome": "Defesa",
   "metricas": [
    "des90",
    "int90",
    "rec90",
    "fcom90"
   ],
   "nota": 44
  }
 ],
 "metricas": {
  "gols90": {
   "rotulo": "Gols",
   "valor": 0.116,
   "mediana": 0.147,
   "percentil": 36,
   "formato": "n2",
   "maior_melhor": true
  },
  "xg90": {
   "rotulo": "xG (gols esperados)",
   "valor": 0.126,
   "mediana": 0.185,
   "percentil": 16,
   "formato": "n2",
   "maior_melhor": true
  },
  "fin90": {
   "rotulo": "Finalizações",
   "valor": 1.317,
   "mediana": 2.06,
   "percentil": 12,
   "formato": "n2",
   "maior_melhor": true
  },
  "alvo_pct": {
   "rotulo": "Finalizações no alvo (%)",
   "valor": 23.529,
   "mediana": 33.888,
   "percentil": 10,
   "formato": "pct",
   "maior_melhor": true
  },
  "gxg90": {
   "rotulo": "Gols acima do xG",
   "valor": -0.01,
   "mediana": -0.021,
   "percentil": 59,
   "formato": "n2s",
   "maior_melhor": true
  },
  "xa90": {
   "rotulo": "xA (assist. esperadas)",
   "valor": 0.105,
   "mediana": 0.124,
   "percentil": 31,
   "formato": "n2",
   "maior_melhor": true
  },
  "pdec90": {
   "rotulo": "Passes decisivos",
   "valor": 0.891,
   "mediana": 1.254,
   "percentil": 16,
   "formato": "n2",
   "maior_melhor": true
  },
  "ast90": {
   "rotulo": "Assistências",
   "valor": 0.077,
   "mediana": 0.101,
   "percentil": 31,
   "formato": "n2",
   "maior_melhor": true
  },
  "pcert_pct": {
   "rotulo": "Passes certos (%)",
   "valor": 73.885,
   "mediana": 76.005,
   "percentil": 21,
   "formato": "pct",
   "maior_melhor": true
  },
  "pprog90": {
   "rotulo": "Passes progressivos",
   "valor": 2.789,
   "mediana": 3.426,
   "percentil": 17,
   "formato": "n2",
   "maior_melhor": true
  },
  "pcert90": {
   "rotulo": "Passes certos",
   "valor": 17.977,
   "mediana": 22.852,
   "percentil": 14,
   "formato": "n2",
   "maior_melhor": true
  },
  "drib90": {
   "rotulo": "Dribles certos",
   "valor": 2.015,
   "mediana": 2.398,
   "percentil": 26,
   "formato": "n2",
   "maior_melhor": true
  },
  "drib_pct": {
   "rotulo": "Dribles certos (%)",
   "valor": 57.778,
   "mediana": 55.909,
   "percentil": 62,
   "formato": "pct",
   "maior_melhor": true
  },
  "fsof90": {
   "rotulo": "Faltas sofridas",
   "valor": 1.743,
   "mediana": 1.771,
   "percentil": 41,
   "formato": "n2",
   "maior_melhor": true
  },
  "duel90": {
   "rotulo": "Duelos vencidos",
   "valor": 3.719,
   "mediana": 5.376,
   "percentil": 2,
   "formato": "n2",
   "maior_melhor": true
  },
  "duel_pct": {
   "rotulo": "Duelos vencidos (%)",
   "valor": 33.449,
   "mediana": 45.361,
   "percentil": 3,
   "formato": "pct",
   "maior_melhor": true
  },
  "des90": {
   "rotulo": "Desarmes",
   "valor": 0.62,
   "mediana": 0.807,
   "percentil": 17,
   "formato": "n2",
   "maior_melhor": true
  },
  "int90": {
   "rotulo": "Interceptações",
   "valor": 0.116,
   "mediana": 0.284,
   "percentil": 5,
   "formato": "n2",
   "maior_melhor": true
  },
  "rec90": {
   "rotulo": "Recuperações",
   "valor": 3.719,
   "mediana": 3.453,
   "percentil": 81,
   "formato": "n2",
   "maior_melhor": true
  },
  "fcom90": {
   "rotulo": "Faltas cometidas",
   "valor": 0.775,
   "mediana": 0.909,
   "percentil": 74,
   "formato": "n2",
   "maior_melhor": false
  }
 },
 "rodadas": [
  {
   "rodada": 1,
   "min": 90,
   "xg": 0.24,
   "xa": 0.12,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 2,
   "min": 86,
   "xg": 0.11,
   "xa": 0.17,
   "gols": 1,
   "ast": 0
  },
  {
   "rodada": 3,
   "min": 11,
   "xg": 0.01,
   "xa": 0.01,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 4,
   "min": 90,
   "xg": 0.13,
   "xa": 0.03,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 6,
   "min": 76,
   "xg": 0.08,
   "xa": 0.16,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 7,
   "min": 90,
   "xg": 0.09,
   "xa": 0.07,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 8,
   "min": 90,
   "xg": 0.06,
   "xa": 0.12,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 9,
   "min": 27,
   "xg": 0.01,
   "xa": 0.01,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 10,
   "min": 72,
   "xg": 0.08,
   "xa": 0.01,
   "gols": 0,
   "ast": 1
  },
  {
   "rodada": 11,
   "min": 90,
   "xg": 0.06,
   "xa": 0.11,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 12,
   "min": 90,
   "xg": 0.12,
   "xa": 0.14,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 13,
   "min": 90,
   "xg": 0.02,
   "xa": 0.07,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 14,
   "min": 67,
   "xg": 0.08,
   "xa": 0.01,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 15,
   "min": 82,
   "xg": 0.1,
   "xa": 0.05,
   "gols": 0,
   "ast": 1
  },
  {
   "rodada": 16,
   "min": 90,
   "xg": 0.02,
   "xa": 0.03,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 17,
   "min": 5,
   "xg": 0.01,
   "xa": 0.01,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 18,
   "min": 57,
   "xg": 0.07,
   "xa": 0.11,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 19,
   "min": 19,
   "xg": 0.02,
   "xa": 0.02,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 20,
   "min": 74,
   "xg": 0.05,
   "xa": 0.05,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 21,
   "min": 90,
   "xg": 0.26,
   "xa": 0.25,
   "gols": 1,
   "ast": 0
  },
  {
   "rodada": 22,
   "min": 90,
   "xg": 0.03,
   "xa": 0.02,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 23,
   "min": 23,
   "xg": 0.09,
   "xa": 0.04,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 24,
   "min": 90,
   "xg": 0.32,
   "xa": 0.1,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 26,
   "min": 90,
   "xg": 0.06,
   "xa": 0.02,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 27,
   "min": 86,
   "xg": 0.33,
   "xa": 0.14,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 28,
   "min": 58,
   "xg": 0.06,
   "xa": 0.01,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 29,
   "min": 14,
   "xg": 0.01,
   "xa": 0.0,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 30,
   "min": 90,
   "xg": 0.1,
   "xa": 0.1,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 31,
   "min": 90,
   "xg": 0.1,
   "xa": 0.14,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 32,
   "min": 19,
   "xg": 0.03,
   "xa": 0.05,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 33,
   "min": 32,
   "xg": 0.02,
   "xa": 0.02,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 34,
   "min": 80,
   "xg": 0.2,
   "xa": 0.04,
   "gols": 1,
   "ast": 0
  },
  {
   "rodada": 35,
   "min": 69,
   "xg": 0.1,
   "xa": 0.17,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 37,
   "min": 90,
   "xg": 0.16,
   "xa": 0.28,
   "gols": 0,
   "ast": 0
  },
  {
   "rodada": 38,
   "min": 16,
   "xg": 0.02,
   "xa": 0.03,
   "gols": 0,
   "ast": 0
  }
 ]
};
