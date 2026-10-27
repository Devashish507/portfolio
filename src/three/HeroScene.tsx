import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

function FloatingObjects({ reducedMotion }: { reducedMotion: boolean }) {
  const torusRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const blobRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.3;
      torusRef.current.rotation.y = t * 0.5;
      torusRef.current.position.x = THREE.MathUtils.lerp(
        torusRef.current.position.x,
        2.5 - pointer.x * 0.5,
        0.05
      );
      torusRef.current.position.y = THREE.MathUtils.lerp(
        torusRef.current.position.y,
        1.5 - pointer.y * 0.5,
        0.05
      );
    }

    if (icoRef.current) {
      icoRef.current.rotation.y = t * 0.4;
      icoRef.current.position.x = THREE.MathUtils.lerp(
        icoRef.current.position.x,
        -2.5 + pointer.x * 0.3,
        0.04
      );
    }

    if (blobRef.current) {
      blobRef.current.rotation.y = t * 0.2;
      blobRef.current.position.x = THREE.MathUtils.lerp(
        blobRef.current.position.x,
        pointer.x * 0.4,
        0.03
      );
    }
  });

  return (
    <>
      {/* Tomato torus knot */}
      <Float speed={2} rotationIntensity={reducedMotion ? 0 : 0.5} floatIntensity={reducedMotion ? 0 : 1}>
        <mesh ref={torusRef} position={[2.5, 1.5, -1]}>
          <torusKnotGeometry args={[0.6, 0.2, 128, 16, 2, 3]} />
          <meshStandardMaterial
            color="#FF4A2E"
            roughness={0.05}
            metalness={0.9}
            envMapIntensity={2}
          />
        </mesh>
      </Float>

      {/* Chartreuse wireframe icosahedron */}
      <Float speed={1.5} rotationIntensity={reducedMotion ? 0 : 0.3} floatIntensity={reducedMotion ? 0 : 0.8}>
        <mesh ref={icoRef} position={[-2.5, -1, -0.5]}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial
            color="#C8FF2E"
            wireframe={true}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Lavender glass blob */}
      <Float speed={1} rotationIntensity={reducedMotion ? 0 : 0.2} floatIntensity={reducedMotion ? 0 : 1.2}>
        <mesh ref={blobRef} position={[0.5, -1.5, 0.5]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            transmission={0.95}
            roughness={0.05}
            thickness={0.5}
            ior={1.5}
            chromaticAberration={0.05}
            color="#B7A3FF"
          />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene({ reducedMotion }: HeroSceneProps) {
  return (
    <>
      <Environment preset="city" />
      <FloatingObjects reducedMotion={reducedMotion} />
    </>
  );
}
