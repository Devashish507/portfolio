import { RoundedBox, Text, Environment } from '@react-three/drei';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { allSkills } from '../data/content';

interface SkillsSceneProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

const ACCENT_COLORS = {
  chartreuse: '#C8FF2E',
  tomato:     '#FF4A2E',
  lavender:   '#B7A3FF',
};

// Pre-compute random positions at module level (pure, outside React render)
function buildPositions(count: number): Array<[number, number, number]> {
  // Use a simple seeded PRNG so it's deterministic
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return ((seed >>> 0) / 0xffffffff) - 0.5;
  };
  return Array.from({ length: count }, (_, i): [number, number, number] => [
    rand() * 8,
    5 + i * 0.5,
    rand() * 2,
  ]);
}

const SKILL_POSITIONS = buildPositions(allSkills.length);

function SkillPill({ name, accent, position }: {
  name: string;
  accent: 'chartreuse' | 'tomato' | 'lavender';
  position: [number, number, number];
}) {
  const color = ACCENT_COLORS[accent];
  const pillWidth = Math.max(1.2, name.length * 0.15 + 0.4);

  return (
    <RigidBody position={position} colliders="hull" restitution={0.4} friction={0.8}>
      <RoundedBox args={[pillWidth, 0.5, 0.35]} radius={0.15} smoothness={4}>
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.3} envMapIntensity={1.5} />
      </RoundedBox>
      <Text
        position={[0, 0, 0.2]}
        fontSize={0.18}
        color="#130F1F"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </RigidBody>
  );
}

export default function SkillsScene({ reducedMotion }: SkillsSceneProps) {
  if (reducedMotion) {
    return (
      <group>
        {allSkills.slice(0, 9).map((skill, i) => (
          <mesh
            key={skill.name}
            position={[(i % 3 - 1) * 3, Math.floor(i / 3) - 1, 0]}
          >
            <boxGeometry args={[1.5, 0.5, 0.3]} />
            <meshStandardMaterial color={ACCENT_COLORS[skill.accent]} />
          </mesh>
        ))}
      </group>
    );
  }

  return (
    <>
      <Environment preset="warehouse" />
      <Physics gravity={[0, -4, 0]}>
        <RigidBody type="fixed">
          <CuboidCollider args={[10, 0.1, 5]} position={[0, -3, 0]} />
        </RigidBody>
        <RigidBody type="fixed">
          <CuboidCollider args={[0.1, 5, 5]} position={[-6, 0, 0]} />
        </RigidBody>
        <RigidBody type="fixed">
          <CuboidCollider args={[0.1, 5, 5]} position={[6, 0, 0]} />
        </RigidBody>

        {allSkills.map((skill, i) => (
          <SkillPill
            key={skill.name}
            name={skill.name}
            accent={skill.accent}
            position={SKILL_POSITIONS[i]}
          />
        ))}
      </Physics>
    </>
  );
}
