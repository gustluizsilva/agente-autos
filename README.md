# Protótipo Agente Autos — Guia rápido

Protótipo HTML/CSS/JS estático do redesign proposto para `agente.autos`.
Sem dependências de build, abre direto no navegador.

## Como visualizar localmente

**Opção 1 — Duplo clique**
```
Abra prototipo/index.html no navegador
```

**Opção 2 — Servidor local (recomendado para testar fontes/imagens sem CORS)**
```bash
cd prototipo
python3 -m http.server 8080
# abra http://localhost:8080
```

## Como hospedar grátis para mostrar ao cliente

**Netlify Drop (mais rápido — 30 segundos)**
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `prototipo/` inteira
3. Ganhe uma URL pública (ex: `agente-autos-preview.netlify.app`)
4. Envie o link pelo WhatsApp para o cliente

**Vercel**
```bash
npx vercel prototipo/
```

**GitHub Pages**
Sobe a pasta num repo público e ativa Pages.

## Arquivos

- `index.html` — home redesenhada completa
- `agente-encontra.html` — landing page de serviço (prova de conceito SEO/conversão)
- `assets/css/styles.css` — design system completo (tokens, componentes)
- `assets/js/main.js` — menu mobile, form multi-step, filtros, scroll reveal

## Observações

- Todas as imagens são placeholders (Unsplash CDN) — substituir por fotos reais depois
- Números de WhatsApp são fictícios (11 99999-9999) — trocar pelo real do cliente
- Textos de depoimento são ilustrativos — coletar reais com o cliente
- Sem `Powered by WordPress`: footer profissional próprio
- Tipografia: Space Grotesk (títulos) + Inter (corpo)
- Paleta mantém `#2C4563` e `#DF6537` como ancora, expande com neutros modernos
