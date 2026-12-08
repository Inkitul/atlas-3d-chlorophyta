import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COLONY_RADIUS = 1.85;
const CELL_COUNT = 220;

function generateFibonacciSpherePoints(count, radius) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const normal = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).normalize();
    const position = normal.clone().multiplyScalar(radius);
    points.push({ position, normal });
  }
  return points;
}

function buildSomaticCellGeometry() {
  // Miniature Chlamydomonas-like pyriform somatic cell oriented along +Y (radial outward)
  const pts = [
    new THREE.Vector2(0.001, -0.075),
    new THREE.Vector2(0.042, -0.068),
    new THREE.Vector2(0.068, -0.032),
    new THREE.Vector2(0.072, 0.015),
    new THREE.Vector2(0.055, 0.056),
    new THREE.Vector2(0.024, 0.082),
    new THREE.Vector2(0.001, 0.09),
  ];
  return new THREE.LatheGeometry(pts, 14);
}

function buildSingleFlagellumGeometry() {
  // Curved flagellum emerging from cell apex (+Y) and arching gracefully outward
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.015, 0.08, 0),
    new THREE.Vector3(0.055, 0.16, 0.01),
    new THREE.Vector3(0.11, 0.21, 0.015),
    new THREE.Vector3(0.15, 0.23, 0.01),
  ]);
  return new THREE.TubeGeometry(curve, 12, 0.0065, 6, false);
}

function DaughterColony({
  position,
  radius,
  cellCount,
  rotSpeed,
  isSelected,
  isHovered,
  isAnimating,
  handlers,
}) {
  const groupRef = useRef(null);
  const cellsRef = useRef(null);

  const cellGeom = useMemo(() => new THREE.SphereGeometry(radius * 0.095, 8, 8), [radius]);

  const points = useMemo(
    () => generateFibonacciSpherePoints(cellCount, radius * 0.94),
    [cellCount, radius]
  );

  useEffect(() => {
    if (!cellsRef.current) return;
    const dummy = new THREE.Object3D();
    points.forEach((pt, idx) => {
      dummy.position.copy(pt.position);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      cellsRef.current.setMatrixAt(idx, dummy.matrix);
    });
    cellsRef.current.instanceMatrix.needsUpdate = true;
  }, [points]);

  useEffect(() => {
    return () => {
      cellGeom.dispose();
    };
  }, [cellGeom]);

  useFrame((_, delta) => {
    if (!isAnimating || !groupRef.current) return;
    groupRef.current.rotation.y += delta * rotSpeed;
    groupRef.current.rotation.x += delta * rotSpeed * 0.4;
  });

  const emissiveIntensity = isSelected ? 0.55 : isHovered ? 0.28 : 0.12;

  return (
    <group ref={groupRef} position={position} {...handlers}>
      {/* Inner translucent sphere of the daughter colony */}
      <mesh userData={{ isInternalOrganelle: true }}>
        <sphereGeometry args={[radius, 28, 24]} />
        <meshPhysicalMaterial
          color={isSelected ? '#6ee7b7' : '#34a87e'}
          emissive="#10b981"
          emissiveIntensity={emissiveIntensity}
          roughness={0.22}
          clearcoat={0.7}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Peripheral cells of the daughter colony */}
      <instancedMesh
        ref={cellsRef}
        args={[cellGeom, undefined, points.length]}
        userData={{ isInternalOrganelle: true }}
      >
        <meshStandardMaterial
          color={isSelected ? '#4ade80' : '#15803d'}
          emissive="#16a34a"
          emissiveIntensity={emissiveIntensity}
          roughness={0.38}
        />
      </instancedMesh>
    </group>
  );
}

export default function VolvoxModel({
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  isAnimating,
}) {
  const rootRef = useRef(null);
  const somaticCellsRef = useRef(null);
  const cellEyespotsRef = useRef(null);
  const flagellaRef = useRef(null);
  const bridgesRef = useRef(null);

  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  const cellGeom = useMemo(() => buildSomaticCellGeometry(), []);
  const eyespotGeom = useMemo(() => new THREE.SphereGeometry(0.017, 6, 6), []);
  const flagellumGeom = useMemo(() => buildSingleFlagellumGeometry(), []);
  const bridgeGeom = useMemo(() => new THREE.CylinderGeometry(0.0085, 0.0085, 1, 6), []);

  const surfaceCells = useMemo(
    () => generateFibonacciSpherePoints(CELL_COUNT, COLONY_RADIUS - 0.04),
    []
  );

  // Compute neighboring cell pairs to create realistic cytoplasmic bridge network
  const bridgePairs = useMemo(() => {
    const pairs = [];
    const maxDist = 0.56;
    for (let i = 0; i < surfaceCells.length; i++) {
      for (let j = i + 1; j < surfaceCells.length; j++) {
        const d = surfaceCells[i].position.distanceTo(surfaceCells[j].position);
        if (d < maxDist) {
          pairs.push([surfaceCells[i].position, surfaceCells[j].position, d]);
        }
      }
    }
    return pairs;
  }, [surfaceCells]);

  // 6 internal daughter colonies at different developmental stages inside the hollow sphere
  const daughterColonies = useMemo(
    () => [
      { position: [0.58, 0.42, 0.35], radius: 0.48, cellCount: 64, rotSpeed: 0.22 },
      { position: [-0.62, -0.35, 0.42], radius: 0.54, cellCount: 72, rotSpeed: -0.18 },
      { position: [0.12, -0.68, -0.48], radius: 0.42, cellCount: 54, rotSpeed: 0.26 },
      { position: [-0.45, 0.62, -0.45], radius: 0.38, cellCount: 48, rotSpeed: -0.24 },
      { position: [0.76, -0.32, -0.28], radius: 0.31, cellCount: 38, rotSpeed: 0.3 },
      { position: [-0.15, 0.08, -0.78], radius: 0.27, cellCount: 34, rotSpeed: -0.28 },
    ],
    []
  );

  // Populate InstancedMeshes for somatic cells, eyespots, flagella (2 per cell), and cytoplasmic bridges
  useEffect(() => {
    const up = new THREE.Vector3(0, 1, 0);
    const dummy = new THREE.Object3D();
    const quat = new THREE.Quaternion();
    const tangent = new THREE.Vector3();
    const bitangent = new THREE.Vector3();

    if (somaticCellsRef.current) {
      surfaceCells.forEach((cell, i) => {
        quat.setFromUnitVectors(up, cell.normal);
        dummy.position.copy(cell.position);
        dummy.quaternion.copy(quat);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        somaticCellsRef.current.setMatrixAt(i, dummy.matrix);
      });
      somaticCellsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (cellEyespotsRef.current) {
      surfaceCells.forEach((cell, i) => {
        const refAxis = Math.abs(cell.normal.y) < 0.9 ? up : new THREE.Vector3(1, 0, 0);
        tangent.crossVectors(cell.normal, refAxis).normalize();
        const eyePos = cell.position
          .clone()
          .addScaledVector(cell.normal, 0.045)
          .addScaledVector(tangent, 0.042);
        dummy.position.copy(eyePos);
        dummy.quaternion.identity();
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        cellEyespotsRef.current.setMatrixAt(i, dummy.matrix);
      });
      cellEyespotsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (flagellaRef.current) {
      let idx = 0;
      const flipY = new THREE.Quaternion().setFromAxisAngle(up, Math.PI);
      const localQuat = new THREE.Quaternion();
      const spinQuat = new THREE.Quaternion();

      surfaceCells.forEach((cell, i) => {
        quat.setFromUnitVectors(up, cell.normal);
        // Give each cell a slight organic roll around its radial axis
        spinQuat.setFromAxisAngle(up, (i * 1.37) % (Math.PI * 2));
        const baseQuat = quat.clone().multiply(spinQuat);

        const refAxis = Math.abs(cell.normal.y) < 0.9 ? up : new THREE.Vector3(1, 0, 0);
        tangent.crossVectors(cell.normal, refAxis).normalize();
        bitangent.crossVectors(cell.normal, tangent).normalize();

        const apex = cell.position.clone().addScaledVector(cell.normal, 0.078);

        // Flagellum 1
        dummy.position.copy(apex);
        dummy.quaternion.copy(baseQuat);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        flagellaRef.current.setMatrixAt(idx++, dummy.matrix);

        // Flagellum 2 (opposite side of the apical pair)
        localQuat.copy(baseQuat).multiply(flipY);
        dummy.position.copy(apex);
        dummy.quaternion.copy(localQuat);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        flagellaRef.current.setMatrixAt(idx++, dummy.matrix);
      });
      flagellaRef.current.instanceMatrix.needsUpdate = true;
    }

    if (bridgesRef.current) {
      const mid = new THREE.Vector3();
      const dir = new THREE.Vector3();
      bridgePairs.forEach(([a, b, dist], i) => {
        mid.addVectors(a, b).multiplyScalar(0.5);
        dir.subVectors(b, a).normalize();
        quat.setFromUnitVectors(up, dir);
        dummy.position.copy(mid);
        dummy.quaternion.copy(quat);
        dummy.scale.set(1, dist, 1);
        dummy.updateMatrix();
        bridgesRef.current.setMatrixAt(i, dummy.matrix);
      });
      bridgesRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [surfaceCells, bridgePairs, visibilityMap]);

  useEffect(() => {
    return () => {
      cellGeom.dispose();
      eyespotGeom.dispose();
      flagellumGeom.dispose();
      bridgeGeom.dispose();
    };
  }, [cellGeom, eyespotGeom, flagellumGeom, bridgeGeom]);

  // Smooth rolling rotation characteristic of Volvox
  useFrame((_, delta) => {
    if (!isAnimating || !rootRef.current) return;
    rootRef.current.rotation.y += delta * 0.14;
    rootRef.current.rotation.x += delta * 0.04;
  });

  const isSelected = (id) => selectedStructureId === id;
  const isHovered = (id) => hoveredId === id;

  const getEmissive = (id, base = 0.08) => {
    if (isSelected(id)) return 0.55;
    if (isHovered(id)) return 0.28;
    return base;
  };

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

  const matrixHandlers = {
    onClick: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      onSelectStructure('colonyMatrix');
    },
    onPointerOver: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      setHoveredId('colonyMatrix');
    },
    onPointerOut: () => {
      setHoveredId((prev) => (prev === 'colonyMatrix' ? null : prev));
    },
  };

  return (
    <group ref={rootRef}>
      {/* 1. COLÔNIAS-FILHAS INTERNAS */}
      {visibilityMap.daughterColonies !== false && (
        <group>
          {daughterColonies.map((dc, idx) => (
            <DaughterColony
              key={idx}
              position={dc.position}
              radius={dc.radius}
              cellCount={dc.cellCount}
              rotSpeed={dc.rotSpeed}
              isSelected={isSelected('daughterColonies')}
              isHovered={isHovered('daughterColonies')}
              isAnimating={isAnimating}
              handlers={makeHandlers('daughterColonies')}
            />
          ))}
        </group>
      )}

      {/* 2. CONEXÕES CITOPLASMÁTICAS ENTRE CÉLULAS PERIFÉRICAS */}
      {visibilityMap.cytoplasmicBridges !== false && (
        <instancedMesh
          ref={bridgesRef}
          args={[bridgeGeom, undefined, bridgePairs.length]}
          userData={{ isInternalOrganelle: true }}
          {...makeHandlers('cytoplasmicBridges')}
        >
          <meshStandardMaterial
            color={isSelected('cytoplasmicBridges') ? '#a7f3d0' : '#4ade80'}
            emissive="#10b981"
            emissiveIntensity={getEmissive('cytoplasmicBridges', 0.14)}
            roughness={0.35}
            transparent
            opacity={0.72}
          />
        </instancedMesh>
      )}

      {/* 3. CÉLULAS SOMÁTICAS PERIFÉRICAS INDIVIDUALIZADAS */}
      {visibilityMap.somaticCells !== false && (
        <group {...makeHandlers('somaticCells')}>
          <instancedMesh
            ref={somaticCellsRef}
            args={[cellGeom, undefined, surfaceCells.length]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshPhysicalMaterial
              color={isSelected('somaticCells') ? '#34d399' : '#169c5b'}
              emissive="#10b981"
              emissiveIntensity={getEmissive('somaticCells', 0.1)}
              roughness={0.32}
              clearcoat={0.45}
            />
          </instancedMesh>

          {/* Subtle eyespot / apical stigma dot on each somatic cell (visible on close-up) */}
          <instancedMesh
            ref={cellEyespotsRef}
            args={[eyespotGeom, undefined, surfaceCells.length]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color="#f97316"
              emissive="#ea580c"
              emissiveIntensity={getEmissive('somaticCells', 0.22)}
              roughness={0.3}
            />
          </instancedMesh>
        </group>
      )}

      {/* 4. DOIS FLAGELOS POR CÉLULA PERIFÉRICA */}
      {visibilityMap.flagella !== false && (
        <instancedMesh
          ref={flagellaRef}
          args={[flagellumGeom, undefined, surfaceCells.length * 2]}
          userData={{ isInternalOrganelle: true }}
          {...makeHandlers('flagella')}
        >
          <meshStandardMaterial
            color={isSelected('flagella') ? '#ccfbf1' : '#86d8c8'}
            emissive="#2dd4bf"
            emissiveIntensity={getEmissive('flagella', 0.14)}
            roughness={0.28}
            transparent
            opacity={0.86}
          />
        </instancedMesh>
      )}

      {/* 5. MATRIZ EXTRACELULAR GELATINOSA ESFÉRICA */}
      {visibilityMap.colonyMatrix !== false && (
        <group {...matrixHandlers}>
          <mesh renderOrder={4}>
            <sphereGeometry args={[COLONY_RADIUS, 64, 48]} />
            <meshPhysicalMaterial
              color={isSelected('colonyMatrix') ? '#99f6e4' : '#a7e8d8'}
              emissive="#14b8a6"
              emissiveIntensity={
                isSelected('colonyMatrix') ? 0.36 : isHovered('colonyMatrix') ? 0.18 : 0.04
              }
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.12}
              transparent
              opacity={isSelected('colonyMatrix') ? 0.28 : 0.14}
              depthWrite={false}
            />
          </mesh>
          <mesh renderOrder={3}>
            <sphereGeometry args={[COLONY_RADIUS - 0.1, 48, 36]} />
            <meshStandardMaterial
              color="#5eead4"
              transparent
              opacity={0.045}
              depthWrite={false}
              roughness={0.25}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
