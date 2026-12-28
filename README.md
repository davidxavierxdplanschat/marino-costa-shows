# Marino Costa Shows 🎶

Site oficial de **Marino Costa** — show sertanejo ao vivo em bares, festas e eventos.
**A música chega onde você está.**

Feito com carinho por **David Xavier** — [XD Plans](https://xdplans.com.br), como presente de família para o tio Marino.

## Tecnologia (critérios XD Plans)

- Next.js (App Router), front-end estático, sem backend e sem banco de dados
- Foco em SEO: metadata completa, Open Graph, sitemap, robots, `llms.txt`, dados estruturados, HTML semântico
- Quadrinhos didáticos cartunizados (David, Avix e Marino) ensinando cada seção
- Hospedagem gratuita na Vercel — custo adicional zero
- Créditos XD Plans e David Xavier no rodapé

## Rodar localmente

```bash
npm install
npm run dev
```

## Versão 1.0 — placeholders honestos

Repertório, cidades atendidas, agenda, vídeos, galeria e o canal oficial de contratação (WhatsApp/redes) entram quando o Marino confirmar os dados reais. Nada é inventado.

Segurança: front-end estático sem backend, sem formulários que gravem dados e sem segredos no código; headers de segurança (CSP, nosniff, Referrer-Policy, Permissions-Policy, anti-frame) configurados no `next.config.mjs`.

Imagens: os arquivos binários são restaurados no `prebuild` a partir de `assets-src/*.b64.txt` (envio inicial só de texto); o site serve as imagens reais em `/images/`.
