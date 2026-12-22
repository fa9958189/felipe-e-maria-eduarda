/* ==========================================================================
   CONFIGURAÇÃO DO ÁLBUM DIGITAL — Araguaína, Tocantins
   ========================================================================== */

window.DEFAULT_ALBUM_CONFIG = {
  person1: 'Felipe',
  person2: 'Maria Eduarda',
  /* Capa: foto do casal e versículo */
  coverPhotoUrl: 'img/foto-0727.jpg',
  coverVerse:
    'Aonde quer que tu fores, irei eu; e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, e o teu Deus é o meu Deus.',
  coverVerseRef: 'Rute 1:16',

  /* Música de fundo (YouTube) — começa no primeiro toque na página */
  music: {
    youtubeId: 'T9oUj8G1LJY',
    title: "If Ain't Got You",
    artist: 'Rainsomn'
  },

  /* Data do casamento (mostrada na capa) */
  weddingDateISO: '2022-12-23T00:00:00',

  /* Contador "Juntos há...", envelope e cadeado contam a partir do casamento */
  startDateISO: '2022-12-23T00:00:00',
  startDateFormatted: '23 de dezembro de 2022',
  startDateTimeFormatted: 'desde 23 de dezembro de 2022',
  startDateShort: '23.12.2022',

  clockQuote:
    'O tempo passou e só confirmou o que a gente já sentia lá no começo: era mesmo pra ser.',

  storyChurch: {
    caption: 'o primeiro olhar',
    date: 'Na igreja · Araguaína, TO',
    location: 'Porta lateral da igreja',
    text:
      'A primeira vez que eu te vi foi na igreja. Você estava com um vestido muito lindo, e enquanto o culto acontecia lá dentro, eu fiquei do lado de fora, na porta lateral, apenas admirando a sua beleza. Foi ali, em silêncio, que eu me apaixonei por você.',
    imageUrl: 'img/foto-0474.jpg'
  },

  storyFirstDate: {
    caption: 'nosso primeiro encontro',
    date: 'No dia seguinte ao pedido',
    location: 'Shake Mix · Bairro São João',
    text:
      'Depois daquele olhar inesquecível, eu te chamei para namorar — e você disse sim. No dia seguinte, saímos do bairro Cidade Nova até o bairro São João para tomar um milkshake no Shake Mix. Um encontro simples, doce e mágico que ficou guardado para sempre.',
    imageUrl: 'img/foto-0727.jpg'
  },

  letter: {
    salutation: 'Meu amor, Maria Eduarda',
    body:
      'Desde o instante em que eu te vi naquela igreja, com aquele vestido lindo, enquanto eu te olhava da porta lateral, meu coração soube que você era diferente de tudo.\n\n' +
      'Depois veio o nosso pedido de namoro e, logo no dia seguinte, aquele milkshake no Shake Mix, lá no bairro São João — o primeiro de tantos capítulos lindos que estamos vivendo juntos.\n\n' +
      'Eu estava completamente apaixonado pelo seu jeito de ser, pelo seu sorriso, pela sua alegria que me contagia e me deixa empolgado, e pela sua beleza, que me deixa sem rumo.\n\n' +
      'Logo depois, começamos a nos preparar para o maior acontecimento das nossas vidas: o nosso casamento. Eu me lembro de que não tínhamos praticamente nada, nenhum recurso para bancar coisa alguma — mas tínhamos fé, e isso bastava.\n\n' +
      'Deus sempre foi o suficiente na nossa vida. Ele sempre foi a nossa rocha e tudo de que precisávamos. E o maior presente que eu tenho é Deus ter permitido que eu encontrasse você. Quanto mais o tempo passa, mais eu te amo.\n\n' +
      'Guardei neste livro um pedacinho da nossa história para que você possa folhear sempre que quiser lembrar o quanto eu te amo.',
    signature: 'Para sempre seu,\nFelipe'
  },

  chapters: [
    { roman: 'I', title: 'Juntos há...', pageNumber: 3, targetPage: 2 },
    { roman: 'II', title: 'O primeiro olhar', pageNumber: 4, targetPage: 3 },
    { roman: 'III', title: 'Nosso primeiro encontro', pageNumber: 5, targetPage: 4 },
    { roman: 'IV', title: 'O mapa da nossa história', pageNumber: 6, targetPage: 5 },
    { roman: 'V', title: 'Uma carta pra você', pageNumber: 7, targetPage: 6 },
    { roman: 'VI', title: 'O nosso mural', pageNumber: 8, targetPage: 7 },
    { roman: 'VII', title: 'As promessas', pageNumber: 9, targetPage: 8 }
  ],

  muralPhotos: [
    {
      id: 'p1',
      slot: 'polaroid-left',
      caption: 'jantar a dois ♥',
      date: 'Uma noite especial',
      location: 'Mesa cheia de pétalas',
      note: 'Pétalas de rosa na mesa, luz baixinha e você linda na minha frente. Noites assim viram lembrança pra vida toda.',
      artTheme: 'gala',
      imageUrl: 'img/foto-5267.jpg'
    },
    {
      id: 'p2',
      slot: 'polaroid-right',
      caption: 'entre as luzes',
      date: 'Noite iluminada',
      location: 'Debaixo das luzes',
      note: 'No meio de tantas luzes, o que mais brilhava era a gente.',
      artTheme: 'lights',
      imageUrl: 'img/foto-0075.jpg'
    },
    {
      id: 'p3',
      slot: 'film-1',
      caption: 'parceiros de treino',
      date: 'Dia de treino',
      location: 'Na academia',
      note: 'Até no treino a gente é time: um puxando o outro pra cima.',
      artTheme: 'neon',
      imageUrl: 'img/foto-0409.jpg'
    },
    {
      id: 'p4',
      slot: 'film-2',
      caption: 'pôr do sol',
      date: 'Fim de tarde',
      location: 'Caminhando juntos',
      note: 'O sol se pondo, o cabelo molhado e aquele sorriso que eu mais amo.',
      artTheme: 'sunset',
      imageUrl: 'img/foto-1091.jpg'
    },
    {
      id: 'p5',
      slot: 'film-3',
      caption: 'nossas palhaçadas',
      date: 'Em casa',
      location: 'Na nossa cozinha',
      note: 'Careta, língua de fora e chifrinho — a gente sendo a gente. Rir com você é o meu lugar favorito.',
      artTheme: 'fireworks',
      imageUrl: 'img/foto-5073.jpg'
    },
    {
      id: 'p6',
      slot: 'stamp-wide',
      caption: 'nossa família',
      date: 'Os três juntos',
      location: 'Em casa',
      note: 'Eu, você e a nossa pequena peludinha. Família é isso.',
      artTheme: 'beach',
      imageUrl: 'img/foto-5227.jpg'
    },
    {
      id: 'p7',
      slot: 'stamp-tall',
      caption: 'aventura jurássica',
      date: 'Passeio no shopping',
      location: 'Entre dinossauros',
      note: 'Nem um T-Rex consegue assustar quem está do seu lado.',
      artTheme: 'cafe',
      imageUrl: 'img/foto-1340.jpg'
    },
    {
      id: 'p8',
      slot: 'video',
      caption: 'o nosso vídeo ▶',
      date: 'Em movimento',
      location: 'Nós dois',
      note: 'Algumas lembranças merecem mais do que uma foto. Essa aqui tem som, movimento e muito amor.',
      artTheme: 'sunset',
      imageUrl: '',
      videoUrl: 'video/nosso-video.mp4'
    }
  ],

  /* Mapa interativo de Araguaína, Tocantins */
  mapPlaces: [
    {
      id: 'araguaina-igreja',
      name: 'A Igreja',
      subtitle: 'O Primeiro Olhar',
      badge: '1º Capítulo · Onde me apaixonei',
      type: 'church',
      icon: '✦',
      date: 'A primeira vez que eu te vi',
      note:
        'A primeira vez que eu te vi foi na igreja. Você estava com um vestido muito lindo, e eu estava do lado de fora, na porta lateral enquanto o culto acontecia, admirando a sua beleza. Foi ali que eu me apaixonei por você.',
      x: 24,
      y: 34
    },
    {
      id: 'araguaina-cidade-nova',
      name: 'Bairro Cidade Nova',
      subtitle: 'Ponto de Partida',
      badge: '2º Capítulo · Depois do "Sim"',
      type: 'origin',
      icon: '♥',
      date: 'No dia seguinte ao pedido de namoro',
      note:
        'Depois de te chamar para namorar, foi daqui do bairro Cidade Nova que saímos juntos no dia seguinte, com frio na barriga e o coração transbordando alegria, rumo ao nosso primeiro encontro.',
      x: 26,
      y: 72
    },
    {
      id: 'araguaina-sao-joao',
      name: 'Bairro São João · Shake Mix',
      subtitle: 'Nosso Primeiro Encontro',
      badge: '3º Capítulo · Primeiro Encontro',
      type: 'destination',
      icon: '★',
      date: 'Araguaína, Tocantins',
      note:
        'Chegamos ao Shake Mix, no bairro São João, para tomar um milkshake juntos no nosso primeiro encontro. Um momento simples, doce e inesquecível que marcou o início da nossa caminhada.',
      x: 75,
      y: 48
    }
  ],

  promises: [
    'Nunca esquecer do brilho no meu olhar da primeira vez que te vi naquela igreja.',
    'Segurar a sua mão nos dias leves e ser o seu abrigo seguro nos dias difíceis.',
    'Continuar celebrando os momentos simples — como um milkshake juntos — como se fossem eternos.',
    'Construir novas memórias por Araguaína e por todos os lugares que ainda sonhamos conhecer.',
    'Escolher você hoje, amanhã e em todas as páginas que ainda vamos escrever.'
  ]
};
