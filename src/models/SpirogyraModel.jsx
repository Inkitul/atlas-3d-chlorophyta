import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CELL_COUNT = 4;
const CELL_LENGTH = 2.05;
const CELL_RADIUS = 0.72;
const TOTAL_LENGTH = CELL_COUNT * CELL_LENGTH;

function buildSpiralRibbonGeometry(length, radius, turns = 2.25, phaseOffset = 0) {
  const segments = 96;
  const ribbonHalfWidth = 0.11;
  const ribbonThickness = 0.032;

  const positions = [];
  const normals = [];
  const indices = [];

  const halfL = length * 0.46;

  // Build a real 3D flattened helical ribbon with organic scalloped edges
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = -halfL + t * (halfL * 2);
    const angle = phaseOffset + t * turns * Math.PI * 2;
    const scallop = 1 + Math.sin(t * 28) * 0.14;
    const hw = ribbonHalfWidth * scallop;

    const rOuter = radius;
    const rInner = radius - ribbonThickness;

    const cy = Math.cos(angle);
    const sy = Math.sin(angle);

    // 4 vertices per cross-section: outer-left, outer-right, inner-right, inner-left
    const verts = [
      [x - hw, cy * rOuter, sy * rOuter, 0, cy, sy],
      [x + hw, cy * rOuter, sy * rOuter, 0, cy, sy],
      [x + hw, cy * rInner, sy * rInner, 0, -cy, -sy],
      [x - hw, cy * rInner, sy * rInner, 0, -cy, -sy],
    ];

    for (const v of verts) {
      positions.push(v[0], v[1], v[2]);
      normals.push(v[3], v[4], v[5]);
    }

    if (i < segments) {
      const base = i * 4;
      const next = (i + 1) * 4;
      // 4 faces around the ribbon cross-section
      const pairs = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
      ];
      for (const [a, b] of pairs) {
        indices.push(base + a, next + a, next + b);
        indices.push(base + a, next + b, base + b);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function computePyrenoidPositions(length, radius, turns = 2.25, phaseOffset = 0, count = 9) {
  const halfL = length * 0.42;
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = -halfL + t * (halfL * 2);
    const angle = phaseOffset + t * turns * Math.PI * 2;
    const r = radius - 0.015;
    pts.push([x, Math.cos(angle) * r, Math.sin(angle) * r]);
  }
  return pts;
}

function buildCytoplasmicStrands() {
  const strands = [];
  const strandDirs = [
    [0.55, 0.78, 0.2],
    [-0.55, 0.72, -0.35],
    [0.45, -0.78, 0.35],
    [-0.5, -0.7, -0.35],
    [0.12, 0.25, 0.92],
    [-0.18, -0.22, -0.92],
    [0.82, 0.12, -0.35],
    [-0.82, -0.1, 0.35],
  ];

  for (const [dx, dy, dz] of strandDirs) {
    const end = new THREE.Vector3(
      dx * 0.85,
      dy * (CELL_RADIUS - 0.09),
      dz * (CELL_RADIUS - 0.09)
    );
    const mid = end.clone().multiplyScalar(0.5);
    mid.y += 0.04;
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, end]);
    strands.push(new THREE.TubeGeometry(curve, 12, 0.014, 6, false));
  }
  return strands;
}

export default function SpirogyraModel({
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  isAnimating,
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

  const ribbonA = useMemo(() => buildSpiralRibbonGeometry(CELL_LENGTH, CELL_RADIUS - 0.09, 2.2, 0), []);
  const ribbonB = useMemo(
    () => buildSpiralRibbonGeometry(CELL_LENGTH, CELL_RADIUS - 0.09, 2.2, Math.PI),
    []
  );
  const pyrenoidsA = useMemo(
    () => computePyrenoidPositions(CELL_LENGTH, CELL_RADIUS - 0.09, 2.2, 0, 8),
    []
  );
  const pyrenoidsB = useMemo(
    () => computePyrenoidPositions(CELL_LENGTH, CELL_RADIUS - 0.09, 2.2, Math.PI, 8),
    []
  );
  const strandGeoms = useMemo(() => buildCytoplasmicStrands(), []);

  useEffect(() => {
    return () => {
      ribbonA.dispose();
      ribbonB.dispose();
      strandGeoms.forEach((g) => g.dispose());
    };
  }, [ribbonA, ribbonB, strandGeoms]);

  const cellCenters = useMemo(() => {
    const startX = -((CELL_COUNT - 1) * CELL_LENGTH) / 2;
    return Array.from({ length: CELL_COUNT }, (_, i) => startX + i * CELL_LENGTH);
  }, []);

  const crossWallXPositions = useMemo(() => {
    const startX = -TOTAL_LENGTH / 2;
    return Array.from({ length: CELL_COUNT + 1 }, (_, i) => startX + i * CELL_LENGTH);
  }, []);

  useFrame((_, delta) => {
    if (!isAnimating || !rootRef.current) return;
    animTimeRef.current += Math.min(delta, 0.05);
    const t = animTimeRef.current;
    rootRef.current.position.y = Math.sin(t * 0.9) * 0.05;
    rootRef.current.rotation.x = Math.sin(t * 0.45) * 0.08;
  });

  const isSelected = (id) => selectedStructureId === id;
  const isHovered = (id) => hoveredId === id;
  const getEmissive = (id, base = 0.08) =>
    isSelected(id) ? 0.55 : isHovered(id) ? 0.28 : base;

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

  const wallHandlers = {
    onClick: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      onSelectStructure('cellWall');
    },
    onPointerOver: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      setHoveredId('cellWall');
    },
    onPointerOut: () => {
      setHoveredId((prev) => (prev === 'cellWall' ? null : prev));
    },
  };

  return (
    <group ref={rootRef} rotation={[0.08, -0.18, 0.04]}>
      {/* Internal structures repeated in each cylindrical cell along the filament */}
      {cellCenters.map((cx, cellIdx) => (
        <group key={cellIdx} position={[cx, 0, 0]}>
          {/* 1. CLOROPLASTOS ESPIRALADOS (dupla hélice parietal) */}
          {visibilityMap.spiralChloroplast !== false && (
            <group {...makeHandlers('spiralChloroplast')}>
              <mesh geometry={ribbonA} userData={{ isInternalOrganelle: true }}>
                <meshPhysicalMaterial
                  color={isSelected('spiralChloroplast') ? '#34d399' : '#159957'}
                  emissive="#10b981"
                  emissiveIntensity={getEmissive('spiralChloroplast', 0.12)}
                  roughness={0.34}
                  clearcoat={0.35}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh geometry={ribbonB} userData={{ isInternalOrganelle: true }}>
                <meshPhysicalMaterial
                  color={isSelected('spiralChloroplast') ? '#4ade80' : '#1b8a52'}
                  emissive="#10b981"
                  emissiveIntensity={getEmissive('spiralChloroplast', 0.1)}
                  roughness={0.36}
                  clearcoat={0.35}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          )}

          {/* 2. PIRENOIDES ALINHADOS AO LONGO DAS FITAS ESPIRALADAS */}
          {visibilityMap.pyrenoids !== false && (
            <group {...makeHandlers('pyrenoids')}>
              {[...pyrenoidsA, ...pyrenoidsB].map((pos, pIdx) => (
                <group key={pIdx} position={pos}>
                  <mesh userData={{ isInternalOrganelle: true }}>
                    <sphereGeometry args={[0.056, 12, 12]} />
                    <meshStandardMaterial
                      color={isSelected('pyrenoids') ? '#fef08a' : '#eab308'}
                      emissive="#ca8a04"
                      emissiveIntensity={getEmissive('pyrenoids', 0.2)}
                      roughness={0.32}
                    />
                  </mesh>
                  <mesh userData={{ isInternalOrganelle: true }}>
                    <sphereGeometry args={[0.072, 10, 10]} />
                    <meshStandardMaterial
                      color="#fef9c3"
                      transparent
                      opacity={0.32}
                      roughness={0.4}
                    />
                  </mesh>
                </group>
              ))}
            </group>
          )}

          {/* 3. NÚCLEO CENTRAL E CORDÕES CITOPLASMÁTICOS */}
          {visibilityMap.nucleusCytoplasm !== false && (
            <group {...makeHandlers('nucleusCytoplasm')}>
              {/* Nucleolus */}
              <mesh position={[0.03, 0.02, 0.02]} userData={{ isInternalOrganelle: true }}>
                <sphereGeometry args={[0.075, 16, 16]} />
                <meshStandardMaterial
                  color="#4338ca"
                  emissive="#6366f1"
                  emissiveIntensity={getEmissive('nucleusCytoplasm', 0.25)}
                />
              </mesh>
              {/* Nucleus */}
              <mesh scale={[1.2, 0.95, 0.95]} userData={{ isInternalOrganelle: true }}>
                <sphereGeometry args={[0.19, 24, 20]} />
                <meshPhysicalMaterial
                  color={isSelected('nucleusCytoplasm') ? '#a5b4fc' : '#818cf8'}
                  emissive="#6366f1"
                  emissiveIntensity={getEmissive('nucleusCytoplasm', 0.16)}
                  roughness={0.24}
                  transparent
                  opacity={0.8}
                  clearcoat={0.5}
                />
              </mesh>
              {/* Cytoplasmic strands suspending the nucleus */}
              {strandGeoms.map((sg, sIdx) => (
                <mesh key={sIdx} geometry={sg} userData={{ isInternalOrganelle: true }}>
                  <meshStandardMaterial
                    color={isSelected('nucleusCytoplasm') ? '#c7d2fe' : '#93c5fd'}
                    emissive="#60a5fa"
                    emissiveIntensity={getEmissive('nucleusCytoplasm', 0.1)}
                    transparent
                    opacity={0.55}
                    roughness={0.3}
                  />
                </mesh>
              ))}
            </group>
          )}
        </group>
      ))}

      {/* 4. PAREDES TRANSVERSAIS (SEPTOS ENTRE CÉLULAS CILÍNDRICAS) */}
      {visibilityMap.crossWalls !== false && (
        <group {...makeHandlers('crossWalls')}>
          {crossWallXPositions.map((xPos, idx) => (
            <mesh
              key={idx}
              position={[xPos, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              userData={{ isInternalOrganelle: true }}
            >
              <cylinderGeometry args={[CELL_RADIUS - 0.015, CELL_RADIUS - 0.015, 0.055, 36]} />
              <meshPhysicalMaterial
                color={isSelected('crossWalls') ? '#a7f3d0' : '#6ee7b7'}
                emissive="#10b981"
                emissiveIntensity={getEmissive('crossWalls', 0.14)}
                roughness={0.25}
                transparent
                opacity={0.62}
                clearcoat={0.6}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 5. PAREDE CELULAR CILÍNDRICA + BAINHA MUCILAGINOSA */}
      {visibilityMap.cellWall !== false && (
        <group {...wallHandlers}>
          {/* Inner cellulosic cylinder */}
          <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={3}>
            <cylinderGeometry args={[CELL_RADIUS, CELL_RADIUS, TOTAL_LENGTH + 0.04, 48, 1, true]} />
            <meshPhysicalMaterial
              color={isSelected('cellWall') ? '#a7f3d0' : '#b7f0df'}
              emissive="#14b8a6"
              emissiveIntensity={
                isSelected('cellWall') ? 0.36 : isHovered('cellWall') ? 0.2 : 0.04
              }
              roughness={0.14}
              clearcoat={1}
              transparent
              opacity={isSelected('cellWall') ? 0.32 : 0.18}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Outer pectin mucilaginous sheath */}
          <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={4}>
            <cylinderGeometry
              args={[CELL_RADIUS + 0.07, CELL_RADIUS + 0.07, TOTAL_LENGTH + 0.06, 48, 1, true]}
            />
            <meshPhysicalMaterial
              color="#99f6e4"
              roughness={0.1}
              transparent
              opacity={0.075}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
