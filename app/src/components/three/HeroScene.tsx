"use client";

import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Group, Mesh } from "three";

// Pointer position in -1..1, read from the window so the hero text on top of the canvas never blocks it.
const pointer = { x: 0, y: 0 };

function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function Blob({ color }: { color: string }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.12;
    ref.current.rotation.y += dt * 0.18;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.35, 48]} />
        <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={0.35} distort={0.42} speed={1.6} roughness={0.1} metalness={0.55} />
      </mesh>
    </Float>
  );
}

type ShapeKind = "torus" | "octa" | "ico" | "knot" | "box";

function Shape({
  kind,
  position,
  scale,
  color,
  wire = false,
  speed = 1,
}: {
  kind: ShapeKind;
  position: [number, number, number];
  scale: number;
  color: string;
  wire?: boolean;
  speed?: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.3 * speed;
    ref.current.rotation.z += dt * 0.2 * speed;
  });
  return (
    <Float speed={2 * speed} rotationIntensity={1} floatIntensity={1.6}>
      <mesh ref={ref} position={position} scale={scale}>
        {kind === "torus" && <torusGeometry args={[0.7, 0.24, 24, 64]} />}
        {kind === "octa" && <octahedronGeometry args={[0.8]} />}
        {kind === "ico" && <icosahedronGeometry args={[0.8, 0]} />}
        {kind === "knot" && <torusKnotGeometry args={[0.55, 0.18, 128, 16]} />}
        {kind === "box" && <boxGeometry args={[0.9, 0.9, 0.9]} />}
        <meshStandardMaterial color={color} wireframe={wire} roughness={0.25} metalness={0.7} />
      </mesh>
    </Float>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<Group>(null);
  const { viewport } = useThree();
  // On wide screens the scene sits to the right of the hero text; on phones it stays centred behind it.
  const wide = viewport.aspect > 1.1;
  const baseX = wide ? Math.min(viewport.width * 0.24, 3.4) : 0;
  const s = wide ? 1 : 0.75;

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-dt * 3);
    g.rotation.y += (pointer.x * 0.45 - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * 0.3 - g.rotation.x) * k;
    g.position.x += (baseX + pointer.x * 0.3 - g.position.x) * k;
    g.position.y += (pointer.y * 0.2 - g.position.y) * k;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group} scale={s}>
      {children}
    </group>
  );
}

export default function HeroScene({ colors, blob = true }: { colors: string[]; blob?: boolean }) {
  usePointer();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [c1, c2 = c1, c3 = c2] = colors.length ? colors : ["#8b5cf6", "#22d3ee", "#f472b6"];

  // Stop rendering when the hero is scrolled out of view, to save battery.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={40} color={c2} />
        <pointLight position={[4, 3, -2]} intensity={35} color={c3} />
        <pointLight position={[0, -4, 4]} intensity={20} color={c1} />
        <Rig>
          {blob && <Blob color={c1} />}
          <Shape kind="torus" position={[-1.9, -1.9, -0.5]} scale={0.6} color={c2} speed={0.8} />
          <Shape kind="octa" position={[2.3, -1.6, 0.4]} scale={0.5} color={c3} wire speed={1.2} />
          <Shape kind="ico" position={[2.1, 1.8, -1]} scale={0.45} color={c2} wire />
          <Shape kind="knot" position={[-2.4, 1.9, 0.6]} scale={0.5} color={c3} speed={0.7} />
          <Shape kind="box" position={[0.2, 2.5, -1.5]} scale={0.35} color={c1} speed={1.4} />
          <Sparkles count={70} scale={[9, 6, 4]} size={2.2} speed={0.35} color={c2} opacity={0.7} />
        </Rig>
      </Canvas>
    </div>
  );
}
