// Conteúdo local da onda 1 — parte D. Mesmas regras da parte A.

export default {
  'Ricardo de Albuquerque': {
    resumo: 'Ricardo de Albuquerque fica na Zona Norte, entre Anchieta, Guadalupe, Deodoro e Costa Barros, com estação de trem no ramal de Japeri e acesso próximo à Avenida Brasil.',
    imoveis: 'O bairro é de casas, sobrados e vilas, com quintais e garagens. Há poucos prédios e alguns conjuntos residenciais.',
    relevo: 'O terreno é plano. As ruas residenciais são estreitas e a linha do trem divide o bairro, o que obriga a escolher bem por onde o caminhão entra.',
    parada: 'O caminhão para em frente à casa sempre que há espaço. Informe de que lado da linha do trem fica o imóvel, para planejarmos o acesso.',
    condominio: 'Em vilas, combine o horário de carga com os vizinhos. Em sobrados, informe a largura da escada interna e os móveis do andar de cima.',
    atencao: 'Os poucos pontos de travessia da linha férrea concentram trânsito. Saídas cedo evitam filas nesses trechos.',
    trajetos: [['Centro', 'Avenida Brasil'], ['Baixada Fluminense', 'Avenida Brasil ou acessos por Anchieta'], ['Barra da Tijuca', 'Transolímpica'], ['Madureira', 'Avenida Brasil e Estrada do Portela']],
    vizinhos: ['Anchieta', 'Guadalupe', 'Deodoro', 'Costa Barros', 'Parque Anchieta'],
    faq: [
      ['A linha do trem atrapalha a mudança em Ricardo de Albuquerque?', 'Pode atrasar nas travessias em horário de pico. Informe de que lado da linha fica o imóvel e planejamos o acesso.'],
      ['Fazem mudança de Ricardo de Albuquerque para a Baixada?', 'Sim. Os municípios vizinhos ficam perto, e a Avenida Brasil é o caminho mais usado.'],
      ['Atendem mudança pequena no bairro?', 'Sim. Para poucos itens, um veículo menor costuma ser suficiente.'],
    ],
    frete: {
      resumo: 'Em Ricardo de Albuquerque, os fretes mais comuns são de compras feitas em Madureira, Anchieta e Guadalupe e de móveis levados entre casas da região.',
      itens: 'Eletrodomésticos, camas, sofás, guarda-roupas e pequenas mudanças de cômodo.',
      polos: 'O Shopping Jardim Guadalupe e o comércio de Madureira e de Anchieta são os mais próximos.',
      acesso: 'Utilitários são os mais indicados para as ruas estreitas e para os acessos dos dois lados da linha do trem.',
      faq: [
        ['Fazem frete do Shopping Jardim Guadalupe para Ricardo de Albuquerque?', 'Sim. Informe a loja, o item e o endereço de entrega.'],
        ['Levam frete para a Baixada a partir do bairro?', 'Sim. Informe o endereço de destino.'],
      ],
    },
  },

  'Santo Cristo': {
    resumo: 'O Santo Cristo fica na Zona Portuária, entre a Gamboa, a Saúde e o Centro, e reúne a Rodoviária Novo Rio, trechos do Porto Maravilha e a subida do Morro da Providência.',
    imoveis: 'O bairro mistura casarões antigos, sobrados, prédios residenciais novos construídos com a revitalização do porto e imóveis comerciais. Nos morros, as casas têm acesso por escadarias.',
    relevo: 'A parte plana, perto da Avenida Francisco Bicalho e da Via Binário do Porto, contrasta com as ladeiras estreitas em direção à Providência, onde o caminhão não sobe.',
    parada: 'Nos prédios novos, a carga é feita na área indicada pela portaria. Nas ladeiras, o caminhão para no ponto plano mais próximo e a equipe leva os volumes a pé.',
    condominio: 'Os condomínios novos do porto costumam exigir agendamento, cadastro da equipe e proteção do elevador. Nos sobrados antigos, a escada costuma ser estreita e íngreme.',
    atencao: 'O entorno da Rodoviária e o trajeto do VLT têm restrições de parada. Confirme o ponto de carga antes da data para evitar multas e atrasos.',
    trajetos: [['Centro', 'Avenida Rodrigues Alves e Via Binário do Porto'], ['Zona Norte e Baixada', 'Avenida Brasil e Linha Vermelha'], ['Niterói', 'Ponte Rio-Niterói'], ['Zona Sul', 'Túnel Rebouças ou Aterro do Flamengo']],
    vizinhos: ['Gamboa', 'Saúde', 'Centro', 'Cidade Nova', 'São Cristóvão'],
    faq: [
      ['O caminhão chega em casas na ladeira do Santo Cristo?', 'Nas ladeiras mais estreitas, não. O caminhão para na parte plana e a equipe leva os volumes a pé, por isso informe a distância e os degraus.'],
      ['Os prédios novos do Porto Maravilha exigem agendamento?', 'A maioria exige. Confirme o dia, o horário e o cadastro da equipe com a administração.'],
      ['Fazem mudança do Santo Cristo para Niterói?', 'Sim. A Ponte Rio-Niterói fica a poucos minutos.'],
    ],
    frete: {
      resumo: 'No Santo Cristo, os fretes mais pedidos são de móveis para os prédios novos do porto e de itens retirados no Centro.',
      itens: 'Móveis montados, eletrodomésticos, colchões e pequenas mudanças entre apartamentos.',
      polos: 'O comércio do Centro, a região da Saara e as lojas da Avenida Presidente Vargas ficam próximos.',
      acesso: 'Por causa do VLT e das restrições de parada, combine o ponto exato de carga antes do frete.',
      faq: [
        ['Fazem frete do Centro para o Santo Cristo?', 'Sim. Informe a loja ou o endereço de coleta e o ponto de entrega.'],
        ['Tem restrição de parada por causa do VLT?', 'Em alguns trechos, sim. Por isso confirmamos o ponto de carga antes do frete.'],
      ],
    },
  },

  'Santa Teresa': {
    resumo: 'Santa Teresa ocupa o alto do morro entre o Centro, a Lapa, a Glória e o Rio Comprido, com ruas de paralelepípedo, trilhos do bonde e casarões. É um dos bairros mais desafiadores do Rio para mudança.',
    imoveis: 'Predominam casarões antigos, casas em terrenos em desnível e prédios baixos, muitos sem elevador. Várias casas ficam abaixo ou acima do nível da rua, com acesso por escadas.',
    relevo: 'As ruas são estreitas, íngremes, cheias de curvas e com trilhos do bonde. Caminhões grandes não circulam em boa parte do bairro, e o normal é usar veículos menores ou fazer transbordo.',
    parada: 'O ponto de parada é escolhido rua a rua, longe dos trilhos e das curvas fechadas. Quando o caminhão não chega perto, a carga é levada até um veículo menor ou até o caminhão estacionado num trecho mais largo.',
    condominio: 'Nos casarões e prédios antigos, a escada costuma ser estreita e com degraus altos. Envie fotos da escada e da entrada, porque elas definem a desmontagem e o tamanho da equipe.',
    atencao: 'A circulação do bonde e as ruas estreitas exigem carga rápida e sinalizada. Em dias de chuva, o paralelepípedo fica escorregadio, por isso vale reservar uma data alternativa.',
    trajetos: [['Centro e Lapa', 'Rua Almirante Alexandrino e ladeiras de descida'], ['Zona Sul', 'pela Glória e o Aterro do Flamengo'], ['Zona Norte', 'pelo Rio Comprido e Túnel Rebouças ou Avenida Brasil'], ['Niterói', 'Ponte Rio-Niterói']],
    vizinhos: ['Centro', 'Glória', 'Catumbi', 'Rio Comprido', 'Laranjeiras'],
    faq: [
      ['Caminhão de mudança sobe em Santa Teresa?', 'Caminhões grandes não circulam em boa parte do bairro. Usamos veículos menores ou fazemos transbordo, e escolhemos o ponto de parada pelo endereço.'],
      ['Fazem mudança de casarão com escada em Santa Teresa?', 'Sim. Envie fotos da escada e da entrada para definirmos a desmontagem e a equipe.'],
      ['O bonde atrapalha a mudança?', 'A carga precisa respeitar os trilhos e ser feita de forma rápida e sinalizada. Por isso o ponto de parada é combinado antes.'],
    ],
    frete: {
      resumo: 'Em Santa Teresa, o frete exige planejamento de acesso: a maior parte dos pedidos é de móveis e eletrodomésticos que precisam subir ladeiras estreitas e escadas.',
      itens: 'Móveis antigos e restaurados, eletrodomésticos, obras de arte e objetos de ateliê, colchões e pequenas mudanças.',
      polos: 'As compras costumam vir do Centro, da Lapa e do Catete, todos a poucos minutos de descida.',
      acesso: 'Um utilitário é quase sempre o veículo indicado. Informe se a casa fica acima ou abaixo do nível da rua.',
      faq: [
        ['Fazem frete de móvel antigo em Santa Teresa?', 'Sim. Informe as medidas e a fragilidade da peça, porque móveis antigos pedem proteção extra.'],
        ['O utilitário chega na porta da casa?', 'Na maioria das ruas, sim. Onde não chega, a equipe leva o item a pé a partir do ponto mais próximo.'],
      ],
    },
  },

  'Parada de Lucas': {
    resumo: 'Parada de Lucas fica na Zona Norte, entre Vigário Geral, Cordovil e Jardim América, com estação de trem no ramal de Saracuruna e acesso direto à Avenida Brasil.',
    imoveis: 'O bairro é formado por casas, sobrados e vilas, com alguns conjuntos residenciais. Muitos imóveis têm portão de garagem na frente.',
    relevo: 'O terreno é plano. As ruas residenciais são estreitas, e a proximidade com a Avenida Brasil facilita a saída do caminhão.',
    parada: 'O caminhão costuma parar em frente à casa. Em vilas, a parada é na rua e a equipe leva os volumes pelo corredor.',
    condominio: 'Nos conjuntos residenciais, a mudança costuma ser feita pela escada. Confirme com o síndico o horário permitido.',
    atencao: 'A Avenida Brasil, nesse trecho, tem trânsito pesado de caminhões nos horários de pico. Mudanças que saem cedo ganham tempo.',
    trajetos: [['Centro', 'Avenida Brasil'], ['Duque de Caxias', 'Avenida Brasil e Rodovia Washington Luiz'], ['Ilha do Governador', 'Avenida Brasil e Estrada do Galeão'], ['Barra da Tijuca', 'Linha Amarela ou Transcarioca']],
    vizinhos: ['Vigário Geral', 'Cordovil', 'Jardim América', 'Brás de Pina', 'Penha Circular'],
    faq: [
      ['Fazem mudança de Parada de Lucas para Duque de Caxias?', 'Sim. Duque de Caxias fica perto, e o caminho mais usado é a Avenida Brasil até a Washington Luiz.'],
      ['Atendem mudança de vila em Parada de Lucas?', 'Sim. O caminhão para na rua e a equipe leva os volumes pelo corredor da vila.'],
      ['Fazem mudança pequena no bairro?', 'Sim. Para poucos itens, um veículo menor resolve.'],
    ],
    frete: {
      resumo: 'Em Parada de Lucas, os fretes mais pedidos são de compras feitas na Penha, em Vicente de Carvalho e em Duque de Caxias, levadas para casas do bairro.',
      itens: 'Eletrodomésticos, móveis, colchões e pequenas mudanças de cômodo.',
      polos: 'O Carioca Shopping, o comércio da Penha e o centro de Duque de Caxias ficam próximos.',
      acesso: 'Utilitários atendem bem as ruas estreitas e as entradas de vila.',
      faq: [
        ['Fazem frete de Duque de Caxias para Parada de Lucas?', 'Sim. Informe a loja ou o endereço de coleta e o destino.'],
        ['Entregam dentro da vila?', 'O veículo para na rua e a equipe leva o item até a casa.'],
      ],
    },
  },

  'São Conrado': {
    resumo: 'São Conrado fica entre a Gávea, o Leblon e a Barra, ligado pela Autoestrada Lagoa-Barra e pelo Elevado do Joá. É um bairro de condomínios de alto padrão, com a Pedra da Gávea e a Pedra Bonita ao fundo.',
    imoveis: 'Predominam condomínios de prédios altos com várias torres, portaria rigorosa e elevador de serviço, e também casas em condomínios fechados. Muitos apartamentos têm móveis grandes e peças de valor.',
    relevo: 'A parte próxima da praia é plana, e os condomínios de casas sobem a encosta. As vias internas dos condomínios definem o tamanho do caminhão que pode entrar.',
    parada: 'O caminhão fica na doca ou na área de carga do condomínio. Em alguns prédios, o veículo não entra e a carga é feita na via de acesso, com autorização da portaria.',
    condominio: 'Os condomínios de São Conrado costumam exigir agendamento com antecedência, lista da equipe com documentos, proteção completa do elevador e das áreas comuns e cumprimento rigoroso de horário.',
    atencao: 'A Autoestrada Lagoa-Barra e o Elevado do Joá ficam congestionados nos horários de pico e podem ter interdições. Escolher bem o horário evita perder a janela do condomínio.',
    trajetos: [['Barra da Tijuca', 'Elevado do Joá'], ['Zona Sul', 'Autoestrada Lagoa-Barra e Túnel Zuzu Angel'], ['Centro', 'Túnel Rebouças ou Aterro do Flamengo'], ['Zona Norte', 'Túnel Rebouças e Linha Vermelha']],
    vizinhos: ['Gávea', 'Leblon', 'Itanhangá', 'Joá', 'Barra da Tijuca'],
    faq: [
      ['Os condomínios de São Conrado pedem documentos da equipe?', 'A maioria pede. Avise com antecedência e enviamos a lista com nome e documento de quem vai entrar.'],
      ['Fazem mudança de móveis de alto padrão em São Conrado?', 'Sim. Informe as peças de valor ou frágeis para prevermos embalagem e proteção específicas.'],
      ['O trânsito do Joá atrapalha a mudança para a Barra?', 'Em horário de pico, sim. Por isso combinamos a saída de acordo com a janela do condomínio.'],
    ],
    frete: {
      resumo: 'Em São Conrado, o frete mais comum é de móveis e peças de decoração entregues em condomínios com regras rígidas de entrada.',
      itens: 'Móveis de design, obras de arte, eletrodomésticos grandes, colchões e mudanças de poucos itens entre apartamentos.',
      polos: 'O Fashion Mall e as lojas do Leblon, da Gávea e da Barra concentram as compras.',
      acesso: 'Quase todos os condomínios exigem cadastro do veículo e da equipe e horário marcado para entregas.',
      faq: [
        ['Fazem frete de peça de decoração frágil em São Conrado?', 'Sim. Informe as medidas e o material para prevermos a embalagem adequada.'],
        ['O condomínio exige cadastro do veículo de frete?', 'A maioria exige. Confirme com a portaria e nos passe as regras.'],
      ],
    },
  },

  'Barros Filho': {
    resumo: 'Barros Filho fica na Zona Norte, entre Costa Barros, Guadalupe, Pavuna e Anchieta, perto da Avenida Brasil e da divisa com São João de Meriti.',
    imoveis: 'O bairro é residencial, com casas, sobrados, vilas e alguns conjuntos de prédios baixos. Muitas casas têm quintal na frente.',
    relevo: 'O relevo é plano. As ruas são estreitas, e o acesso principal é feito a partir da Avenida Brasil e das vias que ligam a Pavuna a Guadalupe.',
    parada: 'O caminhão para em frente à casa sempre que há espaço. Em vilas e ruas muito estreitas, a parada é na rua mais próxima.',
    condominio: 'Nos conjuntos de prédios baixos, a mudança é feita pela escada. Confirme com o síndico o horário de carga.',
    atencao: 'O trecho da Avenida Brasil próximo ao bairro tem trânsito pesado de caminhões nos horários de pico. Mudanças pela manhã cedo costumam render mais.',
    trajetos: [['Centro', 'Avenida Brasil'], ['São João de Meriti e Baixada', 'acessos pela Pavuna e Avenida Brasil'], ['Barra da Tijuca', 'Transolímpica ou Linha Amarela'], ['Madureira', 'Estrada do Portela']],
    vizinhos: ['Costa Barros', 'Guadalupe', 'Pavuna', 'Anchieta', 'Ricardo de Albuquerque'],
    faq: [
      ['Fazem mudança de Barros Filho para São João de Meriti?', 'Sim. O município fica na divisa e o trajeto costuma ser curto.'],
      ['Atendem prédio sem elevador em Barros Filho?', 'Sim. Informe o andar e a largura da escada para prevermos a desmontagem.'],
      ['Fazem mudança pequena em Barros Filho?', 'Sim. Para poucos itens, um veículo menor é suficiente.'],
    ],
    frete: {
      resumo: 'Em Barros Filho, os fretes mais pedidos são de compras feitas em Guadalupe, na Pavuna e em Madureira, levadas para casas do bairro.',
      itens: 'Eletrodomésticos, móveis, colchões e pequenas mudanças de cômodo.',
      polos: 'O Shopping Jardim Guadalupe e o comércio da Pavuna ficam próximos.',
      acesso: 'Utilitários atendem bem as ruas estreitas do bairro.',
      faq: [
        ['Fazem frete do Shopping Jardim Guadalupe para Barros Filho?', 'Sim. Informe a loja, o item e o endereço de entrega.'],
        ['Levam frete para a Baixada a partir de Barros Filho?', 'Sim. Informe o endereço de destino.'],
      ],
    },
  },

  'Jardim Sulacap': {
    resumo: 'O Jardim Sulacap fica na Zona Oeste, entre Realengo, Magalhães Bastos e a Vila Militar, ao pé do Maciço da Pedra Branca. É um bairro arborizado, cortado pela Avenida Marechal Fontenelle e próximo da Transolímpica.',
    imoveis: 'Predominam casas amplas de rua, muitas com garagem e quintal, além de condomínios fechados de casas e alguns prédios residenciais mais novos.',
    relevo: 'A parte baixa é plana; as ruas que sobem em direção ao maciço têm aclive. A maioria das ruas é larga o suficiente para um caminhão médio.',
    parada: 'O caminhão costuma parar em frente à casa ou entrar pela garagem. Nos condomínios fechados, a parada segue a orientação da portaria.',
    condominio: 'Nos condomínios de casas e prédios, confirme com a administração o horário permitido, o cadastro da equipe e se o caminhão pode entrar na via interna.',
    atencao: 'A Transolímpica deixa a Barra e o Recreio bem perto, e a Avenida Marechal Fontenelle concentra o trânsito local nos horários de pico.',
    trajetos: [['Barra da Tijuca e Recreio', 'Transolímpica'], ['Centro', 'Avenida Brasil'], ['Realengo e Bangu', 'Avenida Marechal Fontenelle e Avenida Santa Cruz'], ['Zona Norte', 'Avenida Brasil ou Transolímpica e Transcarioca']],
    vizinhos: ['Realengo', 'Magalhães Bastos', 'Vila Militar', 'Campo dos Afonsos', 'Taquara'],
    faq: [
      ['Fazem mudança do Jardim Sulacap para a Barra?', 'Sim. A Transolímpica liga o bairro à Barra e ao Recreio de forma direta.'],
      ['O caminhão entra nos condomínios de casas do Sulacap?', 'Depende das regras e da largura da via interna. Confirme com a portaria e nos informe.'],
      ['Fazem mudança de casa com garagem no Sulacap?', 'Sim. Quando a garagem dá acesso direto à rua, a carga costuma ser mais rápida.'],
    ],
    frete: {
      resumo: 'No Jardim Sulacap, os fretes mais pedidos são de móveis comprados em Realengo, em Bangu e na Barra e levados para casas do bairro.',
      itens: 'Móveis de sala e quarto, eletrodomésticos, móveis de jardim e colchões.',
      polos: 'O comércio de Realengo, o Bangu Shopping e as lojas da Barra, pela Transolímpica, são os mais usados.',
      acesso: 'As ruas largas e as garagens facilitam a entrega com utilitário ou caminhão pequeno.',
      faq: [
        ['Fazem frete da Barra para o Jardim Sulacap?', 'Sim. Normalmente pela Transolímpica.'],
        ['Entregam móvel de jardim no Sulacap?', 'Sim. Informe as medidas e onde o item deve ficar no terreno.'],
      ],
    },
  },
};
