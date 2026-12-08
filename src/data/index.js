import { chlamydomonasData } from './chlamydomonas';
import { volvoxData } from './volvox';
import { spirogyraData } from './spirogyra';
import { caulerpaData } from './caulerpa';
import { ulvaData } from './ulva';

export const ORGANISMS = [
  chlamydomonasData,
  volvoxData,
  spirogyraData,
  caulerpaData,
  ulvaData,
];

export const ORGANISM_MAP = Object.fromEntries(
  ORGANISMS.map((org) => [org.id, org])
);

export const COMPARISON_ROWS = [
  {
    id: 'chlamydomonas',
    name: 'Chlamydomonas',
    organization: 'Unicelular',
    cellCount: '1 célula independente',
    motility: 'Móvel (2 flagelos anteriores isocontes)',
    chloroplast: 'Único, em formato de taça com pirenoide basal',
    septation: 'Não se aplica (célula única)',
    scale: 'Microscópica (~10 µm)',
    habitat: 'Água doce e solos úmidos',
    evolutionaryNote: 'Plano celular basal da linhagem volvocina.',
  },
  {
    id: 'volvox',
    name: 'Volvox',
    organization: 'Colonial (cenóbio)',
    cellCount: '500 a >50.000 células em esfera oca',
    motility: 'Móvel (rolamento coordenado por flagelos)',
    chloroplast: 'Em taça, individual em cada célula periférica',
    septation: 'Células individualizadas ligadas por matriz/pontes',
    scale: 'Micro/mesoscópica (300–500 µm)',
    habitat: 'Água doce parada (lagos e poças)',
    evolutionaryNote: 'Divisão de trabalho entre células somáticas e germinativas.',
  },
  {
    id: 'spirogyra',
    name: 'Spirogyra',
    organization: 'Filamentosa',
    cellCount: 'Cadeia linear de dezenas a centenas de células',
    motility: 'Imóvel (sem estágios flagelados)',
    chloroplast: '1 a 16 fitas espiraladas com pirenoides alinhados',
    septation: 'Septada (paredes transversais entre células cilíndricas)',
    scale: 'Microscópica em largura, filamentos visíveis a olho nu',
    habitat: 'Água doce rasa e bem iluminada',
    evolutionaryNote: 'Estreptófita próxima evolutivamente às plantas terrestres.',
  },
  {
    id: 'caulerpa',
    name: 'Caulerpa',
    organization: 'Sifonal / Cenocítica',
    cellCount: '1 única célula gigante multinucleada',
    motility: 'Fixa ao substrato (gametas flagelados na reprodução)',
    chloroplast: 'Milhares de cloroplastos pequenos em fluxo contínuo',
    septation: 'Sem septos internos nas regiões vegetativas',
    scale: 'Macroscópica (10 cm a >1 m)',
    habitat: 'Marinha costeira (areia e rochas)',
    evolutionaryNote: 'Diferenciação morfológica complexa sem multicelularidade.',
  },
  {
    id: 'ulva',
    name: 'Ulva',
    organization: 'Parenquimatosa',
    cellCount: 'Multicelular laminar (bicamada contínua)',
    motility: 'Fixa ou flutuante (zoósporos/gametas flagelados)',
    chloroplast: 'Único cloroplasto parietal por célula',
    septation: 'Totalmente celularizada em 2 camadas justapostas',
    scale: 'Macroscópica (10–40 cm)',
    habitat: 'Marinha entremarés e estuarina',
    evolutionaryNote: 'Talo parenquimatoso laminar com alternância isomórfica.',
  },
];
