export const spirogyraData = {
  id: 'spirogyra',
  name: 'Spirogyra',
  scientificName: 'Spirogyra spp.',
  taxonomy: 'Divisão Charophyta (alga verde estreptófita) • Classe Zygnematophyceae • Ordem Zygnematales',
  morphologyGroup: 'Organização filamentosa não ramificada',
  scaleLabel: '20–100 µm de diâmetro por célula',
  modelReady: true,
  accentColor: '#22c55e',
  tagline: 'Filamento cilíndrico não ramificado célebre por seus cloroplastos em fita dispostos em hélice perfeita.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/The%20freshwater%20alga%20Spirogyra.jpg',
      alt: 'Filamentos verdes de Spirogyra',
      caption: 'Aspecto dos filamentos de Spirogyra',
      creditLabel: 'Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:The_freshwater_alga_Spirogyra.jpg',
    },
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spirogyra%20under%20the%20microscope.jpg',
      alt: 'Spirogyra observada ao microscópio',
      caption: 'Microscopia óptica dos filamentos',
      creditLabel: 'Nbnidhi / Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Spirogyra_under_the_microscope.jpg',
    },
  ],
  cameraConfig: {
    initialPosition: [0, 0.55, 9.1],
    target: [0, 0, 0],
    minDistance: 1.8,
    maxDistance: 14,
    presets: [
      { id: 'filament', label: 'Filamento (4 células)', position: [0, 0.55, 9.1], target: [0, 0, 0] },
      { id: 'cell', label: 'Célula Individual', position: [1.0, 0.25, 2.75], target: [1.02, 0, 0] },
      { id: 'septum', label: 'Parede Transversal', position: [0.1, 0.4, 3.1], target: [0, 0, 0] },
    ],
  },
  structures: [
    {
      id: 'cellWall',
      name: 'Parede celular externa',
      shortName: 'Parede celular',
      color: '#a7f3d0',
      labelPosition: [2.5, 1.05, 0.2],
      defaultVisible: true,
      functionSummary: 'Rigidez cilíndrica e proteção com bainha mucilaginosa',
      description: 'Parede celulósica envolta por camada externa de pectina mucilaginosa que confere o toque escorregadio característico da alga.',
    },
    {
      id: 'crossWalls',
      name: 'Paredes transversais (septos)',
      shortName: 'Paredes transversais',
      color: '#6ee7b7',
      labelPosition: [0.0, 1.15, 0.25],
      defaultVisible: true,
      functionSummary: 'Delimitação entre células cilíndricas consecutivas',
      description: 'Septos transversais planos ou dobrados que separam cada célula individual ao longo do filamento unisseriado.',
    },
    {
      id: 'spiralChloroplast',
      name: 'Cloroplastos espiralados',
      shortName: 'Cloroplastos em hélice',
      color: '#10b981',
      labelPosition: [-2.1, 1.05, 0.4],
      defaultVisible: true,
      functionSummary: 'Captação luminosa helicoidal em todo o perímetro celular',
      description: 'Um ou mais cloroplastos parietais em forma de fita que percorrem o interior da célula em espiral característica.',
    },
    {
      id: 'pyrenoids',
      name: 'Pirenoides',
      shortName: 'Pirenoides',
      color: '#facc15',
      labelPosition: [1.35, -1.05, 0.45],
      defaultVisible: true,
      functionSummary: 'Fixação de carbono e acúmulo de amido ao longo da fita',
      description: 'Nódulos proteicos alinhados periodicamente ao longo do eixo central de cada cloroplasto espiralado, rodeados por grãos de amido.',
    },
    {
      id: 'nucleusCytoplasm',
      name: 'Núcleo e cordões citoplasmáticos',
      shortName: 'Núcleo e citoplasma',
      color: '#818cf8',
      labelPosition: [-1.05, -1.05, 0.4],
      defaultVisible: true,
      functionSummary: 'Controle celular suspenso no vacúolo central',
      description: 'Núcleo localizado no centro da célula, suspenso no grande vacúolo central por finos filamentos citoplasmáticos ligados à periferia.',
    },
  ],
  sheet: {
    scientificName: 'Spirogyra spp. (mais de 400 espécies descritas)',
    morphologyGroup: 'Filamentosa unisseriada e não ramificada',
    cellularCharacteristics:
      'Células cilíndricas alongadas com grande vacúolo central, citoplasma periférico delgado, núcleo central suspenso por cordões citoplasmáticos e 1 a 16 cloroplastos em fita helicoidal.',
    mainStructures:
      'Parede celulósica com bainha de pectina, paredes transversais (septos), cloroplastos espiralados com pirenoides alinhados, núcleo central e vacúolo amplo.',
    thallusOrganization:
      'Filamento multicelular linear simples (sem ramificações e sem diferenciação de tecidos complexos), com células dispostas extremidade a extremidade.',
    reproduction:
      'Assexuada por fragmentação do filamento; sexuada por conjugação escalariforme ou lateral (sem gametas flagelados), na qual o conteúdo de uma célula migra através de um tubo de conjugação para fundir-se à célula receptora, formando um zigósporo resistente.',
    habitat:
      'Águas doces límpidas, rasas e bem iluminadas, como riachos lentos, lagoas e valas, onde frequentemente forma massas flutuantes verde-brilhantes.',
    ecologicalImportance:
      'Importante oxigenadora de corpos d’água doces e abrigo para invertebrados aquáticos; pertence à linhagem das algas verdes estreptófitas (Zygnematophyceae), grupo irmão evolutivo das plantas terrestres.',
    curiosities:
      'Seu nome deriva diretamente da disposição em espiral (spiro) dos cloroplastos (gyra). Diferentemente de muitas clorófitas, Spirogyra nunca produz células flageladas em nenhuma etapa de seu ciclo de vida.',
  },
};
