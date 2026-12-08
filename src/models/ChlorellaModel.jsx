import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createChlorellaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0f7a4e');
  grad.addColorStop(0.5, '#199d62');
  grad.addColorStop(1, '#0b6640');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 240; i++) {
    const x = Math.abs((Math.sin(i * 19.19) * 43758.5453) % 1) * 256;
    const y = Math.abs((Math.sin(i * 41.73) * 43758.5453) % 1) * 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(167, 243, 208, 0.1)' : 'rgba(6, 78, 59, 0.14)';
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildSphericalCupChloroplast() {
  // Spherical cup-shaped chloroplast inside a perfectly round Chlorella cell
  const profile = [
    new THREE.Vector2(0.01, -1.04),
    new THREE.Vector2(0.36, -1.0),
    new THREE.Vector2(0.7, -0.82),
    new THREE.Vector2(0.94, -0.52),
    new THREE.Vector2(1.03, -0.1),
    new THREE.Vector2(1.0, 0.34),
    new THREE.Vector2(0.86, 0.68),
    new THREE.Vector2(0.72, 0.76), // rounded upper rim
    new THREE.Vector2(0.64, 0.68),
    new THREE.Vector2(0.74, 0.32),
    new THREE.Vector2(0.74, -0.1),
    new THREE.Vector2(0.58, -0.44),
    new THREE.Vector2(0.28, -0.58),
    new THREE.Vector2(0.01, -0.61),
  ];

  const phiStart = Math.PI * 0.24;
  const phiLength = Math.PI * 1.52;
  const cupGeometry = new THREE.LatheGeometry(profile, 64, phiStart, phiLength);
  cupGeometry.computeVertexNormals();

  const capShape = new THREE.Shape();
  capShape.moveTo(profile[0].x, profile[0].y);
  for (let i = 1; i < profile.length; i++) {
    capShape.lineTo(profile[i].x, profile[i].y);
  }
  capShape.closePath();
  const capGeometry = new THREE.ShapeGeometry(capShape, 24);

  return { cupGeometry, capGeometry, phiStart, phiLength };
}

export default function ChlorellaModel({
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

  const { cupGeometry, capGeometry, phiStart, phiLength } = useMemo(
    () => buildSphericalCupChloroplast(),
    []
  );
  const chloroplastTex = useMemo(() => createChlorellaTexture(), []);

  const starchPlates = useMemo(() => {
    const list = [];
    for (let i = 0; i < 8; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 8);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.24;
      list.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        ],
        rot: [phi, theta, 0],
      });
    }
    return list;
  }, []);

  const reserveDroplets = useMemo(
    () => [
      { pos: [0.36, 0.34, 0.22], r: 0.14, color: '#38bdf8' },
      { pos: [0.46, -0.04, 0.32], r: 0.1, color: '#7dd3fc' },
      { pos: [-0.36, 0.42, 0.28], r: 0.085, color: '#fde68a' },
      { pos: [0.22, 0.64, 0.12], r: 0.075, color: '#fde68a' },
      { pos: [-0.26, -0.22, 0.44], r: 0.07, color: '#7dd3fc' },
    ],
    []
  );

  useEffect(() => {
    return () => {
      cupGeometry.dispose();
      capGeometry.dispose();
      chloroplastTex.dispose();
    };
  }, [cupGeometry, capGeometry, chloroplastTex]);

  useFrame((_, delta) => {
    if (!isAnimating || !rootRef.current) return;
    animTimeRef.current += Math.min(delta, 0.05);
    const t = animTimeRef.current;
    // Gentle passive drift (no active swimming since Chlorella is non-motile)
    rootRef.current.position.y = Math.sin(t * 0.75) * 0.04;
    rootRef.current.rotation.y = Math.sin(t * 0.35) * 0.14;
  });

  const isSelected = (id) => selectedStructureId === id;
  const isHovered = (id) => hoveredId === id;
  const getEmissive = (id, base = 0.08) =>
    isSelected(id) ? 0.52 : isHovered(id) ? 0.25 : base;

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
    <group ref={rootRef}>
      {/* 1. CLOROPLASTO PARIETAL EM TAÇA */}
      {visibilityMap.chloroplast !== false && (
        <group {...makeHandlers('chloroplast')}>
          <mesh geometry={cupGeometry} userData={{ isInternalOrganelle: true }}>
            <meshPhysicalMaterial
              map={chloroplastTex}
              color={isSelected('chloroplast') ? '#34d399' : '#16a34a'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('chloroplast', 0.1)}
              roughness={0.34}
              clearcoat={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            geometry={capGeometry}
            rotation={[0, -phiStart + Math.PI / 2, 0]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color={isSelected('chloroplast') ? '#34d399' : '#15803d'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('chloroplast', 0.1)}
              roughness={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            geometry={capGeometry}
            rotation={[0, -(phiStart + phiLength) + Math.PI / 2, 0]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color={isSelected('chloroplast') ? '#34d399' : '#15803d'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('chloroplast', 0.1)}
              roughness={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* 2. PIRENOIDE COM BAINHA DE AMIDO */}
      {visibilityMap.pyrenoid !== false && (
        <group position={[0, -0.78, 0.15]} {...makeHandlers('pyrenoid')}>
          <mesh userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.22, 28, 24]} />
            <meshStandardMaterial
              color={isSelected('pyrenoid') ? '#fde047' : '#eab308'}
              emissive="#ca8a04"
              emissiveIntensity={getEmissive('pyrenoid', 0.18)}
              roughness={0.35}
            />
          </mesh>
          {starchPlates.map((p, idx) => (
            <mesh
              key={idx}
              position={p.pos}
              rotation={p.rot}
              scale={[1.1, 0.55, 0.95]}
              userData={{ isInternalOrganelle: true }}
            >
              <sphereGeometry args={[0.088, 14, 10]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#facc15"
                emissiveIntensity={getEmissive('pyrenoid', 0.08)}
                roughness={0.42}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 3. NÚCLEO CELULAR */}
      {visibilityMap.nucleus !== false && (
        <group position={[-0.08, 0.18, 0.05]} {...makeHandlers('nucleus')}>
          <mesh position={[0.05, 0.03, 0.04]} userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.125, 20, 20]} />
            <meshStandardMaterial
              color="#4338ca"
              emissive="#6366f1"
              emissiveIntensity={getEmissive('nucleus', 0.24)}
            />
          </mesh>
          <mesh userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.31, 32, 26]} />
            <meshPhysicalMaterial
              color={isSelected('nucleus') ? '#a5b4fc' : '#818cf8'}
              emissive="#6366f1"
              emissiveIntensity={getEmissive('nucleus', 0.16)}
              roughness={0.22}
              transparent
              opacity={0.78}
              clearcoat={0.6}
            />
          </mesh>
        </group>
      )}

      {/* 4. VACÚOLO E GOTÍCULAS DE RESERVA */}
      {visibilityMap.reserves !== false && (
        <group {...makeHandlers('reserves')}>
          {reserveDroplets.map((d, idx) => (
            <mesh key={idx} position={d.pos} userData={{ isInternalOrganelle: true }}>
              <sphereGeometry args={[d.r, 20, 18]} />
              <meshPhysicalMaterial
                color={isSelected('reserves') ? '#bae6fd' : d.color}
                emissive="#0ea5e9"
                emissiveIntensity={getEmissive('reserves', 0.18)}
                roughness={0.16}
                clearcoat={0.9}
                transparent
                opacity={0.82}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 5. PAREDE CELULAR RÍGIDA ESFÉRICA (sem canais flagelares) */}
      {visibilityMap.cellWall !== false && (
        <group {...wallHandlers}>
          <mesh renderOrder={4}>
            <sphereGeometry args={[1.18, 56, 44]} />
            <meshPhysicalMaterial
              color={isSelected('cellWall') ? '#a7f3d0' : '#c6f6e6'}
              emissive="#14b8a6"
              emissiveIntensity={
                isSelected('cellWall') ? 0.38 : isHovered('cellWall') ? 0.2 : 0.05
              }
              roughness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.14}
              transparent
              opacity={isSelected('cellWall') ? 0.34 : 0.22}
              depthWrite={false}
            />
          </mesh>
          {/* Inner thick wall contour */}
          <mesh renderOrder={3}>
            <sphereGeometry args={[1.11, 48, 36]} />
            <meshStandardMaterial
              color="#6ee7b7"
              transparent
              opacity={0.08}
              depthWrite={false}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
