import { Eye, EyeOff } from 'lucide-react';

export default function StructurePanel({
  structures,
  selectedStructureId,
  visibilityMap,
  onSelectStructure,
  onToggleVisibility,
  onShowAll,
}) {
  const selectedStructure = structures.find((s) => s.id === selectedStructureId) || null;
  const hasHidden = structures.some((s) => visibilityMap[s.id] === false);

  return (
    <aside className="glass-panel structure-sidebar" aria-label="Estruturas anatômicas">
      <div className="sidebar-head">
        <div>
          <span className="mono-label" style={{ color: 'var(--emerald)', fontSize: '0.68rem' }}>
            Anatomia Interativa
          </span>
          <h2>Estruturas ({structures.length})</h2>
        </div>

        <div className="sidebar-bulk-actions">
          {hasHidden && (
            <button type="button" className="mini-link-btn" onClick={onShowAll}>
              Mostrar todas
            </button>
          )}
        </div>
      </div>

      <div className="structure-list">
        {structures.map((item) => {
          const isSelected = item.id === selectedStructureId;
          const isVisible = visibilityMap[item.id] !== false;

          return (
            <div
              key={item.id}
              className={`structure-item ${isSelected ? 'selected' : ''} ${
                !isVisible ? 'hidden-part' : ''
              }`}
            >
              <button
                type="button"
                className="structure-select-btn"
                onClick={() => onSelectStructure(isSelected ? null : item.id)}
              >
                <span
                  className="structure-swatch"
                  style={{ backgroundColor: item.color, color: item.color }}
                />
                <span>{item.shortName}</span>
              </button>

              <button
                type="button"
                className="visibility-btn"
                onClick={() => onToggleVisibility(item.id)}
                title={isVisible ? `Ocultar ${item.shortName}` : `Mostrar ${item.shortName}`}
                aria-label={isVisible ? `Ocultar ${item.shortName}` : `Mostrar ${item.shortName}`}
                aria-pressed={isVisible}
              >
                {isVisible ? <Eye size={15} /> : <EyeOff size={15} />}
              </button>
            </div>
          );
        })}
      </div>

      {selectedStructure ? (
        <div className="structure-detail-box" role="region" aria-live="polite">
          <div className="structure-detail-header">
            <span
              className="structure-swatch"
              style={{
                backgroundColor: selectedStructure.color,
                color: selectedStructure.color,
              }}
            />
            <h3>{selectedStructure.name}</h3>
          </div>
          <span className="structure-function-tag">{selectedStructure.functionSummary}</span>
          <p>{selectedStructure.description}</p>
        </div>
      ) : (
        <div className="structure-empty-hint">
          Clique diretamente em qualquer estrutura do modelo 3D ou na lista acima para destacá-la e
          ler sua explicação biológica.
        </div>
      )}
    </aside>
  );
}
