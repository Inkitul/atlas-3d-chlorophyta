import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export default function CameraRig({ cameraConfig, cameraCommand }) {
  const controlsRef = useRef(null);
  const { camera } = useThree();

  const desiredPos = useRef(new THREE.Vector3(...cameraConfig.initialPosition));
  const desiredTarget = useRef(new THREE.Vector3(...cameraConfig.target));
  const isAnimating = useRef(false);

  // Reset camera when switching organism
  useEffect(() => {
    desiredPos.current.set(...cameraConfig.initialPosition);
    desiredTarget.current.set(...cameraConfig.target);
    camera.position.set(...cameraConfig.initialPosition);
    if (controlsRef.current) {
      controlsRef.current.target.set(...cameraConfig.target);
      controlsRef.current.update();
    }
    isAnimating.current = false;
  }, [camera, cameraConfig]);

  // Execute camera commands (reset, center, zoomIn, zoomOut, preset)
  useEffect(() => {
    if (!cameraCommand || !controlsRef.current) return;

    const controls = controlsRef.current;

    if (cameraCommand.type === 'reset') {
      desiredPos.current.set(...cameraConfig.initialPosition);
      desiredTarget.current.set(...cameraConfig.target);
      isAnimating.current = true;
    } else if (cameraCommand.type === 'center') {
      const offset = camera.position.clone().sub(controls.target);
      desiredTarget.current.set(...cameraConfig.target);
      desiredPos.current.copy(desiredTarget.current).add(offset);
      isAnimating.current = true;
    } else if (cameraCommand.type === 'preset' && cameraCommand.preset) {
      desiredPos.current.set(...cameraCommand.preset.position);
      desiredTarget.current.set(...cameraCommand.preset.target);
      isAnimating.current = true;
    } else if (cameraCommand.type === 'zoomIn' || cameraCommand.type === 'zoomOut') {
      const factor = cameraCommand.type === 'zoomIn' ? 0.8 : 1.25;
      const offset = camera.position.clone().sub(controls.target);
      const nextDist = THREE.MathUtils.clamp(
        offset.length() * factor,
        cameraConfig.minDistance,
        cameraConfig.maxDistance
      );
      offset.setLength(nextDist);
      desiredTarget.current.copy(controls.target);
      desiredPos.current.copy(controls.target).add(offset);
      isAnimating.current = true;
    }
  }, [camera, cameraCommand, cameraConfig]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;

    const alpha = 1 - Math.exp(-6.5 * delta);
    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.015 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.015
    ) {
      camera.position.copy(desiredPos.current);
      controlsRef.current.target.copy(desiredTarget.current);
      controlsRef.current.update();
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan
      minDistance={cameraConfig.minDistance}
      maxDistance={cameraConfig.maxDistance}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}
