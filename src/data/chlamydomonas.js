export const chlamydomonasData = {
  id: 'chlamydomonas',
  name: 'Chlamydomonas',
  scientificName: 'Chlamydomonas reinhardtii (gênero Chlamydomonas)',
  taxonomy: 'Divisão Chlorophyta • Classe Chlorophyceae • Ordem Chlamydomonadales',
  morphologyGroup: 'Organização unicelular',
  scaleLabel: '~10 µm (microscópica)',
  modelReady: true,
  accentColor: '#10b981',
  tagline: 'Alga verde unicelular biflagelada, organismo-modelo fundamental na biologia celular e fotossíntese.',
  photos: [
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chlamydomonas.jpg',
      alt: 'Fotomicrografia de Chlamydomonas',
      caption: 'Fotomicrografia de células de Chlamydomonas',
      creditLabel: 'Jon Houseman / Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chlamydomonas.jpg',
    },
    {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chlamydomonas2-1.jpg',
      alt: 'Chlamydomonas observada por microscopia eletrônica',
      caption: 'Microscopia eletrônica de varredura',
      creditLabel: 'Dartmouth Electron Microscope Facility',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Chlamydomonas2-1.jpg',
    },
  ],
  photoNote: 'Por se tratar de um organismo unicelular microscópico (~10 µm), as imagens disponíveis são micrografias.',
  cameraConfig: {
    initialPosition: [0, 0.55, 6.5],
    target: [0, 0.42, 0],
    minDistance: 2.3,
    maxDistance: 11,
    presets: [
      { id: 'front', label: 'Frontal', position: [0, 0.55, 6.5], target: [0, 0.42, 0] },
      { id: 'lateral', label: 'Lateral', position: [6.2, 0.5, 0.5], target: [0, 0.42, 0] },
      { id: 'apical', label: 'Polo Apical', position: [0.25, 5.2, 2.6], target: [0, 0.65, 0] },
      { id: 'basal', label: 'Base / Pirenoide', position: [0.5, -4.0, 3.8], target: [0, -0.35, 0] },
    ],
  },
  structures: [
    {
      id: 'cellWall',
      name: 'Parede celular',
      shortName: 'Parede celular',
      color: '#99f6e4',
      labelPosition: [1.55, -0.15, 0.1],
      defaultVisible: true,
      functionSummary: 'Proteção mecânica e manutenção da forma oval',
      description:
        'Revestimento extracelular translúcido composto principalmente por glicoproteínas ricas em hidroxiprolina (ao contrário da parede celulósica típica das plantas terrestres). Protege o protoplasto contra choque osmótico e mantém o formato ovalado da célula.',
    },
    {
      id: 'flagella',
      name: 'Flagelos anteriores (par isoconte)',
      shortName: 'Flagelos (2)',
      color: '#5eead4',
      labelPosition: [1.65, 1.95, 0.05],
      defaultVisible: true,
      functionSummary: 'Locomoção em meio aquático e fototaxia',
      description:
        'Dois flagelos anteriores de igual comprimento (isocontes), com estrutura interna 9+2 de microtúbulos. Emergem da região apical através de canais na parede celular e realizam batimento coordenado semelhante ao nado de peito, impulsionando a célula em direção à luz favorável.',
    },
    {
      id: 'chloroplast',
      name: 'Cloroplasto em formato de taça',
      shortName: 'Cloroplasto em taça',
      color: '#10b981',
      labelPosition: [-1.58, -0.35, 0.2],
      defaultVisible: true,
      functionSummary: 'Fotossíntese (clorofilas a e b)',
      description:
        'Um único cloroplasto volumoso, em formato de taça (ou cálice), que ocupa grande parte da região basal e lateral da célula. Contém tilacoides com clorofilas a e b e carotenoides, abrigando o núcleo em sua cavidade central.',
    },
    {
      id: 'nucleus',
      name: 'Núcleo celular',
      shortName: 'Núcleo',
      color: '#818cf8',
      labelPosition: [-1.42, 0.35, 0.3],
      defaultVisible: true,
      functionSummary: 'Armazenamento do DNA nuclear e controle gênico',
      description:
        'Núcleo haploide único localizado na cavidade interna delimitada pela taça do cloroplasto. Envolto por carioteca dupla e dotado de nucléolo proeminente, coordena a expressão gênica e os processos de divisão celular.',
    },
    {
      id: 'stigma',
      name: 'Estigma (mancha ocelar)',
      shortName: 'Estigma',
      color: '#f97316',
      labelPosition: [1.48, 0.58, 0.35],
      defaultVisible: true,
      functionSummary: 'Fotorrecepção direcional (fototaxia)',
      description:
        'Estrutura alaranjada-avermelhada situada na periferia anterior-lateral do cloroplasto, composta por camadas de glóbulos ricos em carotenoides associados a fotorreceptores (canalrodopsinas) na membrana. Permite perceber a direção e a intensidade da luz.',
    },
    {
      id: 'pyrenoid',
      name: 'Pirenoide',
      shortName: 'Pirenoide',
      color: '#facc15',
      labelPosition: [0.15, -1.22, 0.55],
      defaultVisible: true,
      functionSummary: 'Concentração de CO₂ (RuBisCO) e síntese de amido',
      description:
        'Microcompartimento proteico denso embutido na base posterior do cloroplasto, rico na enzima RuBisCO e circundado por placas de amido. Otimiza a fixação de carbono mesmo em águas com baixa concentração de CO₂ dissolvido.',
    },
    {
      id: 'contractileVacuoles',
      name: 'Vacúolos contráteis',
      shortName: 'Vacúolos contráteis',
      color: '#38bdf8',
      labelPosition: [-1.35, 1.15, 0.2],
      defaultVisible: true,
      functionSummary: 'Osmorregulação em água doce',
      description:
        'Dois vacúolos pulsáteis situados na região anterior, logo abaixo da inserção dos flagelos. Contraem-se de forma alternada para expulsar o excesso de água que entra por osmose no ambiente hipotônico de água doce.',
    },
  ],
  sheet: {
    scientificName: 'Chlamydomonas spp. (espécie-modelo: Chlamydomonas reinhardtii)',
    morphologyGroup: 'Unicelular flagelada (mónada)',
    cellularCharacteristics:
      'Célula eucariótica ovalada ou piriforme (geralmente entre 8 e 15 µm), haploide na maior parte do ciclo de vida, com parede celular glicoproteica sem celulose típica e organelas bem polarizadas ao longo do eixo anterior-posterior.',
    mainStructures:
      'Dois flagelos anteriores isocontes, parede celular glicoproteica, único cloroplasto parietal em forma de taça, pirenoide basal com bainha de amido, estigma (mancha ocelar) fotorreceptor, núcleo central e dois vacúolos contráteis anteriores.',
    thallusOrganization:
      'Organismo unicelular de vida livre (nível de organização unicelular móvel). Representa o plano corporal ancestral a partir do qual evoluíram linhagens coloniais como Pandorina e Volvox.',
    reproduction:
      'Assexuada por mitose interna formando de 2 a 8 zoósporos flagelados dentro da parede parental; sexuada (geralmente induzida por limitação de nitrogênio) por isogamia ou anisogamia, formando um zigósporo diploide resistente que sofre meiose ao germinar.',
    habitat:
      'Amplamente distribuída em ambientes de água doce (lagos, poças, tanques), solos úmidos e, em algumas espécies adaptadas (como C. nivalis), até na superfície de geleiras e neve alpina.',
    ecologicalImportance:
      'Atua como produtor primário no fitoplâncton de água doce, contribuindo para a fixação de carbono, produção de oxigênio e base das teias tróficas aquáticas microscópicas.',
    curiosities:
      'Chlamydomonas reinhardtii é apelidada de "levedura verde" por ser um organismo-modelo indispensável em pesquisas de fotossíntese, biologia de cílios/flagelos (com relevância para doenças humanas chamadas ciliopatias) e optogenética (descoberta das canalrodopsinas no estigma).',
  },
};
