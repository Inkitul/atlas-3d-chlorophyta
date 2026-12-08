import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { Layers } from 'lucide-react';
import SceneLighting from './SceneLighting';
import CameraRig from '../controls/CameraRig';
import ViewerControls from '../controls/ViewerControls';
import { MODEL_COMPONENTS } from '../models';

function StructureAnnotations({
  structures,
  visibilityMap,
  showLabels,
  selectedStructureId,
  onSelectStructure,
}) {
  return structures.map((s) => {
    const isVisible = showLabels && visibilityMap[s.id] !== false;
    const isSelected = selectedStructureId === s.id;
    return (
      <Html
        key={s.id}
        position={s.labelPosition}
        center
        zIndexRange={[5, 0]}
        style={{
          opacity: isVisible ? 1 : 0,
          pointerEvents: isVisible ? 'auto' : 'none',
          transition: 'opacity 0.18s ease',
        }}
      >
        <button
          type="button"
          className={`annotation-pin ${isSelected ? 'selected' : ''}`}
          tabIndex={isVisible ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            if (isVisible) onSelectStructure(s.id);
          }}
        >
          <span
            className="annotation-dot"
            style={{ backgroundColor: s.color }}
          />
          <span>{s.shortName}</span>
        </button>
      </Html>
    );
  });
}

export default function Viewer3D({
  organism,
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  onSwitchToReadyModel,
}) {
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [lightingPreset, setLightingPreset] = useState('laboratory');
  const [lightIntensity, setLightIntensity] = useState(1.0);
  const [activePresetId, setActivePresetId] = useState(
    organism.cameraConfig.presets?.[0]?.id || 'front'
  );
  const [viewMode, setViewMode] = useState(organism.viewModes?.[0]?.id || 'external');
  const [cameraCommand, setCameraCommand] = useState(null);

  useEffect(() => {
    setActivePresetId(organism.cameraConfig.presets?.[0]?.id || 'front');
    setViewMode(organism.viewModes?.[0]?.id || 'external');
    setCameraCommand(null);
  }, [organism]);

  // If user selects cross-section-only structures on Ulva, switch automatically to crossSection view
  useEffect(() => {
    if (
      organism.id === 'ulva' &&
      (selectedStructureId === 'twoCellLayers' || selectedStructureId === 'cellChloroplasts') &&
      viewMode !== 'crossSection'
    ) {
      setViewMode('crossSection');
      const csPreset = organism.cameraConfig.presets?.find((p) => p.id === 'crossSection');
      if (csPreset) {
        setActivePresetId(csPreset.id);
        setCameraCommand({ type: 'preset', preset: csPreset, id: Date.now() + Math.random() });
      }
    }
  }, [organism, selectedStructureId, viewMode]);

  const ModelComponent = MODEL_COMPONENTS[organism.id];

  const triggerCommand = (type, extra = {}) => {
    setCameraCommand({ type, id: Date.now() + Math.random(), ...extra });
  };

  if (!organism.modelReady || !ModelComponent) {
    return (
      <div className="glass-panel viewer-stage">
        <div className="viewer-header-overlay">
          <div className="viewer-title-chip">
            <h1>{organism.name}</h1>
            <p>{organism.morphologyGroup} • {organism.scaleLabel}</p>
          </div>
        </div>

        <div className="pending-viewer-card">
          <div className="pending-viewer-box">
            <span className="mono-label" style={{ color: 'var(--cyan-accent)' }}>
              <Layers size={14} style={{ verticalAlign: 'middle', marginRight: '0.4rem' }} />
              Construção Guiada por Etapas
            </span>
            <h2>{organism.name}</h2>
            <p>
              A ficha biológica completa e os dados comparativos de{' '}
              <span className="scientific-name">{organism.name}</span> já estão disponíveis abaixo.
              O modelo tridimensional dedicado será construído na próxima etapa, conforme a validação
              de cada espécime do acervo.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSwitchToReadyModel('volvox')}
            >
              Inspecionar modelo 3D de Volvox
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel viewer-stage">
      <div className="viewer-header-overlay">
        <div className="viewer-title-chip">
          <h1>{organism.name}</h1>
          <p>{organism.morphologyGroup} • {organism.scaleLabel}</p>
        </div>

        {organism.cameraConfig.presets?.length > 0 && (
          <div className="viewer-presets" role="group" aria-label="Ângulos de câmera">
            {organism.cameraConfig.presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${activePresetId === preset.id ? 'active' : ''}`}
                onClick={() => {
                  setActivePresetId(preset.id);
                  if (preset.viewMode) {
                    setViewMode(preset.viewMode);
                  }
                  triggerCommand('preset', { preset });
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="viewer-canvas-wrap">
        <Canvas
          dpr={[1, 2]}
          camera={{
            position: organism.cameraConfig.initialPosition,
            fov: 42,
            near: 0.1,
            far: 100,
          }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => onSelectStructure(null)}
        >
          <Suspense fallback={null}>
            <SceneLighting preset={lightingPreset} intensity={lightIntensity} />

            <ModelComponent
              visibilityMap={visibilityMap}
              selectedStructureId={selectedStructureId}
              onSelectStructure={onSelectStructure}
              isAnimating={isAnimating}
              viewMode={viewMode}
            />

            <StructureAnnotations
              structures={organism.structures}
              visibilityMap={visibilityMap}
              showLabels={showLabels}
              selectedStructureId={selectedStructureId}
              onSelectStructure={onSelectStructure}
            />

            <CameraRig
              cameraConfig={organism.cameraConfig}
              cameraCommand={cameraCommand}
            />
          </Suspense>
        </Canvas>
      </div>

      <ViewerControls
        onZoomIn={() => triggerCommand('zoomIn')}
        onZoomOut={() => triggerCommand('zoomOut')}
        onCenter={() => triggerCommand('center')}
        onReset={() => {
          setActivePresetId(organism.cameraConfig.presets?.[0]?.id || 'front');
          setViewMode(organism.viewModes?.[0]?.id || 'external');
          triggerCommand('reset');
        }}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((prev) => !prev)}
        isAnimating={isAnimating}
        onToggleAnimation={() => setIsAnimating((prev) => !prev)}
        lightingPreset={lightingPreset}
        onChangeLightingPreset={setLightingPreset}
        lightIntensity={lightIntensity}
        onChangeLightIntensity={setLightIntensity}
      />
    </div>
  );
}
