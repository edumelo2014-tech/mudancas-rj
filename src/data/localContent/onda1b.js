// Conteúdo local da onda 1 — parte B. Mesmas regras da parte A.

export default {
  'Gericinó': {
    resumo: 'Gericinó é um bairro da Zona Oeste entre Bangu, Padre Miguel e a divisa com a Baixada Fluminense. Boa parte da área é ocupada pelo Campo de Instrução do Exército e por terrenos institucionais, e as residências ficam concentradas nas ruas próximas de Bangu.',
    imoveis: 'As moradias são principalmente casas e pequenos conjuntos residenciais, com poucas construções verticais. Muitas casas têm portão de garagem, o que facilita a aproximação do caminhão.',
    relevo: 'O terreno é plano perto de Bangu e sobe em direção à Serra do Mendanha. As ruas residenciais são largas o suficiente para um caminhão médio na maior parte dos endereços.',
    parada: 'O caminhão costuma parar diretamente em frente à casa. Em áreas próximas a terrenos institucionais, siga a sinalização de acesso e evite portões de serviço.',
    condominio: 'Nos conjuntos residenciais, confirme com o síndico ou a associação o horário para mudança e se o caminhão pode entrar na via interna.',
    atencao: 'A Avenida Brasil passa perto e é o eixo de saída tanto para o Centro quanto para a Baixada. O trânsito pesa nos horários de pico, principalmente no sentido Centro pela manhã.',
    trajetos: [['Bangu e Campo Grande', 'Avenida Santa Cruz e Avenida Brasil'], ['Centro', 'Avenida Brasil'], ['Nilópolis e Mesquita', 'acessos pela divisa com a Baixada'], ['Barra da Tijuca', 'Transolímpica']],
    vizinhos: ['Bangu', 'Padre Miguel', 'Senador Camará', 'Realengo'],
    faq: [
      ['Fazem mudança de Gericinó para a Baixada Fluminense?', 'Sim. Gericinó fica na divisa com Nilópolis e Mesquita, e o trajeto costuma ser curto. Informe o endereço de destino para definirmos o caminho.'],
      ['O caminhão grande entra nas ruas de Gericinó?', 'Na maior parte das ruas residenciais, sim. Para endereços em aclive perto da serra, avaliamos pelo local exato.'],
      ['Atendem mudança de Gericinó para a Barra?', 'Sim. A Transolímpica é o caminho mais direto para a Barra e para o Recreio.'],
    ],
    frete: {
      resumo: 'Em Gericinó, os fretes mais pedidos são de móveis e eletrodomésticos comprados no comércio de Bangu e levados para casas do bairro ou da Baixada próxima.',
      itens: 'Geladeiras, camas, guarda-roupas, sofás e compras de lojas, além de pequenas mudanças de cômodo.',
      polos: 'O Bangu Shopping e o comércio da Rua Francisco Real, em Bangu, são os pontos de retirada mais próximos.',
      acesso: 'Utilitário ou caminhão pequeno atende a maioria dos fretes, com parada direta em frente à casa.',
      faq: [
        ['Fazem frete do Bangu Shopping para Gericinó?', 'Sim. Informe a loja, o horário de liberação do produto e o endereço de entrega.'],
        ['Levam frete de Gericinó para Nilópolis?', 'Sim. Por ser na divisa, o trajeto costuma ser curto.'],
      ],
    },
  },

  'Vila Kosmos': {
    resumo: 'A Vila Kosmos é um bairro residencial tranquilo entre Vicente de Carvalho, Vila da Penha, Irajá e Brás de Pina, perto da estação Vicente de Carvalho do metrô e do Carioca Shopping.',
    imoveis: 'Predominam casas amplas, muitas com garagem e quintal, e há alguns prédios baixos. O padrão das casas é de dois pavimentos em boa parte das ruas.',
    relevo: 'O bairro é plano, com ruas arborizadas e de trânsito local. Na maioria dos endereços, o caminhão consegue parar em frente ao portão.',
    parada: 'Com garagem na frente, a carga costuma ser feita pelo portão da garagem. Sem garagem, o caminhão para no meio-fio, em frente à casa.',
    condominio: 'Nas casas de dois andares, a escada interna define se camas e guarda-roupas precisam ser desmontados. Envie uma foto da escada.',
    atencao: 'O entorno do Carioca Shopping e da Avenida Vicente de Carvalho fica carregado nos fins de semana e no fim da tarde. Dentro do bairro, o trânsito é tranquilo.',
    trajetos: [['Centro', 'Avenida Brasil'], ['Barra da Tijuca', 'Linha Amarela ou Transcarioca'], ['Ilha do Governador', 'Avenida Brasil e Estrada do Galeão'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Vila da Penha', 'Vicente de Carvalho', 'Irajá', 'Brás de Pina', 'Penha Circular'],
    faq: [
      ['Fazem mudança de casa de dois andares na Vila Kosmos?', 'Sim. Informe a largura da escada interna e quais móveis estão no andar de cima.'],
      ['O caminhão pode carregar pela garagem?', 'Sim, quando a garagem dá acesso direto à rua. Isso costuma agilizar a carga.'],
      ['Atendem mudança da Vila Kosmos para a Zona Oeste?', 'Sim. A Transcarioca e a Avenida Brasil são os caminhos mais usados.'],
    ],
    frete: {
      resumo: 'Na Vila Kosmos, o frete mais comum é de móveis e eletrodomésticos comprados no Carioca Shopping e no comércio de Vicente de Carvalho.',
      itens: 'Eletrodomésticos, móveis de sala e quarto, colchões e itens de decoração grandes.',
      polos: 'O Carioca Shopping e as lojas da Avenida Vicente de Carvalho ficam a poucos minutos.',
      acesso: 'As ruas planas e as garagens na frente das casas facilitam a entrega com utilitário ou caminhão pequeno.',
      faq: [
        ['Pegam compra no Carioca Shopping e entregam na Vila Kosmos?', 'Sim. Informe a loja e o horário em que o produto estará liberado.'],
        ['Fazem frete de colchão na Vila Kosmos?', 'Sim. Envie as medidas e informe se o colchão precisa subir escada.'],
      ],
    },
  },

  'Engenheiro Leal': {
    resumo: 'Engenheiro Leal é um dos menores bairros da Zona Norte, encaixado entre Cascadura, Cavalcanti e Madureira. É um bairro só de ruas residenciais, perto da linha do trem e do comércio de Cascadura.',
    imoveis: 'Os imóveis são casas, sobrados e vilas, quase sem prédios. Muitas casas são geminadas, com acesso direto pela calçada.',
    relevo: 'O terreno é plano, mas as ruas são curtas e estreitas, e algumas são sem saída. Manobrar um caminhão grande pode ser difícil.',
    parada: 'Em ruas sem saída, o caminhão entra de ré ou para na esquina, conforme o espaço. Uma foto da rua ajuda a escolher o porte do veículo.',
    condominio: 'Nas vilas, combine com os vizinhos o horário da carga e mantenha o corredor livre. Em sobrados, informe a largura da escada interna.',
    atencao: 'O movimento de Cascadura e de Madureira afeta os acessos ao bairro no horário comercial. Mudanças cedo pela manhã costumam ser mais tranquilas.',
    trajetos: [['Cascadura e Madureira', 'ruas internas'], ['Centro', 'Avenida Brasil'], ['Barra da Tijuca', 'Linha Amarela'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Cascadura', 'Cavalcanti', 'Madureira', 'Campinho', 'Quintino Bocaiuva'],
    faq: [
      ['A rua é sem saída. O caminhão consegue entrar?', 'Depende do comprimento e da largura da rua. Mande uma foto e escolhemos um veículo que consiga manobrar ou carregamos a partir da esquina.'],
      ['Fazem pequenas mudanças em Engenheiro Leal?', 'Sim. Para poucos itens, um veículo menor resolve e manobra melhor nas ruas estreitas.'],
      ['Atendem mudança de Engenheiro Leal para Madureira?', 'Sim, são bairros vizinhos e o trajeto é curto.'],
    ],
    frete: {
      resumo: 'Em Engenheiro Leal, os fretes mais pedidos são de compras feitas em Cascadura e Madureira e de móveis levados entre casas da vizinhança.',
      itens: 'Sofás, camas, máquinas de lavar, geladeiras e pequenas mudanças de cômodo.',
      polos: 'O comércio de Cascadura e o de Madureira ficam a poucos minutos.',
      acesso: 'Utilitários são os mais indicados para as ruas curtas e sem saída do bairro.',
      faq: [
        ['Fazem frete de Cascadura para Engenheiro Leal?', 'Sim. Informe a loja, o item e o endereço de entrega.'],
        ['O utilitário entra em rua sem saída?', 'Na maioria dos casos, sim, por ser um veículo menor.'],
      ],
    },
  },

  'Lins de Vasconcelos': {
    resumo: 'O Lins de Vasconcelos fica na encosta da Serra dos Pretos Forros, entre o Méier, o Engenho Novo e o Cachambi. A parte baixa é plana e próxima do comércio do Méier; a parte alta tem ruas em forte subida.',
    imoveis: 'O bairro mistura casas antigas, sobrados e prédios residenciais de médio porte, alguns com elevador. Na parte alta, as casas costumam ter acesso por escadarias ou rampas.',
    relevo: 'As ruas que sobem para a serra têm aclive forte e curvas. Nesses trechos, o caminhão grande pode não subir, e usamos um veículo menor ou fazemos o transbordo a partir da parte baixa.',
    parada: 'Na parte baixa, o caminhão para em frente ao imóvel. Na parte alta, avaliamos a parada no trecho mais plano da rua e, quando há escadaria, a distância até a casa.',
    condominio: 'Nos prédios com elevador, confirme a reserva e o horário com a administração. Nos prédios sem elevador, informe o andar e a largura da escada.',
    atencao: 'Em dias de chuva, as ruas íngremes ficam escorregadias e a carga fica mais lenta. Vale ter uma data alternativa para mudanças na parte alta.',
    trajetos: [['Méier', 'ruas internas'], ['Centro', 'Avenida Brasil ou pelo Engenho Novo'], ['Barra da Tijuca', 'Linha Amarela'], ['Tijuca', 'pelo Grajaú ou pelo Engenho Novo']],
    vizinhos: ['Méier', 'Engenho Novo', 'Cachambi', 'Água Santa', 'Todos os Santos'],
    faq: [
      ['O caminhão sobe até a parte alta do Lins?', 'Em ruas muito íngremes, nem sempre. Nesses casos usamos um veículo menor ou fazemos a carga a partir do trecho mais plano.'],
      ['Fazem mudança de casa com escadaria no Lins?', 'Sim. Informe quantos degraus há entre a rua e a casa, para prevermos a equipe necessária.'],
      ['Atendem mudança do Lins para o Méier?', 'Sim. São bairros vizinhos, e o tempo maior costuma ser o da carga.'],
    ],
    frete: {
      resumo: 'Com o comércio da Rua Dias da Cruz, no Méier, ao lado, o Lins de Vasconcelos tem muitos pedidos de frete de móveis e eletrodomésticos comprados ali.',
      itens: 'Eletrodomésticos, camas, sofás, móveis de escritório e compras de lojas do Méier.',
      polos: 'As lojas da Rua Dias da Cruz e das ruas próximas, no Méier, são os principais pontos de retirada.',
      acesso: 'Para a parte alta do bairro, um utilitário sobe com mais segurança do que um caminhão.',
      faq: [
        ['Fazem frete do Méier para a parte alta do Lins?', 'Sim. Informe a rua de destino, porque nas mais íngremes usamos um veículo menor.'],
        ['Entregam geladeira em casa com escadaria?', 'Sim. Informe o número de degraus para definirmos quantas pessoas vão carregar.'],
      ],
    },
  },

  'Magalhães Bastos': {
    resumo: 'Magalhães Bastos fica na Zona Oeste, entre Realengo, a Vila Militar, Deodoro e o Jardim Sulacap, com estação de trem no ramal de Santa Cruz e acesso rápido à Avenida Brasil e à Transolímpica.',
    imoveis: 'É um bairro de casas, vilas e conjuntos residenciais, com poucos prédios. Muitos imóveis estão perto de áreas militares e têm ruas largas na frente.',
    relevo: 'O terreno é plano em quase todo o bairro. Ruas largas permitem a parada do caminhão em frente à maioria das casas.',
    parada: 'O caminhão para no meio-fio, em frente ao imóvel. Nos conjuntos residenciais, a parada é na via interna, conforme orientação do condomínio.',
    condominio: 'Nos conjuntos com administração, confirme o horário permitido e se o caminhão pode entrar. Nas vilas, combine com os vizinhos o uso do corredor.',
    atencao: 'Perto das áreas militares, alguns acessos têm controle e horários próprios. Use sempre as entradas residenciais indicadas.',
    trajetos: [['Barra da Tijuca e Recreio', 'Transolímpica'], ['Centro', 'Avenida Brasil'], ['Campo Grande', 'Avenida Brasil ou Avenida Santa Cruz'], ['Baixada Fluminense', 'Avenida Brasil']],
    vizinhos: ['Realengo', 'Vila Militar', 'Deodoro', 'Jardim Sulacap', 'Padre Miguel'],
    faq: [
      ['Fazem mudança de Magalhães Bastos para a Barra?', 'Sim. A Transolímpica liga a região à Barra e ao Recreio de forma direta.'],
      ['O caminhão entra nos conjuntos residenciais?', 'Depende das regras de cada conjunto. Confirme com a administração e nos informe.'],
      ['Atendem mudança pequena em Magalhães Bastos?', 'Sim. Para poucos itens, um veículo menor costuma ser suficiente.'],
    ],
    frete: {
      resumo: 'Em Magalhães Bastos, os fretes mais pedidos são de compras feitas no comércio de Realengo e de Bangu e de móveis levados entre casas da região.',
      itens: 'Móveis, eletrodomésticos, colchões e pequenas mudanças de cômodo.',
      polos: 'O comércio de Realengo e o Bangu Shopping ficam próximos.',
      acesso: 'As ruas largas facilitam a entrega com utilitário ou caminhão pequeno em frente à casa.',
      faq: [
        ['Fazem frete de Realengo para Magalhães Bastos?', 'Sim. Informe o item, a loja ou o endereço de coleta e o destino.'],
        ['Levam frete de Magalhães Bastos para a Barra?', 'Sim, normalmente pela Transolímpica.'],
      ],
    },
  },

  'Olaria': {
    resumo: 'Olaria fica na Leopoldina, entre Ramos, Penha, Bonsucesso e o Complexo do Alemão, com estação de trem no ramal de Saracuruna e saída para a Avenida Brasil.',
    imoveis: 'O bairro tem casas antigas, sobrados, vilas e prédios residenciais de médio porte, alguns com elevador. Há também imóveis comerciais misturados às residências.',
    relevo: 'A parte próxima da linha do trem e da Avenida Brasil é plana; em direção ao Complexo do Alemão, as ruas sobem. As ruas residenciais são estreitas em vários trechos.',
    parada: 'Nas ruas planas, o caminhão para em frente ao imóvel. Nos trechos em subida, avaliamos o porte do veículo e a parada pela foto da rua.',
    condominio: 'Nos prédios com elevador, confirme a reserva e as regras de proteção com a administração. Nos sem elevador, informe o andar e a largura da escada.',
    atencao: 'A travessia da linha do trem e a Rua Uranos concentram trânsito no horário de pico. Planejar a saída fora desses horários evita atrasos.',
    trajetos: [['Centro', 'Avenida Brasil'], ['Ilha do Governador', 'Avenida Brasil e Linha Vermelha'], ['Barra da Tijuca', 'Linha Amarela'], ['Baixada Fluminense', 'Avenida Brasil e Rodovia Washington Luiz']],
    vizinhos: ['Ramos', 'Penha', 'Bonsucesso', 'Penha Circular', 'Inhaúma'],
    faq: [
      ['Fazem mudança de Olaria para Duque de Caxias?', 'Sim. O caminho mais usado é a Avenida Brasil até a Rodovia Washington Luiz.'],
      ['Atendem prédio sem elevador em Olaria?', 'Sim. Informe o andar e a largura da escada para prevermos a desmontagem dos móveis.'],
      ['A rua tem subida. Isso muda o orçamento?', 'Pode mudar o porte do veículo e o tempo de carga. Mande uma foto da rua.'],
    ],
    frete: {
      resumo: 'Olaria fica perto do comércio de Bonsucesso, de Ramos e da Penha, e muitos pedidos de frete do bairro são compras retiradas nesses pontos.',
      itens: 'Eletrodomésticos, móveis, material de construção em pequena quantidade e mudanças de poucos itens.',
      polos: 'O comércio de Bonsucesso, o de Ramos e o da Penha são os mais próximos.',
      acesso: 'Utilitários passam com mais facilidade pelas ruas estreitas e pelos trechos em subida.',
      faq: [
        ['Fazem frete de Bonsucesso para Olaria?', 'Sim. Informe a loja, o item e o endereço de entrega.'],
        ['Transportam material de obra em pequena quantidade?', 'Sim, desde que embalado e dentro da capacidade do veículo combinado.'],
      ],
    },
  },

  'Cocotá': {
    resumo: 'O Cocotá fica na Ilha do Governador, entre a Praia da Bandeira, os Bancários, a Freguesia e Pitangueiras, e tem o terminal das barcas que liga a ilha à Praça XV.',
    imoveis: 'O bairro tem prédios residenciais de médio porte, muitos com elevador, e casas e sobrados nas ruas internas. Perto da orla e do terminal, há imóveis comerciais.',
    relevo: 'O terreno é quase todo plano. A circulação se concentra nas vias principais da ilha, e as ruas internas são estreitas.',
    parada: 'Nos prédios, o caminhão para em frente à portaria ou na vaga de carga indicada. Nas casas, a parada é em frente ao imóvel.',
    condominio: 'Os prédios do Cocotá costumam pedir agendamento da mudança com a administração e reserva do elevador de serviço. Confirme as regras na origem e no destino.',
    atencao: 'Toda entrada e saída da Ilha do Governador passa pela Estrada do Galeão, que fica congestionada nos horários de pico. Mudanças para fora da ilha rendem mais quando saem cedo.',
    trajetos: [['Centro', 'Estrada do Galeão e Linha Vermelha'], ['Barra da Tijuca', 'Linha Vermelha e Linha Amarela'], ['Baixada Fluminense', 'Estrada do Galeão e Avenida Brasil'], ['Outros bairros da Ilha', 'vias internas da Ilha do Governador']],
    vizinhos: ['Praia da Bandeira', 'Bancários', 'Freguesia da Ilha do Governador', 'Pitangueiras', 'Cacuia'],
    faq: [
      ['A Estrada do Galeão atrasa muito a mudança?', 'No horário de pico, sim. Saindo cedo, o deslocamento para fora da ilha fica bem mais previsível.'],
      ['Os prédios do Cocotá exigem agendamento?', 'A maioria exige. Confirme o dia, o horário e a reserva do elevador com a administração.'],
      ['Fazem mudança entre bairros da Ilha do Governador?', 'Sim. Dentro da ilha o trajeto é curto, e o tempo maior fica na carga e na descarga.'],
    ],
    frete: {
      resumo: 'No Cocotá, os fretes mais pedidos são de compras de lojas da própria ilha e de móveis trazidos de fora pela Estrada do Galeão.',
      itens: 'Móveis, eletrodomésticos, colchões e pequenas mudanças entre apartamentos da ilha.',
      polos: 'O comércio do Cocotá e da Estrada do Cacuia e o Ilha Plaza Shopping, no Jardim Guanabara, ficam próximos.',
      acesso: 'Nos prédios, confirme o horário permitido para entregas e se o elevador comporta o item.',
      faq: [
        ['Fazem frete do Ilha Plaza para o Cocotá?', 'Sim. Informe a loja, o item e o horário de liberação.'],
        ['Trazem móvel de fora da ilha para o Cocotá?', 'Sim. O trajeto é feito pela Estrada do Galeão, e o horário de saída influencia o prazo.'],
      ],
    },
  },
};
