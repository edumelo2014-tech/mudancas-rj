// Conteúdo local da onda 1 — parte C. Mesmas regras da parte A.

export default {
  'São Francisco Xavier': {
    resumo: 'São Francisco Xavier fica entre a Tijuca, o Maracanã, o Rocha e o Méier, com estação de trem no ramal de Deodoro. É um bairro antigo, de ruas residenciais perto de grandes eixos de saída.',
    imoveis: 'Predominam prédios antigos de três a cinco andares, muitos sem elevador, casas de vila e sobrados. Há também alguns condomínios mais recentes com elevador.',
    relevo: 'O terreno é plano. As ruas internas são estreitas, com carros estacionados, e a parada do caminhão é o ponto que mais exige planejamento.',
    parada: 'Em ruas estreitas, a carga precisa ser rápida e o caminhão fica no ponto mais próximo com espaço. Em prédios, a parada costuma ser em frente à portaria.',
    condominio: 'Nos prédios antigos sem elevador, a mudança é feita pela escada, que costuma ser estreita e com patamares. Informe o andar e meça a largura da escada para prevermos a desmontagem.',
    atencao: 'O entorno do Maracanã fica fechado ou muito movimentado em dias de jogo e de grandes eventos. Confira o calendário antes de marcar a data.',
    trajetos: [['Tijuca e Maracanã', 'ruas internas'], ['Centro', 'Avenida Radial Oeste ou Avenida Brasil'], ['Barra da Tijuca', 'Linha Amarela ou Autoestrada Grajaú-Jacarepaguá'], ['Zona Sul', 'Túnel Rebouças']],
    vizinhos: ['Tijuca', 'Maracanã', 'Rocha', 'Méier', 'Riachuelo'],
    faq: [
      ['Fazem mudança em prédio sem elevador em São Francisco Xavier?', 'Sim. Informe o andar e a largura da escada para sabermos quais móveis precisam ser desmontados.'],
      ['Jogo no Maracanã atrapalha a mudança?', 'Pode atrapalhar, por causa dos bloqueios e do trânsito. Evite marcar a mudança em dia de jogo ou de grande evento.'],
      ['Atendem mudança de São Francisco Xavier para a Zona Sul?', 'Sim. O caminho mais comum é pelo Túnel Rebouças.'],
    ],
    frete: {
      resumo: 'Em São Francisco Xavier, os fretes mais comuns são de móveis comprados na Tijuca e no Méier e de itens levados para apartamentos sem elevador.',
      itens: 'Sofás, camas, eletrodomésticos e móveis desmontáveis para prédios com escada estreita.',
      polos: 'O comércio da Tijuca, da Rua Conde de Bonfim, e o do Méier ficam a poucos minutos.',
      acesso: 'Para prédios sem elevador, informe o andar: a subida pela escada define quantas pessoas vão carregar.',
      faq: [
        ['Sobem o frete pela escada em prédio sem elevador?', 'Sim. Informe o andar e as medidas do item para avaliarmos se ele passa pela escada.'],
        ['Fazem frete da Tijuca para São Francisco Xavier?', 'Sim. Informe a loja ou o endereço de coleta e o destino.'],
      ],
    },
  },

  'Honório Gurgel': {
    resumo: 'Honório Gurgel é um bairro residencial da Zona Norte entre Marechal Hermes, Rocha Miranda, Bento Ribeiro e Coelho Neto, próximo do comércio de Madureira e de Marechal Hermes.',
    imoveis: 'O bairro é formado principalmente por casas, sobrados e vilas, com terrenos estreitos e quintais. Prédios são poucos.',
    relevo: 'O relevo é plano. As ruas são estreitas e residenciais, e algumas terminam em vilas onde o caminhão não entra.',
    parada: 'O caminhão para em frente à casa sempre que há espaço. Em vilas, a parada é na rua e a equipe leva os volumes pelo corredor.',
    condominio: 'Em vilas, combine com os moradores o horário de carga. Em sobrados, informe a largura da escada interna e os móveis do andar de cima.',
    atencao: 'O comércio de Madureira e de Marechal Hermes deixa os acessos movimentados aos sábados. Em dias úteis, o deslocamento é mais previsível.',
    trajetos: [['Madureira', 'ruas internas e Avenida Edgard Romero'], ['Centro', 'Avenida Brasil'], ['Barra da Tijuca', 'Transcarioca ou Linha Amarela'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Marechal Hermes', 'Rocha Miranda', 'Bento Ribeiro', 'Coelho Neto', 'Oswaldo Cruz'],
    faq: [
      ['Fazem mudança de vila em Honório Gurgel?', 'Sim. O caminhão para na rua e a equipe leva os volumes pelo corredor da vila.'],
      ['Atendem mudança de Honório Gurgel para a Baixada?', 'Sim. A Avenida Brasil é o caminho mais usado para os municípios vizinhos.'],
      ['Precisa desmontar móveis em sobrado?', 'Depende da escada. Mande uma foto e as medidas dos móveis maiores.'],
    ],
    frete: {
      resumo: 'Em Honório Gurgel, a maior parte dos fretes é de compras feitas em Madureira e em Marechal Hermes e de móveis levados entre casas da região.',
      itens: 'Geladeiras, fogões, máquinas de lavar, camas e sofás.',
      polos: 'O Mercadão de Madureira, o Madureira Shopping e o comércio de Marechal Hermes são os mais próximos.',
      acesso: 'Utilitários atendem bem as ruas estreitas e as entradas de vila.',
      faq: [
        ['Fazem frete de Madureira para Honório Gurgel?', 'Sim. Informe a loja, o item e o endereço de entrega.'],
        ['Entregam dentro da vila?', 'O veículo para na rua e a equipe leva o item até a casa.'],
      ],
    },
  },

  'Ilha de Guaratiba': {
    resumo: 'A Ilha de Guaratiba fica na Zona Oeste, entre Guaratiba, Campo Grande e Pedra de Guaratiba, numa área de baixa densidade, com casas, sítios e ruas que ainda guardam trechos sem calçamento.',
    imoveis: 'Os imóveis são casas térreas e sobrados com terreno, sítios e condomínios de casas. Muitos têm portão largo e espaço interno para o caminhão manobrar.',
    relevo: 'O relevo é plano na maior parte da área, mas há ruas de terra e com buracos, principalmente depois da chuva. O porte do caminhão é escolhido pelo acesso final ao imóvel.',
    parada: 'Em sítios e casas com terreno, o caminhão pode entrar e parar perto da casa. Em ruas de terra, informe se o trecho fica enlameado depois de chuva.',
    condominio: 'Nos condomínios de casas, confirme com a portaria o horário permitido e o cadastro do caminhão e da equipe.',
    atencao: 'As distâncias dentro da região são grandes. Para mudanças até a Barra ou a Zona Sul, o caminho pela Avenida das Américas e pelo Túnel da Grota Funda costuma ser o mais direto.',
    trajetos: [['Campo Grande', 'Estrada da Ilha e Estrada do Magarça'], ['Barra da Tijuca e Recreio', 'Avenida das Américas, pelo Túnel da Grota Funda'], ['Centro', 'Avenida Brasil'], ['Santa Cruz e Sepetiba', 'Avenida das Américas']],
    vizinhos: ['Guaratiba', 'Pedra de Guaratiba', 'Barra de Guaratiba', 'Campo Grande', 'Sepetiba'],
    faq: [
      ['O caminhão chega em rua de terra na Ilha de Guaratiba?', 'Na maioria dos casos, sim, com tempo seco. Depois de chuva forte, avaliamos o acesso e, se preciso, remarcamos.'],
      ['Fazem mudança para sítio na Ilha de Guaratiba?', 'Sim. Informe a distância entre o portão e a casa e se o caminhão pode entrar no terreno.'],
      ['Atendem mudança da Ilha de Guaratiba para o Recreio?', 'Sim. O caminho mais direto é pela Avenida das Américas, passando pela Grota Funda.'],
    ],
    frete: {
      resumo: 'Na Ilha de Guaratiba, os fretes mais pedidos são de móveis e materiais comprados em Campo Grande e levados para casas e sítios da região.',
      itens: 'Móveis, eletrodomésticos, caixas d’água, materiais para a casa e itens para sítio.',
      polos: 'O comércio de Campo Grande, o Park Shopping Campo Grande e o West Shopping são os pontos de compra mais próximos.',
      acesso: 'Para ruas de terra, um utilitário ou caminhão pequeno com boa altura do chão é o mais indicado.',
      faq: [
        ['Fazem frete de Campo Grande para a Ilha de Guaratiba?', 'Sim. Informe a loja, o item e se o acesso final é de terra.'],
        ['Transportam caixa d’água?', 'Sim. Informe a capacidade e o local de descarga no terreno.'],
      ],
    },
  },

  'São Cristóvão': {
    resumo: 'São Cristóvão fica entre o Centro, a Tijuca e o Caju, perto da Quinta da Boa Vista, do Campo de São Cristóvão e da Feira de Tradições Nordestinas, com acesso imediato à Linha Vermelha e à Avenida Brasil.',
    imoveis: 'O bairro mistura casarões antigos, vilas, prédios baixos e condomínios residenciais novos, construídos nos últimos anos em antigas áreas industriais. Os condomínios novos têm elevador e regras de mudança.',
    relevo: 'O terreno é plano. As ruas antigas são estreitas e as avenidas principais têm trânsito pesado de veículos de carga.',
    parada: 'Nos condomínios novos, a carga é feita na área indicada pela portaria. Nas casas e prédios antigos, o caminhão para em frente ao imóvel, quando há vaga.',
    condominio: 'Os condomínios recentes de São Cristóvão costumam exigir agendamento, proteção do elevador e horário fixo. Nos prédios antigos, a mudança geralmente é feita pela escada.',
    atencao: 'Nos fins de semana, o entorno da Feira de São Cristóvão e da Quinta da Boa Vista fica cheio, e dias de jogo no Maracanã ou em São Januário também afetam o trânsito.',
    trajetos: [['Centro', 'Avenida Presidente Vargas ou Avenida Brasil'], ['Barra da Tijuca', 'Linha Amarela ou Túnel Rebouças'], ['Ilha do Governador e Baixada', 'Linha Vermelha'], ['Niterói', 'Ponte Rio-Niterói']],
    vizinhos: ['Caju', 'Benfica', 'Vasco da Gama', 'Maracanã', 'Santo Cristo'],
    faq: [
      ['Os condomínios novos de São Cristóvão exigem agendamento?', 'A maioria exige. Confirme o dia, o horário e a reserva do elevador com a administração.'],
      ['Fazem mudança de São Cristóvão para Niterói?', 'Sim. A Ponte Rio-Niterói fica a poucos minutos do bairro.'],
      ['Evento na Quinta ou na Feira atrapalha a mudança?', 'Nos fins de semana, o trânsito no entorno aumenta. Em dias úteis, a mudança costuma ser mais rápida.'],
    ],
    frete: {
      resumo: 'Em São Cristóvão, os fretes mais pedidos são de móveis para os condomínios novos do bairro e de itens comprados no Centro e na Tijuca.',
      itens: 'Móveis planejados e montados, eletrodomésticos, colchões e pequenas mudanças entre apartamentos.',
      polos: 'O comércio do Centro, o da Tijuca e as lojas da Avenida Brasil próximas ao bairro concentram as retiradas.',
      acesso: 'Nos condomínios, confirme o cadastro do veículo e o horário de entrega de móveis.',
      faq: [
        ['Fazem frete com entrega em condomínio novo de São Cristóvão?', 'Sim. Informe a torre, o andar e o horário permitido para entregas.'],
        ['Fazem frete de São Cristóvão para o Centro?', 'Sim, o trajeto é curto e direto.'],
      ],
    },
  },

  'Realengo': {
    resumo: 'Realengo é um dos maiores bairros da Zona Oeste, entre Bangu, Padre Miguel, Magalhães Bastos e o Jardim Sulacap, com estação de trem no ramal de Santa Cruz, a Avenida Santa Cruz como eixo comercial e o Parque Realengo.',
    imoveis: 'O bairro tem casas, vilas, sobrados e conjuntos habitacionais, além de prédios residenciais mais novos. A variedade de imóveis faz com que duas mudanças no mesmo bairro sejam bem diferentes.',
    relevo: 'A maior parte é plana, com ruas que sobem em direção ao Maciço da Pedra Branca. Nas ruas mais altas, o porte do caminhão é avaliado pela foto da rua.',
    parada: 'Nas ruas residenciais, o caminhão para em frente ao imóvel. Nos conjuntos e condomínios, a parada segue a orientação da administração.',
    condominio: 'Nos conjuntos habitacionais, muitos prédios não têm elevador e a mudança é feita pela escada. Nos condomínios novos, há elevador e regras de agendamento.',
    atencao: 'A Avenida Santa Cruz é muito movimentada no horário comercial. Para mudanças de casas perto dela, a carga cedo pela manhã é mais tranquila.',
    trajetos: [['Barra da Tijuca e Recreio', 'Transolímpica'], ['Centro', 'Avenida Brasil'], ['Bangu e Campo Grande', 'Avenida Santa Cruz'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Padre Miguel', 'Magalhães Bastos', 'Jardim Sulacap', 'Bangu', 'Deodoro'],
    faq: [
      ['Fazem mudança em conjunto habitacional em Realengo?', 'Sim. Informe o andar e se o prédio tem elevador, porque a maioria tem só escada.'],
      ['Atendem mudança de Realengo para a Barra?', 'Sim. A Transolímpica é o caminho mais direto.'],
      ['Rua em subida muda o orçamento?', 'Pode mudar o porte do veículo e o tempo de carga. Mande uma foto da rua.'],
    ],
    frete: {
      resumo: 'Realengo tem comércio forte na Avenida Santa Cruz, e muitos fretes do bairro são compras feitas ali e em Bangu.',
      itens: 'Geladeiras, máquinas de lavar, sofás, camas e móveis comprados no comércio local.',
      polos: 'O comércio da Avenida Santa Cruz e o Bangu Shopping são os principais pontos de retirada.',
      acesso: 'Para conjuntos habitacionais, informe o andar: muitos prédios não têm elevador.',
      faq: [
        ['Fazem frete de geladeira em Realengo?', 'Sim. Envie as medidas da geladeira, o andar e o tipo de acesso.'],
        ['Pegam compra no Bangu Shopping e levam para Realengo?', 'Sim. Informe a loja e o horário de liberação do produto.'],
      ],
    },
  },

  'Inhoaíba': {
    resumo: 'Inhoaíba fica na Zona Oeste, entre Campo Grande, Cosmos e Santíssimo, com estação de trem no ramal de Santa Cruz e acesso à Avenida Cesário de Melo.',
    imoveis: 'O bairro é residencial, com casas térreas, sobrados e conjuntos de prédios baixos. Muitos imóveis têm quintal e portão de garagem.',
    relevo: 'O terreno é plano em quase todo o bairro, com algumas ruas ainda sem calçamento completo. As ruas residenciais comportam caminhão médio na maioria dos casos.',
    parada: 'O caminhão para em frente ao imóvel ou entra pelo portão de garagem, quando o espaço permite.',
    condominio: 'Nos conjuntos de prédios, a mudança costuma ser feita pela escada. Confirme com o síndico o horário permitido para a carga.',
    atencao: 'O comércio de Campo Grande, ao lado, deixa a Avenida Cesário de Melo cheia no horário comercial. A carga cedo pela manhã é mais previsível.',
    trajetos: [['Campo Grande', 'Avenida Cesário de Melo'], ['Centro', 'Avenida Brasil'], ['Barra da Tijuca e Recreio', 'Avenida das Américas ou Transolímpica'], ['Santa Cruz e Sepetiba', 'Avenida Cesário de Melo']],
    vizinhos: ['Campo Grande', 'Cosmos', 'Santíssimo', 'Paciência', 'Senador Vasconcelos'],
    faq: [
      ['Fazem mudança de Inhoaíba para Campo Grande?', 'Sim. São bairros vizinhos, e o deslocamento costuma ser curto.'],
      ['Atendem prédio sem elevador em Inhoaíba?', 'Sim. Informe o andar e a largura da escada para prevermos a desmontagem.'],
      ['Fazem mudança de Inhoaíba para a Barra?', 'Sim. O caminho mais usado é pela Avenida das Américas ou pela Transolímpica, conforme o destino.'],
    ],
    frete: {
      resumo: 'Inhoaíba fica ao lado do grande comércio de Campo Grande, e boa parte dos fretes do bairro sai de lojas de lá.',
      itens: 'Móveis, eletrodomésticos, colchões e compras de lojas de Campo Grande.',
      polos: 'O Calçadão de Campo Grande, o West Shopping e o Park Shopping Campo Grande são os pontos de retirada mais comuns.',
      acesso: 'As ruas planas facilitam a entrega com utilitário ou caminhão pequeno.',
      faq: [
        ['Fazem frete do Calçadão de Campo Grande para Inhoaíba?', 'Sim. Informe a loja, o item e o horário de retirada.'],
        ['Fazem frete de um único eletrodoméstico?', 'Sim. Envie a foto e as medidas do aparelho.'],
      ],
    },
  },

  'Anil': {
    resumo: 'O Anil fica em Jacarepaguá, entre a Freguesia, a Gardênia Azul, a Taquara e a Cidade de Deus, perto do fim da Linha Amarela e da Estrada de Jacarepaguá.',
    imoveis: 'O bairro tem condomínios de casas, condomínios de prédios com elevador e casas de rua. Muitos condomínios têm portaria e regras próprias para mudança.',
    relevo: 'A parte baixa é plana, perto da Estrada de Jacarepaguá; em direção ao Maciço da Tijuca, há ruas em aclive e condomínios na encosta.',
    parada: 'Nos condomínios, o caminhão entra ou para na área de carga indicada. Nas ruas em aclive, avaliamos o porte do veículo pelo endereço.',
    condominio: 'Os condomínios do Anil costumam pedir agendamento com antecedência, cadastro da equipe e proteção do elevador. Confirme as regras nos dois endereços.',
    atencao: 'A Estrada de Jacarepaguá e a saída da Linha Amarela ficam congestionadas nos horários de pico. Escolher bem o horário de saída faz diferença.',
    trajetos: [['Barra da Tijuca', 'Avenida Ayrton Senna'], ['Zona Norte', 'Linha Amarela'], ['Centro', 'Linha Amarela e Linha Vermelha'], ['Freguesia e Taquara', 'Estrada de Jacarepaguá']],
    vizinhos: ['Freguesia de Jacarepaguá', 'Gardênia Azul', 'Taquara', 'Cidade de Deus', 'Jacarepaguá'],
    faq: [
      ['Os condomínios do Anil pedem cadastro da equipe?', 'Muitos pedem. Avise com antecedência e nós enviamos os dados para a portaria.'],
      ['Fazem mudança do Anil para a Zona Norte?', 'Sim. O caminho mais comum é pela Linha Amarela.'],
      ['O caminhão sobe para condomínios na encosta?', 'Depende do acesso. Avaliamos pelo endereço e, se preciso, usamos um veículo menor.'],
    ],
    frete: {
      resumo: 'No Anil, os fretes mais pedidos são de móveis novos entregues em condomínios e de compras feitas na Freguesia, na Taquara e na Barra.',
      itens: 'Móveis montados, eletrodomésticos, colchões e pequenas mudanças entre condomínios.',
      polos: 'O comércio da Freguesia, o da Taquara e as lojas da Barra ficam próximos.',
      acesso: 'Quase todos os condomínios exigem cadastro do veículo e horário marcado para entregas.',
      faq: [
        ['Fazem frete da Barra para o Anil?', 'Sim. Informe a loja, o item e as regras de entrega do condomínio.'],
        ['O condomínio exige horário para frete?', 'A maioria exige. Confirme com a portaria e nos informe.'],
      ],
    },
  },
};
