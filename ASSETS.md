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
| social-preview.png | Compartilhamento, 1200 × 630 | Composição original, arte hero.svg |

As ilustrações têm dimensões 960 × 720 e são vetoriais, dispensando variantes raster de resolução. Substituir por imagens fotográficas locais, otimizadas e com origem/permissão documentada na revisão visual final, caso se deseje seguir estritamente a direção de fotografia do planejamento.

## Revisão editorial — fotografias

O arquivo `app/data/photo-sources.mjs` registra a origem, autoria, identificador de imagem e finalidade de cada referência. As páginas individuais estavam disponíveis sob a licença padrão do Unsplash na consulta de dezembro de 2026 (https://unsplash.com/license). A licença permite uso comercial, mas direitos de personalidade, marcas e propriedades podem exigir autorizações adicionais. Não utilizar como representação do estúdio real, como endosso ou comprovação de atendimento. Antes de adaptar a um cliente real, substituir por fotos próprias/autorizadas. A equipe fictícia usa iniciais, não retratos de pessoas reais.

`node scripts/import-photos.mjs` importa as fotos para arquivos WebP locais. A importação não foi executada integralmente no ambiente de criação por indisponibilidade de rede para os arquivos binários. O manifesto de uso local é atualizado após cada execução; as imagens SVG originais ficam como fallback, e a importação interrompe a validação se houver algum download pendente. Não há chamadas ao Unsplash durante a navegação.
