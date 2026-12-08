import { useEffect, useState } from 'react';
import { ORGANISMS, ORGANISM_MAP } from '../data';
import OrganismSelector from '../components/OrganismSelector';
import Viewer3D from '../components/Viewer3D';
import StructurePanel from '../controls/StructurePanel';
import OrganismSheet from '../components/OrganismSheet';

function buildInitialVisibility(organism) {
  return Object.fromEntries(
    organism.structures.map((s) => [s.id, s.defaultVisible !== false])
  );
}

export default function AtlasPage({ selectedOrganismId, onSelectOrganism }) {
  const organism = ORGANISM_MAP[selectedOrganismId] || ORGANISMS[0];

  const [selectedStructureId, setSelectedStructureId] = useState(
    organism.structures[2]?.id || organism.structures[0]?.id || null
  );
  const [visibilityMap, setVisibilityMap] = useState(() =>
    buildInitialVisibility(organism)
  );

  useEffect(() => {
    setVisibilityMap(buildInitialVisibility(organism));
    setSelectedStructureId(
      organism.id === 'chlamydomonas'
        ? 'chloroplast'
        : organism.structures[0]?.id || null
    );
  }, [organism]);

  const handleToggleVisibility = (structureId) => {
    setVisibilityMap((prev) => ({
      ...prev,
      [structureId]: prev[structureId] === false ? true : false,
    }));
  };

  const handleShowAll = () => {
    setVisibilityMap(buildInitialVisibility(organism));
  };

  return (
    <div className="atlas-page">
      <div className="container">
        <OrganismSelector
          organisms={ORGANISMS}
          selectedId={organism.id}
          onSelect={onSelectOrganism}
        />

        <div className="atlas-workspace">
          <Viewer3D
            organism={organism}
            visibilityMap={visibilityMap}
            selectedStructureId={selectedStructureId}
            onSelectStructure={setSelectedStructureId}
            onSwitchToReadyModel={onSelectOrganism}
          />

          <StructurePanel
            structures={organism.structures}
            selectedStructureId={selectedStructureId}
            visibilityMap={visibilityMap}
            onSelectStructure={setSelectedStructureId}
            onToggleVisibility={handleToggleVisibility}
            onShowAll={handleShowAll}
          />
        </div>

        <OrganismSheet organism={organism} />
      </div>
    </div>
  );
}
