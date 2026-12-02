# Manifesto de imagens

Todos os arquivos SVG abaixo foram desenhados programaticamente para este projeto. São ilustrações conceituais originais, sem fotos de terceiros, sem representação de resultado clínico e sem uso de retratos reais. O usuário pode utilizar, modificar e distribuir essas ilustrações no seu portfólio. As fontes de sistema são utilizadas por CSS; nenhum arquivo de fonte é redistribuído.

| Arquivo em public/ | Finalidade | Origem |
| --- | --- | --- |
| images/hero.svg | Ambiente conceitual principal | Original, scripts/make-art.py |
| images/limpeza.svg | Limpeza de pele | Original, scripts/make-art.py |
| images/hidratacao.svg | Hidratação | Original, scripts/make-art.py |
| images/facial.svg | Massagem facial | Original, scripts/make-art.py |
| images/massagem.svg | Massagem relaxante | Original, scripts/make-art.py |
| images/pes.svg | Pés e mãos | Original, scripts/make-art.py |
| images/ritual.svg | Ritual Pausa | Original, scripts/make-art.py |
| images/espaco-1.svg a espaco-5.svg | Galeria ilustrativa | Original, scripts/make-art.py |
| images/helena.svg e marina.svg | Personagens fictícias | Original, scripts/make-art.py |
| favicon.svg | Monograma L | Original |
| social-preview.png | Compartilhamento, 1200 × 630 | Composição tipográfica original |

As ilustrações têm dimensões 960 × 720 e são vetoriais, dispensando variantes raster de resolução. Substituir por imagens fotográficas locais, otimizadas e com origem/permissão documentada na revisão visual final, caso se deseje seguir estritamente a direção de fotografia do planejamento.

## Imagens geradas por inteligência artificial

As imagens a seguir foram geradas com a ferramenta de imagem do ChatGPT para esta demonstração, em dezembro de 2026. São cenas fictícias, não fotografias documentais de um estúdio, clientes, profissionais, produtos ou resultados reais.

| Arquivo em `public/images/editorial/` | Finalidade |
| --- | --- |
| `hero.webp` e `hero-mobile.webp` | Sala conceitual, abertura do site |
| `espaco-1.webp` | Recorte da mesma sala, apresentação e galeria |
| `espaco-2.webp` | Detalhe de toalhas e cosméticos fictícios |
| `hidratacao.webp` | Aplicação ilustrativa de máscara facial em close |
| `facial.webp` | Massagem facial manual ilustrativa |
| `massagem.webp` | Massagem corporal ilustrativa |
| `ritual.webp` | Toalhas, cerâmica, óleo e vegetação; representação conceitual do ritual |

A revisão V3 substitui hidratação, massagem facial e ritual com recortes individuais de imagens geradas por IA. As demais imagens geradas anteriormente são preservadas. A origem e o SHA-256 de cada arquivo estão registrados em `app/data/photo-sources.mjs`. O aviso de IA aparece na home, nos cuidados correspondentes, na galeria, no rodapé e na privacidade.

## Outras referências fotográficas

Os cinco arquivos editoriais restantes conservam a origem registrada anteriormente em `app/data/photo-sources.mjs` (Unsplash). Esses arquivos não foram substituídos nem revalidados nesta atualização. Não representam o estabelecimento fictício. Para adaptação comercial real, utilize imagens próprias ou autorizadas e revise direitos de personalidade e de propriedade. A equipe continua representada por iniciais.

O importador `node scripts/import-photos.mjs` preserva e verifica os arquivos de IA, sem baixá-los de terceiros. A importação de referências anteriores só ocorre caso estejam ausentes. A atualização atual não exige download externo, desde que os cinco arquivos anteriores estejam presentes. Os SVGs permanecem como fallback local.
