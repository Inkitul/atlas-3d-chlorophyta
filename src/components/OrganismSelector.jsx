export default function OrganismSelector({ organisms, selectedId, onSelect }) {
  return (
    <div className="organism-selector" role="tablist" aria-label="Selecionar organismo do Atlas">
      {organisms.map((org) => {
        const isActive = org.id === selectedId;
        return (
          <button
            key={org.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`org-tab ${isActive ? 'active' : ''}`}
            onClick={() => onSelect(org.id)}
          >
            <div className="org-tab-top">
              <span className="org-tab-name">{org.name}</span>
              <span className={`org-tab-badge ${org.modelReady ? 'ready' : 'pending'}`}>
                {org.modelReady ? '3D Ativo' : 'Em breve'}
              </span>
            </div>
            <span className="org-tab-group">{org.morphologyGroup}</span>
          </button>
        );
      })}
    </div>
  );
}
