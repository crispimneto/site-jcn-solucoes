# site-jcn-solucoes

Site da **JCN Soluções** — Tecnologia para gestão.
Endereço: https://jcnsolucoes.com.br

- Identidade visual: veja [BRAND.md](BRAND.md)
- Logos: `assets/logo/`
- Fonte do logo: `assets/fonts/Anklepants.otf` (domínio público, CC0)

## Hospedagem

Cloudflare **Workers com Static Assets**, conectado a este repositório (Workers Builds):
cada push na `main` publica o site. Não há etapa de build nem código de Worker.

| Arquivo          | Para quê                                                        |
|------------------|-----------------------------------------------------------------|
| `wrangler.jsonc` | Configuração do Worker (nome, pasta publicada, 404, domínio)     |
| `.assetsignore`  | O que fica fora do site (BRAND.md, README.md, wrangler.jsonc...) |
| `_headers`       | Cabeçalhos de segurança e cache                                  |
| `404.html`       | Página de endereço não encontrado                                |

Na Cloudflare (Workers e Pages → Criar → Importar repositório): comando de build **vazio**,
comando de deploy `npx wrangler deploy`, pasta raiz `/`.

Domínio: quando `jcnsolucoes.com.br` estiver ativo na conta da Cloudflare, descomentar
`routes` no `wrangler.jsonc` e trocar `workers_dev` para `false`.

Não há arquivo `CNAME` (era do GitHub Pages; aqui não se usa).
