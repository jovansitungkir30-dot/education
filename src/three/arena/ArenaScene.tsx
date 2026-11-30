/**
 * The shared 3D room of the learning games: exhibits on tiered plinths, a camera that flies to the one in
 * focus, and visible reactions (leap, shake, confetti, lanterns lighting with progress).
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { Box3, MathUtils, PerspectiveCamera, SRGBColorSpace, Spherical, Vector3, type Group, type InstancedMesh, Object3D, Color } from 'three';
import type { OrbitControls as OrbitImpl } from 'three-stdlib';
import type { Exhibit, Theme } from '../../data/arena';
import { play } from '../../lib/instrumentAudio';
import { INSTRUMENTS } from '../../data/instruments';
import { prefersReducedMotion } from '../device';
import Stage from '../Stage';
import { MODELS } from '../models';
import { landmarkGeometry } from '../mini';
import { InstrumentModel } from '../instruments/InstrumentStage';
import { Mountain, Pines } from '../diorama/kit';

export type Mark = 'focus' | 'right' | 'wrong' | 'done' | 'hint';
export interface Reaction {
  id: string;
  type: 'right' | 'wrong';
  /** Changes for every new reaction, so the same one can replay. */
  n: number;
}

type V3 = [number, number, number];

export interface SceneProps {
  theme: Theme;
  exhibits: Exhibit[];
  focus: string | null;
  marks: Record<string, Mark>;
  reaction: Reaction | null;
  /** 0 to 1: lights the lanterns around the room. */
  progress: number;
  spin: boolean;
  resetKey: number;
  markers: React.RefObject<Record<string, HTMLElement | null>>;
  onPick: (id: string) => void;
  onReady: () => void;
  onLost: () => void;
}

const GAP_X = 4.3;
const GAP_Z = 4.2;

/** Wide screens get up to three columns, narrow ones two. Back rows stand higher so nothing hides. */
export function layout(count: number, narrow: boolean, rise = 1.5): V3[] {
  const cols = count === 1 ? 1 : narrow || count === 4 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? count - row * cols : cols;
    const col = i - row * cols;
    return [(col - (inRow - 1) / 2) * GAP_X, (rows - 1 - row) * rise, (row - (rows - 1) / 2) * GAP_Z] as V3;
  });
}

/** Scales any model into the same box and stands it on the floor, whatever units it was built in. */
function Normalize({ children, size = 2.9, tall = 2.7 }: { children: ReactNode; size?: number; tall?: number }) {
  const outer = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const [fit, setFit] = useState<{ scale: number; position: V3 } | null>(null);
  const frames = useRef(0);
  // Measured on the third frame: animated parts such as drum beaters have taken their resting places by then.
  useFrame(() => {
    if (fit || ++frames.current < 3) return;
    // Box3 works in world space, so bring it back into this plinth's own space before centring.
    outer.current!.updateWorldMatrix(true, true);
    const box = new Box3().setFromObject(inner.current!).applyMatrix4(outer.current!.matrixWorld.clone().invert());
    const extent = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const scale = Math.min(size / Math.max(extent.x, extent.z, 0.01), tall / Math.max(extent.y, 0.01));
    const position: V3 = [-centre.x * scale, -box.min.y * scale, -centre.z * scale];
    setFit({ scale, position });
    // Development builds record how far each fitted model ends up from its plinth, for the browser tests.
    if (import.meta.env.DEV) ((window as unknown as { arenaFit?: number[] }).arenaFit ??= []).push(Math.max(Math.abs(centre.x), Math.abs(centre.z)) * scale);
  });
  return (
    <group ref={outer}>
      <group position={fit?.position} scale={fit?.scale ?? 1} visible={!!fit}>
        <group ref={inner}>{children}</group>
      </group>
    </group>
  );
}

function Playable({ id }: { id: string }) {
  const instrument = INSTRUMENTS.find((i) => i.id === id)!;
  const hits = useRef<Record<string, number>>({});
  return (
    <InstrumentModel
      instrument={instrument}
      hits={hits}
      onPlay={(partId) => {
        const part = instrument.parts.find((p) => p.id === partId);
        if (!part) return;
        hits.current[partId] = performance.now();
        play(part.voice, part.pitch);
      }}
    />
  );
}

function Miniature({ area }: { area: string }) {
  return (
    <mesh geometry={landmarkGeometry(area)} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.85} flatShading />
    </mesh>
  );
}

/** A market stall whose board carries the dish's real photograph. */
function Stall({ file }: { file: string }) {
  const texture = useTexture(`./${file}`, (t) => {
    const photo = Array.isArray(t) ? t[0] : t;
    const image = photo.image as { width: number; height: number };
    const ratio = image.width / image.height / (4 / 3);
    // Crop to the board's 4:3 shape instead of stretching.
    photo.repeat.set(ratio > 1 ? 1 / ratio : 1, ratio > 1 ? 1 : ratio);
    photo.offset.set((1 - photo.repeat.x) / 2, (1 - photo.repeat.y) / 2);
    photo.colorSpace = SRGBColorSpace;
    photo.needsUpdate = true;
  });
  return (
    <group>
      <mesh position={[0, 0.45, 0.35]} castShadow receiveShadow><boxGeometry args={[3.1, 0.18, 1.1]} /><meshStandardMaterial color="#7a4d2b" roughness={0.9} /></mesh>
      {[-1.4, 1.4].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.2, 0.35]} castShadow><boxGeometry args={[0.14, 0.4, 0.9]} /><meshStandardMaterial color="#4a2d1b" /></mesh>
          <mesh position={[x, 1.6, -0.2]} castShadow><cylinderGeometry args={[0.07, 0.07, 3.1, 10]} /><meshStandardMaterial color="#4a2d1b" /></mesh>
        </group>
      ))}
      <mesh position={[0, 1.65, -0.12]} rotation={[-0.08, 0, 0]} castShadow><boxGeometry args={[2.62, 2.02, 0.08]} /><meshStandardMaterial color="#e8d9b0" roughness={0.8} /></mesh>
      <mesh position={[0, 1.65, -0.07]} rotation={[-0.08, 0, 0]}><planeGeometry args={[2.44, 1.83]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[-1.32 + i * 0.44, 3.15, 0.12]} rotation={[0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.44, 0.1, 1.15]} />
          <meshStandardMaterial color={i % 2 ? '#f1ece0' : '#a83a28'} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function ModelOf({ exhibit }: { exhibit: Exhibit }) {
  const m = exhibit.model;
  if (m.kind === 'artifact') {
    const Model = MODELS[m.id];
    return <Model />;
  }
  if (m.kind === 'instrument') return <Playable id={m.id} />;
  if (m.kind === 'mini') return <Miniature area={m.area} />;
  return <Stall file={exhibit.photo!.file} />;
}

const RING: Record<Mark | 'idle', string> = { idle: '#8a7440', focus: '#ffd45e', right: '#35d39a', wrong: '#ff6a4d', done: '#c9a24b', hint: '#7fd8ff' };

function Plinth({ exhibit, position, mark, reaction, spin, onPick }: { exhibit: Exhibit; position: V3; mark?: Mark; reaction: Reaction | null; spin: boolean; onPick: () => void }) {
  const body = useRef<Group>(null);
  const turn = useRef<Group>(null);
  const halo = useRef<Group>(null);
  const started = useRef(-10);
  const clock = useThree((s) => s.clock);
  const mine = reaction?.id === exhibit.id ? reaction : null;
  useEffect(() => {
    if (mine) started.current = clock.elapsedTime;
  }, [mine?.n]);
  useFrame((_, dt) => {
    const b = body.current;
    const t = turn.current;
    if (!b || !t) return;
    const still = prefersReducedMotion();
    const age = clock.elapsedTime - started.current;
    const right = mine?.type === 'right';
    b.position.y = !still && right && age < 0.9 ? Math.sin((age / 0.9) * Math.PI) * 0.9 : 0;
    b.position.x = !still && mine?.type === 'wrong' && age < 0.6 ? Math.sin(age * 38) * 0.18 * (1 - age / 0.6) : 0;
    if (!still && right && age < 0.9) t.rotation.y = MathUtils.smootherstep(age / 0.9, 0, 1) * Math.PI * 2;
    else if (spin && !still) t.rotation.y += dt * 0.45;
    else t.rotation.y = MathUtils.damp(t.rotation.y % (Math.PI * 2), 0, 4, dt);
    if (halo.current) halo.current.scale.setScalar(mark === 'focus' || mark === 'hint' ? 1 + (still ? 0 : Math.sin(clock.elapsedTime * 4) * 0.05) : 1);
  });
  const colour = RING[mark ?? 'idle'];
  const lit = !!mark;
  return (
    <group position={position}>
      {/* Column down to the floor for the raised rows. */}
      <mesh position={[0, -position[1] / 2 - 0.22, 0]} receiveShadow><cylinderGeometry args={[1.55, 1.75, position[1] + 0.1, 36]} /><meshStandardMaterial color="#2b2118" roughness={1} /></mesh>
      <mesh position={[0, -0.14, 0]} receiveShadow><cylinderGeometry args={[1.85, 1.95, 0.28, 48]} /><meshStandardMaterial color="#4a3826" roughness={0.9} /></mesh>
      <group ref={halo}>
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.66, 1.82, 64]} /><meshStandardMaterial color={colour} emissive={colour} emissiveIntensity={lit ? 1.1 : 0.15} /></mesh>
      </group>
      <group
        ref={body}
        onClick={(e) => { if (e.delta < 6) { e.stopPropagation(); onPick(); } }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = ''; }}
      >
        <group ref={turn}>
          {/* Wide, low instruments get more width so they stay readable. */}
          <Normalize size={exhibit.model.kind === 'instrument' ? 3.3 : 2.9}><ModelOf exhibit={exhibit} /></Normalize>
        </group>
      </group>
    </group>
  );
}

const CONFETTI = 70;
const PARTY = ['#ffd45e', '#35d39a', '#ff7b5c', '#f6f0e1', '#7fd8ff'];

/** A short burst of paper over the object that was answered correctly. */
function Confetti({ at, n }: { at: V3; n: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const clock = useThree((s) => s.clock);
  const born = useRef(0);
  const bits = useMemo(() => Array.from({ length: CONFETTI }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const out = 1 + Math.random() * 2.4;
    return { vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: 3.5 + Math.random() * 4, spin: Math.random() * 9, colour: PARTY[i % PARTY.length] };
  }), [n]);
  const dummy = useMemo(() => new Object3D(), []);
  useLayoutEffect(() => {
    born.current = clock.elapsedTime;
    bits.forEach((b, i) => mesh.current!.setColorAt(i, new Color(b.colour)));
    if (mesh.current!.instanceColor) mesh.current!.instanceColor.needsUpdate = true;
  }, [bits]);
  useFrame(() => {
    const m = mesh.current!;
    const t = clock.elapsedTime - born.current;
    m.visible = t < 1.6;
    if (!m.visible) return;
    bits.forEach((b, i) => {
      dummy.position.set(at[0] + b.vx * t, at[1] + 1.6 + b.vy * t - 5.5 * t * t, at[2] + b.vz * t);
      dummy.rotation.set(t * b.spin, t * b.spin * 0.7, 0);
      dummy.scale.setScalar(Math.max(0.05, 1 - t / 1.7));
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, CONFETTI]} frustumCulled={false}>
      <boxGeometry args={[0.16, 0.03, 0.1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

const THEMES: Record<Theme, { sky: string; floor: string; light: string; fill: string }> = {
  halaman: { sky: '#17352c', floor: '#3f5f35', light: '#ffe0b0', fill: '#9fd0c4' },
  panggung: { sky: '#25233a', floor: '#6a4a33', light: '#ffe6bd', fill: '#a8baff' },
  pamer: { sky: '#101c1c', floor: '#2c3433', light: '#fff0d6', fill: '#a9cfe0' },
  pasar: { sky: '#2a1f1a', floor: '#6b5238', light: '#ffd7a0', fill: '#ffb199' },
  miniatur: { sky: '#10293a', floor: '#1f5566', light: '#fff1d6', fill: '#8fd3ec' },
};

/** Setting details that tell the rooms apart. They sit behind the exhibits and take no part in the games. */
function Decor({ theme, radius }: { theme: Theme; radius: number }) {
  if (theme === 'halaman' || theme === 'miniatur') {
    return (
      <group position={[0, -0.35, 0]}>
        {[-1, 1].map((s) => <Mountain key={s} position={[s * radius * 0.55, 0, -radius * 0.88]} radius={radius * 0.3} height={radius * 0.34} seed={s + 5} />)}
        {theme === 'halaman' && <Pines seed={11} keep={(_, z) => z > -radius * 0.45} count={34} inner={radius * 0.7} outer={radius * 0.95} />}
      </group>
    );
  }
  return (
    <group>
      {Array.from({ length: 7 }, (_, i) => {
        const a = Math.PI * (1.12 + (i / 6) * 0.76);
        return (
          <mesh key={i} position={[Math.cos(a) * radius * 0.9, 2.6, Math.sin(a) * radius * 0.9]} rotation={[0, -a - Math.PI / 2, 0]}>
            <boxGeometry args={[radius * 0.3, 6.2, 0.25]} />
            <meshStandardMaterial color={theme === 'pasar' ? (i % 2 ? '#4c2f22' : '#5d3a28') : theme === 'panggung' ? (i % 2 ? '#33233a' : '#3d2a45') : i % 2 ? '#1d2b2b' : '#243535'} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Lanterns light one by one as the player progresses. */
function Lanterns({ progress, radius }: { progress: number; radius: number }) {
  const total = 12;
  const lit = Math.round(progress * total);
  return (
    <group>
      {Array.from({ length: total }, (_, i) => {
        const a = Math.PI * (1.06 + (i / (total - 1)) * 0.88);
        const on = i < lit;
        return (
          <mesh key={i} position={[Math.cos(a) * radius * 0.78, 5.1 + Math.sin(i * 1.7) * 0.25, Math.sin(a) * radius * 0.78]}>
            <sphereGeometry args={[0.22, 14, 10]} />
            <meshStandardMaterial color={on ? '#ffd879' : '#4d4538'} emissive={on ? '#ffbf40' : '#000000'} emissiveIntensity={on ? 2.2 : 0} />
          </mesh>
        );
      })}
      <pointLight position={[0, 6, -radius * 0.4]} color="#ffc861" intensity={progress * 90} distance={radius * 2} />
    </group>
  );
}

function Rig({ positions, ids, focus, spin, resetKey, markers, onReady }: { positions: V3[]; ids: string[]; focus: string | null; spin: boolean; resetKey: number; markers: SceneProps['markers']; onReady: () => void }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const controls = useRef<OrbitImpl>(null);
  const goal = useRef<{ target: Vector3; distance: number; azimuth: number; polar: number } | null>(null);
  const v = useRef(new Vector3());
  const aspect = size.width / size.height;
  const spread = useMemo(() => {
    const xs = positions.map((p) => p[0]);
    const zs = positions.map((p) => p[2]);
    const top = Math.max(...positions.map((p) => p[1]));
    return { width: Math.max(...xs) - Math.min(...xs) + 4.4, depth: Math.max(...zs) - Math.min(...zs), top };
  }, [positions]);
  const single = positions.length === 1;
  const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
  const home = single ? MathUtils.clamp(8.6 / Math.min(aspect, 1) ** 0.7, 8.6, 14) : Math.max(spread.width / (2 * tan * aspect), (spread.top + 4.6 + spread.depth * 0.55) / (2 * tan)) * 1.1;
  const centre = () => new Vector3(0, single ? 1.35 : spread.top * 0.45 + 0.55, 0);

  useEffect(onReady, []);
  useEffect(() => {
    const target = centre();
    const dir = new Spherical(home, single ? 1.25 : 1.12, 0);
    if (!goal.current && controls.current && controls.current.target.lengthSq() === 0) {
      // First view: start a little farther out and glide in.
      camera.position.setFromSpherical(new Spherical(home * (prefersReducedMotion() ? 1 : 1.35), dir.phi, 0.35)).add(target);
      controls.current.target.copy(target);
    }
    goal.current = { target, distance: home, azimuth: 0, polar: dir.phi };
  }, [resetKey, positions, size.width, size.height]);

  useEffect(() => {
    if (single) return;
    const i = focus ? ids.indexOf(focus) : -1;
    if (i < 0) goal.current = { target: centre(), distance: home, azimuth: 0, polar: 1.12 };
    else {
      const [x, y, z] = positions[i];
      goal.current = { target: new Vector3(x, y + 1.35, z), distance: Math.max(9.5, home * 0.55), azimuth: MathUtils.clamp(x * 0.045, -0.4, 0.4), polar: 1.14 };
    }
  }, [focus]);

  useFrame((_, dt) => {
    const c = controls.current;
    if (!c) return;
    const g = goal.current;
    if (g) {
      const k = prefersReducedMotion() ? 1 : 1 - Math.exp(-dt * 3.4);
      const now = new Spherical().setFromVector3(camera.position.clone().sub(c.target));
      now.radius = MathUtils.lerp(now.radius, g.distance, k);
      now.theta += Math.atan2(Math.sin(g.azimuth - now.theta), Math.cos(g.azimuth - now.theta)) * k;
      now.phi = MathUtils.lerp(now.phi, g.polar, k);
      c.target.lerp(g.target, k);
      camera.position.setFromSpherical(now).add(c.target);
      c.update();
      if (c.target.distanceTo(g.target) < 0.02 && Math.abs(now.radius - g.distance) < 0.04 && Math.abs(now.theta - g.azimuth) < 0.01) goal.current = null;
    }
    // Keep the HTML number buttons above their objects.
    ids.forEach((id, i) => {
      const el = markers.current[id];
      if (!el) return;
      const [x, y, z] = positions[i];
      v.current.set(x, y - 0.05, z + 1.75).project(camera);
      const px = MathUtils.clamp(((v.current.x + 1) / 2) * size.width, 28, size.width - 28);
      const py = MathUtils.clamp(((1 - v.current.y) / 2) * size.height, 24, size.height - 24);
      el.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%)`;
      el.style.visibility = v.current.z < 1 ? 'visible' : 'hidden';
    });
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      autoRotate={single && spin && !prefersReducedMotion()}
      autoRotateSpeed={0.6}
      minDistance={6}
      maxDistance={60}
      minPolarAngle={0.55}
      maxPolarAngle={1.45}
      minAzimuthAngle={single ? -Infinity : -0.75}
      maxAzimuthAngle={single ? Infinity : 0.75}
      onStart={() => (goal.current = null)}
    />
  );
}

/** Reports a lost WebGL context so the page can switch to the flat board. */
function Watch({ onLost }: { onLost: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const lost = () => onLost();
    gl.domElement.addEventListener('webglcontextlost', lost);
    return () => gl.domElement.removeEventListener('webglcontextlost', lost);
  }, [gl]);
  return null;
}

export default function ArenaScene({ theme, exhibits, focus, marks, reaction, progress, spin, resetKey, markers, onPick, onReady, onLost }: SceneProps) {
  const [narrow, setNarrow] = useState(() => window.innerWidth < 700);
  useEffect(() => {
    const check = () => setNarrow(window.innerWidth < 700);
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('resize', check);
      document.body.style.cursor = '';
    };
  }, []);
  // Market stalls are tall, so their back rows need to stand higher.
  const positions = useMemo(() => layout(exhibits.length, narrow, theme === 'pasar' ? 2.5 : 1.5), [exhibits.length, narrow, theme]);
  const look = THEMES[theme];
  const radius = exhibits.length === 1 ? 9 : 13;
  const target = reaction ? positions[exhibits.findIndex((e) => e.id === reaction.id)] : undefined;
  return (
    <Stage label="Ruang belajar 3D. Geser untuk memutar, cubit atau gulir untuk memperbesar. Objek juga bisa dipilih lewat tombol bernomor." camera={{ fov: 34, position: [4, 12, 24], far: 300 }} fallback={null} onFail={onLost}>
      <color attach="background" args={[look.sky]} />
      <fog attach="fog" args={[look.sky, 42, 90]} />
      <hemisphereLight args={[look.light, '#3a4a40', theme === 'halaman' ? 1.15 : 1.7]} />
      <directionalLight position={[9, 16, 11]} intensity={2.3} color={look.light} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-bias={-0.0004} />
      <directionalLight position={[-10, 6, -4]} intensity={0.9} color={look.fill} />
      <mesh position={[0, -0.42, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[radius * 1.35, 72]} /><meshStandardMaterial color={look.floor} roughness={1} /></mesh>
      <Decor theme={theme} radius={radius} />
      <Lanterns progress={progress} radius={radius} />
      {exhibits.map((e, i) => (
        <Plinth key={e.id} exhibit={e} position={positions[i]} mark={marks[e.id]} reaction={reaction} spin={spin && exhibits.length > 1 ? marks[e.id] === 'focus' : false} onPick={() => onPick(e.id)} />
      ))}
      {reaction?.type === 'right' && target && !prefersReducedMotion() && <Confetti key={reaction.n} at={target} n={reaction.n} />}
      <Rig positions={positions} ids={exhibits.map((e) => e.id)} focus={focus} spin={spin} resetKey={resetKey} markers={markers} onReady={onReady} />
      <Watch onLost={onLost} />
    </Stage>
  );
}
