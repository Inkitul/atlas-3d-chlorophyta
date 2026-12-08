import {
  Crosshair,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Tag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export default function ViewerControls({
  onZoomIn,
  onZoomOut,
  onCenter,
  onReset,
  showLabels,
  onToggleLabels,
  isAnimating,
  onToggleAnimation,
  lightingPreset,
  onChangeLightingPreset,
  lightIntensity,
  onChangeLightIntensity,
}) {
  return (
    <div className="viewer-controls-bar">
      <div className="controls-group" role="toolbar" aria-label="Controles de câmera">
        <button
          type="button"
          className="ctrl-btn"
          onClick={onZoomIn}
          title="Aproximar zoom"
          aria-label="Aproximar"
        >
          <ZoomIn size={15} />
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={onZoomOut}
          title="Afastar zoom"
          aria-label="Afastar"
        >
          <ZoomOut size={15} />
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={onCenter}
          title="Centralizar o modelo"
        >
          <Crosshair size={15} />
          <span>Centralizar</span>
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={onReset}
          title="Restaurar visualização inicial"
        >
          <RotateCcw size={15} />
          <span>Restaurar</span>
        </button>
      </div>

      <div className="controls-group" role="toolbar" aria-label="Exibição e animação">
        <button
          type="button"
          className={`ctrl-btn ${showLabels ? 'active' : ''}`}
          onClick={onToggleLabels}
          aria-pressed={showLabels}
          title="Ativar ou ocultar legendas 3D"
        >
          <Tag size={15} />
          <span>Legendas</span>
        </button>

        <button
          type="button"
          className={`ctrl-btn ${isAnimating ? 'active' : ''}`}
          onClick={onToggleAnimation}
          aria-pressed={isAnimating}
          title={isAnimating ? 'Pausar animação suave' : 'Retomar animação suave'}
        >
          {isAnimating ? <Pause size={15} /> : <Play size={15} />}
          <span>{isAnimating ? 'Pausar' : 'Animar'}</span>
        </button>
      </div>

      <div className="light-popover" aria-label="Controle de iluminação 3D">
        <Sun size={14} color="var(--emerald)" />
        <select
          value={lightingPreset}
          onChange={(e) => onChangeLightingPreset(e.target.value)}
          aria-label="Modo de iluminação"
        >
          <option value="laboratory">Iluminação: Laboratório</option>
          <option value="microscopy">Iluminação: Microscopia</option>
          <option value="deep">Iluminação: Profundidade</option>
        </select>
        <input
          type="range"
          min="0.6"
          max="1.7"
          step="0.05"
          value={lightIntensity}
          onChange={(e) => onChangeLightIntensity(Number(e.target.value))}
          aria-label="Intensidade da iluminação"
          title={`Intensidade da luz: ${Math.round(lightIntensity * 100)}%`}
        />
      </div>
    </div>
  );
}
