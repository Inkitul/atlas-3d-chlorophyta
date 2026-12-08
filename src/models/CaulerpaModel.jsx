import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createPinnaGeometry() {
  // Curved leaf-like pinnule (assimilator lobe) in real 3D with extrusion + bevel
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.045);
  shape.bezierCurveTo(0.18, -0.06, 0.42, -0.02, 0.56, 0.08);
  shape.bezierCurveTo(0.46, 0.14, 0.22, 0.12, 0, 0.045);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geom.translate(0, 0, -0.015);
  geom.computeVertexNormals();
  return geom;
}

function buildRhizoidTuftCurves(origin) {
  const curves = [];
  const branches = [
    [-0.22, -0.58, 0.12],
    [0.18, -0.66, -0.14],
    [-0.08, -0.78, -0.18],
    [0.26, -0.52, 0.22],
    [-0.32, -0.45, -0.08],
  ];

  branches.forEach(([dx, dy, dz], i) => {
    const p0 = origin.clone();
    const p1 = origin.clone().add(new THREE.Vector3(dx * 0.4, dy * 0.45, dz * 0.4));
    const p2 = origin.clone().add(new THREE.Vector3(dx, dy, dz));
    curves.push({ curve: new THREE.CatmullRomCurve3([p0, p1, p2]), radius: 0.026 - i * 0.002 });

    // Fine secondary rootlet
    const s1 = p1.clone().add(new THREE.Vector3(dx * 0.35 + 0.08, dy * 0.3, dz * 0.35 - 0.06));
    curves.push({ curve: new THREE.CatmullRomCurve3([p1, s1]), radius: 0.013 });
  });
  return curves;
}

export default function CaulerpaModel({
  visibilityMap,
  selectedStructureId,
  onSelectStructure,
  isAnimating,
}) {
  const rootRef = useRef(null);
  const frondsGroupRef = useRef(null);
  const nucleiInstRef = useRef(null);
  const plastidsInstRef = useRef(null);
  const animTimeRef = useRef(0);

  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredId]);

  // Continuous horizontal stolon curve
  const stolonCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.3, -0.78, 0.15),
        new THREE.Vector3(-2.1, -0.68, -0.12),
        new THREE.Vector3(-0.7, -0.74, 0.14),
        new THREE.Vector3(0.8, -0.66, -0.08),
        new THREE.Vector3(2.2, -0.76, 0.12),
        new THREE.Vector3(3.35, -0.72, -0.05),
      ]),
    []
  );

  const stolonGeom = useMemo(() => new THREE.TubeGeometry(stolonCurve, 72, 0.17, 20, false), [
    stolonCurve,
  ]);
  const stolonInnerGeom = useMemo(
    () => new THREE.TubeGeometry(stolonCurve, 64, 0.115, 14, false),
    [stolonCurve]
  );

  // 4 erect frond axes rising continuously from the stolon (no septa at junctions!)
  const frondSpecs = useMemo(() => {
    const specs = [
      { t: 0.19, height: 2.05, tiltX: 0.08, tiltZ: 0.14, rotY: 0.25, pinnaePairs: 9 },
      { t: 0.42, height: 2.65, tiltX: -0.06, tiltZ: -0.05, rotY: -0.18, pinnaePairs: 12 },
      { t: 0.66, height: 2.35, tiltX: 0.07, tiltZ: -0.1, rotY: 0.35, pinnaePairs: 11 },
      { t: 0.85, height: 1.75, tiltX: -0.08, tiltZ: -0.16, rotY: -0.32, pinnaePairs: 8 },
    ];
    return specs.map((s) => {
      const base = stolonCurve.getPointAt(s.t);
      const mid = base.clone().add(new THREE.Vector3(s.tiltZ * 1.1, s.height * 0.52, s.tiltX * 1.1));
      const top = base.clone().add(new THREE.Vector3(s.tiltZ * 1.7, s.height, s.tiltX * 1.8));
      const curve = new THREE.CatmullRomCurve3([base, mid, top]);
      const stemGeom = new THREE.TubeGeometry(curve, 32, 0.078, 12, false);
      return { ...s, base, curve, stemGeom };
    });
  }, [stolonCurve]);

  const pinnaGeom = useMemo(() => createPinnaGeometry(), []);

  // Rhizoid tufts descending from the lower side of the stolon
  const rhizoidGeoms = useMemo(() => {
    const tValues = [0.16, 0.38, 0.62, 0.82];
    const geoms = [];
    tValues.forEach((t) => {
      const origin = stolonCurve.getPointAt(t).add(new THREE.Vector3(0, -0.12, 0));
      const tuft = buildRhizoidTuftCurves(origin);
      tuft.forEach(({ curve, radius }) => {
        geoms.push(new THREE.TubeGeometry(curve, 14, radius, 6, false));
      });
    });
    return geoms;
  }, [stolonCurve]);

  // Internal trabeculae (structural struts crossing the coenocytic lumen without forming septa)
  const trabeculae = useMemo(() => {
    const list = [];
    for (let i = 0; i < 18; i++) {
      const t = 0.08 + (i / 17) * 0.84;
      const pt = stolonCurve.getPointAt(t);
      list.push({
        pos: [pt.x, pt.y, pt.z],
        rot: [(i * 0.9) % Math.PI, (i * 1.3) % Math.PI, (i * 0.7) % Math.PI],
      });
    }
    return list;
  }, [stolonCurve]);

  // Continuous coenocytic particles: multiple nuclei + chloroplasts flowing seamlessly
  // through the stolon AND up/down the erect fronds (zero cross-walls!)
  const flowTracks = useMemo(() => {
    const tracks = [stolonCurve, ...frondSpecs.map((f) => f.curve)];
    const nuclei = Array.from({ length: 46 }, (_, i) => ({
      trackIdx: i < 24 ? 0 : 1 + ((i - 24) % frondSpecs.length),
      phase: (i * 0.193) % 1,
      speed: 0.06 + (i % 5) * 0.012,
      radialOffset: new THREE.Vector3(
        Math.sin(i * 2.3) * 0.055,
        Math.cos(i * 1.7) * 0.055,
        Math.sin(i * 3.1) * 0.055
      ),
    }));
    const plastids = Array.from({ length: 72 }, (_, i) => ({
      trackIdx: i < 36 ? 0 : 1 + ((i - 36) % frondSpecs.length),
      phase: (i * 0.137) % 1,
      speed: 0.075 + (i % 6) * 0.011,
      radialOffset: new THREE.Vector3(
        Math.cos(i * 2.9) * 0.07,
        Math.sin(i * 2.1) * 0.07,
        Math.cos(i * 1.3) * 0.07
      ),
    }));
    return { tracks, nuclei, plastids };
  }, [stolonCurve, frondSpecs]);

  const nucleusGeom = useMemo(() => new THREE.SphereGeometry(0.042, 10, 10), []);
  const plastidGeom = useMemo(() => new THREE.SphereGeometry(0.032, 8, 8), []);

  useEffect(() => {
    return () => {
      stolonGeom.dispose();
      stolonInnerGeom.dispose();
      frondSpecs.forEach((f) => f.stemGeom.dispose());
      pinnaGeom.dispose();
      rhizoidGeoms.forEach((g) => g.dispose());
      nucleusGeom.dispose();
      plastidGeom.dispose();
    };
  }, [stolonGeom, stolonInnerGeom, frondSpecs, pinnaGeom, rhizoidGeoms, nucleusGeom, plastidGeom]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpPt = useMemo(() => new THREE.Vector3(), []);

  // Animate cytoplasmic streaming (cyclosis) across stolon & fronds with no septa
  useFrame((_, delta) => {
    if (isAnimating) {
      animTimeRef.current += Math.min(delta, 0.05);
    }
    const t = animTimeRef.current;

    if (frondsGroupRef.current && isAnimating) {
      frondsGroupRef.current.rotation.z = Math.sin(t * 0.85) * 0.025;
    }

    if (nucleiInstRef.current) {
      flowTracks.nuclei.forEach((item, i) => {
        const curve = flowTracks.tracks[item.trackIdx];
        const u = (item.phase + t * item.speed) % 1;
        curve.getPointAt(u, tmpPt);
        dummy.position.copy(tmpPt).add(item.radialOffset);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        nucleiInstRef.current.setMatrixAt(i, dummy.matrix);
      });
      nucleiInstRef.current.instanceMatrix.needsUpdate = true;
    }

    if (plastidsInstRef.current) {
      flowTracks.plastids.forEach((item, i) => {
        const curve = flowTracks.tracks[item.trackIdx];
        const u = (item.phase + t * item.speed) % 1;
        curve.getPointAt(u, tmpPt);
        dummy.position.copy(tmpPt).add(item.radialOffset);
        dummy.scale.set(1.25, 0.85, 0.85);
        dummy.updateMatrix();
        plastidsInstRef.current.setMatrixAt(i, dummy.matrix);
      });
      plastidsInstRef.current.instanceMatrix.needsUpdate = true;
    }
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

  const stolonHandlers = {
    onClick: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      onSelectStructure('stolon');
    },
    onPointerOver: (e) => {
      const hitsInternal = e.intersections.some(
        (hit) => hit.object?.userData?.isInternalOrganelle
      );
      if (hitsInternal) return;
      e.stopPropagation();
      setHoveredId('stolon');
    },
    onPointerOut: () => {
      setHoveredId((prev) => (prev === 'stolon' ? null : prev));
    },
  };

  return (
    <group ref={rootRef} position={[0, -0.1, 0]}>
      {/* 1. ORGANIZAÇÃO CENOCÍTICA MULTINUCLEADA (citoplasma contínuo sem septos) */}
      {visibilityMap.coenocyticCytoplasm !== false && (
        <group {...makeHandlers('coenocyticCytoplasm')}>
          {/* Continuous translucent cytoplasmic core inside stolon */}
          <mesh geometry={stolonInnerGeom} userData={{ isInternalOrganelle: true }}>
            <meshStandardMaterial
              color={isSelected('coenocyticCytoplasm') ? '#7dd3fc' : '#38bdf8'}
              emissive="#0284c7"
              emissiveIntensity={getEmissive('coenocyticCytoplasm', 0.16)}
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>

          {/* Multiple streaming nuclei (no cross-walls anywhere!) */}
          <instancedMesh
            ref={nucleiInstRef}
            args={[nucleusGeom, undefined, flowTracks.nuclei.length]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color={isSelected('coenocyticCytoplasm') ? '#c4b5fd' : '#818cf8'}
              emissive="#6366f1"
              emissiveIntensity={getEmissive('coenocyticCytoplasm', 0.35)}
              roughness={0.28}
            />
          </instancedMesh>

          {/* Streaming chloroplasts/amyloplasts */}
          <instancedMesh
            ref={plastidsInstRef}
            args={[plastidGeom, undefined, flowTracks.plastids.length]}
            userData={{ isInternalOrganelle: true }}
          >
            <meshStandardMaterial
              color="#34d399"
              emissive="#10b981"
              emissiveIntensity={getEmissive('coenocyticCytoplasm', 0.25)}
              roughness={0.35}
            />
          </instancedMesh>

          {/* Internal trabeculae (structural struts, NOT septa) */}
          {trabeculae.map((tr, i) => (
            <mesh
              key={i}
              position={tr.pos}
              rotation={tr.rot}
              userData={{ isInternalOrganelle: true }}
            >
              <cylinderGeometry args={[0.008, 0.008, 0.28, 6]} />
              <meshStandardMaterial color="#a7f3d0" transparent opacity={0.45} />
            </mesh>
          ))}
        </group>
      )}

      {/* 2. ESTOLÃO HORIZONTAL RASTEJANTE (parede semitransparente revelando o lúmen contínuo) */}
      {visibilityMap.stolon !== false && (
        <mesh geometry={stolonGeom} renderOrder={4} {...stolonHandlers}>
          <meshPhysicalMaterial
            color={isSelected('stolon') ? '#6ee7b7' : '#26a674'}
            emissive="#10b981"
            emissiveIntensity={isSelected('stolon') ? 0.38 : isHovered('stolon') ? 0.2 : 0.06}
            roughness={0.2}
            clearcoat={0.85}
            transparent
            opacity={0.38}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* 3. RIZOIDES DE FIXAÇÃO */}
      {visibilityMap.rhizoids !== false && (
        <group {...makeHandlers('rhizoids')}>
          {rhizoidGeoms.map((g, idx) => (
            <mesh key={idx} geometry={g} userData={{ isInternalOrganelle: true }}>
              <meshStandardMaterial
                color={isSelected('rhizoids') ? '#fcd34d' : '#c9a675'}
                emissive="#b45309"
                emissiveIntensity={getEmissive('rhizoids', 0.08)}
                roughness={0.55}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 4. RAMOS ERETOS E ESTRUTURAS FOLIÁCEAS (ASSIMILADORES) */}
      {visibilityMap.erectFronds !== false && (
        <group ref={frondsGroupRef} {...makeHandlers('erectFronds')}>
          {frondSpecs.map((frond, fIdx) => (
            <group key={fIdx}>
              {/* Translucent erect rachis showing continuous connection to stolon */}
              <mesh geometry={frond.stemGeom} renderOrder={3}>
                <meshPhysicalMaterial
                  color={isSelected('erectFronds') ? '#6ee7b7' : '#1b9e63'}
                  emissive="#10b981"
                  emissiveIntensity={getEmissive('erectFronds', 0.08)}
                  roughness={0.26}
                  clearcoat={0.6}
                  transparent
                  opacity={0.52}
                  depthWrite={false}
                />
              </mesh>

              {/* Paired leaf-like pinnules along the erect axis */}
              {Array.from({ length: frond.pinnaePairs }, (_, pIdx) => {
                const u = 0.16 + (pIdx / (frond.pinnaePairs - 1)) * 0.78;
                const pt = frond.curve.getPointAt(u);
                const sizeFactor = Math.sin(u * Math.PI) * 0.7 + 0.45;
                return (
                  <group key={pIdx} position={pt} rotation={[0, frond.rotY, 0]}>
                    <mesh
                      geometry={pinnaGeom}
                      scale={[sizeFactor, sizeFactor, sizeFactor]}
                      rotation={[0, 0, 0.22]}
                      userData={{ isInternalOrganelle: true }}
                    >
                      <meshPhysicalMaterial
                        color={isSelected('erectFronds') ? '#4ade80' : '#198f58'}
                        emissive="#10b981"
                        emissiveIntensity={getEmissive('erectFronds', 0.1)}
                        roughness={0.34}
                        clearcoat={0.35}
                      />
                    </mesh>
                    <mesh
                      geometry={pinnaGeom}
                      scale={[-sizeFactor, sizeFactor, sizeFactor]}
                      rotation={[0, 0, -0.22]}
                      userData={{ isInternalOrganelle: true }}
                    >
                      <meshPhysicalMaterial
                        color={isSelected('erectFronds') ? '#4ade80' : '#198f58'}
                        emissive="#10b981"
                        emissiveIntensity={getEmissive('erectFronds', 0.1)}
                        roughness={0.34}
                        clearcoat={0.35}
                      />
                    </mesh>
                  </group>
                );
              })}
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
