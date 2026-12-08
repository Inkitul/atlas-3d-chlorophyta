import {
  BookOpen,
  Compass,
  Dna,
  Globe2,
  Layers,
  Leaf,
  Microscope,
  Sparkles,
  Sprout,
} from 'lucide-react';

const SHEET_SECTIONS = [
  { key: 'scientificName', label: 'Nome científico', icon: BookOpen },
  { key: 'morphologyGroup', label: 'Grupo morfológico', icon: Layers },
  { key: 'cellularCharacteristics', label: 'Características celulares', icon: Microscope },
  { key: 'mainStructures', label: 'Estruturas principais', icon: Compass },
  { key: 'thallusOrganization', label: 'Organização do talo', icon: Sprout },
  { key: 'reproduction', label: 'Reprodução', icon: Dna },
  { key: 'habitat', label: 'Habitat', icon: Globe2 },
  { key: 'ecologicalImportance', label: 'Importância ecológica', icon: Leaf },
  { key: 'curiosities', label: 'Curiosidades científicas', icon: Sparkles },
];

export default function OrganismSheet({ organism }) {
  return (
    <section className="glass-panel bio-sheet" aria-label={`Ficha biológica de ${organism.name}`}>
      <div className="bio-sheet-header">
        <div>
          <span className="mono-label" style={{ color: 'var(--emerald)' }}>
            Ficha Biológica
          </span>
          <h2 className="bio-sheet-title">
            <span className="scientific-name">{organism.name}</span>
          </h2>
          <p className="bio-taxonomy">{organism.taxonomy}</p>
        </div>

        <div className="bio-badges">
          <span className="bio-badge">{organism.morphologyGroup}</span>
          <span className="bio-badge">{organism.scaleLabel}</span>
        </div>
      </div>

      <div className="bio-grid">
        {SHEET_SECTIONS.map(({ key, label, icon: Icon }) => (
          <article key={key} className="bio-card">
            <div className="bio-card-label">
              <Icon size={14} />
              <span>{label}</span>
            </div>
            <p>{organism.sheet[key]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
