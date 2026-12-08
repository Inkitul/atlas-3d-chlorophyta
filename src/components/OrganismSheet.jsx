import {
  BookOpen,
  Camera,
  Compass,
  Dna,
  ExternalLink,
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
  const hasPhotos = organism.photos && organism.photos.length > 0;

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

      {hasPhotos && (
        <div className="photo-plate" aria-label={`Fotografias reais de ${organism.name}`}>
          <div className="photo-plate-head">
            <span className="mono-label" style={{ color: 'var(--emerald)' }}>
              <Camera size={13} style={{ verticalAlign: 'middle', marginRight: '0.4rem' }} />
              Prancha Fotográfica Real
            </span>
            <span className="photo-plate-hint">
              Compare o modelo 3D com registros fotográficos e microscópicos
            </span>
          </div>

          <div className="photo-grid">
            {organism.photos.map((photo, idx) => (
              <figure key={idx} className="photo-figure">
                <div className="photo-frame">
                  <img
                    src={`${photo.url}?width=800`}
                    alt={photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="photo-caption">
                  <span>{photo.caption}</span>
                  <a
                    href={photo.creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="photo-credit-link"
                  >
                    {photo.creditLabel} <ExternalLink size={11} />
                  </a>
                </figcaption>
              </figure>
            ))}

            {organism.photoCollectionUrl && (
              <div className="photo-collection-card">
                <p>
                  Micrografia específica de <span className="scientific-name">{organism.name}</span>{' '}
                  não inserida para evitar atribuir imagem de outra espécie.
                </p>
                <a
                  href={organism.photoCollectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mini-link-btn"
                >
                  Consultar coleção Wikimedia <ExternalLink size={11} style={{ verticalAlign: 'middle' }} />
                </a>
              </div>
            )}
          </div>

          {organism.photoNote && <p className="photo-note">{organism.photoNote}</p>}
        </div>
      )}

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
