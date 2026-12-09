# Auditoria SEO — Mudanças RJ

## Resultado e limites

29 páginas indexáveis auditadas, mais a página 404. As 29 URLs públicas responderam 200. Build local aprovado. Elegibilidade para indexação não comprova indexação no Google. O Search Console não foi acessado.

Erros críticos funcionais: 2 encontrados e corrigidos (telefone provisório e formulário demonstrativo). O telefone comercial agora é (21) 97681-0442, e o formulário abre o WhatsApp com os dados do orçamento preenchidos para conferência. Vulnerabilidades nas dependências: 3 encontradas, 0 após atualização. Correções agrupadas em 12 categorias, descritas abaixo. Avisos operacionais: 3 — ausência opcional de www, blocos procedurais compartilhados e métricas reais ainda não disponíveis.

## Correções realizadas

1. Titles: 20 alterados; todos os 29 estão entre 50 e 55 caracteres.
2. Descriptions: 12 alteradas; todas as 29 estão entre 140 e 145 caracteres.
3. H1: 3 ajustados nos hubs/institucionais; exatamente um por página.
4. Open Graph/Twitter: imagem JPEG compartilhável, título, descrição e URL; artigos usam og:type article.
5. Semântica: removido main aninhado nos três artigos.
6. Página 404: noindex, navegação útil; servidor público confirmou status real 404.
7. URLs: trailing slash explícito no Astro e regras permanentes de normalização de index.html e domínio alternativo preparadas para Vercel.
8. Imagens: 17 originais preservados, 34 variantes AVIF de 480/800 px; srcset, sizes, decoding e dimensões reais. Nenhum asset de imagem órfão detectado.
9. Mobile: tabelas roláveis dentro do conteúdo para corrigir overflow em dois artigos a 360 px.
10. Acessibilidade: contraste de textos, botões e rodapé ajustado dentro da paleta; foco de teclado explícito.
11. Dependências: Astro 7.3.2 e sitemap atualizados; auditoria de dependências sem vulnerabilidades.
12. Hospedagem: headers de segurança e cache de imagens preparados em vercel.json. Regras precisam de deploy e verificação em produção.

## SEO técnico e navegação

Canonical HTTPS sem www, autorreferente, nas 29 páginas. Sem títulos ou descriptions duplicados. Nenhum link interno, fragmento ou recurso local quebrado. Nenhuma página órfã; profundidade máxima de dois cliques a partir da home. Sitemap XML contém exatamente as 29 URLs canônicas; robots.txt permite rastreamento e referencia o sitemap. JSON-LD é JSON válido, com WebSite, Service, FAQPage, BreadcrumbList e Article conforme o template. Não foram criadas avaliações, preços, endereços ou telefones.

A versão HTTP redireciona com 308 permanente para HTTPS (equivalente permanente, sem exigir alteração para 301). A URL Vercel e /index.html ainda respondiam 200 em produção: regras de normalização estão preparadas localmente. O domínio sem www é o principal confirmado pelo usuário; não configurar www é uma escolha válida. Se futuramente for desejado, o redirecionamento exige DNS e vínculo na Vercel. URLs com UTM usam canonical limpo. A paginação do blog não é renderizada com os três artigos atuais.

## Conteúdo, intenção e canibalização

Home: busca ampla por empresa de mudanças no RJ. /servicos/: catálogo comparativo. Residencial: casas e apartamentos; comercial: setores, documentos e retomada da empresa; interestadual: rota entre estados e prazos; fretes: itens avulsos e pequenos volumes; embalagem: materiais e proteção; montagem: desmontagem e remontagem. Artigos respondem dúvidas e apontam para serviços. Não há páginas individuais de bairros ou hubs regionais separados.

Pares a acompanhar: home × residencial; residencial × fretes; residencial × mudança exclusiva; embalagem comercial × artigo sobre embalar; mudança assistida × residencial. As intenções centrais estão diferenciadas; não há evidência suficiente para fusão, exclusão ou mudança de slug. Confirmação de canibalização real depende de consultas e impressões no Search Console.

Há parágrafos de orientação operacional compartilhados entre os 11 serviços especializados e entre os seis principais. Introduções específicas, situações, cuidados e FAQs diferem. Os blocos úteis foram preservados; o inventário exato das repetições está em extended.json. Isso é oportunidade editorial, não prova de penalidade nem de duplicação integral.

## Fontes, CSS, JavaScript e conteúdo oculto

Nenhum arquivo woff/woff2/ttf/otf nem chamada externa de fonte. A pilha usa fontes do sistema; Inter é apenas uma preferência se instalada, sem download. Não há pesos ou preloads de fonte para remover. Site estático, sem ilhas hidratadas, analytics, pixels, mapas ou chat pesado. JavaScript apenas para menu, animações de entrada e filtro do blog. Nenhum erro JavaScript nos testes.

CSS de .sidebar-toc sem marcação correspondente removido. Outros seletores foram preservados quando não houve prova de desuso. Os arquivos HTML antigos em docs/site-de-referencia são referências locais, fora de public e dist. Assets reais estão todos referenciados. Conteúdo oculto tem funções identificadas: menu mobile, filtros, animações, resumo adaptado entre desktop/mobile e link de pular conteúdo. Não foi encontrado H1 escondido nem texto oculto exclusivamente para SEO.

## Desempenho e testes

Lighthouse executado no build local em oito páginas representativas, mobile e desktop. Os resultados abaixo são de laboratório, não PageSpeed público nem dados reais do CrUX. Não há medição de INP real de visitantes; TBT foi medido como diagnóstico de laboratório. CLS e LCP constam abaixo.

29 páginas verificadas a 360, 390 e 1280 px: 87 combinações. Nenhum overflow final, imagem quebrada ou erro JavaScript detectado. Menu mobile abriu e atualizou aria-expanded. Os recursos locais e as variantes de imagem existem. Fontes externas inexistentes. LCP nos templates visuais está associado à imagem principal; no contato/áreas o conteúdo textual é candidato. Imagens principais não têm lazy, usam fetchpriority high; imagens secundárias mantêm lazy.

Avisos de cache e compressão do servidor local não representam os headers reais da Vercel. Não foram introduzidas otimizações que removam conteúdo. A primeira rodada ficou entre 99–100 de desempenho mobile e 100 desktop; medições abaixo podem oscilar. A rodada Lighthouse antecedeu o último refinamento de contraste; depois dele, axe-core não encontrou violações WCAG A/AA nos oito templates testados. Filtro do blog, link de pular conteúdo e menu mobile passaram.

## Contato e próximos acompanhamentos

O telefone comercial (21) 97681-0442 foi aplicado no cabeçalho, rodapé, páginas, artigos e botões flutuantes. O formulário foi conectado ao WhatsApp: ele monta a mensagem com nome, telefone, origem, destino, data e itens, então permite ao visitante conferir antes de enviar. Um teste automatizado confirmou o número e os dados na mensagem; nenhum pedido real foi enviado durante o teste.

Após a publicação, verificar redirects, headers e recursos no domínio final. Depois, reenviar/verificar sitemap no Search Console e acompanhar indexação e dados de campo. Nenhuma alegação de pontuação 100 em PageSpeed público é feita.