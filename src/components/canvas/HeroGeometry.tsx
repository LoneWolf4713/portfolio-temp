import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroGeometry() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.1;
      meshRef.current.rotation.x = time * 0.05;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 1]} scale={2.5}>
      <meshBasicMaterial color="#e5e5e5" wireframe />
    </Icosahedron>
  );
}
