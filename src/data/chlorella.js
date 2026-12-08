export const chlorellaData = {
  id: 'chlorella',
  name: 'Chlorella',
  scientificName: 'Chlorella vulgaris (gênero Chlorella)',
  taxonomy: 'Divisão Chlorophyta • Classe Trebouxiophyceae • Ordem Chlorellales',
  morphologyGroup: 'Organização unicelular imóvel',
  scaleLabel: '2–10 µm (microscópica esférica)',
  modelReady: true,
  accentColor: '#265949',
  tagline: 'Microalga verde unicelular esférica, sem flagelos, amplamente estudada na fotossíntese e biotecnologia.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/L%27Eclosarium%2007.jpg',
      alt: 'Cultura de Chlorella em recipiente',
      caption: 'Aspecto de cultura de Chlorella',
      creditLabel: 'Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:L%27Eclosarium_07.jpg',
    },
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chlorella%20with%20light%20microscopy.jpg',
      alt: 'Células de Chlorella observadas por microscopia óptica',
      caption: 'Microscopia óptica: células de Chlorella',
      creditLabel: 'USGS / Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chlorella_with_light_microscopy.jpg',
    },
  ],
  cameraConfig: {
    initialPosition: [0, 0.25, 4.9],
    target: [0, 0, 0],
    minDistance: 2.0,
    maxDistance: 10,
    presets: [
      { id: 'front', label: 'Frontal', position: [0, 0.25, 4.9], target: [0, 0, 0] },
      { id: 'lateral', label: 'Lateral', position: [4.8, 0.2, 0.4], target: [0, 0, 0] },
      { id: 'basal', label: 'Base / Pirenoide', position: [0.3, -3.4, 3.2], target: [0, -0.25, 0] },
    ],
  },
  structures: [
    {
      id: 'cellWall',
      name: 'Parede celular rígida',
      shortName: 'Parede celular',
      color: '#99f6e4',
      labelPosition: [1.42, 0.55, 0.2],
      defaultVisible: true,
      functionSummary: 'Proteção mecânica e química da célula esférica',
      description:
        'Parede celular espessa e resistente rica em polissacarídeos (como celulose e hemiceluloses) e biopolímeros resistentes. Confere o formato esférico regular e não possui canais para flagelos.',
    },
    {
      id: 'chloroplast',
      name: 'Cloroplasto parietal em taça',
      shortName: 'Cloroplasto em taça',
      color: '#10b981',
      labelPosition: [-1.45, -0.25, 0.25],
      defaultVisible: true,
      functionSummary: 'Fotossíntese de alta eficiência (clorofilas a e b)',
      description:
        'Um único cloroplasto parietal em formato de taça ou cálice que reveste grande parte da periferia interna da célula esférica, conferindo intensa coloração verde devido à alta concentração de clorofila.',
    },
    {
      id: 'pyrenoid',
      name: 'Pirenoide com bainha de amido',
      shortName: 'Pirenoide',
      color: '#facc15',
      labelPosition: [0.15, -1.25, 0.4],
      defaultVisible: true,
      functionSummary: 'Concentração de CO₂ (RuBisCO) e reserva de amido',
      description:
        'Corpo proteico denso inserido na porção basal do cloroplasto, envolto por placas de amido. Atua no mecanismo de concentração de carbono durante o ciclo de Calvin.',
    },
    {
      id: 'nucleus',
      name: 'Núcleo celular',
      shortName: 'Núcleo',
      color: '#818cf8',
      labelPosition: [-1.32, 0.52, 0.3],
      defaultVisible: true,
      functionSummary: 'Controle genético e divisão por autósporos',
      description:
        'Núcleo único situado na cavidade central delimitada pelo cloroplasto em taça. Coordena o metabolismo e as divisões mitóticas que originam autósporos imóveis.',
    },
    {
      id: 'reserves',
      name: 'Vacúolo e gotículas de reserva',
      shortName: 'Reservas citoplasmáticas',
      color: '#38bdf8',
      labelPosition: [1.35, -0.58, 0.35],
      defaultVisible: true,
      functionSummary: 'Armazenamento de lipídios, proteínas e equilíbrio osmótico',
      description:
        'Pequenos vacúolos e corpos lipídicos dispersos no citoplasma hialino. Ao contrário de Chlamydomonas, Chlorella não possui flagelos nem mancha ocelar (estigma), sendo totalmente imóvel.',
    },
  ],
  sheet: {
    scientificName: 'Chlorella spp. (espécie-modelo: Chlorella vulgaris)',
    morphologyGroup: 'Unicelular imóvel (coccóide)',
    cellularCharacteristics:
      'Célula eucariótica esférica ou subesférica muito pequena (2 a 10 µm), sem flagelos e sem estigma em nenhuma fase do ciclo de vida, com parede celular resistente e citoplasma compacto.',
    mainStructures:
      'Parede celular rígida esférica, único cloroplasto parietal em taça, pirenoide basal envolto por amido, núcleo central e pequenos vacúolos/gotículas lipídicas (ausência total de flagelos).',
    thallusOrganization:
      'Organismo unicelular de vida livre imóvel (nível coccóide). Representa a organização unicelular não flagelada das algas verdes.',
    reproduction:
      'Exclusivamente assexuada conhecida por formação de autósporos: o conteúdo celular sofre 2 a 4 divisões mitóticas internas formando de 4 a 16 células-filhas imóveis idênticas, liberadas pela ruptura da parede parental.',
    habitat:
      'Águas doces, solos úmidos, cascas de árvores e em simbiose intracelular (zooclorelas) com protozoários ciliados (como Paramecium bursaria), hidras e esponjas de água doce.',
    ecologicalImportance:
      'Produtor primário cosmopolita de rápido crescimento; amplamente utilizada em estudos fisiológicos da fotossíntese, biorremediação de efluentes, captura de CO₂ e produção de biomassa rica em proteínas.',
    curiosities:
      'Melvin Calvin utilizou culturas de Chlorella nos experimentos que elucidaram o Ciclo de Calvin da fixação de carbono, trabalho laureado com o Prêmio Nobel de Química em 1961.',
  },
};
