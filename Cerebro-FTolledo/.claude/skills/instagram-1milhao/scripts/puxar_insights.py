#!/usr/bin/env python3
"""
Puxa os dados da sua conta do Instagram pela API OFICIAL da Meta (somente leitura).

Uso:
  export IG_TOKEN="seu_token_aqui"     # nunca cole o token dentro deste arquivo
  python3 scripts/puxar_insights.py [quantidade_de_posts]   # padrão: 100

Funciona com:
  - token do "Instagram Login" (graph.instagram.com), ou
  - token do Facebook Login com página ligada à conta profissional (graph.facebook.com)

Gera:
  dados/conta.json  -> seguidores, alcance da conta, público
  dados/posts.csv   -> um post por linha com alcance, views, salvamentos, shares etc.
"""
import csv
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

VERSAO = "v21.0"
TOKEN = os.environ.get("IG_TOKEN")
LIMITE = int(sys.argv[1]) if len(sys.argv) > 1 else 100

METRICAS_POST = ["reach", "views", "saved", "shares", "likes", "comments",
                 "total_interactions", "follows", "profile_visits"]
METRICAS_REELS = ["ig_reels_avg_watch_time", "ig_reels_video_view_total_time"]


def get(base, caminho, **params):
    params["access_token"] = TOKEN
    url = f"{base}/{VERSAO}/{caminho}?{urllib.parse.urlencode(params)}"
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        corpo = e.read().decode(errors="ignore")
        try:
            msg = json.loads(corpo)["error"]["message"]
        except Exception:
            msg = corpo[:200]
        raise RuntimeError(msg) from None


def descobrir_conta():
    # 1) Instagram Login
    base = "https://graph.instagram.com"
    try:
        me = get(base, "me", fields="user_id,username,followers_count,media_count")
        return base, me.get("user_id") or me["id"], me
    except RuntimeError:
        pass
    # 2) Facebook Login -> página -> conta do Instagram
    base = "https://graph.facebook.com"
    paginas = get(base, "me/accounts", fields="instagram_business_account,name")
    for p in paginas.get("data", []):
        ig = p.get("instagram_business_account")
        if ig:
            info = get(base, ig["id"], fields="username,followers_count,media_count")
            return base, ig["id"], info
    sys.exit("Não achei conta profissional do Instagram ligada a esse token.")


def insights_post(base, media_id, e_reels):
    metricas = METRICAS_POST + (METRICAS_REELS if e_reels else [])
    resultado = {}
    # tenta tudo junto; se a API recusar alguma métrica, tenta uma por uma
    try:
        dados = get(base, f"{media_id}/insights", metric=",".join(metricas))["data"]
        for m in dados:
            resultado[m["name"]] = m["values"][0]["value"]
        return resultado
    except RuntimeError:
        pass
    for m in metricas:
        try:
            d = get(base, f"{media_id}/insights", metric=m)["data"]
            resultado[m] = d[0]["values"][0]["value"]
        except RuntimeError:
            resultado[m] = ""
    return resultado


def main():
    if not TOKEN:
        sys.exit("Defina o token antes: export IG_TOKEN=\"...\"")
    os.makedirs("dados", exist_ok=True)

    base, ig_id, info = descobrir_conta()
    print(f"Conta: @{info.get('username')} | seguidores: {info.get('followers_count')}")

    conta = {"perfil": info}
    for nome, params in {
        "alcance_28d": dict(metric="reach", period="day", metric_type="total_value",
                            breakdown="follow_type"),
        "seguiu_deixou_28d": dict(metric="follows_and_unfollows", period="day",
                                  metric_type="total_value", breakdown="follow_type"),
        "publico_paises": dict(metric="follower_demographics", period="lifetime",
                               metric_type="total_value", breakdown="country"),
        "publico_cidades": dict(metric="follower_demographics", period="lifetime",
                                metric_type="total_value", breakdown="city"),
        "publico_idade_genero": dict(metric="follower_demographics", period="lifetime",
                                     metric_type="total_value", breakdown="age,gender"),
    }.items():
        try:
            conta[nome] = get(base, f"{ig_id}/insights", **params).get("data")
        except RuntimeError as e:
            conta[nome] = f"indisponível: {e}"
    with open("dados/conta.json", "w", encoding="utf-8") as f:
        json.dump(conta, f, ensure_ascii=False, indent=2)

    campos = "id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count"
    posts, pagina = [], get(base, f"{ig_id}/media", fields=campos, limit=50)
    while pagina and len(posts) < LIMITE:
        posts.extend(pagina.get("data", []))
        prox = pagina.get("paging", {}).get("next")
        if not prox:
            break
        with urllib.request.urlopen(prox, timeout=30) as r:
            pagina = json.load(r)
    posts = posts[:LIMITE]

    linhas = []
    for i, p in enumerate(posts, 1):
        e_reels = p.get("media_product_type") == "REELS"
        ins = insights_post(base, p["id"], e_reels)
        legenda = (p.get("caption") or "").replace("\n", " ")
        linhas.append({
            "data": p.get("timestamp", "")[:10],
            "formato": p.get("media_product_type") or p.get("media_type"),
            "legenda_inicio": legenda[:120],
            "link": p.get("permalink"),
            **ins,
        })
        print(f"  {i}/{len(posts)} {linhas[-1]['data']} {linhas[-1]['formato']}")

    colunas = ["data", "formato", "legenda_inicio", "link"] + METRICAS_POST + METRICAS_REELS
    with open("dados/posts.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=colunas, extrasaction="ignore")
        w.writeheader()
        w.writerows(linhas)
    print("Pronto: dados/conta.json e dados/posts.csv")


if __name__ == "__main__":
    main()
