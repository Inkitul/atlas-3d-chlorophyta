export const caulerpaData = {
  id: 'caulerpa',
  name: 'Caulerpa',
  scientificName: 'Caulerpa taxifolia / Caulerpa racemosa (gênero Caulerpa)',
  taxonomy: 'Divisão Chlorophyta • Classe Ulvophyceae • Ordem Bryopsidales',
  morphologyGroup: 'Organização sifonal ou cenocítica',
  scaleLabel: '10 cm a >1 m (macroscópica unicelular multinucleada)',
  modelReady: true,
  accentColor: '#059669',
  tagline: 'Alga marinha macroscópica composta por uma única célula gigante multinucleada, sem septos internos.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caulerpa.jpg',
      alt: 'Caulerpa em seu ambiente marinho',
      caption: 'Aspecto macroscópico de Caulerpa em ambiente marinho',
      creditLabel: 'pinay06 / Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Caulerpa.jpg',
    },
  ],
  photoCollectionUrl: 'https://commons.wikimedia.org/wiki/Category:Caulerpa',
  photoNote: 'A área microscópica não recebeu imagem de outra espécie para preservar o rigor taxonômico; utilize o botão "Interior Cenocítico" no modelo 3D acima ou consulte a coleção científica no Wikimedia Commons.',
  cameraConfig: {
    initialPosition: [0.1, 0.7, 9.2],
    target: [0, 0.2, 0],
    minDistance: 2.0,
    maxDistance: 15,
    presets: [
      { id: 'overview', label: 'Talo Completo', position: [0.1, 0.7, 9.2], target: [0, 0.2, 0] },
      { id: 'coenocytic', label: 'Interior Cenocítico', position: [-0.4, -0.2, 2.9], target: [-0.4, -0.55, 0] },
      { id: 'rhizoids', label: 'Estolão e Rizoides', position: [1.4, -0.9, 3.8], target: [0.6, -1.0, 0] },
    ],
  },
  structures: [
    {
      id: 'stolon',
      name: 'Estolão (eixo rastejante)',
      shortName: 'Estolão',
      color: '#10b981',
      labelPosition: [2.25, -0.45, 0.35],
      defaultVisible: true,
      functionSummary: 'Crescimento horizontal sobre o substrato marinho',
      description: 'Estrutura tubular horizontal que se estende sobre areia ou rochas, conectando continuamente os rizoides e os ramos eretos.',
    },
    {
      id: 'rhizoids',
      name: 'Rizoides',
      shortName: 'Rizoides',
      color: '#d97706',
      labelPosition: [-1.45, -1.52, 0.3],
      defaultVisible: true,
      functionSummary: 'Fixação ao substrato e absorção de nutrientes',
      description: 'Prolongamentos incolores ramificados que partem da face inferior do estolão para ancorar o talo no sedimento.',
    },
    {
      id: 'erectFronds',
      name: 'Ramos eretos e estruturas foliáceas (assimiladores)',
      shortName: 'Ramos eretos / Frondes',
      color: '#34d399',
      labelPosition: [1.55, 1.55, 0.3],
      defaultVisible: true,
      functionSummary: 'Captação de luz e fotossíntese',
      description: 'Expansões verticais verdes com formato semelhante a folhas ou penas (embora não sejam folhas verdadeiras), especializadas na fotossíntese.',
    },
    {
      id: 'coenocyticCytoplasm',
      name: 'Citoplasma contínuo multinucleado',
      shortName: 'Citoplasma cenocítico',
      color: '#38bdf8',
      labelPosition: [-2.15, -0.15, 0.4],
      defaultVisible: true,
      functionSummary: 'Ausência de septos celulares internos no talo vegetativo',
      description: 'Todo o talo compartilha um citoplasma contínuo contendo milhões de núcleos e cloroplastos livres para circular (ciclose), sustentado internamente por trabéculas de parede celular.',
    },
  ],
  sheet: {
    scientificName: 'Caulerpa spp. (ex.: Caulerpa taxifolia, Caulerpa prolifera)',
    morphologyGroup: 'Sifonal / Cenocítica (acelular ou unicelular gigante)',
    cellularCharacteristics:
      'Um único protoplasto contínuo e multinucleado que pode atingir dezenas de centímetros ou metros, sem paredes celulares transversais (septos) nas regiões vegetativas. Possui trabéculas internas que conferem suporte mecânico.',
    mainStructures:
      'Estolão rastejante, rizoides de fixação, ramos eretos fotossintetizantes semelhantes a folhas (assimiladores), citoplasma contínuo com numerosos núcleos, cloroplastos e amiloplastos.',
    thallusOrganization:
      'Talo sifonal morfologicamente diferenciado em regiões análogas a raiz, caule e folha — um exemplo notável de convergência morfológica sem organização em tecidos multicelulares.',
    reproduction:
      'Frequentemente vegetativa por fragmentação do estolão; reprodução sexuada holocárpica, na qual o conteúdo citoplasmático do talo se transforma em grande quantidade de gametas biflagelados liberados na água.',
    habitat:
      'Ambientes marinhos tropicais e subtropicais, sobre fundos arenosos, lodosos ou rochosos em águas costeiras rasas.',
    ecologicalImportance:
      'Fornece abrigo e alimento para organismos marinhos especializados (como lesmas-do-mar sacoglossas); algumas linhagens introduzidas fora de sua área natural (como C. taxifolia no Mediterrâneo) tornaram-se espécies invasoras de grande impacto.',
    curiosities:
      'Caulerpa está entre as maiores células únicas conhecidas na Terra. Em caso de ferimento, o citoplasma forma rapidamente um tampão de cicatrização para evitar o extravasamento de todo o conteúdo celular.',
  },
};
