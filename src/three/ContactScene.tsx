import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

interface ContactSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

// Pre-computed particle positions (pure, module-level seeded PRNG)
function buildParticleData(count: number) {
  let seed = 12345;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return ((seed >>> 0) / 0xffffffff) - 0.5;
  };

  const positions = new Float32Array(count * 3);
  const colors    = new Float32Array(count * 3);
  const palette   = ['#C8FF2E', '#B7A3FF', '#FF4A2E'];

  for (let i = 0; i < count; i++) {
    positions[i * 3]     = rand() * 8;
    positions[i * 3 + 1] = rand() * 6;
    positions[i * 3 + 2] = rand() * 4;

    const color = new THREE.Color(palette[i % 3]);
    colors[i * 3]     = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  return { positions, colors };
}

const PARTICLE_COUNT = 200;
const PARTICLE_DATA  = buildParticleData(PARTICLE_COUNT);

function MagneticSphere({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      pointer.x * 2,
      reducedMotion ? 0 : 0.08
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      pointer.y * 1.5 - 0.5,
      reducedMotion ? 0 : 0.08
    );

    if (!reducedMotion) {
      meshRef.current.scale.setScalar(Math.sin(t * 1.5) * 0.05 + 1);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -0.5, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#FF4A2E" roughness={0.05} metalness={0.9} envMapIntensity={2} />
    </mesh>
  );
}

function ParticleField({ active }: { active: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[PARTICLE_DATA.positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[PARTICLE_DATA.colors, 3]}    />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={active ? 0.8 : 0.3} depthWrite={false} />
    </points>
  );
}

export default function ContactScene({ scrollProgress, reducedMotion }: ContactSceneProps) {
  return (
    <>
      <Environment preset="city" />
      <MagneticSphere reducedMotion={reducedMotion} />
      <ParticleField active={scrollProgress > 0.5} />
    </>
  );
}
