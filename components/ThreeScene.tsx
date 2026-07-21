"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { HousePlan } from "@/types/house";

type ThreeSceneProps = {
  plan: HousePlan;
};

const colors = ["#60a5fa", "#34d399", "#fbbf24", "#fb7185", "#818cf8", "#22d3ee", "#f472b6"];

export default function ThreeScene({ plan }: ThreeSceneProps) {
  const centerX = plan.house.width / 2;
  const centerY = plan.house.height / 2;

  return (
    <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-950">Interactive 3D view</h2>
        <p className="text-sm text-slate-500">Drag to rotate, scroll to zoom.</p>
      </div>
      <div className="h-[420px] overflow-hidden rounded-lg bg-slate-950">
        <Canvas camera={{ position: [36, 32, 42], fov: 42 }} gl={{ preserveDrawingBuffer: true }} shadows>
          <ambientLight intensity={0.7} />
          <directionalLight position={[20, 35, 10]} intensity={1.2} castShadow />
          <mesh position={[0, -0.06, 0]} receiveShadow>
            <boxGeometry args={[plan.house.width, 0.08, plan.house.height]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          {plan.rooms.map((room, index) => (
            <mesh
              castShadow
              key={`${room.name}-${index}`}
              position={[room.x + room.width / 2 - centerX, 1, room.y + room.height / 2 - centerY]}
            >
              <boxGeometry args={[room.width, 2, room.height]} />
              <meshStandardMaterial color={colors[index % colors.length]} roughness={0.55} />
            </mesh>
          ))}
          <gridHelper args={[Math.max(plan.house.width, plan.house.height) + 8, 24, "#64748b", "#334155"]} />
          <OrbitControls enablePan enableZoom maxPolarAngle={Math.PI / 2.2} target={[0, 0, 0]} />
        </Canvas>
      </div>
    </section>
  );
}
