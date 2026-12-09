// Reforço de texto do frete (lote 4): contexto [parágrafo] e faq [[pergunta, resposta]] por bairro.
export default {
  'Jacarepaguá': {
    contexto: 'O bairro de Jacarepaguá, que dá nome à região, se estende por áreas de condomínio, casas e galpões perto da Estrada dos Bandeirantes e de Curicica. O frete aqui mistura mudanças de família e cargas de pequenas empresas instaladas nos galpões. As distâncias internas são grandes, e o trânsito da Bandeirantes pesa no horário de pico.',
    faq: [
      ['Fazem frete para empresa em galpão de Jacarepaguá?', 'Fazemos. Informe o tipo de carga, o volume e o horário de recebimento.'],
      ['Fazem frete de Jacarepaguá para o Recreio?', 'Fazemos, pela Estrada dos Bandeirantes.'],
    ],
  },
  'Rocinha': {
    contexto: 'A Rocinha é um dos maiores bairros da cidade em população, entre a Gávea e São Conrado, com a Estrada da Gávea como via principal. Fora dela, o acesso é por becos, vielas e escadarias. O frete aqui depende do ponto exato: o veículo para na Estrada da Gávea ou numa via larga próxima, e os itens seguem a pé. Móveis grandes muitas vezes precisam ser desmontados.',
    faq: [
      ['Fazem frete dentro da Rocinha?', 'Fazemos. Descreva o caminho a pé desde a Estrada da Gávea, com fotos se possível.'],
      ['O guarda-roupa precisa ser desmontado?', 'Muitas vezes sim, por causa dos becos. Mande as medidas para avaliarmos.'],
    ],
  },
  'Portuguesa': {
    contexto: 'A Portuguesa fica na Ilha do Governador, perto do Galeão e do Jardim Guanabara, com casas, prédios baixos e a sede da Portuguesa de Desportos. O frete aqui é de mudança dentro da Ilha e de compras no Ilha Plaza e no continente. A saída pela Estrada do Galeão é rápida, mas a Linha Vermelha enche no pico.',
    faq: [
      ['Fazem frete da Portuguesa para a Tijuca?', 'Fazemos, pela Linha Vermelha. Informe o horário que prefere.'],
      ['Fazem frete de sofá dentro da Ilha?', 'Fazemos. Mande as medidas e os acessos.'],
    ],
  },
  'Ramos': {
    contexto: 'Ramos fica entre Bonsucesso, Olaria e a Maré, com casas, vilas, prédios baixos, o Piscinão e comércio perto da estação. O frete aqui é de mudança curta pela Leopoldina e de compras no comércio de Bonsucesso e da Penha. A Avenida Brasil e a Linha Amarela ficam ao lado, o que facilita fretes para toda a cidade.',
    faq: [
      ['Fazem frete de Ramos para a Ilha do Governador?', 'Fazemos, pela Linha Vermelha. É um trajeto curto.'],
      ['Fazem frete de geladeira em Ramos?', 'Fazemos. Informe o modelo e os acessos.'],
    ],
  },
  'Irajá': {
    contexto: 'Irajá é um dos maiores bairros da Zona Norte, com casas, prédios baixos, o Shopping Via Brasil e muito comércio na Avenida Monsenhor Félix. As ruas residenciais são planas e, em geral, permitem que o veículo encoste. O frete daqui vai muito para a Baixada pela Avenida Brasil e para a Vila da Penha e Vista Alegre.',
    faq: [
      ['Retiram compra no Shopping Via Brasil?', 'Retiramos. Envie o número do pedido e o horário.'],
      ['Fazem frete de Irajá para a Baixada?', 'Fazemos. Informe o endereço completo do destino.'],
    ],
  },
  'Jardim Guanabara': {
    contexto: 'O Jardim Guanabara é um dos bairros mais valorizados da Ilha do Governador, com casas grandes, prédios residenciais e a Praia da Bica. O frete aqui atende mudanças de casa e apartamento e compras no Ilha Plaza. Os prédios pedem agendamento, e algumas casas têm escadas e desníveis no terreno.',
    faq: [
      ['Fazem frete do Jardim Guanabara para a Barra?', 'Fazemos, pela Linha Vermelha e Linha Amarela.'],
      ['O prédio exige agendamento. Como fica?', 'Você agenda e nos passa a janela liberada.'],
    ],
  },
  'Madureira': {
    contexto: 'Madureira é o maior centro comercial do subúrbio, com o Mercadão, o Shopping Madureira, o Parque Madureira e ruas cheias de lojas. O frete aqui é muito de retirada de compras, e o trânsito no centro do bairro é intenso. Carga e descarga perto do Mercadão tem horário, então combinar a retirada cedo encurta o tempo.',
    faq: [
      ['Retiram compra no Mercadão de Madureira?', 'Retiramos. Combine com a loja o horário e nos passe o endereço.'],
      ['Qual o melhor horário em Madureira?', 'Cedo, antes do movimento do comércio.'],
    ],
  },
  'Praia da Bandeira': {
    contexto: 'A Praia da Bandeira é um bairro pequeno da Ilha do Governador, à beira da baía, entre o Cocotá e a Ribeira, com casas antigas e ruas tranquilas. O frete aqui é de mudança dentro da Ilha e de compras no Ilha Plaza. Muitas ruas são estreitas, então o veículo para onde há espaço para manobrar.',
    faq: [
      ['Fazem frete da Praia da Bandeira para o Cacuia?', 'Fazemos. É bem perto.'],
      ['Minha rua é estreita. O caminhão entra?', 'Mande uma foto. Se não der, usamos veículo menor.'],
    ],
  },
  'Honório Gurgel': {
    contexto: 'Honório Gurgel fica entre Rocha Miranda, Marechal Hermes e Guadalupe, com casas, vilas e ruas residenciais perto da linha do trem. O frete aqui é de mudança curta e de compras em Madureira e no Shopping Jardim Guadalupe. A Avenida Brasil fica perto, para fretes para a Baixada. Em vilas, diga quantas casas há até a sua.',
    faq: [
      ['Fazem frete de Honório Gurgel para Madureira?', 'Fazemos. É perto.'],
      ['Fazem frete de cama box?', 'Fazemos. Informe o tamanho e os acessos.'],
    ],
  },
  'Pavuna': {
    contexto: 'A Pavuna fica no limite com São João de Meriti, com o terminal do metrô, comércio forte e muitas casas e conjuntos. O frete aqui cruza muito a divisa com a Baixada e traz compras do comércio local. A Avenida Brasil e a Dutra ficam perto, e o horário de pico pesa bastante.',
    faq: [
      ['Fazem frete da Pavuna para São João de Meriti?', 'Fazemos. É perto.'],
      ['Retiram compra no comércio da Pavuna?', 'Retiramos. Envie o endereço da loja e o horário.'],
    ],
  },
  'Paciência': {
    contexto: 'Paciência fica entre Santa Cruz, Cosmos e Campo Grande, com casas, conjuntos, sítios e ruas residenciais ao longo da linha do trem. O frete aqui vai para Campo Grande, Santa Cruz e a Baixada. Algumas ruas são de terra ou de calçamento irregular; uma foto ajuda a definir o veículo.',
    faq: [
      ['Fazem frete de Paciência para Santa Cruz?', 'Fazemos. É perto.'],
      ['Fazem frete de Paciência para a Zona Norte?', 'Fazemos, pela Avenida Brasil.'],
    ],
  },
  'Pitangueiras': {
    contexto: 'Pitangueiras é um bairro pequeno da Ilha do Governador, entre o Cocotá, a Praia da Bandeira e o Zumbi, com casas e ruas tranquilas perto da baía. O frete aqui é de mudança dentro da Ilha e de compras no Ilha Plaza e no continente.',
    faq: [
      ['Fazem frete de Pitangueiras para o continente?', 'Fazemos, pela Linha Vermelha. Informe o horário.'],
      ['Fazem frete de um móvel só?', 'Fazemos. Mande foto, medidas e os dois endereços.'],
    ],
  },
  'Vila da Penha': {
    contexto: 'A Vila da Penha tem prédios residenciais, casas e comércio forte no Largo do Bicão e na Avenida Brás de Pina. O frete aqui é de mudança entre prédios, de compras no Carioca Shopping e de móveis planejados. Os prédios pedem agendamento de elevador, e as ruas comerciais enchem no fim da tarde.',
    faq: [
      ['Retiram compra no Carioca Shopping?', 'Retiramos. É perto. Envie o número do pedido.'],
      ['O prédio pede agendamento. Como fica?', 'Você agenda e nos passa a janela liberada.'],
    ],
  },
  'Colégio': {
    contexto: 'O Colégio fica entre Irajá, Coelho Neto e Rocha Miranda, com casas, conjuntos e o terminal de metrô. O frete aqui é de mudança curta e de compras no Shopping Via Brasil e em Madureira. As ruas residenciais são planas e permitem boa aproximação do veículo. A Avenida Brasil fica perto, para fretes à Baixada.',
    faq: [
      ['Fazem frete do Colégio para Irajá?', 'Fazemos. É bem perto.'],
      ['Fazem frete de máquina de lavar?', 'Fazemos. Informe o modelo e os acessos.'],
    ],
  },
  'Camorim': {
    contexto: 'O Camorim fica entre Jacarepaguá e o Recreio, com condomínios novos, áreas verdes e o acesso ao Parque Estadual da Pedra Branca. O frete aqui é muito de condomínio, com portaria, agendamento e elevador de serviço. A Estrada dos Bandeirantes concentra o trânsito no pico.',
    faq: [
      ['Fazem frete do Camorim para a Barra?', 'Fazemos. Informe o horário para evitarmos o pico.'],
      ['O condomínio pede cadastro da equipe?', 'Se pedir, enviamos os dados antes do frete.'],
    ],
  },
  'Higienópolis': {
    contexto: 'Higienópolis fica entre Bonsucesso, Inhaúma, Del Castilho e Manguinhos, com casas, vilas e prédios baixos. O frete aqui é de mudança curta e de compras no Shopping Nova América e no comércio de Bonsucesso. A Avenida dos Democráticos e a Linha Amarela facilitam o acesso. Em vilas, o veículo para na rua e os itens seguem pelo corredor.',
    faq: [
      ['Fazem frete de Higienópolis para o Méier?', 'Fazemos. É perto.'],
      ['Retiram compra no Nova América?', 'Retiramos. Envie o número do pedido.'],
    ],
  },
  'Vila Militar': {
    contexto: 'A Vila Militar reúne quartéis, vilas residenciais de militares e ruas organizadas, entre Deodoro, Magalhães Bastos e o Campo dos Afonsos. O frete aqui atende muito transferências, com data marcada. A entrada em algumas áreas pede identificação da equipe e do veículo. Avise com antecedência para organizarmos tudo.',
    faq: [
      ['A entrada exige identificação?', 'Em algumas áreas, sim. Diga quais dados a portaria pede.'],
      ['Fazem frete por transferência?', 'Fazemos. Informe a data limite o quanto antes.'],
    ],
  },
  'Inhaúma': {
    contexto: 'Inhaúma fica entre Del Castilho, Engenho da Rainha e Higienópolis, com casas, conjuntos e ruas residenciais perto da Avenida Pastor Martin Luther King Jr. O frete aqui é de mudança curta e de compras no NorteShopping e no Nova América. A Linha Amarela fica perto, o que facilita fretes para Jacarepaguá e a Barra.',
    faq: [
      ['Fazem frete de Inhaúma para Bonsucesso?', 'Fazemos. É perto.'],
      ['Fazem frete aos sábados?', 'Conforme a disponibilidade. Informe a data.'],
    ],
  },
  'São Francisco Xavier': {
    contexto: 'São Francisco Xavier fica entre o Maracanã, o Rocha e o Méier, com prédios antigos, casas e a estação de trem. O frete aqui é de mudança curta para a Grande Tijuca e a Grande Méier e de compras no Méier.',
    faq: [
      ['Fazem frete de São Francisco Xavier para a Tijuca?', 'Fazemos. É perto.'],
      ['O prédio não tem elevador. Como fica?', 'Informe o andar e mande foto da escada.'],
    ],
  },
  'Paquetá': {
    contexto: 'Paquetá não tem trânsito de carros: os itens atravessam de barca a partir da Praça XV e seguem por carrinhos dentro da ilha. Por isso, o frete é planejado em etapas, com horário da barca e limite de volume combinados antes.',
    faq: [
      ['Como funciona o frete para Paquetá?', 'Levamos os itens até a Praça XV, eles atravessam de barca e seguem por carrinho na ilha. Planejamos o horário com você.'],
    ],
  },
  'Guadalupe': {
    contexto: 'Guadalupe tem o Shopping Jardim Guadalupe, conjuntos residenciais e casas, perto da Avenida Brasil. O frete aqui é de compras no shopping e de mudança para Deodoro, Anchieta e a Baixada. Nos conjuntos, informe o bloco e o andar, e se há escada estreita entre os pavimentos.',
    faq: [
      ['Retiram compra no Shopping Jardim Guadalupe?', 'Retiramos. Envie o número do pedido.'],
      ['Fazem frete de Guadalupe para a Baixada?', 'Fazemos. Informe o destino completo.'],
    ],
  },
  'Ilha de Guaratiba': {
    contexto: 'A Ilha de Guaratiba tem sítios, casas e ruas longas, algumas de terra, entre Guaratiba e Campo Grande. O frete aqui atende móveis de casa grande e compras de Campo Grande; uma foto do acesso ajuda a escolher o veículo.',
    faq: [
      ['A rua é de terra. O frete chega?', 'Normalmente sim. Mande uma foto do acesso.'],
      ['Fazem frete para Campo Grande?', 'Fazemos. É o trajeto mais comum.'],
    ],
  },
  'Vicente de Carvalho': {
    contexto: 'Vicente de Carvalho tem o Carioca Shopping, a estação do metrô e muitas casas e prédios baixos. O frete aqui é muito de retirada no shopping e de mudança para Irajá, Vila da Penha e Vila Kosmos. A Avenida Vicente de Carvalho concentra o trânsito no fim da tarde, então o frete rende mais pela manhã.',
    faq: [
      ['Retiram compra no Carioca Shopping?', 'Retiramos. Envie o número do pedido e o horário.'],
    ],
  },
  'Maré': {
    contexto: 'A Maré reúne várias comunidades entre a Avenida Brasil, a Linha Vermelha e a Linha Amarela. Fora das vias principais, o acesso é por ruas estreitas, e o veículo para onde há espaço; descreva o caminho no pedido. Fotos do caminho ajudam a definir a equipe e o tempo necessário.',
    faq: [
      ['Fazem frete na Maré?', 'Fazemos. Descreva o acesso do ponto de parada até a casa.'],
    ],
  },
  'Sepetiba': {
    contexto: 'Sepetiba fica à beira da baía, depois de Santa Cruz, com casas, casas de veraneio e ruas residenciais. Pela distância, informe o endereço completo para um orçamento preciso. Muitas casas têm quintal amplo e portão largo, o que facilita o carregamento de móveis grandes.',
    faq: [
      ['Fazem frete de Sepetiba para Campo Grande?', 'Fazemos, por Santa Cruz.'],
      ['Fazem frete para casa de praia?', 'Fazemos. Informe os acessos.'],
    ],
  },
  'Cordovil': {
    contexto: 'Cordovil fica entre Brás de Pina, Parada de Lucas e o Jardim América, com casas, conjuntos e acesso pela Avenida Brasil. O frete aqui é de mudança curta e para a Baixada. Nas ruas internas, o veículo para onde há espaço, e a equipe completa o trajeto a pé até o portão.',
    faq: [
      ['Fazem frete de Cordovil para Caxias?', 'Fazemos. É perto.'],
      ['Fazem frete de sofá?', 'Fazemos. Mande as medidas.'],
    ],
  },
  'Curicica': {
    contexto: 'Curicica fica entre Jacarepaguá, a Taquara e a Barra Olímpica, com condomínios, casas e galpões. O frete aqui é de mudança entre condomínios e de cargas de pequenas empresas. A Transolímpica e a Avenida Abelardo Bueno fazem a ligação com a Barra e Deodoro.',
    faq: [
      ['Fazem frete de Curicica para a Barra?', 'Fazemos, pela Transolímpica ou Abelardo Bueno.'],
      ['Fazem frete para galpão?', 'Fazemos. Informe a carga e o horário.'],
    ],
  },
  'Centro': {
    contexto: 'No Centro, o frete depende do prédio e da rua: muitos endereços têm horário de carga e descarga, e ruas de pedestres e o VLT pedem combinar o ponto de parada antes. Prédios comerciais costumam liberar a mudança à noite ou no fim de semana, e pedem a lista da equipe com antecedência.',
    faq: [
      ['Fazem frete de escritório no Centro?', 'Fazemos. Informe o andar e o horário liberado pelo prédio.'],
    ],
  },
};
