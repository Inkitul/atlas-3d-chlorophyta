const PRESETS = {
  laboratory: {
    ambient: 0.52,
    hemiSky: '#d8fff4',
    hemiGround: '#0a2230',
    hemiIntensity: 0.72,
    keyColor: '#f4fffd',
    keyIntensity: 2.1,
    keyPosition: [4.5, 5.5, 5.0],
    fillColor: '#5eead4',
    fillIntensity: 0.75,
    fillPosition: [-4.5, 1.5, -3.5],
    rimColor: '#38bdf8',
    rimIntensity: 0.9,
    rimPosition: [0, -4.0, -4.5],
  },
  microscopy: {
    ambient: 0.78,
    hemiSky: '#ecfeff',
    hemiGround: '#134e4a',
    hemiIntensity: 0.95,
    keyColor: '#ffffff',
    keyIntensity: 2.35,
    keyPosition: [2.2, 6.0, 5.5],
    fillColor: '#a7f3d0',
    fillIntensity: 1.0,
    fillPosition: [-4.0, -1.0, 3.0],
    rimColor: '#99f6e4',
    rimIntensity: 1.15,
    rimPosition: [0, 2.0, -5.5],
  },
  deep: {
    ambient: 0.3,
    hemiSky: '#2dd4bf',
    hemiGround: '#030c14',
    hemiIntensity: 0.55,
    keyColor: '#99f6e4',
    keyIntensity: 1.85,
    keyPosition: [5.0, 4.0, 3.5],
    fillColor: '#0ea5e9',
    fillIntensity: 0.95,
    fillPosition: [-5.0, -2.0, -2.5],
    rimColor: '#34d399',
    rimIntensity: 1.25,
    rimPosition: [0, 3.5, -5.0],
  },
};

export default function SceneLighting({ preset = 'laboratory', intensity = 1 }) {
  const cfg = PRESETS[preset] || PRESETS.laboratory;

  return (
    <>
      <ambientLight intensity={cfg.ambient * intensity} />
      <hemisphereLight
        args={[cfg.hemiSky, cfg.hemiGround, cfg.hemiIntensity * intensity]}
      />
      <directionalLight
        position={cfg.keyPosition}
        intensity={cfg.keyIntensity * intensity}
        color={cfg.keyColor}
      />
      <directionalLight
        position={cfg.fillPosition}
        intensity={cfg.fillIntensity * intensity}
        color={cfg.fillColor}
      />
      <pointLight
        position={cfg.rimPosition}
        intensity={cfg.rimIntensity * intensity * 12}
        distance={18}
        decay={2}
        color={cfg.rimColor}
      />
    </>
  );
}
