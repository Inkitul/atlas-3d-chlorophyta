import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createUlvaSurfaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0, '#0f6a46');
  grad.addColorStop(0.5, '#1fa362');
  grad.addColorStop(1, '#34c47a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle polygonal parenchymatous cell mosaic pattern
  ctx.strokeStyle = 'rgba(209, 250, 229, 0.14)';
  ctx.lineWidth = 1;
  const step = 16;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const ox = (y / step) % 2 === 0 ? 0 : step * 0.4;
      ctx.strokeRect(x + ox, y, step - 2, step - 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

function buildRuffledBladeGeometry(width = 2.5, height = 3.2, seed = 0) {
  const segX = 44;
  const segY = 52;
  const geom = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);

    // Normalized coordinates: v from 0 (base) to 1 (top), u from -1 to 1
    const v = (y + height / 2) / height;
    const u = x / (width / 2);

    // Organic leaf-like silhouette: narrow at holdfast base, wide & lobed upward
    const widthProfile = Math.pow(Math.sin(Math.min(1, v * 0.92 + 0.08) * Math.PI * 0.72), 0.72);
    const lobe = 1 + 0.12 * Math.sin(v * 7.5 + seed);
    const shapedX = x * (0.18 + widthProfile * 0.92) * lobe;

    // Characteristic sea-lettuce ruffled/undulating margin (stronger near edges and upper blade)
    const edgeFactor = Math.pow(Math.abs(u), 1.5) * Math.pow(v, 0.65);
    const largeFold = Math.sin(v * 4.2 + seed) * 0.28 * v + Math.cos(u * 2.4 + seed) * 0.18 * v;
    const ruffle =
      Math.sin(v * 14.0 + u * 5.0 + seed) * 0.22 * edgeFactor +
      Math.cos(v * 21.0 - u * 6.0 + seed * 1.7) * 0.09 * edgeFactor;

    const shapedY = y + Math.sin(u * Math.PI * 0.5) * 0.12 * v;
    const z = largeFold + ruffle;

    pos.setXYZ(i, shapedX, shapedY, z);
  }

  geom.computeVertexNormals();
  return geom;
}

function CrossSectionBlock({
  visibilityMap,
  isSelected,
  isHovered,
  getEmissive,
  makeHandlers,
}) {
  const cols = 7;
  const rows = 4;
  const cellW = 0.52;
  const cellH = 0.48;
  const cellD = 0.52;
  const gap = 0.045;
  const midGap = 0.08;

  const cells = useMemo(() => {
    const list = [];
    const totalW = (cols - 1) * (cellW + gap);
    const totalD = (rows - 1) * (cellD + gap);

    for (let layer = 0; layer < 2; layer++) {
      const ySign = layer === 0 ? 1 : -1;
      const y = ySign * (cellH / 2 + midGap / 2);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = -totalW / 2 + c * (cellW + gap);
          const z = -totalD / 2 + r * (cellD + gap);
          list.push({ x, y, z, layer, ySign });
        }
      }
    }
    return list;
  }, []);

  const blockW = cols * (cellW + gap) + 0.16;
  const blockD = rows * (cellD + gap) + 0.16;

  return (
    <group rotation={[0.24, -0.32, 0]} position={[0, 0.05, 0]}>
      {/* Outer translucent cuticle & central intercellular ulvan matrix */}
      {visibilityMap.blade !== false && (
        <group {...makeHandlers('blade')}>
          {/* Upper cuticle sheet */}
          <mesh position={[0, cellH + midGap / 2 + 0.045, 0]} renderOrder={4}>
            <boxGeometry args={[blockW, 0.055, blockD]} />
            <meshPhysicalMaterial
              color={isSelected('blade') ? '#a7f3d0' : '#bbf7d0'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('blade', 0.06)}
              roughness={0.14}
              clearcoat={1}
              transparent
              opacity={0.34}
              depthWrite={false}
            />
          </mesh>
          {/* Lower cuticle sheet */}
          <mesh position={[0, -(cellH + midGap / 2 + 0.045), 0]} renderOrder={4}>
            <boxGeometry args={[blockW, 0.055, blockD]} />
            <meshPhysicalMaterial
              color={isSelected('blade') ? '#a7f3d0' : '#bbf7d0'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('blade', 0.06)}
              roughness={0.14}
              clearcoat={1}
              transparent
              opacity={0.34}
              depthWrite={false}
            />
          </mesh>
          {/* Central intercellular matrix dividing the 2 cell layers */}
          <mesh position={[0, 0, 0]} renderOrder={2}>
            <boxGeometry args={[blockW - 0.06, midGap * 0.72, blockD - 0.06]} />
            <meshStandardMaterial
              color="#6ee7b7"
              transparent
              opacity={0.28}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}

      {/* Two juxtaposed cell layers (distromatic parenchymatous organization) */}
      {visibilityMap.twoCellLayers !== false && (
        <group {...makeHandlers('twoCellLayers')}>
          {cells.map((cell, idx) => (
            <mesh
              key={idx}
              position={[cell.x, cell.y, cell.z]}
              renderOrder={3}
            >
              <boxGeometry args={[cellW, cellH, cellD]} />
              <meshPhysicalMaterial
                color={isSelected('twoCellLayers') ? '#99f6e4' : '#86efac'}
                emissive="#14b8a6"
                emissiveIntensity={
                  isSelected('twoCellLayers') ? 0.36 : isHovered('twoCellLayers') ? 0.18 : 0.04
                }
                roughness={0.18}
                clearcoat={0.7}
                transparent
                opacity={0.3}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Parietal chloroplasts (oriented toward outer lit surfaces), pyrenoids & nuclei */}
      {visibilityMap.cellChloroplasts !== false && (
        <group {...makeHandlers('cellChloroplasts')}>
          {cells.map((cell, idx) => (
            <group key={idx} position={[cell.x, cell.y, cell.z]}>
              {/* Parietal plate/cup chloroplast facing outer surface */}
              <mesh
                position={[0, cell.ySign * 0.08, 0]}
                scale={[1.15, 0.78, 1.15]}
                userData={{ isInternalOrganelle: true }}
              >
                <sphereGeometry args={[0.16, 14, 12]} />
                <meshPhysicalMaterial
                  color={isSelected('cellChloroplasts') ? '#4ade80' : '#159957'}
                  emissive="#10b981"
                  emissiveIntensity={getEmissive('cellChloroplasts', 0.14)}
                  roughness={0.34}
                  clearcoat={0.4}
                />
              </mesh>

              {/* Pyrenoid inside chloroplast */}
              <mesh
                position={[0.04, cell.ySign * 0.09, 0.03]}
                userData={{ isInternalOrganelle: true }}
              >
                <sphereGeometry args={[0.055, 10, 10]} />
                <meshStandardMaterial
                  color="#eab308"
                  emissive="#ca8a04"
                  emissiveIntensity={0.2}
                />
              </mesh>

              {/* Nucleus positioned toward the inner face */}
              <mesh
                position={[-0.03, -cell.ySign * 0.11, -0.02]}
                userData={{ isInternalOrganelle: true }}
              >
                <sphereGeometry args={[0.072, 10, 10]} />
                <meshStandardMaterial
                  color="#818cf8"
                  emissive="#6366f1"
                  emissiveIntensity={0.18}
                  roughness={0.3}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

export default function UlvaModel({
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  isAnimating,
  viewMode = 'external',
}) {
  const rootRef = useRef(null);
  const animTimeRef = useRef(0);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  const bladeMainGeom = useMemo(() => buildRuffledBladeGeometry(2.6, 3.35, 0.2), []);
  const bladeSecondGeom = useMemo(() => buildRuffledBladeGeometry(2.05, 2.75, 2.4), []);
  const ulvaTexture = useMemo(() => createUlvaSurfaceTexture(), []);

  useEffect(() => {
    return () => {
      bladeMainGeom.dispose();
      bladeSecondGeom.dispose();
      ulvaTexture.dispose();
    };
  }, [bladeMainGeom, bladeSecondGeom, ulvaTexture]);

  useFrame((_, delta) => {
    if (!isAnimating || !rootRef.current) return;
    animTimeRef.current += Math.min(delta, 0.05);
    const t = animTimeRef.current;
    if (viewMode === 'external') {
      rootRef.current.rotation.y = Math.sin(t * 0.55) * 0.16;
      rootRef.current.rotation.z = Math.sin(t * 0.8) * 0.035;
    } else {
      rootRef.current.rotation.y = Math.sin(t * 0.4) * 0.12;
      rootRef.current.rotation.z = 0;
    }
  });

  const isSelected = (id) => selectedStructureId === id;
  const isHovered = (id) => hoveredId === id;
  const getEmissive = (id, base = 0.08) =>
    isSelected(id) ? 0.5 : isHovered(id) ? 0.24 : base;

  const makeHandlers = (id) => ({
    onClick: (e) => {
      e.stopPropagation();
      onSelectStructure(id);
    },
    onPointerOver: (e) => {
      e.stopPropagation();
      setHoveredId(id);
    },
    onPointerOut: (e) => {
      e.stopPropagation();
      setHoveredId((prev) => (prev === id ? null : prev));
    },
  });

  if (viewMode === 'crossSection') {
    return (
      <group ref={rootRef}>
        <CrossSectionBlock
          visibilityMap={visibilityMap}
          isSelected={isSelected}
          isHovered={isHovered}
          getEmissive={getEmissive}
          makeHandlers={makeHandlers}
        />
      </group>
    );
  }

  return (
    <group ref={rootRef} position={[0, -0.15, 0]}>
      {/* Small basal holdfast (apressório) */}
      <mesh position={[0, -1.62, 0]} {...makeHandlers('blade')}>
        <cylinderGeometry args={[0.14, 0.34, 0.26, 20]} />
        <meshStandardMaterial color="#134e3a" roughness={0.65} />
      </mesh>

      {/* Primary undulating laminar blade */}
      {visibilityMap.blade !== false && (
        <group {...makeHandlers('blade')}>
          <mesh
            geometry={bladeMainGeom}
            position={[0.1, 0.12, 0.06]}
            rotation={[0.04, 0.18, -0.06]}
          >
            <meshPhysicalMaterial
              map={ulvaTexture}
              color={isSelected('blade') ? '#4ade80' : '#26b86e'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('blade', 0.1)}
              roughness={0.32}
              metalness={0.02}
              clearcoat={0.45}
              clearcoatRoughness={0.35}
              transparent
              opacity={0.86}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Secondary overlapping ruffled frond */}
          <mesh
            geometry={bladeSecondGeom}
            position={[-0.42, -0.08, -0.22]}
            rotation={[-0.08, -0.58, 0.18]}
          >
            <meshPhysicalMaterial
              map={ulvaTexture}
              color={isSelected('blade') ? '#4ade80' : '#1ea160'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('blade', 0.08)}
              roughness={0.35}
              clearcoat={0.4}
              transparent
              opacity={0.82}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
