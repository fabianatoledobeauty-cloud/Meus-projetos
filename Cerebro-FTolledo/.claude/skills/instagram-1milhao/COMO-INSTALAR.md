# Como instalar e usar

## 1. Instalar a skill no seu computador
Copie a pasta inteira `instagram-1milhao` para:
- Mac/Linux: `~/.claude/skills/instagram-1milhao/`
- Windows: `C:\Users\SEU_USUARIO\.claude\skills\instagram-1milhao\`

Abra o Claude Code numa pasta de trabalho (ex.: `Documentos/instagram`) e digite:
```
/instagram-1milhao
```
ou só escreva: "analisa meu Instagram".

## 2. Conectar os dados (escolha um caminho)
- **Mais rápido:** mande prints dos Insights direto no chat.
- **Fácil:** Instagram > Central de Contas > Baixar suas informações > JSON. Coloque a pasta em `dados/export/`.
- **Mais completo (API oficial):** crie um app em developers.facebook.com, gere um token com as permissões `instagram_business_basic` e `instagram_business_manage_insights` (Instagram Login), e no terminal rode:
  ```
  export IG_TOKEN="seu_token"
  python3 ~/.claude/skills/instagram-1milhao/scripts/puxar_insights.py
  ```

**Nunca** passe sua senha do Instagram para nenhuma ferramenta ou IA.

## 3. Rotina
- Primeira vez: "faz a análise completa".
- Toda segunda: "revisão semanal".
- Quando precisar: "me dá 10 roteiros", "acha collabs internacionais", "reescreve minha bio em inglês".
