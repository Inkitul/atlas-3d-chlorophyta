import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPARISON_ROWS, ORGANISM_MAP } from '../data';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todos os 6 organismos' },
  { id: 'freshwater', label: 'Água doce' },
  { id: 'marine', label: 'Marinhos' },
  { id: 'flagellated', label: 'Com locomoção flagelar vegetativa' },
];

export default function ComparisonPage({ onSelectOrganism }) {
  const [filter, setFilter] = useState('all');

  const filteredRows = COMPARISON_ROWS.filter((row) => {
    if (filter === 'freshwater') return row.habitat.toLowerCase().includes('água doce');
    if (filter === 'marine') return row.habitat.toLowerCase().includes('marinha');
    if (filter === 'flagellated') return row.motility.toLowerCase().startsWith('móvel');
    return true;
  });

  return (
    <div className="comparison-page">
      <div className="container">
        <div className="comparison-intro">
          <span className="mono-label section-kicker">Análise Morfológica Comparada</span>
          <h1 className="section-title">
            Comparação dos seis níveis de organização em algas verdes
          </h1>
          <p className="section-desc">
            Compare organização celular, septação, tipo de cloroplasto, motilidade e escala entre{' '}
            <span className="scientific-name">Chlorella</span>,{' '}
            <span className="scientific-name">Chlamydomonas</span>,{' '}
            <span className="scientific-name">Volvox</span>,{' '}
            <span className="scientific-name">Spirogyra</span>,{' '}
            <span className="scientific-name">Caulerpa</span> e{' '}
            <span className="scientific-name">Ulva</span>. Clique em qualquer gênero para abrir sua
            ficha, fotografias e modelo 3D no Atlas.
          </p>
        </div>

        <div className="comparison-filters" role="group" aria-label="Filtrar organismos na comparação">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`filter-chip ${filter === opt.id ? 'active' : ''}`}
              onClick={() => setFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="glass-panel comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Organismo</th>
                <th>Organização</th>
                <th>Estrutura Celular</th>
                <th>Cloroplasto</th>
                <th>Septação Interna</th>
                <th>Motilidade</th>
                <th>Escala &amp; Habitat</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => {
                const org = ORGANISM_MAP[row.id];
                return (
                  <tr key={row.id}>
                    <td>
                      <button
                        type="button"
                        className="table-org-btn"
                        onClick={() => onSelectOrganism(row.id)}
                      >
                        <span className="scientific-name">{row.name}</span>
                        <span className="view-cue">
                          {org.modelReady ? 'Abrir modelo 3D' : 'Ver ficha biológica'}{' '}
                          <ArrowUpRight size={12} style={{ verticalAlign: 'middle' }} />
                        </span>
                      </button>
                    </td>
                    <td>
                      <span className="org-level-pill">{row.organization}</span>
                    </td>
                    <td>{row.cellCount}</td>
                    <td>{row.chloroplast}</td>
                    <td>{row.septation}</td>
                    <td>{row.motility}</td>
                    <td>
                      <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                        {row.scale}
                      </strong>
                      <br />
                      <span>{row.habitat}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="section-header" style={{ marginBottom: '1.25rem' }}>
          <span className="mono-label section-kicker">Síntese Evolutiva</span>
          <h2 className="section-title" style={{ fontSize: '1.55rem' }}>
            Seis estratégias distintas de plano corporal
          </h2>
        </div>

        <div className="progression-grid">
          {COMPARISON_ROWS.map((row, idx) => (
            <article key={row.id} className="progression-card">
              <span className="progression-step">0{idx + 1} • {row.organization}</span>
              <h3>{row.name}</h3>
              <p>{row.evolutionaryNote}</p>
              <button
                type="button"
                className="mini-link-btn"
                style={{ alignSelf: 'flex-start', padding: '0.35rem 0.7rem' }}
                onClick={() => onSelectOrganism(row.id)}
              >
                Explorar no Atlas
              </button>
            </article>
          ))}
        </div>

        <div className="taxonomy-notice" role="note">
          <strong>Nota taxonômica importante:</strong>{' '}
          <span className="scientific-name">Spirogyra</span> é uma alga verde, mas pertence à
          linhagem <span className="scientific-name">Streptophyta</span> (Charophyta), e não ao filo{' '}
          <span className="scientific-name">Chlorophyta</span> em sentido estrito. Ela integra este
          atlas como exemplo comparativo clássico de organização filamentosa entre as algas verdes.
        </div>
      </div>
    </div>
  );
}
