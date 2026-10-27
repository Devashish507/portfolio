import { useMemo } from 'react';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { journeyItems } from '../data/content';

interface TimelineSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

function TimelineRibbon({ drawProgress }: { drawProgress: number }) {
  const curvePoints = useMemo(() => [
    new THREE.Vector3(-5, 3, 0),
    new THREE.Vector3(-2, 1, -1),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(2, -1, -1),
    new THREE.Vector3(5, -3, 0),
  ], []);

  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(curvePoints),
    [curvePoints]
  );

  const tubeGeometry = useMemo(() => {
    const points = curve.getPoints(100);
    const count = Math.max(2, Math.floor(points.length * Math.min(drawProgress, 1)));
    const drawnPoints = points.slice(0, count);
    const drawnCurve = new THREE.CatmullRomCurve3(drawnPoints);
    return new THREE.TubeGeometry(drawnCurve, 64, 0.04, 8, false);
  }, [curve, drawProgress]);

  const nodePositions = useMemo(
    () => journeyItems.map((_, i) => curve.getPoint(i / (journeyItems.length - 1))),
    [curve]
  );

  return (
    <group>
      {/* Chartreuse ribbon */}
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#C8FF2E"
          roughness={0.1}
          metalness={0.5}
          emissive="#C8FF2E"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Tomato pulsing nodes */}
      {nodePositions.map((pos, i) => {
        const t = i / (journeyItems.length - 1);
        if (t > drawProgress) return null;
        return (
          <Float key={i} speed={2} floatIntensity={0.3}>
            <mesh position={pos}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color="#FF4A2E"
                roughness={0.05}
                metalness={0.8}
                emissive="#FF4A2E"
                emissiveIntensity={0.5}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export default function TimelineScene({ scrollProgress, reducedMotion }: TimelineSceneProps) {
  return (
    <>
      <Environment preset="night" />
      <TimelineRibbon drawProgress={reducedMotion ? 1 : scrollProgress * 2} />
    </>
  );
}
