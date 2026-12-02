# LUME — Planejamento completo do projeto
Versão 1.0 · Especificação para implementação e revisão

## 1. Definição do projeto

LUME — Estética & Bem-estar será uma demonstração comercial de um estúdio fictício de cuidados faciais, corporais e rituais de bem-estar. O projeto pertence ao portfólio de Bruno Minitti e deve mostrar direção visual, organização de conteúdo, acessibilidade e uma experiência funcional de solicitação de agendamento.

A entrega será um site com páginas próprias, catálogo explorável e agendamento demonstrativo. A identidade será acolhedora e editorial, com marfim, vinho e fotografia de cuidado e ambiente. A ação principal será escolher um cuidado e preparar uma solicitação.

LUME é o nome de trabalho. Disponibilidade de marca, domínio e nome de usuário não foi verificada. Nenhum domínio será comprado durante esta fase. Localidade conceitual: Jundiaí, SP; endereço e estabelecimento reais não serão inventados.

## 2. Objetivos e públicos

| Público | Necessidade | O que o projeto deve demonstrar |
|---|---|---|
| Pessoa interessada no estúdio fictício | Entender os cuidados, valores, duração e forma de atendimento | Navegação clara, conteúdo útil e solicitação simples |
| Potencial cliente de Bruno | Visualizar como um site pode apresentar seu negócio | Qualidade visual, personalização e caminhos de contato |
| Recrutador | Entender decisões e capacidade de implementação | Código tipado, componentes, regras testadas e documentação |
| Bruno durante a manutenção | Atualizar o conteúdo sem procurar valores espalhados | Dados centralizados, estrutura simples e instruções verificadas |

Não há meta inventada de conversão, receita, crescimento ou posição no Google. O sucesso inicial será medido pela qualidade da experiência, conclusão dos fluxos e evidências de validação.

## 3. Escopo fechado da primeira versão

Incluído: identidade visual, home, catálogo, seis páginas de cuidados, página do espaço e equipe, contato e dúvidas, privacidade, solicitação em quatro etapas, resumo, cópia com alternativa manual, galeria, filtros, páginas pré-renderizadas, SEO técnico, testes e publicação quando autorizada.

A demonstração funcionará sem conta, banco de dados, cobrança, confirmação real de reserva ou painel administrativo. Horários serão sugestões geradas por regras demonstrativas. O visitante verá essa condição antes de informar seu nome.

Uma solicitação corresponde a um cuidado e à sua variação, quando houver. O ritual combinado já será um serviço próprio; não haverá carrinho para somar procedimentos.

Integrações para uma empresa real ficam para outra versão: agenda compartilhada, confirmação e cancelamento, pagamentos, notificações, gestão interna e conteúdo validado pela responsável pelo negócio. A prevenção de conflito real entre reservas exige servidor e não será atribuída ao protótipo.

## 4. Posicionamento e voz

Nome: LUME.
Descritor: Estética & Bem-estar.
Assinatura: Seu tempo de cuidado.
Ideia central: dar espaço à pausa, à escolha e ao cuidado pessoal.
Personalidade: acolhedora, clara, delicada e segura.
Tom: frases curtas, linguagem próxima, sem exageros e sem promessas de resultado.

Texto principal da home:
“Um tempo seu.
Um cuidado que fica.”

Texto de apoio:
“Cuidados faciais, corporais e rituais de bem-estar em um espaço pensado para desacelerar.”

CTA principal: “Agendar meu momento”.
CTA secundário: “Explorar cuidados”.
CTA para quem está indeciso: “Ainda não sei qual escolher”.
CTA de autoria, no rodapé: “Quero um site assim”, levando ao portfólio de Bruno e identificado como contato com o desenvolvedor.

Não usar contadores de clientes, prêmios, qualificações, avaliações, depoimentos, urgência ou popularidade sem base real. O catálogo não fará diagnóstico nem recomendará um cuidado a partir de sintomas ou informações de saúde.

## 5. Sistema visual

| Uso | Token | Cor |
|---|---|---|
| Fundo principal | background | #F8F5F0 |
| Superfícies de leitura | surface | #FFFFFF |
| Texto principal | text | #2F2629 |
| Texto secundário | muted | #6C6165 |
| Cor principal e botões | primary | #6D3346 |
| Fundo de destaque suave | rose | #E8D7D9 |
| Detalhe decorativo | bronze | #9B7858 |
| Divisórias | border | #DED3D2 |

Contrastes calculados para os pares propostos: texto principal sobre marfim 13,50:1; texto secundário sobre marfim 5,46:1; vinho sobre marfim 8,73:1; branco sobre vinho 9,49:1; vinho sobre rosa 6,85:1. Bronze sobre marfim resulta em 3,70:1, portanto ficará reservado a decoração, sem texto pequeno essencial.

Tipografia: Cormorant Garamond para títulos editoriais; DM Sans para corpo, navegação, preços e formulário. Fontes em arquivos WOFF2 locais, com licenças incluídas e poucos pesos. Títulos 500/600; corpo 400/500/600. Carregamento com font-display: swap.

Tamanhos de referência: H1 80–88 px no desktop e 44–48 px no celular; H2 44–56 e 32–36 px; H3 22–26 px; corpo 16 px com entrelinha de 1,65; texto de apoio 14 px. Legendas decorativas podem ter 12 px, mantendo contraste. Controles e informações essenciais não dependerão de texto minúsculo.

Espaçamentos: escala de 4, 8, 12, 16, 24, 32, 48, 64, 80 e 112 px.
Container: máximo de 1200 px.
Gutters: 20 px no celular, 32 no tablet e espaço proporcional no desktop.
Grid: 12 colunas no desktop, composição em 2–3 colunas para conteúdo e 1 coluna no celular.
Botões: raio de 8 px; cards: 16–20 px; chips arredondados apenas para filtros e escolhas.
Imagem editorial: retângulo com um canto superior mais arredondado, preservando o restante da geometria.
Sombras: discretas, usadas para elevação funcional e menus, sem substituir hierarquia e contraste.

## 6. Fotografia e direção de arte

A fotografia mostrará textura, luz natural suave, toalhas, mãos, ambiente organizado e momentos de cuidado. Manter temperatura de cor e tratamento visual consistentes. Priorizar diversidade de pessoas e composição respeitosa.

Inventário previsto:
- Uma fotografia principal para a home.
- Seis fotografias de cuidados, reaproveitadas com recortes adequados no catálogo e nas páginas individuais.
- Cinco fotografias para a galeria do espaço.
- Dois retratos para personagens da equipe.
- Uma imagem social de 1200 × 630 px.
- Wordmark LUME, monograma L e favicons em SVG; ícone Apple quando necessário.

Cada arquivo terá origem, permissão de uso e finalidade registradas em um manifesto de imagens. Usar material próprio, banco com permissão verificada ou imagens conceituais geradas durante a criação, se esse caminho for escolhido. Nenhuma imagem será apresentada como prova clínica ou resultado real.

Retratos e equipe serão identificados como demonstrativos. A V1 não terá comparação de antes e depois. Imagens ficarão no projeto, com versões responsivas e dimensões explícitas. Não depender de URLs aleatórias que mudem o conteúdo.

## 7. Mapa de páginas e URLs

| URL | Conteúdo | Indexação prevista |
|---|---|---|
| / | Apresentação e acesso aos cuidados | Sim |
| /cuidados/ | Catálogo, busca e categorias | Sim, canonical para a URL base |
| /cuidados/limpeza-de-pele-essencial/ | Serviço facial | Sim |
| /cuidados/hidratacao-facial/ | Serviço facial | Sim |
| /cuidados/massagem-facial/ | Serviço facial | Sim |
| /cuidados/massagem-relaxante/ | Serviço corporal com variações | Sim |
| /cuidados/cuidado-pes-e-maos/ | Serviço corporal | Sim |
| /cuidados/ritual-pausa/ | Ritual combinado | Sim |
| /espaco/ | Galeria, equipe e proposta do espaço | Sim |
| /contato/ | Rotina, localização ilustrativa e dúvidas | Sim |
| /agendar/ | Solicitação em quatro etapas | Não |
| /privacidade/ | Explicação dos dados e recursos externos | Não |
| /404.html | Recuperação de navegação | Não |

O sitemap conterá as dez páginas de conteúdo indexáveis. Links profundos devem abrir e atualizar corretamente. Uma URL inexistente precisa retornar status HTTP 404; não devolver a home com status 200.

Parâmetros permitidos no agendamento: IDs de cuidado, variação, profissional e etapa. Nome e outros dados pessoais não entrarão na URL. IDs desconhecidos serão descartados com mensagem útil e seleção segura.

## 8. Cabeçalho e rodapé

Cabeçalho desktop: wordmark à esquerda; Cuidados, O espaço e Contato ao centro; Agendar à direita. Página atual indicada visualmente e por aria-current.

Cabeçalho mobile: logo, botão Agendar e menu de 44 px. Será fixo no topo, com fundo sólido e altura de aproximadamente 64–72 px. Não haverá dois botões flutuantes cobrindo o conteúdo.

Menu mobile: links amplos; abrir e fechar pelo botão, fechar por Escape, clique fora e saída de foco do cabeçalho. Escape devolve o foco ao botão. O menu não será tratado como modal se o restante da página continuar acessível.

Link “Ir para o conteúdo” disponível por teclado. Âncoras e foco considerarão a altura do cabeçalho fixo.

Rodapé: navegação de apoio, privacidade, aviso de demonstração, autoria e link ao portfólio. O contato com Bruno terá identificação própria, sem parecer o telefone do estúdio fictício.

## 9. Home — ordem e função de cada seção

1. Hero editorial: proposta, dois CTAs e fotografia. No desktop, texto em aproximadamente cinco colunas e imagem em sete. No celular, texto, ações e fotografia em proporção próxima de 4:3.
2. Cuidados em destaque: três escolhas editoriais, com categoria, nome, descrição curta, duração, preço demonstrativo e links para detalhes e agendamento. Seleção inicial: hidratação facial, massagem relaxante e Ritual Pausa.
3. Proposta de experiência: três pontos concretos do conceito — escuta, tempo para o atendimento e ambiente acolhedor. Textos ilustrativos, sem estatísticas.
4. Conheça o espaço: composição de duas fotos, texto breve e link para a galeria e equipe.
5. Como funciona: escolher o cuidado, selecionar a preferência de horário e revisar a solicitação. Explicar a confirmação manual em um negócio real.
6. Dúvidas essenciais: três perguntas sobre escolha, valores e confirmação. Acesso às demais na página de contato.
7. Encerramento: convite ao agendamento e alternativa para a conversa inicial.
8. Rodapé.

A home apresentará o essencial sem repetir integralmente as outras páginas. Seções terão ritmo variado: fundo marfim, imagens e um bloco rosa suave; evitar a repetição da mesma grade em toda a página.

## 10. Catálogo e comportamento dos filtros

Categorias: Todos, Face, Corpo e Rituais.
Busca: campo com rótulo “Buscar um cuidado”.
Busca considera nome e descrição curta, normaliza maiúsculas, acentos e espaços.
Categoria e busca serão combinadas; contador de resultados atualizado de forma acessível.
Parâmetros de busca e categoria serão mantidos na URL, permitindo atualizar e compartilhar a seleção.
Digitação não criará uma entrada no histórico por caractere.
Resultado vazio: texto claro, botão “Limpar filtros” e acesso à conversa inicial.
Parâmetro inválido: voltar ao catálogo padrão.
Navegador Voltar: recuperar filtros e posição de rolagem.
Não adicionar filtro de preço e duração na V1, porque o catálogo inicial tem apenas seis cuidados.

Card: imagem, categoria, nome, uma frase, duração e preço. “Conhecer cuidado” leva à página; “Agendar” leva ao fluxo com o cuidado selecionado. As áreas clicáveis terão rótulos próprios; não haverá botão dentro de outro botão ou link.

Serviço com variações exibirá “A partir de R$ 180” e “60 ou 90 min”; a escolha exata será obrigatória antes do resumo final.

## 11. Catálogo demonstrativo definido

Todos os valores abaixo são fixtures do projeto e não representam pesquisa de mercado ou proposta comercial.

| ID | Categoria | Cuidado | Duração | Valor |
|---|---|---|---|---|
| limpeza-essencial | Face | Limpeza de pele essencial | 75 min | R$ 180 |
| hidratacao-facial | Face | Hidratação facial | 45 min | R$ 140 |
| massagem-facial | Face | Massagem facial | 30 min | R$ 110 |
| massagem-relaxante | Corpo | Massagem relaxante — Essencial | 60 min | R$ 180 |
| massagem-relaxante | Corpo | Massagem relaxante — Estendida | 90 min | R$ 240 |
| pes-maos | Corpo | Cuidado de pés e mãos | 30 min | R$ 90 |
| ritual-pausa | Rituais | Ritual Pausa — rosto e corpo | 90 min | R$ 290 |

Há seis cuidados; as duas linhas de massagem relaxante são variações do mesmo cuidado.

Opção de orientação fora do catálogo: “Conversa inicial”, com 30 minutos e valor “A combinar”. Será uma opção explícita no agendamento para quem ainda não escolheu um cuidado. Não será apresentada como diagnóstico ou avaliação automática.

Preços serão armazenados em centavos inteiros, com formatação pt-BR por Intl.NumberFormat. Valores, duração e nomes terão uma única fonte usada em cards, páginas e resumo.

## 12. Página individual de cuidado

Ordem:
- Breadcrumb: Início / Cuidados / Nome.
- Categoria, título e descrição curta.
- Foto editorial com recorte adequado.
- Quadro com duração, valor e variações, quando existirem.
- CTA “Agendar este cuidado”.
- “Como é a experiência”: descrição neutra do atendimento conceitual.
- “O que compõe este cuidado”: itens claros, sem promessa terapêutica.
- Equipe apta conforme a matriz demonstrativa.
- Três dúvidas específicas.
- Dois cuidados relacionados por curadoria explícita.
- CTA final.

Conteúdo previsto: aproximadamente 200–350 palavras úteis por cuidado, ajustadas ao assunto. Não preencher páginas com texto repetido para aumentar volume. Relações entre cuidados são editoriais; não representam indicação clínica.

A seleção de variação na página segue para o agendamento. No celular, o valor e o CTA aparecem perto do título; uma ação sticky só será usada se não encobrir conteúdo, campos ou o teclado.

## 13. O espaço, equipe e galeria

Página /espaco/: apresentação curta, galeria com cinco imagens, proposta de experiência, equipe demonstrativa e acesso aos cuidados.

Galeria: mosaico no desktop e grade simples no celular. Abrir imagem em dialog acessível; fechar por botão, Escape ou clique no fundo; anterior/próxima por botões e teclado; legenda e posição “2 de 5”. Restaurar o foco ao fechar. Sem autoplay e sem vídeo no carregamento inicial.

Personagens:
- Helena Rocha: cuidados faciais e Ritual Pausa.
- Marina Alves: cuidados corporais e Ritual Pausa.

Não atribuir formação, registro profissional, certificação ou anos de experiência inexistentes. Apresentar como equipe fictícia da demonstração.

Botão “Escolher Helena” ou “Escolher Marina” abre o agendamento com profissional selecionado e apenas os cuidados compatíveis. Se o visitante trocar para um cuidado incompatível, a seleção do profissional é removida com explicação e possibilidade de escolher outro.

## 14. Contato, localização e perguntas

Rotina conceitual: segunda a sexta, 9h–19h; sábado, 9h–14h; domingo, fechado. Escrever que os horários são ilustrativos.

Localização: referência regional de Jundiaí, identificada como ilustrativa. Não inventar rua, número, telefone ou cadastro no Google de uma empresa inexistente.

Mapa: carregado apenas após “Explorar região”, com biblioteca em chunk separado. Não capturar a rolagem do celular. Permitir ativar e encerrar a interação; oferecer link externo para o Google Maps. Se houver erro ou demora excessiva, mostrar uma alternativa legível em vez de um carregamento indefinido.

Perguntas previstas: como escolher um cuidado; se é possível escolher profissional; onde ver duração e preço; como solicitar horário; se a solicitação confirma reserva; o que acontece na demonstração; como alterar uma preferência antes de concluir.

Conteúdo de confirmação: a demonstração prepara uma mensagem, sem envio ou reserva. Na versão de uma empresa real, a confirmação seria feita pelo atendimento responsável.

## 15. Agendamento — estrutura em quatro etapas

Usar página própria /agendar/, com formulário no conteúdo principal. Desktop: formulário à esquerda e resumo à direita. Mobile: uma coluna, progresso no topo e ações abaixo do conteúdo.

Cabeçalho simplificado com logo e “Voltar ao site”. O botão Agendar não será repetido dentro do próprio fluxo.

Etapa 1 — Seu cuidado:
Escolher cuidado, variação e profissional ou “Sem preferência”. Entrada por uma página de cuidado ou equipe já preenche os IDs válidos. Entrada genérica não escolhe um serviço arbitrariamente. A opção “Ainda não sei” seleciona a conversa inicial. Mostrar valor e duração antes de continuar.

Etapa 2 — Seu momento:
Escolher uma data entre os próximos 14 dias e um horário sugerido. Mostrar dias fechados ou sem sugestões com texto explícito. Agrupar horários em manhã e tarde. Exibir o fuso “Horário de Brasília” como contexto. É necessário escolher um horário; não selecionar um horário automaticamente.

Etapa 3 — Como chamar você:
Pedir somente o nome, obrigatório, até 80 caracteres. Não solicitar telefone, e-mail, documento, histórico de saúde ou foto na demonstração. Nome não vai para URL nem armazenamento persistente.

Etapa 4 — Revisar:
Nome, cuidado, variação, profissional, dia, horário, duração e valor. Links “Editar” levam à etapa correspondente, mantendo o restante que ainda for válido. A ação final da demonstração é “Copiar solicitação”. Mostrar também “Ver mensagem completa”.

Progresso textual “Etapa 2 de 4”, etapa atual acessível e navegação para etapas anteriores. Voltar não apaga escolhas válidas. Avançar valida a etapa atual; URLs não permitem saltar validações obrigatórias.

## 16. Regras exatas de data e horário

- Fuso de negócio: America/Sao_Paulo, independente do fuso do visitante.
- Datas do domínio no formato YYYY-MM-DD; horários HH:mm.
- Formatação humana em português do Brasil.
- Janela: hoje e os próximos 13 dias corridos.
- Grade de inícios: a cada 30 minutos.
- Antecedência mínima: 60 minutos; exatamente 60 é permitido.
- Intervalo interno entre atendimentos: 15 minutos, considerado na geração das sugestões.
- O cuidado mais o intervalo deve terminar dentro do expediente do profissional e fora do almoço.
- Estúdio: seg–sex 9h–19h; sábado 9h–14h; domingo fechado.
- Helena: seg–sex 9h–18h, intervalo 12h–13h; sábado 9h–14h.
- Marina: ter–sex 10h–19h, intervalo 13h–14h; sábado 9h–14h; segunda sem atendimento.
- Datas de exceção poderão ser definidas em closedDates; não presumir feriados nem funcionamento real.
- “Sem preferência” usa a união das sugestões dos profissionais compatíveis. Não promete um profissional ou vaga real.
- Trocar cuidado, variação ou profissional revalida e limpa data/horário incompatíveis.
- Trocar data limpa o horário.
- Trocar período limpa um horário que não pertença ao novo período.
- Revalidar ao avançar, revisar e copiar/abrir uma solicitação.
- Ao voltar de uma aba em segundo plano, atualizar as sugestões; enquanto a etapa de horários estiver ativa, conferir a passagem do tempo a cada minuto.
- Se a escolha expirar, explicar o motivo, voltar à etapa de horário e preservar o nome e demais escolhas possíveis.
- Mensagem constante perto dos horários: “Sugestões de preferência. Não representam disponibilidade confirmada.”

Exemplo: cuidado de 60 minutos com intervalo de 15 não pode começar às 17h se o expediente termina às 18h. Um cuidado de 45 minutos com intervalo de 15 pode começar às 17h nesse mesmo expediente, desde que o intervalo de almoço e a antecedência sejam respeitados.

## 17. Estado, retomada e recuperação

O estado do fluxo será centralizado em um reducer e separado das regras de negócio. Mudar de etapa não remonta nem apaga o formulário inadvertidamente.

Nome fica somente na memória da aba. Caso se opte por retomada após atualização, sessionStorage guardará apenas IDs de cuidado, variação, profissional e preferência de data/horário, com expiração de 30 minutos. O nome nunca será incluído. Dados recuperados precisam ser revalidados; a etapa de contato volta a pedir o nome.

Falha ou bloqueio de armazenamento não impede o fluxo. Link compartilhado contém somente IDs permitidos. Parâmetro inexistente não produz tela em branco.

Botão “Começar outra solicitação” limpa os dados mediante uma confirmação visual própria quando já existir um preenchimento relevante. Usar componentes da interface, sem alert, prompt ou confirm nativos.

## 18. Resumo, cópia e futuro WhatsApp

Modelo da mensagem:
“Olá! Gostaria de solicitar um horário na LUME.
Nome: [nome]
Cuidado: [cuidado e variação]
Profissional: [nome ou sem preferência]
Data desejada: [DD/MM/AAAA]
Horário desejado: [HH:mm, horário de Brasília]
Duração estimada: [minutos]
Valor demonstrativo: [valor ou a combinar]
Podem confirmar as condições e a disponibilidade?”

Na demonstração, o texto não terá destinatário real. Copiar exige ação do visitante e mostra “Mensagem copiada. Nada foi enviado nesta demonstração.”

Falha de clipboard: mostrar a mensagem em campo somente leitura e oferecer “Selecionar mensagem” para cópia manual. Não pedir para alterar configurações do navegador como único caminho de recuperação.

Modo real futuro: telefone validado em configuração, URL WhatsApp codificada e abertura apenas por clique. Antes da ação, revalidar a preferência. A demonstração não será ligada ao WhatsApp de Bruno como se ele fosse o estúdio.

Não mostrar “Agendamento confirmado”, emitir comprovante de reserva ou adicionar compromisso a calendário sem confirmação real.

## 19. Microtextos e estados da interface

| Situação | Resposta planejada |
|---|---|
| Nenhum cuidado escolhido | “Escolha um cuidado para continuar.” |
| Conversa inicial | “Podemos começar entendendo o que você procura.” |
| Nome ausente | “Como podemos chamar você?” |
| Dia fechado | “Fechado neste dia.” |
| Profissional sem sugestões | “Não há sugestões para essa escolha. Experimente outra data ou profissional.” |
| Horário expirado | “Esse horário não atende mais à antecedência mínima. Escolha outro para continuar.” |
| Busca vazia | “Não encontramos um cuidado com esses filtros.” |
| Cópia concluída | “Mensagem copiada. Nada foi enviado nesta demonstração.” |
| Cópia bloqueada | “Você pode selecionar a mensagem abaixo e copiar manualmente.” |
| Mapa indisponível | “Não foi possível carregar a região. Você pode abrir o Google Maps.” |
| Página inexistente | “Esse caminho não foi encontrado. Vamos voltar aos cuidados?” |

Botões terão estado normal, hover, foco e pressionado; estado de processamento quando houver operação assíncrona. Seleção não dependerá só de cor. Erros ficam junto ao campo e em resumo quando necessário. Loading será usado somente quando algo estiver efetivamente carregando.

## 20. Comportamento responsivo

Referências de revisão: 320, 360, 390, 430, 768, 1024 e 1440 px.
Breakpoints de composição: aproximadamente 640, 960 e 1280 px, ajustados ao conteúdo.

Celular: uma coluna; textos antes da imagem principal; botões largos; grades com toque confortável; cabeçalho compacto; preço e duração próximos da ação; nenhum texto essencial dentro de imagem.

Tablet: catálogo em duas colunas; formulário e resumo podem permanecer empilhados se o espaço for insuficiente; menu compacto até caber com conforto.

Desktop: catálogo em três colunas, hero assimétrico, galeria em mosaico e resumo do agendamento lateral. Resumo sticky sem bloquear o rodapé.

Datas: sete colunas no desktop e até quatro no celular; controles com dia, número e estado acessíveis. Horários: três ou quatro colunas conforme espaço.

Ações do formulário poderão ser sticky em telas altas. Em viewport curto ou teclado aberto, devem permanecer no fluxo, sem cobrir campos. Aplicar safe-area e espaço de rolagem adequado. Inputs com pelo menos 16 px no mobile para evitar zoom de foco.

## 21. Acessibilidade

Meta de projeto: implementar e revisar os comportamentos associados a WCAG 2.2 nível AA, sem declarar conformidade antes da auditoria.

Pontos de aceite:
- Cabeçalhos em ordem, um H1 por página e regiões semânticas.
- Contraste de texto validado por par de cores.
- Alvos de toque com meta interna mínima de 44 × 44 px.
- Navegação completa por teclado e foco sempre visível.
- Rótulos reais em campos; placeholder como apoio.
- Instruções de erro associadas com aria-describedby e aria-invalid.
- Progresso das etapas disponível em texto e para leitor de tela.
- Foco no título ao mudar de etapa; foco no campo ao corrigir erro; retorno ao controle de origem ao fechar dialog.
- Galeria com dialog nativo ou comportamento equivalente testado, bloqueio de interação no fundo e restauração de foco.
- Feedback de filtros e cópia com anúncios moderados, sem interromper a leitura.
- Imagens informativas com alt descritivo; imagens decorativas com alt vazio.
- Zoom de texto e página até 200%, inclusive textos longos e nomes compostos.
- Respeitar prefers-reduced-motion.
- Conteúdo principal legível antes da hidratação; agendamento informa que precisa de JavaScript para a experiência interativa.

A orientação W3C sobre formulários em etapas fundamenta a divisão lógica, o indicador de progresso e a preservação da navegação.

## 22. Movimento e acabamento

Hover de botões: 120–180 ms. Expansões e transições de conteúdo: 160–220 ms. Animação inicial opcional e curta, sem esconder o conteúdo principal até JavaScript executar.

Usar opacidade e pequenos deslocamentos quando houver benefício. Nada de rolagem sequestrada, parallax dependente do mouse ou carrossel automático. Conteúdo e funcionalidades serão utilizáveis com movimento reduzido.

No desktop, zoom discreto em imagem de card pode indicar interatividade. No celular, não depender de hover. Destaques visuais devem servir à orientação, não competir com o CTA.

## 23. Arquitetura técnica escolhida

React + TypeScript + Vite, com React Router em Framework Mode para gerar HTML de cada página pública durante o build. CSS próprio em arquivos separados, sem Tailwind e sem biblioteca visual pesada.

A configuração terá ssr: false e lista explícita de caminhos para pré-renderização, incluindo os seis slugs. Isso permite servir conteúdo estático sem servidor de renderização em produção. A documentação atual do React Router prevê essa combinação e saída em build/client.

Módulos de navegador — clipboard, armazenamento, galeria e mapa — serão iniciados no cliente, preservando a pré-renderização. Nenhum acesso incondicional a window no primeiro render.

Hospedagem planejada: Cloudflare Workers Static Assets. O diretório esperado é build/client; a configuração final deve corresponder ao output real. Gerar 404.html e configurar tratamento de HTML e erro estático. O nome de Worker provisório é lume-estetica; a URL real virá da publicação, sem presumir disponibilidade.

Dependências serão fixadas em lockfile e verificadas no início da implementação. Evitar adicionar biblioteca para tarefas simples. Fonte, imagens e textos principais ficarão locais.

## 24. Organização do código e dados

Organização prevista, em convenções de framework:
- app/root.tsx e app/routes.ts: shell, metadados e rotas.
- app/routes/: páginas e templates.
- app/components/layout/: header, footer, skip link e navegação.
- app/components/ui/: button, field, dialog, feedback e accordion.
- app/features/catalog/: filtros, busca e cards.
- app/features/booking/: reducer, etapas, resumo e recuperação.
- app/features/gallery/: mosaico e lightbox.
- app/data/: cuidados, profissionais, negócio, textos e relações.
- app/domain/: disponibilidade, validação, preços e mensagem.
- app/styles/: tokens, base, componentes e páginas.
- public/images/, public/fonts/ e arquivos de compartilhamento.
- scripts/: sitemap, validação de conteúdo, 404 e metadados.
- tests/: regras, componentes e jornadas.
- react-router.config.ts, vite.config.ts e wrangler.jsonc: configuração.

Entidades:
Care: id, slug, categoria, nome, resumo, conteúdo, imagens, variantes e relações.
Variant: id, nome, durationMinutes e priceCents ou null para valor a combinar.
Professional: id, nome, retrato, apresentação, careIds e agenda demonstrativa.
Business: nome, fuso, expediente, closedDates, localização ilustrativa e modo demo.
BookingDraft: careId, variantId, professionalId, date, time, name e etapa.
PreparedRequest: dados formatados, mensagem e eventual URL em modo real.

Derivar valores da fonte de dados, sem duplicar preço, duração, profissional ou domínio em componentes diferentes.

## 25. Desempenho e orçamento de recursos

Metas de referência, a validar:
- LCP até 2,5 s, INP até 200 ms e CLS até 0,1 nas condições adequadas de medição.
- Lighthouse mobile: desempenho de pelo menos 90; acessibilidade, boas práticas e SEO de pelo menos 95, buscando 100 quando viável.
- JavaScript inicial com alvo de até 120 KB gzip.
- CSS com alvo de até 30 KB gzip.
- Hero com alvo de até 180 KB no desktop e 90 KB no celular.
- Imagens abaixo da dobra lazy; imagem principal descoberta cedo e com dimensões reservadas.
- Mapa e galeria avançada carregados sob demanda.
- Fontes locais com subconjuntos e pesos necessários.

Scores Lighthouse são medições de laboratório. Não serão apresentados como resultados de usuários reais. INP e demais métricas de campo dependem de tráfego e dados observados; a ausência de dados será registrada.

Repetir medições representativas com o mesmo perfil e relatar condições. Se um orçamento for excedido, identificar o componente ou ativo responsável antes de adicionar otimizações genéricas.

## 26. SEO, compartilhamento e erros

HTML com conteúdo próprio por rota, títulos e descrições específicos, canonical absoluto e linguagem pt-BR. Usar a origem efetiva da publicação, centralizada em configuração.

Título de exemplo: “LUME — Estética & Bem-estar | Projeto demonstrativo”.
Detalhe: “[Cuidado] | LUME — Projeto demonstrativo”.

Sitemap somente com páginas canônicas indexáveis; robots consistente. Agendamento, privacidade e 404 com noindex. Filtros do catálogo canonical para /cuidados/.

Open Graph e Twitter Card com imagem própria 1200 × 630, texto legível e URL absoluta. Validar compartilhamento real depois da publicação.

Dados estruturados possíveis: WebSite, WebPage e BreadcrumbList, com autoria identificada. Não publicar LocalBusiness, notas, depoimentos ou endereço como se o estúdio fictício fosse um estabelecimento real.

Testar navegação direta, atualização de página, trailing slash consistente, arquivos inexistentes e status HTTP 404. Links externos terão rel adequado quando abrirem em nova aba.

## 27. Dados, privacidade e integrações

A página de privacidade descreverá o comportamento efetivamente implementado: dados de nome em memória, possíveis preferências temporárias sem nome, cópia local, fontes e imagens locais e recursos externos que só carregam quando acionados.

Não incluir formulário que aparente enviar e descarte silenciosamente a mensagem. Não criar cadastro ou consentimento de marketing sem finalidade. Necessidades adicionais serão revistas se forem adicionados serviços externos.

V1 sem analytics de terceiros. Não adicionar banner genérico desconectado das ferramentas utilizadas. Toda integração futura exigirá revisão da comunicação ao usuário.

Nenhum segredo ficará no frontend. Entradas serão tratadas como texto, com limites e validação. URLs de saída terão destinos definidos em configuração, sem aceitar destinos arbitrários por query string.

Antes de transformar o projeto em site de uma empresa real, substituir e validar conteúdo, profissionais, imagens, endereço, canais e processo de confirmação.

## 28. Plano de testes

Regras de disponibilidade:
dias fechados; exceções; intervalo de almoço; duração e buffer; exatamente 60 minutos de antecedência; 59 minutos; passagem de dia, mês e ano; fim de expediente; visitante em outro fuso; profissional incompatível; união de sugestões; horário expirado durante revisão.

Regras de dados e mensagem:
ID desconhecido; variação inválida; preço em centavos; valor a combinar; nome vazio, composto e longo; acentos e quebras de linha; codificação de mensagem; nenhum destinatário no modo demo; configuração de contato real inválida.

Componentes e jornadas:
filtro por categoria e busca com acentos; resultado vazio; URL e histórico; entrada por serviço; entrada por profissional; conversa inicial; voltar e editar; preservar dados válidos; invalidar escolhas dependentes; clipboard bloqueado; armazenamento bloqueado; reset de rascunho.

Navegação e acessibilidade:
menu por teclado; Escape; clique fora; foco; galeria; zoom; reduced-motion; textos longos; leitores de tela em verificações representativas.

Build e hospedagem:
typecheck, lint, testes unitários/componentes, build, rotas pré-renderizadas, sitemap, canonical, metadados, 404 e links. Depois do deploy: smoke test das jornadas, desktop e celular, mapa, imagens e compartilhamento.

Ferramentas previstas: TypeScript, ESLint, Vitest e React Testing Library; testes de jornadas em navegador compatíveis com a estrutura adotada. Não criar testes que apenas contem classes CSS ou repliquem a implementação.

## 29. Critérios de pronto

O projeto só estará pronto para publicação quando:
- Todas as páginas e os seis cuidados estiverem completos e coerentes.
- Nome, variação, preço e duração forem iguais em toda a jornada.
- Cada CTA tiver destino funcional.
- Filtros, galeria e agendamento tiverem estados de erro e recuperação.
- Nenhum estado da demo afirmar que enviou ou confirmou reserva.
- Regras de horário e limites estiverem cobertos por testes relevantes.
- Não houver rolagem horizontal nas larguras de revisão.
- Não houver erro de console relevante nas jornadas.
- Navegação por teclado, foco e zoom estiverem revisados.
- Fontes, imagens, licença/origem, alt e dimensões estiverem organizados.
- Lint, typecheck, testes, build e git diff --check passarem.
- URLs profundas, 404, canonical e sitemap estiverem verificados.
- A nova versão tiver conferência visual em navegador; se o ambiente impedir, essa pendência será explícita.
- Publicação tiver autorização e o endereço final for verificado depois dela.

## 30. Marcos de execução e entregas

| Marco | Trabalho | Evidência para encerrar |
|---|---|---|
| 1. Base e conteúdo | Repositório, tipos, dados, tokens, fontes, imagens e rotas | Build mínimo e inventário completo |
| 2. Experiência visual | Home, catálogo, detalhes, espaço, contato, header e footer | Páginas navegáveis e revisão desktop/mobile |
| 3. Interações | Busca, filtros, galeria e solicitação em quatro etapas | Jornadas completas e recuperação de erros |
| 4. Qualidade | Regras, testes, acessibilidade, SEO e orçamento de recursos | Checks passando e pendências resolvidas |
| 5. Publicação | Configuração Cloudflare, merge quando aplicável e deploy autorizado | URL funcionando, smoke test e rollback identificado |
| 6. Portfólio | Capturas reais da versão final e estudo de caso do projeto | Material para apresentar e integrar ao portfólio |

Os marcos são sequenciais; tarefas de conteúdo e componentes independentes podem ser organizadas durante a implementação. Não há prazo fechado nesta especificação. A duração será refinada depois da escolha das imagens e da primeira composição visual.

Entregas de código seguirão a preferência de Bruno: um ZIP por entrega com caminhos diretamente na raiz do projeto, arquivos completos e um bloco Git Bash com extração segura, validações, commit Conventional Commits em português e push da branch correta. Não incluir npm run dev nos blocos de aplicação.

Sugestão de repositório: lume-estetica. Branch main para a versão estável; trabalho em branches de funcionalidade. Não sobrescrever mudanças locais nem fazer merge destrutivo. Publicação é uma etapa própria, executada quando solicitada.

## 31. Materiais finais

Código e lockfile; assets e licenças; configuração de build e hospedagem; README de instalação, conteúdo, testes e deploy; catálogo e agenda centralizados; testes relevantes; URL publicada; capturas desktop/mobile tiradas da versão realmente entregue.

Estudo de caso para o portfólio: problema de apresentação de um negócio, público, decisões visuais, arquitetura, fluxo de solicitação, testes, resultados efetivamente medidos e limitações da demonstração. Evitar estatísticas comerciais que o projeto não produziu.

## 32. Pendências que não bloqueiam o planejamento

Nome de trabalho e domínio ainda não verificados para uso comercial real.
Fotografias e licenças serão escolhidas na execução.
Identidade gráfica será refinada no marco visual a partir dos tokens definidos.
Versões exatas das dependências serão fixadas ao iniciar o projeto.
URL e origem canônica serão confirmadas no retorno da hospedagem.
Qualquer informação de uma empresa real precisará vir da responsável pelo negócio.

As demais escolhas deste documento servem como padrão de implementação; não dependem de perguntas a cada componente.

## 33. Referências técnicas

Estas fontes fundamentam as escolhas técnicas, e não os preços, nomes ou informações fictícias do catálogo:

- React Router, pré-renderização: https://reactrouter.com/how-to/pre-rendering
- W3C WAI, formulários em etapas: https://www.w3.org/WAI/tutorials/forms/multi-page/
- W3C WAI, validação de formulários: https://www.w3.org/WAI/tutorials/forms/validation/
- web.dev, Core Web Vitals e distinção entre dados de laboratório e campo: https://web.dev/articles/vitals
- Cloudflare Workers, sites estáticos e 404: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/

Este documento descreve um projeto planejado. Não representa implementação concluída, publicação, disponibilidade de agenda ou resultados de um negócio real.
