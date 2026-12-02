# LUME — revisão editorial de UI e UX

Esta atualização mantém as rotas, preços, regras de agendamento, configurações de segurança e build da versão já validada. Não substitui package.json, lockfile, configuração do React Router, configuração Cloudflare ou script SEO.

- Home: hero com tipografia mais contida, atalhos reais para as categorias, serviços em destaque, apresentação do espaço, processo de solicitação e FAQ. Elimina selos e frases ornamentais em excesso.
- Catálogo: metadados dos serviços em posição consistente, filtro e contador, limpar filtros visível e ações específicas. Mantém busca e filtros na URL.
- Detalhes: hierarquia de preços, variantes e duração; links claros para agendar e escolher profissional.
- Espaço: galeria de referências, cartões da equipe com iniciais, sem fotos atribuídas falsamente a personagens.
- Contato: informações, rotina e mapa sob demanda, sem endereço inventado.
- Agendamento: etapas com títulos diretos, progresso mais legível, seleções com contraste e realce, horários indisponíveis visualmente distintos e resumo responsivo. As regras de negócio não foram alteradas.
- Sistema visual: paleta marfim/vinho/taupe, linhas finas, menos cantos arredondados, menos caixas, maior contraste funcional, navegação compacta e estados de foco preservados.
- Privacidade: descrição atualizada das imagens locais. Compartilhamento social: nova imagem tipográfica.

## Aplicação

O ZIP contém apenas os arquivos alterados e novos. Após extrair na raiz, executar `node scripts/import-photos.mjs` para obter as referências fotográficas documentadas e depois os checks do projeto. Se a importação falhar, aponte o erro antes de publicar; os SVGs existentes são fallback funcional. Não há alteração de dependências. As fontes de sistema foram mantidas. A validação visual do aplicativo React e o Lighthouse ainda dependem de um build completo com as dependências instaladas e as imagens importadas.
