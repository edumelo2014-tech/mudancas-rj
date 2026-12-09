// Conteúdo local da onda 1 (bairros de prioridade A da auditoria de 09/12/2026) — parte A.
// Somente informações públicas e verificáveis sobre os bairros: relevo, vias, tipo de imóvel,
// polos comerciais e vizinhança. Nada de depoimentos, números de atendimentos ou promessas.

export default {
  'Água Santa': {
    resumo: 'Água Santa fica no pé da Serra dos Pretos Forros, entre o Encantado, a Piedade e o Engenho de Dentro, cortada pela Linha Amarela. Para a mudança, isso significa ruas planas na parte baixa, perto do Encantado, e trechos em subida à medida que o bairro se aproxima da serra.',
    imoveis: 'Predominam casas de rua e vilas, com alguns prédios baixos de três ou quatro andares, muitos sem elevador. Nas vilas, o portão de entrada costuma ser estreito e o caminho até a casa é feito a pé.',
    relevo: 'As ruas próximas da serra têm aclive acentuado e curvas fechadas, e nelas um caminhão de grande porte nem sempre consegue manobrar. Nesses endereços, avaliamos um veículo menor ou o carregamento a partir da rua de baixo.',
    parada: 'Nas ruas residenciais o caminhão costuma parar junto ao meio-fio, em frente ao imóvel. Nas vilas, a parada fica na rua principal e os móveis percorrem o corredor da vila, por isso o comprimento desse trecho deve aparecer nas fotos.',
    condominio: 'Os prédios de Água Santa, em geral, não têm elevador de serviço e a mudança sobe e desce pela escada. Informe o andar, a largura da escada e se há patamares em curva, porque isso define quais móveis precisam ser desmontados antes.',
    atencao: 'A proximidade com a Linha Amarela facilita a saída para a Barra e para o Fundão, mas os acessos locais ficam carregados no fim da tarde. Mudanças pela manhã tendem a ter um deslocamento mais previsível.',
    trajetos: [['Barra da Tijuca e Jacarepaguá', 'Linha Amarela'], ['Centro', 'Avenida Brasil ou Linha Amarela até a Linha Vermelha'], ['Méier e Engenho de Dentro', 'ruas internas pelo Encantado'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Encantado', 'Piedade', 'Engenho de Dentro', 'Lins de Vasconcelos', 'Abolição'],
    faq: [
      ['O caminhão sobe as ruas mais altas de Água Santa?', 'Depende da rua. Nos trechos em aclive forte e com curvas fechadas, avaliamos um veículo menor ou o carregamento a partir de uma rua mais plana. Fotos da rua ajudam a definir isso no orçamento.'],
      ['Mudança de vila em Água Santa leva mais tempo?', 'Normalmente sim, porque os móveis percorrem o corredor da vila a pé até o caminhão. Informe a distância aproximada entre o portão e a casa.'],
      ['Vocês levam mudança de Água Santa para a Barra?', 'Sim. O trajeto mais usado é a Linha Amarela, e o horário da saída influencia o tempo de deslocamento.'],
    ],
    frete: {
      resumo: 'Em Água Santa, os pedidos de frete mais comuns são de móveis e eletrodomésticos comprados no comércio do Méier e do Engenho de Dentro e de itens levados entre casas do próprio bairro.',
      itens: 'Geladeira, máquina de lavar, sofá, cama box e guarda-roupa desmontado, além de compras retiradas em lojas do Méier, do Engenho de Dentro e do Norte Shopping.',
      polos: 'O comércio da Rua Dias da Cruz, no Méier, e o Norte Shopping, em Del Castilho, ficam perto e concentram boa parte das retiradas em loja.',
      acesso: 'Para um ou poucos itens, um utilitário costuma bastar e entra com mais facilidade nas ruas em subida perto da serra.',
      faq: [
        ['Fazem frete de geladeira em Água Santa?', 'Sim. Envie o modelo ou as medidas, o andar e se há escada, porque a geladeira é transportada em pé e precisa de espaço na passagem.'],
        ['Retiram compra no Norte Shopping e entregam em Água Santa?', 'Sim, desde que a loja já tenha liberado o produto. Informe o horário de retirada e quem vai receber o item.'],
      ],
    },
  },

  'Cavalcanti': {
    resumo: 'Cavalcanti é um bairro residencial do subúrbio da Leopoldina, entre Madureira, Cascadura, Engenheiro Leal e Vaz Lobo. É um bairro de ruas planas e casas, com o Mercadão de Madureira a poucos minutos.',
    imoveis: 'A maior parte dos imóveis é de casas térreas e sobrados, muitas em vilas, e há poucos prédios. Em sobrados, a escada interna costuma ser estreita, o que pesa na retirada de guarda-roupas e camas.',
    relevo: 'O terreno é quase todo plano e as ruas são de mão dupla estreita, com carros estacionados dos dois lados em vários trechos. O principal desafio é conseguir uma vaga para o caminhão em frente ao imóvel.',
    parada: 'Vale combinar com os vizinhos ou reservar o espaço em frente à casa no dia da mudança. Quando não há vaga, o caminhão para no ponto mais próximo e a equipe leva os volumes pela calçada.',
    condominio: 'Nos poucos prédios do bairro, a mudança costuma ser feita pela escada. Em vilas, confirme com os moradores o horário de abertura do portão e se o corredor fica livre durante a carga.',
    atencao: 'O movimento em direção a Madureira aumenta muito aos sábados e em datas comemorativas, por causa do comércio. Mudanças em dias úteis pela manhã costumam ser mais tranquilas.',
    trajetos: [['Madureira e Cascadura', 'ruas internas do bairro'], ['Centro', 'Avenida Brasil'], ['Barra da Tijuca', 'Linha Amarela ou Transcarioca'], ['Baixada Fluminense', 'Avenida Brasil e Rodovia Presidente Dutra']],
    vizinhos: ['Engenheiro Leal', 'Cascadura', 'Madureira', 'Vaz Lobo', 'Turiaçu', 'Tomás Coelho'],
    faq: [
      ['É difícil parar o caminhão de mudança em Cavalcanti?', 'Em algumas ruas, sim, por causa dos carros estacionados. Se possível, deixe o espaço em frente à casa livre no dia; caso contrário, a equipe carrega pela calçada a partir da vaga mais próxima.'],
      ['Fazem mudança de sobrado em Cavalcanti?', 'Sim. Informe a largura da escada interna e quais móveis estão no andar de cima, para prevermos a desmontagem.'],
      ['Atendem mudança de Cavalcanti para a Baixada?', 'Sim. O caminho mais comum é pela Avenida Brasil, e o destino exato define a rota.'],
    ],
    frete: {
      resumo: 'Cavalcanti fica colado ao comércio de Madureira, e muitos pedidos de frete do bairro são de compras feitas no Mercadão e nas lojas de móveis da região.',
      itens: 'Móveis e eletrodomésticos comprados em Madureira, materiais de casa, sofás, camas, máquinas de lavar e pequenas mudanças de cômodo.',
      polos: 'O Mercadão de Madureira, o comércio da Estrada do Portela e o Madureira Shopping são os pontos de retirada mais próximos.',
      acesso: 'Um utilitário ou caminhão pequeno atende bem a maioria dos fretes e encontra vaga com mais facilidade nas ruas estreitas do bairro.',
      faq: [
        ['Pegam compra no Mercadão de Madureira e levam para Cavalcanti?', 'Sim. Informe a loja, o horário de retirada e o tamanho dos volumes.'],
        ['Fazem frete de um único móvel em Cavalcanti?', 'Sim. Mande uma foto do móvel e as medidas, além do andar e do tipo de acesso no destino.'],
      ],
    },
  },

  'Maria da Graça': {
    resumo: 'Maria da Graça fica entre Del Castilho, Jacaré, Cachambi e Higienópolis, com estação própria na Linha 2 do metrô e acesso rápido à Linha Amarela e à Avenida Dom Hélder Câmara.',
    imoveis: 'O bairro mistura casas de rua, vilas e condomínios de prédios mais novos construídos perto da Linha Amarela. Nos condomínios, há elevador de serviço e regras de agendamento; nas casas, o acesso costuma ser direto pela rua.',
    relevo: 'O relevo é plano na maior parte do bairro. A circulação de veículos se concentra na Avenida Dom Hélder Câmara, e as ruas internas são residenciais e relativamente estreitas.',
    parada: 'Nos condomínios, o caminhão normalmente entra ou para na área de carga indicada pela portaria. Nas casas, a parada é feita na rua, em frente ao imóvel.',
    condominio: 'Os condomínios mais novos de Maria da Graça costumam exigir agendamento prévio com a administração, uso do elevador de serviço com proteção e horário definido para a mudança. Confirme essas regras na origem e no destino antes de fechar a data.',
    atencao: 'A Avenida Dom Hélder Câmara e os acessos à Linha Amarela ficam congestionados nos horários de pico. Agendar a carga fora desses horários reduz o tempo de deslocamento.',
    trajetos: [['Barra da Tijuca', 'Linha Amarela'], ['Centro', 'Linha Amarela e Linha Vermelha ou Avenida Brasil'], ['Méier e Cachambi', 'ruas internas'], ['Ilha do Governador', 'Linha Amarela e Linha Vermelha']],
    vizinhos: ['Del Castilho', 'Cachambi', 'Jacaré', 'Higienópolis', 'Engenho da Rainha'],
    faq: [
      ['Os condomínios de Maria da Graça exigem agendamento de mudança?', 'Na maioria dos condomínios novos, sim. Confirme com a administração o dia, o horário e a reserva do elevador de serviço antes de fechar a data.'],
      ['Quanto tempo leva uma mudança de Maria da Graça para a Barra?', 'O trajeto pela Linha Amarela é direto, mas o tempo varia bastante com o horário. Saídas pela manhã cedo costumam ser mais rápidas.'],
      ['Fazem mudança de casa de vila em Maria da Graça?', 'Sim. Informe a distância entre o portão da vila e a casa e se há degraus no caminho.'],
    ],
    frete: {
      resumo: 'Com o Norte Shopping e o Nova América a poucos minutos, Maria da Graça tem muitos pedidos de frete de compras de loja e de móveis novos entregues em apartamento.',
      itens: 'Sofás, racks, camas, eletrodomésticos e móveis planejados comprados em lojas da região, além de transporte de itens entre apartamentos.',
      polos: 'O Norte Shopping, em Del Castilho, e o Shopping Nova América, também em Del Castilho, concentram a maior parte das retiradas.',
      acesso: 'Em condomínios, confirme se o veículo de frete precisa ser cadastrado na portaria e se há horário para entrega de móveis.',
      faq: [
        ['Fazem frete do Norte Shopping para Maria da Graça?', 'Sim. Informe a loja, a liberação do produto e as regras de entrega do condomínio de destino.'],
        ['O condomínio pede cadastro do veículo de frete?', 'Muitos pedem. Confirme com a portaria e nos passe o horário permitido para entregas.'],
      ],
    },
  },

  'Barra Olímpica': {
    resumo: 'A Barra Olímpica reúne o entorno do antigo Parque Olímpico, a Avenida Embaixador Abelardo Bueno e a Avenida Salvador Allende, e é um bairro formado quase todo por condomínios grandes servidos pelo BRT.',
    imoveis: 'A maioria dos moradores vive em condomínios de prédios, muitos com várias torres, portaria centralizada, garagem subterrânea e elevador de serviço. Há também condomínios de casas.',
    relevo: 'O terreno é plano e as avenidas são largas, o que facilita a chegada do caminhão. A distância dentro do condomínio, entre a portaria, a torre e o elevador, é o que mais pesa no tempo de carga.',
    parada: 'O caminhão normalmente fica na doca ou na área de carga e descarga indicada pelo condomínio. Em alguns, a altura da garagem limita o porte do veículo, então a parada é feita na via interna.',
    condominio: 'Os condomínios da Barra Olímpica costumam exigir agendamento com antecedência, lista da equipe, proteção do elevador e cumprimento de horário. Confira o regulamento de mudança na administração da origem e do destino.',
    atencao: 'A Avenida Embaixador Abelardo Bueno e a Avenida Ayrton Senna têm trânsito intenso nos horários de pico. Um horário de saída bem escolhido evita atrasos no agendamento do condomínio.',
    trajetos: [['Barra da Tijuca e Recreio', 'Avenida Ayrton Senna e Avenida das Américas'], ['Zona Norte', 'Linha Amarela ou Transolímpica'], ['Zona Sul', 'Autoestrada Lagoa-Barra'], ['Centro', 'Linha Amarela e Linha Vermelha']],
    vizinhos: ['Jacarepaguá', 'Curicica', 'Camorim', 'Cidade de Deus', 'Barra da Tijuca'],
    faq: [
      ['Os condomínios da Barra Olímpica pedem lista da equipe?', 'Muitos pedem nome e documento de quem vai entrar. Avise com antecedência e nós enviamos os dados para a portaria.'],
      ['O caminhão entra na garagem do condomínio?', 'Depende da altura da garagem. Quando o caminhão não entra, a carga é feita na área indicada pelo condomínio.'],
      ['Fazem mudança entre torres do mesmo condomínio?', 'Sim. Mesmo dentro do condomínio, informe as duas torres, os andares e as regras para uso do elevador.'],
    ],
    frete: {
      resumo: 'Na Barra Olímpica, o frete mais pedido é de móveis comprados em lojas da Barra e de Jacarepaguá entregues em apartamentos de condomínio.',
      itens: 'Móveis novos, colchões, eletrodomésticos, itens de decoração grandes e pequenas mudanças entre apartamentos.',
      polos: 'As lojas da Avenida das Américas, o Via Parque Shopping e o comércio de Jacarepaguá ficam próximos.',
      acesso: 'Quase todos os condomínios exigem cadastro do veículo e horário marcado para entregas. Combine isso antes de agendar o frete.',
      faq: [
        ['Fazem frete com entrega em condomínio da Barra Olímpica?', 'Sim. Informe o condomínio, a torre e o horário permitido para entregas de móveis.'],
        ['Levam um colchão ou um sofá novo da loja para casa?', 'Sim. Envie as medidas do item e confirme se ele passa no elevador do prédio.'],
      ],
    },
  },

  'Penha Circular': {
    resumo: 'A Penha Circular fica entre a Penha, Brás de Pina, Vila da Penha e Cordovil, com estação de trem própria no ramal de Saracuruna e saída rápida para a Avenida Brasil.',
    imoveis: 'O bairro é de casas e sobrados, com vilas e alguns prédios baixos. Muitos imóveis têm garagem ou quintal na frente, o que ajuda na hora de carregar.',
    relevo: 'O relevo é plano na maior parte do bairro, com algumas subidas nas ruas próximas dos morros. As ruas residenciais são estreitas e de mão única em vários trechos.',
    parada: 'O caminhão costuma parar na rua em frente à casa. Em ruas de mão única estreita, a carga precisa ser rápida para não travar o trânsito, por isso deixar os volumes perto da porta ajuda.',
    condominio: 'Nos prédios baixos, a mudança geralmente é feita pela escada. Informe o andar e a largura da escada para sabermos se armários e camas precisam ser desmontados.',
    atencao: 'A saída para a Avenida Brasil é próxima, o que favorece mudanças para a Baixada, a Zona Oeste e o Centro. O cruzamento da linha férrea pode atrasar a travessia em alguns horários.',
    trajetos: [['Centro', 'Avenida Brasil'], ['Baixada Fluminense', 'Avenida Brasil e Rodovia Washington Luiz'], ['Ilha do Governador', 'Avenida Brasil e Estrada do Galeão'], ['Barra da Tijuca', 'Linha Amarela ou Transcarioca']],
    vizinhos: ['Penha', 'Brás de Pina', 'Vila da Penha', 'Cordovil', 'Olaria'],
    faq: [
      ['Fazem mudança da Penha Circular para a Baixada?', 'Sim. A Avenida Brasil fica perto e é o caminho mais usado para Duque de Caxias, São João de Meriti e outros municípios.'],
      ['A rua é estreita. O caminhão consegue parar?', 'Na maioria dos casos, sim, com a carga feita de forma rápida. Mande uma foto da rua e avaliamos o tamanho do veículo.'],
      ['Atendem mudança pequena dentro da Penha Circular?', 'Sim. Para poucos itens, um veículo menor costuma ser suficiente.'],
    ],
    frete: {
      resumo: 'Na Penha Circular, os fretes mais pedidos são de móveis e eletrodomésticos comprados no comércio da Penha e de Vicente de Carvalho, levados para casas do bairro.',
      itens: 'Geladeiras, fogões, máquinas de lavar, sofás e camas, além de materiais de obra em pequena quantidade.',
      polos: 'O comércio da Penha e o Carioca Shopping, em Vicente de Carvalho, são os pontos de retirada mais próximos.',
      acesso: 'Utilitários e caminhões pequenos passam com mais facilidade pelas ruas estreitas de mão única.',
      faq: [
        ['Fazem frete do Carioca Shopping para a Penha Circular?', 'Sim. Informe a loja, o horário de retirada e o endereço de entrega.'],
        ['Transportam fogão e geladeira juntos?', 'Sim. Envie as medidas dos dois aparelhos e o tipo de acesso no destino.'],
      ],
    },
  },

  'Grumari': {
    resumo: 'Grumari é uma área de proteção ambiental entre o Recreio e Barra de Guaratiba, com poucas residências espalhadas ao longo da Estrada do Grumari e acesso por vias estreitas e sinuosas.',
    imoveis: 'Os imóveis são casas, sítios e residências isoladas, muitas com terreno amplo e acesso por estradas de terra ou caminhos internos. Não há prédios residenciais.',
    relevo: 'A Estrada do Grumari tem subidas, curvas fechadas e pista estreita entre a Prainha e Grumari, o que limita o tamanho do caminhão. Em algumas propriedades, o acesso final é por caminho de terra.',
    parada: 'Avaliamos o porte do veículo antes da data: em muitos endereços, um caminhão médio ou pequeno é o limite. Quando o acesso é por terra, informe se o caminho fica enlameado depois de chuva.',
    condominio: 'Como não há condomínios verticais, a principal combinação é sobre o acesso à propriedade: portão, distância até a casa e onde o caminhão pode manobrar.',
    atencao: 'Nos fins de semana de sol, o movimento de visitantes nas praias deixa a estrada lenta e com carros parados no acostamento. Mudanças em dias úteis são bem mais tranquilas.',
    trajetos: [['Recreio dos Bandeirantes', 'Estrada do Grumari e Avenida Estado da Guanabara'], ['Barra da Tijuca', 'Avenida das Américas'], ['Guaratiba', 'Estrada Roberto Burle Marx'], ['Zona Norte', 'Transolímpica ou Linha Amarela']],
    vizinhos: ['Barra de Guaratiba', 'Recreio dos Bandeirantes', 'Vargem Grande', 'Guaratiba'],
    faq: [
      ['Caminhão grande chega em Grumari?', 'Nem sempre. A Estrada do Grumari é estreita e cheia de curvas, então definimos o veículo pelo endereço e, se preciso, usamos um caminhão menor.'],
      ['Fazem mudança para sítio em Grumari?', 'Sim. Informe se o acesso final é de terra e a distância entre o portão e a casa.'],
      ['É melhor fazer a mudança em dia de semana?', 'Sim. Nos fins de semana com sol, a estrada fica cheia por causa das praias.'],
    ],
    frete: {
      resumo: 'Em Grumari, o frete costuma envolver móveis e materiais levados do Recreio ou da Barra para casas e sítios da região.',
      itens: 'Móveis, eletrodomésticos, materiais para a casa e equipamentos de jardim ou de manutenção do terreno.',
      polos: 'As compras normalmente são feitas nas lojas do Recreio e da Avenida das Américas.',
      acesso: 'Um utilitário ou caminhão pequeno é o veículo mais indicado para a estrada sinuosa e para os acessos de terra.',
      faq: [
        ['Fazem frete do Recreio para Grumari?', 'Sim. Informe o endereço exato e se o acesso final é por estrada de terra.'],
        ['Entregam material em sítio de Grumari?', 'Sim, desde que o veículo consiga chegar com segurança até o ponto de descarga combinado.'],
      ],
    },
  },

  'Turiaçu': {
    resumo: 'Turiaçu fica entre Madureira, Rocha Miranda, Vaz Lobo e Oswaldo Cruz, ao lado do Parque Madureira, com estação de trem própria e acesso à Avenida Brasil.',
    imoveis: 'É um bairro de casas, sobrados e vilas, com quintais e garagens na frente de muitos imóveis. Prédios são raros.',
    relevo: 'O terreno é plano. As ruas são estreitas e algumas terminam em becos ou vilas, onde o caminhão não entra.',
    parada: 'Nas ruas comuns o caminhão para em frente à casa. Em becos e vilas, ele fica na rua mais próxima e os volumes seguem a pé, por isso informe essa distância.',
    condominio: 'Em vilas, combine com os vizinhos o uso do corredor e o horário da carga. Em sobrados, informe a largura da escada interna.',
    atencao: 'O comércio de Madureira e o Parque Madureira atraem muito movimento nos fins de semana. Mudanças em dias úteis pela manhã costumam ser mais rápidas.',
    trajetos: [['Madureira', 'ruas internas'], ['Centro', 'Avenida Brasil'], ['Barra da Tijuca', 'Transcarioca ou Linha Amarela'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Madureira', 'Rocha Miranda', 'Vaz Lobo', 'Oswaldo Cruz', 'Cavalcanti'],
    faq: [
      ['Fazem mudança de casa em beco em Turiaçu?', 'Sim. O caminhão para na rua mais próxima e a equipe leva os volumes a pé. Informe a distância e se há degraus.'],
      ['Mudança de Turiaçu para Madureira é rápida?', 'Sim, são bairros vizinhos. O tempo maior costuma estar na carga e na descarga, não no trajeto.'],
      ['Atendem mudança de Turiaçu para a Zona Oeste?', 'Sim. A Avenida Brasil e a Transcarioca são os caminhos mais usados, conforme o destino.'],
    ],
    frete: {
      resumo: 'Turiaçu está ao lado do maior polo comercial do subúrbio, Madureira, e muitos fretes do bairro são compras de móveis e eletrodomésticos feitas ali.',
      itens: 'Sofás, camas, eletrodomésticos e móveis comprados no comércio de Madureira, além de mudanças de cômodo entre casas.',
      polos: 'O Mercadão de Madureira, o Madureira Shopping e as lojas da Estrada do Portela ficam a poucos minutos.',
      acesso: 'Um utilitário atende bem ruas estreitas e vilas; para becos, a entrega final é feita a pé.',
      faq: [
        ['Pegam móvel no Madureira Shopping e levam para Turiaçu?', 'Sim. Informe a loja e o horário em que o produto estará liberado.'],
        ['O frete entrega dentro da vila?', 'O veículo para na rua e a equipe leva o item até a casa. Informe a distância e se há degraus.'],
      ],
    },
  },
};
