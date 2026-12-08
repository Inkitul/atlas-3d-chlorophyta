import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createOrganicNoiseTexture(baseHex, accentHex, speckles = 260) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, accentHex);
  grad.addColorStop(0.55, baseHex);
  grad.addColorStop(1, accentHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle thylakoid / organic striations
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1.5;
  for (let y = 8; y < 256; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.05 + y) * 3);
    }
    ctx.stroke();
  }

  for (let i = 0; i < speckles; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * 256;
    const py = Math.abs(y) * 256;
    const r = 1 + (i % 3);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(167, 243, 208, 0.09)' : 'rgba(6, 78, 59, 0.14)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function buildCellWallGeometry() {
  // Ovoid / slightly pyriform cell wall profile with subtle anterior papilla
  const pts = [
    new THREE.Vector2(0.001, -1.44),
    new THREE.Vector2(0.36, -1.4),
    new THREE.Vector2(0.72, -1.24),
    new THREE.Vector2(0.98, -0.92),
    new THREE.Vector2(1.12, -0.46),
    new THREE.Vector2(1.14, 0.05),
    new THREE.Vector2(1.06, 0.56),
    new THREE.Vector2(0.86, 0.98),
    new THREE.Vector2(0.55, 1.26),
    new THREE.Vector2(0.24, 1.38),
    new THREE.Vector2(0.14, 1.46), // apical papilla
    new THREE.Vector2(0.001, 1.49),
  ];
  return new THREE.LatheGeometry(pts, 64);
}

function buildCupChloroplastGeometries() {
  // Cross-section profile of a thick cup-shaped chloroplast
  const profile = [
    new THREE.Vector2(0.01, -1.26),
    new THREE.Vector2(0.38, -1.22),
    new THREE.Vector2(0.72, -1.04),
    new THREE.Vector2(0.94, -0.72),
    new THREE.Vector2(1.01, -0.25),
    new THREE.Vector2(0.98, 0.28),
    new THREE.Vector2(0.89, 0.68),
    new THREE.Vector2(0.81, 0.78), // rounded upper rim
    new THREE.Vector2(0.71, 0.72),
    new THREE.Vector2(0.74, 0.32),
    new THREE.Vector2(0.72, -0.15),
    new THREE.Vector2(0.56, -0.44),
    new THREE.Vector2(0.28, -0.56),
    new THREE.Vector2(0.01, -0.59),
  ];

  // Leave a clean 82-degree anatomical window facing forward (+Z)
  // so nucleus and pyrenoid are clearly observable while preserving the full 3D cup volume
  const phiStart = Math.PI * 0.23;
  const phiLength = Math.PI * 1.54;

  const cupGeometry = new THREE.LatheGeometry(profile, 64, phiStart, phiLength);
  cupGeometry.computeVertexNormals();

  // Solid end-caps to seal both cut faces of the cup wall
  const capShape = new THREE.Shape();
  capShape.moveTo(profile[0].x, profile[0].y);
  for (let i = 1; i < profile.length; i++) {
    capShape.lineTo(profile[i].x, profile[i].y);
  }
  capShape.closePath();

  const capGeometry = new THREE.ShapeGeometry(capShape, 24);

  return { cupGeometry, capGeometry, phiStart, phiLength };
}

function buildFlagellumGeometry(side = 1) {
  // Characteristic breaststroke-like arched curve for Chlamydomonas anterior flagella
  const points = [
    new THREE.Vector3(side * 0.08, 1.38, 0),
    new THREE.Vector3(side * 0.14, 1.72, 0.04),
    new THREE.Vector3(side * 0.42, 2.18, 0.08),
    new THREE.Vector3(side * 0.92, 2.46, 0.04),
    new THREE.Vector3(side * 1.48, 2.38, -0.06),
    new THREE.Vector3(side * 1.92, 1.98, -0.12),
    new THREE.Vector3(side * 2.12, 1.48, -0.14),
  ];
  const curve = new THREE.CatmullRomCurve3(points);
  const geom = new THREE.TubeGeometry(curve, 56, 0.032, 10, false);

  // Taper radius gently towards the distal tip for organic realism
  const pos = geom.attributes.position;
  const ringVerts = 11;
  const rings = 57;
  const center = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1);
    curve.getPointAt(t, center);
    const taper = 1 - t * 0.62;
    for (let j = 0; j < ringVerts; j++) {
      const idx = i * ringVerts + j;
      if (idx < pos.count) {
        vertex.fromBufferAttribute(pos, idx);
        vertex.sub(center).multiplyScalar(taper).add(center);
        pos.setXYZ(idx, vertex.x, vertex.y, vertex.z);
      }
    }
  }
  geom.computeVertexNormals();
  const basePositions = new Float32Array(pos.array);
  return { geom, basePositions };
}

export default function ChlamydomonasModel({
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  isAnimating,
}) {
  const rootRef = useRef(null);
  const leftFlagellumRef = useRef(null);
  const rightFlagellumRef = useRef(null);
  const vacuoleARef = useRef(null);
  const vacuoleBRef = useRef(null);
  const animTimeRef = useRef(0);

  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  const cellWallGeom = useMemo(() => buildCellWallGeometry(), []);
  const { cupGeometry, capGeometry, phiStart, phiLength } = useMemo(
    () => buildCupChloroplastGeometries(),
    []
  );
  const leftFlagellum = useMemo(() => buildFlagellumGeometry(-1), []);
  const rightFlagellum = useMemo(() => buildFlagellumGeometry(1), []);
  const chloroplastTexture = useMemo(
    () => createOrganicNoiseTexture('#109c68', '#066644', 320),
    []
  );

  // Starch plates arranged around the pyrenoid
  const starchPlates = useMemo(() => {
    const plates = [];
    const count = 9;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.255;
      const pos = [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      ];
      plates.push({ pos, rot: [phi, theta, 0] });
    }
    return plates;
  }, []);

  // Carotenoid lipid globules forming the eyespot (stigma)
  const stigmaGlobules = useMemo(() => {
    const list = [];
    for (let row = -1; row <= 1; row++) {
      for (let col = -2; col <= 2; col++) {
        if (Math.abs(row) === 1 && Math.abs(col) === 2) continue;
        list.push([col * 0.044, row * 0.044, Math.cos(col * 0.45) * 0.025]);
      }
    }
    return list;
  }, []);

  // Nuclear pores for surface detail
  const nuclearPores = useMemo(() => {
    const pores = [];
    for (let i = 0; i < 16; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 16);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.345;
      pores.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      ]);
    }
    return pores;
  }, []);

  useEffect(() => {
    return () => {
      cellWallGeom.dispose();
      cupGeometry.dispose();
      capGeometry.dispose();
      leftFlagellum.geom.dispose();
      rightFlagellum.geom.dispose();
      chloroplastTexture.dispose();
    };
  }, [cellWallGeom, cupGeometry, capGeometry, leftFlagellum, rightFlagellum, chloroplastTexture]);

  // Smooth biological motion: gentle buoyancy, coordinated flagellar beat & alternating contractile vacuoles
  useFrame((_, delta) => {
    if (!isAnimating) return;

    animTimeRef.current += Math.min(delta, 0.05);
    const t = animTimeRef.current;

    if (rootRef.current) {
      rootRef.current.position.y = Math.sin(t * 1.1) * 0.06;
      rootRef.current.rotation.z = Math.sin(t * 0.7) * 0.025;
    }

    // Alternating diastole/systole pulsation of the two anterior contractile vacuoles
    if (vacuoleARef.current && vacuoleBRef.current) {
      const pulseA = 0.86 + Math.sin(t * 2.1) * 0.16;
      const pulseB = 0.86 + Math.sin(t * 2.1 + Math.PI) * 0.16;
      vacuoleARef.current.scale.setScalar(pulseA);
      vacuoleBRef.current.scale.setScalar(pulseB);
    }

    // Undulating breaststroke wave along both flagella (zero allocations)
    const animateFlagellum = (mesh, base, side) => {
      if (!mesh) return;
      const posAttr = mesh.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i];
        const by = base[i + 1];
        const bz = base[i + 2];
        const distFromBase = Math.max(0, Math.hypot(bx - side * 0.08, by - 1.38));
        const amp = Math.min(distFromBase * 0.085, 0.22);
        const phase = t * 4.2 - distFromBase * 2.4;
        arr[i] = bx + side * Math.sin(phase) * amp * 0.55;
        arr[i + 1] = by + Math.cos(phase) * amp * 0.65;
        arr[i + 2] = bz + Math.sin(phase * 0.8) * amp * 0.35;
      }
      posAttr.needsUpdate = true;
    };

    animateFlagellum(leftFlagellumRef.current, leftFlagellum.basePositions, -1);
    animateFlagellum(rightFlagellumRef.current, rightFlagellum.basePositions, 1);
  });

  const isSelected = (id) => selectedStructureId === id;
  const isHovered = (id) => hoveredId === id;

  const getEmissiveIntensity = (id, base = 0.08) => {
    if (isSelected(id)) return 0.55;
    if (isHovered(id)) return 0.26;
    return base;
  };

  const makeOrganelleHandlers = (id) => ({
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

  // Wall click handler lets clicks pass to internal organelles when directly over them
  const cellWallHandlers = {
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
    <group ref={rootRef} position={[0, -0.1, 0]}>
      {/* 1. CLOROPLASTO EM FORMATO DE TAÇA */}
      {visibilityMap.chloroplast !== false && (
        <group {...makeOrganelleHandlers('chloroplast')}>
          <mesh
            geometry={cupGeometry}
            userData={{ isInternalOrganelle: true }}
          >
            <meshPhysicalMaterial
              map={chloroplastTexture}
              color={isSelected('chloroplast') ? '#34d399' : '#16a34a'}
              emissive="#10b981"
              emissiveIntensity={getEmissiveIntensity('chloroplast', 0.1)}
              roughness={0.34}
              metalness={0.04}
              clearcoat={0.35}
              clearcoatRoughness={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Left & right solid caps sealing the anatomical cutaway of the cup */}
          <mesh
            geometry={capGeometry}
            rotation={[0, -phiStart + Math.PI / 2, 0]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color={isSelected('chloroplast') ? '#34d399' : '#15803d'}
              emissive="#10b981"
              emissiveIntensity={getEmissiveIntensity('chloroplast', 0.1)}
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
              emissiveIntensity={getEmissiveIntensity('chloroplast', 0.1)}
              roughness={0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* 2. PIRENOIDE (embutido na base posterior do cloroplasto, com bainha de placas de amido) */}
      {visibilityMap.pyrenoid !== false && (
        <group position={[0, -0.82, 0.18]} {...makeOrganelleHandlers('pyrenoid')}>
          <mesh userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.24, 32, 24]} />
            <meshStandardMaterial
              color={isSelected('pyrenoid') ? '#fde047' : '#eab308'}
              emissive="#ca8a04"
              emissiveIntensity={getEmissiveIntensity('pyrenoid', 0.18)}
              roughness={0.35}
            />
          </mesh>
          {starchPlates.map((plate, idx) => (
            <mesh
              key={idx}
              position={plate.pos}
              rotation={plate.rot}
              scale={[1.15, 0.55, 0.95]}
              userData={{ isInternalOrganelle: true }}
            >
              <sphereGeometry args={[0.095, 16, 12]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#facc15"
                emissiveIntensity={getEmissiveIntensity('pyrenoid', 0.08)}
                roughness={0.45}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 3. NÚCLEO CELULAR (na cavidade central da taça do cloroplasto) */}
      {visibilityMap.nucleus !== false && (
        <group position={[0, 0.2, 0.05]} {...makeOrganelleHandlers('nucleus')}>
          {/* Nucleolus inside */}
          <mesh position={[0.06, 0.04, 0.04]} userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial
              color="#4338ca"
              emissive="#6366f1"
              emissiveIntensity={getEmissiveIntensity('nucleus', 0.25)}
              roughness={0.35}
            />
          </mesh>

          {/* Nuclear envelope */}
          <mesh userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.34, 36, 28]} />
            <meshPhysicalMaterial
              color={isSelected('nucleus') ? '#a5b4fc' : '#818cf8'}
              emissive="#6366f1"
              emissiveIntensity={getEmissiveIntensity('nucleus', 0.16)}
              roughness={0.22}
              transparent
              opacity={0.76}
              clearcoat={0.6}
            />
          </mesh>

          {/* Subtle nuclear pore complexes */}
          {nuclearPores.map((pos, idx) => (
            <mesh key={idx} position={pos} userData={{ isInternalOrganelle: true }}>
              <sphereGeometry args={[0.022, 8, 8]} />
              <meshStandardMaterial color="#c7d2fe" roughness={0.4} />
            </mesh>
          ))}
        </group>
      )}

      {/* 4. ESTIGMA / MANCHA OCELAR (periferia anterior-lateral do cloroplasto) */}
      {visibilityMap.stigma !== false && (
        <group
          position={[0.84, 0.44, 0.36]}
          rotation={[0.1, 0.92, -0.18]}
          {...makeOrganelleHandlers('stigma')}
        >
          <mesh scale={[1.25, 0.85, 0.45]} userData={{ isInternalOrganelle: true }}>
            <sphereGeometry args={[0.11, 20, 16]} />
            <meshStandardMaterial
              color="#c2410c"
              emissive="#f97316"
              emissiveIntensity={getEmissiveIntensity('stigma', 0.28)}
              roughness={0.32}
            />
          </mesh>
          {stigmaGlobules.map((pos, idx) => (
            <mesh key={idx} position={pos} userData={{ isInternalOrganelle: true }}>
              <sphereGeometry args={[0.026, 12, 12]} />
              <meshStandardMaterial
                color={isSelected('stigma') ? '#fdba74' : '#fb923c'}
                emissive="#ea580c"
                emissiveIntensity={getEmissiveIntensity('stigma', 0.35)}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 5. VACÚOLOS CONTRÁTEIS (par anterior abaixo da base dos flagelos) */}
      {visibilityMap.contractileVacuoles !== false && (
        <group {...makeOrganelleHandlers('contractileVacuoles')}>
          <mesh
            ref={vacuoleARef}
            position={[-0.22, 0.96, 0.14]}
            userData={{ isInternalOrganelle: true }}
          >
            <sphereGeometry args={[0.135, 24, 24]} />
            <meshPhysicalMaterial
              color={isSelected('contractileVacuoles') ? '#7dd3fc' : '#38bdf8'}
              emissive="#0ea5e9"
              emissiveIntensity={getEmissiveIntensity('contractileVacuoles', 0.24)}
              roughness={0.12}
              clearcoat={1}
              transparent
              opacity={0.82}
            />
          </mesh>
          <mesh
            ref={vacuoleBRef}
            position={[0.22, 0.96, -0.08]}
            userData={{ isInternalOrganelle: true }}
          >
            <sphereGeometry args={[0.135, 24, 24]} />
            <meshPhysicalMaterial
              color={isSelected('contractileVacuoles') ? '#7dd3fc' : '#38bdf8'}
              emissive="#0ea5e9"
              emissiveIntensity={getEmissiveIntensity('contractileVacuoles', 0.24)}
              roughness={0.12}
              clearcoat={1}
              transparent
              opacity={0.82}
            />
          </mesh>
        </group>
      )}

      {/* 6. DOIS FLAGELOS ANTERIORES ISOCONTES + CORPOS BASAIS */}
      {visibilityMap.flagella !== false && (
        <group {...makeOrganelleHandlers('flagella')}>
          {/* Basal bodies (blepharoplasts) at the apical pole */}
          <mesh position={[-0.075, 1.32, 0]} userData={{ isInternalOrganelle: true }}>
            <cylinderGeometry args={[0.036, 0.04, 0.11, 14]} />
            <meshStandardMaterial
              color="#2dd4bf"
              emissive="#14b8a6"
              emissiveIntensity={getEmissiveIntensity('flagella', 0.2)}
            />
          </mesh>
          <mesh position={[0.075, 1.32, 0]} userData={{ isInternalOrganelle: true }}>
            <cylinderGeometry args={[0.036, 0.04, 0.11, 14]} />
            <meshStandardMaterial
              color="#2dd4bf"
              emissive="#14b8a6"
              emissiveIntensity={getEmissiveIntensity('flagella', 0.2)}
            />
          </mesh>

          {/* Left and right anterior flagella */}
          <mesh
            ref={leftFlagellumRef}
            geometry={leftFlagellum.geom}
            userData={{ isInternalOrganelle: true }}
          >
            <meshPhysicalMaterial
              color={isSelected('flagella') ? '#99f6e4' : '#5eead4'}
              emissive="#14b8a6"
              emissiveIntensity={getEmissiveIntensity('flagella', 0.18)}
              roughness={0.22}
              clearcoat={0.5}
            />
          </mesh>
          <mesh
            ref={rightFlagellumRef}
            geometry={rightFlagellum.geom}
            userData={{ isInternalOrganelle: true }}
          >
            <meshPhysicalMaterial
              color={isSelected('flagella') ? '#99f6e4' : '#5eead4'}
              emissive="#14b8a6"
              emissiveIntensity={getEmissiveIntensity('flagella', 0.18)}
              roughness={0.22}
              clearcoat={0.5}
            />
          </mesh>
        </group>
      )}

      {/* 7. PAREDE CELULAR TRANSLÚCIDA GLICOPROTEICA */}
      {visibilityMap.cellWall !== false && (
        <group {...cellWallHandlers}>
          {/* Outer glycoprotein wall */}
          <mesh geometry={cellWallGeom} renderOrder={4}>
            <meshPhysicalMaterial
              color={isSelected('cellWall') ? '#99f6e4' : '#a7f3d0'}
              emissive="#14b8a6"
              emissiveIntensity={isSelected('cellWall') ? 0.42 : isHovered('cellWall') ? 0.22 : 0.06}
              roughness={0.14}
              metalness={0.02}
              clearcoat={1}
              clearcoatRoughness={0.12}
              transparent
              opacity={isSelected('cellWall') ? 0.34 : 0.2}
              depthWrite={false}
              side={THREE.FrontSide}
            />
          </mesh>

          {/* Subtle inner plasma membrane contour */}
          <mesh geometry={cellWallGeom} scale={[0.955, 0.96, 0.955]} renderOrder={3}>
            <meshStandardMaterial
              color="#5eead4"
              transparent
              opacity={0.07}
              depthWrite={false}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
