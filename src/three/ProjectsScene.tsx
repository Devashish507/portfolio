import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { projects } from '../data/content';

interface ProjectsSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const ACCENT_COLORS = {
  chartreuse: '#C8FF2E',
  tomato: '#FF4A2E',
  lavender: '#B7A3FF',
};

function ProjectPlane({ index, color, reducedMotion }: {
  index: number;
  color: string;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const total = projects.length;
  const angle = (index / total) * Math.PI * 1.2 - Math.PI * 0.6;
  const radius = 4;

  const baseX = Math.sin(angle) * radius;
  const baseZ = -Math.cos(angle) * radius;

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = angle + pointer.x * 0.1;
    meshRef.current.rotation.x = pointer.y * 0.05;
    meshRef.current.position.y = Math.sin(t * 0.8 + index) * 0.1;
  });

  return (
    <mesh
      ref={meshRef}
      position={[baseX, 0, baseZ]}
      rotation={[0, -angle, 0]}
    >
      <planeGeometry args={[2, 2.8, 8, 8]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.1}
        side={THREE.FrontSide}
      />
    </mesh>
  );
}

export default function ProjectsScene({ scrollProgress, reducedMotion }: ProjectsSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = -scrollProgress * Math.PI * 0.5;
  });

  return (
    <>
      <Environment preset="city" />
      <group ref={groupRef}>
        {projects.map((project, i) => (
          <ProjectPlane
            key={project.id}
            index={i}
            color={ACCENT_COLORS[project.accent]}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>
    </>
  );
}
