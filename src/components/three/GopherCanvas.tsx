import React, { useRef, useState } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface GopherCanvasProps {
  mood: 'idle' | 'victory';
  interactive: boolean;
  onInteract?: () => void;
}

const GopherModel: React.FC<GopherCanvasProps> = ({ mood, interactive, onInteract }) => {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const sparkles = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const jumpAt = useRef(-10);
  const elapsed = useRef(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    elapsed.current = t;
    if (!group.current) return;
    const jumpElapsed = t - jumpAt.current;
    const jump = jumpElapsed < 0.65 ? Math.sin((jumpElapsed / 0.65) * Math.PI) * 0.42 : 0;

    group.current.position.y = Math.sin(t * 1.8) * 0.08 + jump;
    group.current.rotation.y += delta * (mood === 'victory' ? 1.15 : 0.32);
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      interactive ? pointer.y * 0.28 : 0,
      Math.min(1, delta * 6)
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      interactive ? -pointer.x * 0.22 : 0,
      Math.min(1, delta * 6)
    );
    const targetScale = hovered.current ? 1.07 : 1;
    group.current.scale.setScalar(
      THREE.MathUtils.lerp(group.current.scale.x, targetScale, Math.min(1, delta * 8))
    );

    if (ring.current) {
      ring.current.rotation.z += delta * 0.6;
      ring.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 1.2) * 0.14;
    }
    if (sparkles.current) {
      sparkles.current.rotation.y -= delta * 0.9;
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    setPointer({ x: e.pointer.x, y: e.pointer.y });
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    jumpAt.current = elapsed.current;
    onInteract?.();
  };

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} color="#fff6df" />
      <pointLight position={[-3, 2, 3]} intensity={1.8} color="#f5c96b" />
      <pointLight position={[2, -2, -3]} intensity={1.1} color="#38bdf8" />

      <group
        ref={group}
        onPointerOver={() => {
          hovered.current = true;
          document.body.style.cursor = interactive ? 'pointer' : 'auto';
        }}
        onPointerOut={() => {
          hovered.current = false;
          document.body.style.cursor = 'auto';
        }}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
      >
        <mesh position={[0, -0.35, 0]} scale={[1, 1.08, 0.92]} castShadow>
          <sphereGeometry args={[0.78, 32, 32]} />
          <meshStandardMaterial color="#22b8cf" roughness={0.34} metalness={0.12} />
        </mesh>
        <mesh position={[0, -0.4, 0.56]} scale={[0.68, 0.72, 0.38]}>
          <sphereGeometry args={[0.6, 24, 24]} />
          <meshStandardMaterial color="#bae6fd" roughness={0.55} />
        </mesh>

        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial color="#22b8cf" roughness={0.32} metalness={0.12} />
        </mesh>

        {[-0.44, 0.44].map((x) => (
          <group key={x} position={[x, 1.0, -0.04]}>
            <mesh>
              <sphereGeometry args={[0.24, 20, 20]} />
              <meshStandardMaterial color="#22b8cf" roughness={0.38} />
            </mesh>
            <mesh position={[0, 0.02, 0.14]} scale={[0.62, 0.62, 0.35]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color="#fda4af" roughness={0.6} />
            </mesh>
          </group>
        ))}

        {[-0.23, 0.23].map((x) => (
          <group key={x} position={[x, 0.62, 0.52]}>
            <mesh>
              <sphereGeometry args={[0.145, 20, 20]} />
              <meshStandardMaterial color="#fff8e7" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshStandardMaterial color="#0b1020" roughness={0.15} />
            </mesh>
            <mesh position={[0.025, 0.03, 0.16]}>
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.45, 0.62]} scale={[1.15, 0.78, 0.8]}>
          <sphereGeometry args={[0.1, 18, 18]} />
          <meshStandardMaterial color="#f5c96b" roughness={0.28} metalness={0.55} />
        </mesh>

        {[-0.07, 0.07].map((x) => (
          <mesh key={x} position={[x, 0.27, 0.57]}>
            <boxGeometry args={[0.09, 0.16, 0.07]} />
            <meshStandardMaterial color="#fff8e7" roughness={0.3} />
          </mesh>
        ))}

        <mesh position={[0, 1.28, 0]}>
          <torusGeometry args={[0.34, 0.055, 12, 32]} />
          <meshStandardMaterial color="#f5c96b" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.34, 0.18]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.13, 0.24, 5]} />
          <meshStandardMaterial color="#ffe298" metalness={0.8} roughness={0.2} />
        </mesh>

        <group position={[0.88, -0.35, 0.2]} rotation={[0, -0.35, -0.18]}>
          <mesh>
            <cylinderGeometry args={[0.32, 0.32, 0.08, 6]} />
            <meshStandardMaterial color="#f5c96b" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.05, 6]} />
            <meshStandardMaterial color="#1d4ed8" metalness={0.35} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.025, 8, 20]} />
            <meshStandardMaterial color="#ffe298" metalness={0.9} roughness={0.18} />
          </mesh>
        </group>

        <mesh ref={ring} position={[0, -0.1, 0]}>
          <torusGeometry args={[1.35, 0.025, 10, 60]} />
          <meshStandardMaterial color="#f5c96b" emissive="#d5953c" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} />
        </mesh>

        <group ref={sparkles}>
          {[0, 1, 2, 3].map((i) => {
            const angle = (i * Math.PI) / 2;
            return (
              <mesh key={i} position={[Math.cos(angle) * 1.35, Math.sin(angle) * 0.3, Math.sin(angle) * 1.35]}>
                <octahedronGeometry args={[0.075, 0]} />
                <meshStandardMaterial color="#ffe298" emissive="#f5c96b" emissiveIntensity={0.9} />
              </mesh>
            );
          })}
        </group>
      </group>
    </>
  );
};

const GopherCanvas: React.FC<GopherCanvasProps> = ({ mood, interactive, onInteract }) => (
  <Canvas
    dpr={[1, 1.8]}
    camera={{ position: [0, 0.15, 4.6], fov: 42 }}
    gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    style={{ width: '100%', height: '100%', background: 'transparent' }}
  >
    <GopherModel mood={mood} interactive={interactive} onInteract={onInteract} />
  </Canvas>
);

export default GopherCanvas;
