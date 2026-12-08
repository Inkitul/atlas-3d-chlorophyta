export const ulvaData = {
  id: 'ulva',
  name: 'Ulva',
  scientificName: 'Ulva lactuca (gênero Ulva — alface-do-mar)',
  taxonomy: 'Divisão Chlorophyta • Classe Ulvophyceae • Ordem Ulvales',
  morphologyGroup: 'Organização parenquimatosa (laminar distromática)',
  scaleLabel: '10–40 cm (talo laminar macroscópico)',
  modelReady: true,
  accentColor: '#0d9488',
  tagline: 'Alga verde marinha laminar conhecida como alface-do-mar, formada por duas camadas celulares bem organizadas.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ulva%20lactuca.jpeg',
      alt: 'Talo verde de Ulva lactuca',
      caption: 'Aspecto macroscópico de Ulva lactuca',
      creditLabel: 'Kristian Peters / Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ulva_lactuca.jpeg',
    },
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ulva%20schematic%20representation.jpg',
      alt: 'Prancha científica com cortes e organização do talo de Ulva',
      caption: 'Prancha anatômica: organização e cortes do talo',
      creditLabel: 'Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Ulva_schematic_representation.jpg',
    },
  ],
  photoNote: 'A segunda imagem é uma prancha científica ilustrativa demonstrando os cortes e a organização celular do talo.',
  viewModes: [
    { id: 'external', label: 'Visualização Externa' },
    { id: 'crossSection', label: 'Corte Transversal (2 camadas)' },
  ],
  cameraConfig: {
    initialPosition: [0, 0.3, 6.2],
    target: [0, 0, 0],
    minDistance: 2.2,
    maxDistance: 12,
    presets: [
      { id: 'external', label: 'Vista Externa', viewMode: 'external', position: [0, 0.3, 6.2], target: [0, 0, 0] },
      { id: 'crossSection', label: 'Corte Transversal', viewMode: 'crossSection', position: [0.3, 0.9, 5.2], target: [0, 0, 0] },
      { id: 'crossSectionFront', label: 'Perfil da Bicamada', viewMode: 'crossSection', position: [0, 0.15, 4.6], target: [0, 0, 0] },
    ],
  },
  structures: [
    {
      id: 'blade',
      name: 'Talo laminar ondulado',
      shortName: 'Lâmina ondulada',
      color: '#10b981',
      labelPosition: [1.65, 0.95, 0.3],
      defaultVisible: true,
      functionSummary: 'Ampla superfície para absorção de luz e nutrientes',
      description: 'Lâmina verde translúcida, flexível e com bordas onduladas que acompanha o movimento das marés sem se romper facilmente.',
    },
    {
      id: 'twoCellLayers',
      name: 'Duas camadas celulares (distromática)',
      shortName: 'Bicamada celular',
      color: '#34d399',
      labelPosition: [-1.85, 0.35, 0.4],
      defaultVisible: true,
      functionSummary: 'Organização parenquimatosa verdadeira em folha fina',
      description: 'No corte transversal de espécies laminares como Ulva lactuca, observam-se exatamente duas fileiras justapostas de células uninucleadas separadas por matriz intercelular. Ative o modo "Corte Transversal" acima para inspecionar a bicamada.',
    },
    {
      id: 'cellChloroplasts',
      name: 'Células com cloroplastos parietais',
      shortName: 'Cloroplastos celulares',
      color: '#059669',
      labelPosition: [1.55, -0.75, 0.45],
      defaultVisible: true,
      functionSummary: 'Fotossíntese eficiente em toda a extensão do talo',
      description: 'Cada célula da bicamada possui um único núcleo voltado para o interior e um cloroplasto parietal grande voltado para a face iluminada, contendo pirenoide.',
    },
  ],
  sheet: {
    scientificName: 'Ulva lactuca (e espécies afins do gênero Ulva)',
    morphologyGroup: 'Parenquimatosa laminar (distromática)',
    cellularCharacteristics:
      'Células poliédricas a retangulares, uninucleadas, com parede celular rica em celulose e polissacarídeos sulfatados (ulvanas) e um cloroplasto parietal grande contendo pirenoide.',
    mainStructures:
      'Talo laminar fino e ondulado, pequeno apressório basal (holdfast) para fixação, bicamada celular compacta na seção transversal e cloroplastos parietais.',
    thallusOrganization:
      'Talo multicelular parenquimatoso originado por divisões celulares em múltiplos planos, formando uma lâmina de apenas duas células de espessura (distromática).',
    reproduction:
      'Ciclo de vida diplobionte com alternância de gerações isomórficas: o esporófito diploide (2n) e o gametófito haploide (n) são morfologicamente idênticos, produzindo zoósporos tetraflagelados e gametas biflagelados, respectivamente.',
    habitat:
      'Zonas entremarés e costeiras marinhas e estuarinas, aderida a rochas ou flutuando livremente em águas ricas em nutrientes.',
    ecologicalImportance:
      'Produtor primário costeiro, bioindicador de eutrofização (pode originar "marés verdes" em excesso de nitrogênio) e recurso alimentar e biotecnológico (fonte de ulvanas).',
    curiosities:
      'Conhecida popularmente como alface-do-mar por sua aparência delicada e translúcida. É consumida na alimentação humana em diversas culturas costeiras e estudada como fonte sustentável de biomassa.',
  },
};
