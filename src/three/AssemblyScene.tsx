/** The workbench of the assembly game: placed pieces drop onto a turntable the visitor can orbit. */
import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { Group } from 'three';
import { BUILD_PARTS, type BuildId } from './models';
import { prefersReducedMotion } from './device';
import Stage from './Stage';

const DROP = 3;

/** Falls into place once, when first mounted. */
function Drop({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  const height = useRef(prefersReducedMotion() ? 0 : DROP);
  useFrame((_, delta) => {
    if (!ref.current) return;
    height.current = height.current < 0.005 ? 0 : height.current * Math.exp(-7 * Math.min(delta, 0.05));
    ref.current.position.y = height.current;
  });
  return (
    <group ref={ref} position={[0, height.current, 0]}>
      {children}
    </group>
  );
}

export default function AssemblyScene({ model, placed, done }: { model: BuildId; placed: string[]; done: boolean }) {
  return (
    <Stage
      label={`Meja rakit 3D. ${placed.length} dari ${BUILD_PARTS[model].length} bagian terpasang. Geser untuk memutar.`}
      camera={{ position: [8, 5.5, 10], fov: 40 }}
      fallback={<div className="grid h-full place-items-center p-8 text-center"><p className="max-w-sm">Perangkat ini tidak dapat menampilkan 3D. Permainan tetap bisa dilanjutkan lewat tombol bagian.</p></div>}
    >
      <color attach="background" args={['#122a21']} />
      <hemisphereLight args={['#fff1d6', '#20352b', 1.5]} />
      <directionalLight position={[6, 10, 7]} intensity={2.4} color="#ffdfb0" castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-7, 4, -5]} intensity={0.8} color="#8fc3be" />
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <cylinderGeometry args={[4.2, 4.4, 0.24, 48]} />
        <meshStandardMaterial color="#2d4a3a" roughness={1} />
      </mesh>
      {BUILD_PARTS[model].filter((p) => placed.includes(p.id)).map(({ id, Node }) => (
        <Drop key={`${model}-${id}`}>
          <Node />
        </Drop>
      ))}
      <OrbitControls makeDefault enablePan={false} target={[0, 2.2, 0]} autoRotate={done && !prefersReducedMotion()} autoRotateSpeed={1.4} minDistance={6} maxDistance={20} maxPolarAngle={Math.PI * 0.52} />
    </Stage>
  );
}
