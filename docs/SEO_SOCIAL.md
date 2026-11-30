# SEO e compartilhamento social — Nova Vida

## Canônico

Produção pública atual: `https://www.anovavida.com.br`  
(Não usar `novavida.vercel.app` — outro projeto.)

Configuração central: `src/lib/site/canonical.ts`  
Override opcional: `NEXT_PUBLIC_SITE_URL` / `CANONICAL_SITE_URL`.

## Open Graph

- Imagem: `public/images/social/novavida-og.jpg` (1200×630)
- Helper: `createPageMetadata()` em `src/lib/seo/metadata.ts`
- Homepage: título institucional + descrição de compartilhamento + OG institucional
- Artigos/cursos: usam capa quando disponível; mantêm `noIndex` enquanto demo

## Favicon

- `public/brand/favicon.png` e `apple-touch-icon.png` (derivados da logomarca oficial)
- Declarados em `src/app/layout.tsx` via Metadata API

## Cache de prévia

WhatsApp/Facebook podem cachear a prévia antiga. Após deploy, pode ser necessário invalidar o cache do depurador da Meta ou alterar o nome do arquivo da imagem OG.

## Domínio próprio e WhatsApp

O domínio sem www redireciona para `https://www.anovavida.com.br`, que é o canônico. Usar esse domínio em `og:url`, `og:image`, `twitter:image`, sitemap e links de compartilhamento; não usar hosts Vercel protegidos. O `htmlLimitedBots: /.*/` mantém os metadados no head inicial mesmo para crawlers sem JavaScript. As imagens sociais continuam estáticas em `public/images/social/`. Não desativar a proteção dos Previews. Validar a URL pública e a imagem sem cookies, inclusive com user-agent WhatsApp e facebookexternalhit.
