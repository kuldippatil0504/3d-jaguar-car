'use client';

import { useRef, useMemo } from 'react';
import { useGLTF, Center } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface JaguarModelProps {
  autoRotate?: boolean;
  rotationSpeed?: number;
  scale?: number;
  position?: [number, number, number];
}

/*
 * Model is authored in millimetres ≈ 48 835 × 13 787 × 20 995 mm.
 * We normalise so the longest axis ≈ 4 units (a car-sized object in the scene).
 * 4 / 48 835 ≈ 0.000082 ≈ 8.2e-5.  We round to 0.0001 (1/10 000) for convenience
 * and let <Center> do the rest.
 */
const BASE_SCALE = 0.0001;

export default function JaguarModel({
  autoRotate = false,
  rotationSpeed = 0.3,
  scale = 1,
  position = [0, 0, 0],
}: JaguarModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/jaguar-compressed.glb');

  // Deep clone so each instance has its own materials/meshes
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Clone materials so instances don't share state
        if (Array.isArray(child.material)) {
          child.material = child.material.map((m) => m.clone());
        } else if (child.material) {
          child.material = child.material.clone();
        }
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  const finalScale = BASE_SCALE * scale;

  return (
    <group ref={groupRef} position={position}>
      <Center>
        <primitive object={clonedScene} scale={[finalScale, finalScale, finalScale]} />
      </Center>
    </group>
  );
}

useGLTF.preload('/models/jaguar-compressed.glb');
