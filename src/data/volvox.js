export const volvoxData = {
  id: 'volvox',
  name: 'Volvox',
  scientificName: 'Volvox carteri / Volvox aureus (gênero Volvox)',
  taxonomy: 'Divisão Chlorophyta • Classe Chlorophyceae • Ordem Chlamydomonadales',
  morphologyGroup: 'Organização colonial (cenóbio esférico)',
  scaleLabel: '300–500 µm (colônia)',
  modelReady: true,
  accentColor: '#14b8a6',
  tagline: 'Colônia esférica oca com centenas a milhares de células periféricas integradas e diferenciação germinativa.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Volvox%20asexual%20reproduction.jpg',
      alt: 'Colônia de Volvox com colônias-filhas',
      caption: 'Colônia de Volvox e colônias-filhas',
      creditLabel: 'Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Volvox_asexual_reproduction.jpg',
    },
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Microscopic%20Picture%20of%20Volvox%20w.m.%20Algae.jpg',
      alt: 'Volvox observado ao microscópio',
      caption: 'Microscopia de Volvox',
      creditLabel: 'Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Microscopic_Picture_of_Volvox_w.m._Algae.jpg',
    },
  ],
  cameraConfig: {
    initialPosition: [0, 0.35, 6.8],
    target: [0, 0, 0],
    minDistance: 1.55,
    maxDistance: 12,
    presets: [
      { id: 'front', label: 'Colônia Completa', position: [0, 0.35, 6.8], target: [0, 0, 0] },
      { id: 'closeup', label: 'Zoom nas Células', position: [0.2, 0.95, 3.05], target: [0.1, 0.72, 1.65] },
      { id: 'daughters', label: 'Colônias-filhas', position: [-0.8, 0.2, 4.1], target: [0, 0, 0] },
    ],
  },
  structures: [
    {
      id: 'colonyMatrix',
      name: 'Matriz extracelular gelatinosa',
      shortName: 'Matriz gelatinosa',
      color: '#99f6e4',
      labelPosition: [2.25, -0.55, 0.15],
      defaultVisible: true,
      functionSummary: 'Sustentação estrutural da esfera colonial',
      description: 'Esfera oca composta por glicoproteínas mucilaginosas que organiza e mantém espaçadas as células periféricas.',
    },
    {
      id: 'somaticCells',
      name: 'Células somáticas periféricas',
      shortName: 'Células periféricas',
      color: '#10b981',
      labelPosition: [-2.25, 0.95, 0.25],
      defaultVisible: true,
      functionSummary: 'Fotossíntese e natação coordenada',
      description: 'Células semelhantes a Chlamydomonas dispostas em camada única na periferia da esfera, responsáveis pela fotossíntese e locomoção.',
    },
    {
      id: 'flagella',
      name: 'Flagelos periféricos (2 por célula)',
      shortName: 'Flagelos (2/célula)',
      color: '#5eead4',
      labelPosition: [2.15, 1.45, 0.15],
      defaultVisible: true,
      functionSummary: 'Movimento rotacional coordenado da colônia',
      description: 'Cada célula somática projeta dois flagelos para o exterior da colônia, gerando um rolamento coordenado em direção à luz.',
    },
    {
      id: 'cytoplasmicBridges',
      name: 'Conexões citoplasmáticas',
      shortName: 'Pontes citoplasmáticas',
      color: '#34d399',
      labelPosition: [-2.1, -0.85, 0.35],
      defaultVisible: true,
      functionSummary: 'Integração mecânica e comunicação intercelular',
      description: 'Filamentos citoplasmáticos que interligam células vizinhas em muitas espécies de Volvox, remanescentes da citocinese incompleta.',
    },
    {
      id: 'daughterColonies',
      name: 'Colônias-filhas internas',
      shortName: 'Colônias-filhas',
      color: '#059669',
      labelPosition: [0.35, -1.35, 0.7],
      defaultVisible: true,
      functionSummary: 'Reprodução assexuada a partir de gonídios',
      description: 'Novas esferas originadas por divisões sucessivas de células reprodutivas especializadas (gonídios) no interior da colônia parental.',
    },
  ],
  sheet: {
    scientificName: 'Volvox spp. (ex.: Volvox carteri, Volvox globator)',
    morphologyGroup: 'Colonial (cenóbio esférico com divisão de trabalho)',
    cellularCharacteristics:
      'Formado por 500 a mais de 50.000 células somáticas biflageladas semelhantes a Chlamydomonas na superfície, além de células germinativas maiores (gonídios) voltadas à reprodução.',
    mainStructures:
      'Esfera oca de matriz glicoproteica, monocamada periférica de células somáticas biflageladas, conexões citoplasmáticas intercelulares (conforme a espécie) e colônias-filhas em desenvolvimento no interior.',
    thallusOrganization:
      'Cenóbio esférico com número definido de células após o desenvolvimento embrionário e clara divisão de trabalho entre células somáticas (motilidade e fotossíntese) e germinativas (reprodução).',
    reproduction:
      'Assexuada via gonídios que se dividem formando colônias-filhas internas (que sofrem inversão para expor os flagelos e são liberadas com a ruptura da colônia parental); sexuada por oogamia, com produção de oosferas e anterozoides.',
    habitat:
      'Águas doces paradas ou de baixa correnteza, como lagos, lagoas eutrofizadas, represas e poças permanentes ricas em nutrientes.',
    ecologicalImportance:
      'Produtor primário planctônico e alimento de microcrustáceos e rotíferos; modelo clássico para estudar a transição evolutiva da unicelularidade para a multicelularidade.',
    curiosities:
      'Observado pela primeira vez por Antonie van Leeuwenhoek em 1700. Durante o desenvolvimento, a colônia-filha nasce "do avesso" e realiza um processo chamado inversão embrionária para posicionar os flagelos para o lado externo.',
  },
};
