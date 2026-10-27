import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface AboutSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

function GlassRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.rotation.z = Math.sin(t * 0.2) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, 0, -i * 2.5]} rotation={[Math.PI / 2, 0, i * 0.3]}>
          <torusGeometry args={[2 - i * 0.1, 0.05, 16, 64]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            transmission={0.9}
            thickness={0.3}
            roughness={0.05}
            chromaticAberration={0.03}
            color={i % 2 === 0 ? '#B7A3FF' : '#E3DBFF'}
          />
        </mesh>
      ))}
    </group>
  );
}

function DraggableGlassCube() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    meshRef.current.rotation.y = t * 0.3;
  });

  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[3, 0, 1]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          transmission={0.95}
          thickness={0.5}
          roughness={0.02}
          chromaticAberration={0.06}
          color="#C8FF2E"
          envMapIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function AboutScene({ reducedMotion }: AboutSceneProps) {
  return (
    <>
      <Environment preset="studio" />
      <GlassRings />
      {!reducedMotion && <DraggableGlassCube />}
    </>
  );
}
