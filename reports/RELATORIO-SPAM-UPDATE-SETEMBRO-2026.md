# Auditoria do site para o Spam Update de setembro de 2026

**Site auditado:** https://mudancasnorj.com.br/  
**Data da auditoria:** 25 de setembro de 2026  
**Escopo:** todas as 530 URLs do sitemap público, o código-fonte que gera o site, três páginas públicas representativas e as políticas oficiais de spam do Google.  
**Limite:** não houve acesso ao Google Search Console, Google Analytics, Perfil da Empresa no Google nem a uma ferramenta de backlinks. Portanto, este relatório avalia risco e conformidade observável, mas não confirma penalidade, perda de tráfego ou ação manual.

## Conclusão executiva

**Risco geral diante do Spam Update: alto (8,5/10).**

O site está tecnicamente rastreável: todas as 530 URLs do sitemap responderam 200, possuem canonical correto, estão liberadas para indexação e não apresentaram erro de disponibilidade. O problema central é editorial.

Das 530 páginas, 497 pertencem a três grandes conjuntos locais de mudança, mudança residencial e frete. Dentro deles, 489 URLs tentam atender variações de intenção por bairro. A maior parte troca o nome do bairro, preposições, title, description e pequenas frases, mantendo quase todo o restante do texto e o mesmo destino comercial: o WhatsApp.

Esse desenho se aproxima de duas categorias que o Google cita expressamente nas políticas de spam:

1. **Doorway abuse:** páginas muito parecidas criadas para consultas locais semelhantes e que conduzem o visitante ao mesmo destino.
2. **Scaled content abuse:** grande quantidade de páginas pouco originais, feitas principalmente para ampliar a cobertura de consultas, independentemente de o texto ter sido criado manualmente, por template ou por IA.

Não existe prova de penalidade neste momento. Existe, porém, exposição real e urgente ao update em andamento.

## Evidências medidas

### Inventário e indexabilidade

| Item | Resultado |
|---|---:|
| URLs no sitemap público | 530 |
| URLs verificadas em produção | 530 |
| Respostas HTTP 200 | 530 |
| URLs com erro | 0 |
| Canonicals divergentes | 0 |
| Páginas com `noindex` | 0 |
| Páginas muito pequenas ou vazias | 0 |
| Páginas sem dados estruturados | 0 |
| Profundidade interna máxima observada | 3 cliques |

### Escala das páginas locais

| Conjunto | Páginas | Média de palavras | Similaridade média entre páginas vizinhas* | Risco |
|---|---:|---:|---:|---|
| Frete por bairro/região | 171 | 1.275 | 84,3% | Crítico |
| Mudança por bairro | 155 | 1.426 | 77,2% | Crítico |
| Mudança residencial por bairro/região | 171 | 1.070 | 65,1% | Alto |
| Demais páginas | 33 | 804 | 10,9% | Baixo a moderado |

\* Similaridade Jaccard de sequências de cinco palavras no texto principal. O indicador não é uma métrica usada publicamente pelo Google; serve para demonstrar objetivamente quanto o conteúdo se repete.

Os três conjuntos locais somam **497 páginas, ou 93,8% de todo o site**. Descontados oito hubs regionais, existem **489 páginas locais dirigidas a bairros**.

### Repetição observada

- Parágrafos inteiros aparecem de 166 a 170 vezes.
- As páginas de frete reutilizam praticamente o mesmo texto, imagens, FAQ, estrutura, serviços e chamada comercial, mudando principalmente o bairro.
- As páginas residenciais usam somente quatro contextos regionais, cinco frases de acesso, cinco frases de planejamento e três conjuntos de imagens para produzir centenas de combinações.
- As páginas gerais de mudança usam quatro variações de template para 155 bairros.
- Uma página pública de frete em Copacabana repete a frase exata **"frete em Copacabana RJ" 13 vezes** em cerca de 1.293 palavras.
- Uma página residencial de Copacabana repete **"mudança residencial em Copacabana RJ" 11 vezes** em cerca de 1.064 palavras.
- O volume de palavras é alto, mas grande extensão não compensa falta de informação local exclusiva.

## Achados prioritários

### P0 — Possível doorway abuse

**Gravidade: crítica.**

O Google define doorway abuse como a criação de páginas para consultas específicas e semelhantes, inclusive páginas voltadas a cidades ou regiões que encaminham o usuário ao mesmo destino, ou páginas substancialmente semelhantes mais próximas do resultado de busca do que de uma hierarquia navegável clara.

O site apresenta o padrão estrutural dessa definição:

- três URLs potenciais para muitos bairros: mudança, mudança residencial e frete;
- conteúdo substancialmente semelhante;
- mesma finalidade comercial e mesmo WhatsApp;
- inexistência de instalação, equipe, caso, preço, foto, depoimento ou prova operacional exclusiva para a maioria dos bairros.

**Recomendação:** interromper imediatamente a publicação de novas páginas locais e retirar temporariamente da indexação os templates que ainda não possuam valor local comprovadamente exclusivo. Manter indexáveis apenas hubs e páginas prioritárias que possam ser justificadas por procura real, atendimento real e conteúdo genuinamente diferente.

### P0 — Possível scaled content abuse

**Gravidade: crítica.**

O Google considera abusiva a geração de muitas páginas principalmente para manipular ranking quando elas oferecem pouco valor original, independentemente do método de criação. No site, a repetição medida entre 65,1% e 84,3%, a rota dinâmica e as pequenas variações rotativas demonstram produção em escala.

**Recomendação:** reduzir a quantidade e aumentar drasticamente a densidade de informação original. Uma página local só deve existir se responder algo que o hub regional não consegue responder.

Exemplos de diferenciação válida, desde que verdadeiros:

- trabalhos reais feitos naquele bairro, com data aproximada, escopo e autorização do cliente;
- fotos originais da equipe ou do serviço naquela região;
- depoimentos verificáveis;
- restrições locais de acesso baseadas em experiência real, sem inventar regras;
- trajetos, tipos de imóvel e dificuldades documentadas em atendimentos reais;
- prazo, disponibilidade e limitações específicas;
- dados claros de quem presta o serviço.

### P0 — Identidade comercial contraditória

**Gravidade: alta.**

A página Sobre afirma: **"Somos uma empresa dedicada à organização e à execução de serviços de mudança"** e **"Atuamos com mudanças"**. Em contraste:

- o Aviso Legal define a Mudanças RJ como **plataforma digital de conteúdo e geração de oportunidades**;
- os Termos de Uso definem o projeto como **plataforma digital de informação e conexão**;
- o Aviso Legal informa que profissionais ou empresas que responderem ao pedido são responsáveis pelo serviço;
- o site não informa razão social, CNPJ, responsável legal ou endereço operacional;
- titles e headings usam expressões como "empresa", "equipe local" e "atendimento local";
- os dados estruturados das páginas locais declaram a organização Mudanças RJ como `provider` do serviço.

Essa inconsistência afeta confiança, transparência, precisão do schema e a expectativa do usuário.

**Recomendação:** decidir e declarar uma única realidade comercial:

- se a Mudanças RJ executa os serviços, identificar corretamente a pessoa jurídica ou profissional, responsabilidade, base operacional e área efetiva de atendimento;
- se é plataforma de leads/intermediação, remover afirmações de execução própria, "equipe local" e schema que a apresente como prestadora direta, explicando antes do envio para quem os dados serão encaminhados.

### P1 — Repetição de palavras-chave

**Gravidade: alta nas páginas de frete e residencial.**

As frases-alvo aparecem repetidamente em H1, H2, H3, textos, links, atributos `alt`, atributos `title`, FAQ e chamadas. A leitura ainda é compreensível, mas a repetição é artificial e previsível.

**Recomendação:** escrever headings para pessoas, não repetir a expressão completa em cada seção e remover `title` de imagens quando ele apenas duplica palavras-chave. Manter a localidade onde ela ajuda a orientação, sem repeti-la mecanicamente.

### P1 — Páginas longas, mas com pouca informação nova

**Gravidade: alta.**

Os templates têm entre aproximadamente 1.000 e 1.400 palavras, mas grande parte explica repetidamente que endereços, escadas, elevadores, fotos e medidas precisam ser informados. A página pode satisfazer a extensão esperada por uma ferramenta de SEO e ainda falhar no critério de utilidade.

**Recomendação:** preferir uma página curta e específica a uma longa e repetitiva. Consolidar orientações gerais nos serviços principais e deixar as páginas locais somente com informação local exclusiva.

### P1 — Indexação ampla sem validação de demanda

**Gravidade: alta.**

Todas as 530 páginas estão em `index, follow` e no sitemap. Não existe mecanismo editorial que impeça uma nova entrada na lista de bairros de virar automaticamente uma página indexável.

**Recomendação:** criar um campo editorial explícito, como `indexable: true`, liberado somente depois de revisão humana e comprovação de valor. Ausência do campo deve resultar em `noindex` e exclusão do sitemap.

## Pontos positivos

- As 530 URLs do sitemap estão disponíveis e retornam 200.
- Canonicals estão corretos e autorreferentes.
- `robots.txt` permite rastreamento e aponta para o sitemap.
- Não foram encontrados recursos internos quebrados na compilação auditada.
- Titles e descriptions são tecnicamente preenchidos e não apresentam duplicatas exatas.
- Não foi observado cloaking, texto oculto abusivo, redirecionamento enganoso ou spam gerado por usuários.
- Não há evidência de abuso de reputação do site, pois o conteúdo parece ser controlado pelo próprio projeto, não uma seção de terceiros explorando a autoridade do domínio.
- O formulário abre o WhatsApp para conferência do usuário e os links comerciais estão marcados com `nofollow`.
- Não foram encontrados reviews ou notas fabricadas em dados estruturados.

Esses acertos técnicos não neutralizam o risco de conteúdo em escala.

## Plano de ação recomendado

### Nas próximas 24 horas

1. Congelar novas páginas de bairro.
2. Exportar do Search Console os últimos 16 meses e os últimos 3 meses por página e consulta.
3. Conferir os relatórios de Ações manuais e Problemas de segurança.
4. Marcar para `noindex` as páginas locais sem impressões, cliques, leads ou evidência operacional exclusiva, retirando-as também do sitemap.
5. Corrigir a identidade comercial e o schema de prestador.

### Em 7 dias

1. Consolidar páginas redundantes nos serviços principais e nos hubs regionais.
2. Manter uma única página por intenção quando não houver diferença local real.
3. Usar redirecionamento 301 apenas quando houver substituta realmente equivalente; usar 410 quando uma URL não tiver substituta e não deva permanecer.
4. Reescrever as páginas prioritárias com provas e informações originais.
5. Remover repetição artificial de palavras-chave.

### Em 30 dias

1. Publicar novos conteúdos somente a partir de demanda comprovada, dúvidas reais e experiência operacional documentada.
2. Criar política editorial: autor/responsável, data de revisão, fonte das informações locais e critério de indexação.
3. Adicionar informações institucionais verificáveis e consistentes com o modelo de negócio.
4. Monitorar semanalmente páginas indexadas, consultas, cliques, impressões e mensagens de ação manual.

## O que precisa do Search Console

Sem acesso à conta, não é possível concluir:

- se o site sofreu queda após 24 de setembro de 2026;
- quantas das 530 URLs estão realmente indexadas;
- quais páginas locais possuem demanda ou conversão;
- se existe ação manual;
- se há anomalias de rastreamento;
- quais links externos o Google reconhece;
- se consultas de bairros diferentes estão canibalizando as mesmas páginas.

Uma consulta pública com o operador `site:` não retornou resultados durante a auditoria. Isso é um sinal para investigar, mas não comprova ausência de indexação; o relatório de Páginas do Search Console é a fonte adequada.

## Fontes oficiais

- Confirmação do update: https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu
- Políticas de spam: https://developers.google.com/search/docs/essentials/spam-policies
- Conteúdo útil e voltado a pessoas: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Orientação sobre spam updates: https://developers.google.com/search/docs/appearance/spam-updates

## Veredito

O site não apresenta um problema técnico generalizado. Apresenta um problema de **arquitetura editorial em escala**. A prioridade não é adicionar mais texto, mais schema ou mais bairros: é reduzir a quantidade de URLs semelhantes, alinhar a identidade comercial e garantir que cada página indexável exista porque ajuda o usuário de maneira que outra página do site não consegue ajudar.
