"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sparkles, Text } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function HolographicReel() {
  const group = useRef<THREE.Group>(null);
  const particles = useMemo(() => new Array(38).fill(0).map((_, index) => ({ angle: (index / 38) * Math.PI * 2, y: (index % 9) * 0.16 - 0.7 })), []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += 0.006;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.28, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.18, 0.05);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.9, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.55, 0.04);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <Float speed={1.8} rotationIntensity={0.65} floatIntensity={0.55}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.22, 220, 24]} />
          <MeshDistortMaterial color="#8b5cf6" emissive="#2b105f" metalness={0.7} roughness={0.18} distort={0.22} speed={2.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.018, 12, 180]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1.8} transparent opacity={0.72} />
        </mesh>
        <mesh rotation={[0.2, Math.PI / 2, 0.1]}>
          <torusGeometry args={[1.95, 0.012, 12, 180]} />
          <meshStandardMaterial color="#ff2bd6" emissive="#ff2bd6" emissiveIntensity={1.5} transparent opacity={0.58} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.68, 0.68, 0.08, 96, 1, true]} />
          <meshStandardMaterial color="#ffffff" emissive="#00e5ff" emissiveIntensity={0.45} transparent opacity={0.14} side={THREE.DoubleSide} />
        </mesh>
        {particles.map((particle, index) => (
          <mesh key={index} position={[Math.cos(particle.angle) * 2.15, particle.y, Math.sin(particle.angle) * 2.15]}>
            <boxGeometry args={[0.13, 0.045, 0.045]} />
            <meshStandardMaterial color={index % 2 ? "#00e5ff" : "#ff2bd6"} emissive={index % 2 ? "#00e5ff" : "#ff2bd6"} emissiveIntensity={1.6} />
          </mesh>
        ))}
      </Float>
      <Text position={[0, -2.35, 0]} fontSize={0.19} letterSpacing={0.08} color="#ffffff" anchorX="center" anchorY="middle">
        WE BREAK CONTENT INTO CULTURE
      </Text>
      <Sparkles count={90} size={2.4} scale={[6, 4, 6]} speed={0.45} color="#ffffff" />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 48 }} dpr={[1, 1.6]} performance={{ min: 0.5 }}>
        <color attach="background" args={["#05030a"]} />
        <fog attach="fog" args={["#05030a", 6, 12]} />
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 4, 3]} intensity={16} color="#00e5ff" />
        <pointLight position={[-3, -2, 2]} intensity={10} color="#ff2bd6" />
        <Suspense fallback={null}>
          <HolographicReel />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.22} />
      </Canvas>
    </div>
  );
}
