import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Torus, MeshDistortMaterial, Html, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Heart region sphere that pulses and responds to clicks
function HeartRegion({ region, position, size, color, selected, onClick }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const pulseSpeed = 1.2;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Heartbeat pulse
    const beat = 1 + Math.sin(t * pulseSpeed * Math.PI * 2) * 0.04 * (selected ? 2 : 1);
    meshRef.current.scale.setScalar(beat * (hovered || selected ? 1.15 : 1));
    // Glow rotation for selected
    if (selected) {
      meshRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick(region); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
        castShadow
      >
        <sphereGeometry args={[size, 64, 64]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.8 : hovered ? 0.4 : 0.15}
          roughness={0.15}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.2}
          transmission={0.4}
          thickness={0.5}
          transparent
          opacity={selected ? 1 : 0.85}
        />
      </mesh>
      {/* Glow ring */}
      {(selected || hovered) && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[size * 1.3, 0.02, 16, 100]} />
          <meshBasicMaterial color={color} transparent opacity={selected ? 0.8 : 0.4} />
        </mesh>
      )}
      {/* Label on hover */}
      {hovered && (
        <Html center distanceFactor={6}>
          <div className="bg-black/80 backdrop-blur text-white text-xs px-2 py-1 rounded-lg border border-white/20 whitespace-nowrap pointer-events-none">
            {region.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// Central heart body
function HeartBody() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.scale.setScalar(1 + Math.sin(t * 1.2 * Math.PI * 2) * 0.025);
  });

  return (
    <group ref={ref}>
      {/* Main body */}
      <mesh castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial 
          color="#1a0a0f" 
          emissive="#3d1020" 
          emissiveIntensity={0.3} 
          roughness={0.3} 
          metalness={0.1} 
          clearcoat={0.8}
          clearcoatRoughness={0.3}
          transmission={0.6}
          thickness={1.5}
          transparent 
          opacity={0.85} 
        />
      </mesh>
      {/* Aorta tube */}
      <mesh position={[0, 1.4, 0]} rotation={[0.2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 0.8, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Pulmonary artery */}
      <mesh position={[-0.3, 1.1, 0.2]} rotation={[0.3, -0.4, 0.5]}>
        <cylinderGeometry args={[0.08, 0.12, 0.6, 16]} />
        <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={0.3} roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

// Blood particle animation
function BloodParticles() {
  const particlesRef = useRef();
  const count = 80;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 0.5 + Math.random() * 0.8;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!particlesRef.current) return;
    const t = clock.getElapsedTime();
    const pos = particlesRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + t * 0.5;
      const r = 0.5 + Math.sin(t * 2 + i) * 0.1 + 0.8;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = Math.sin(t * 1.5 + i * 0.2) * 0.6;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#ec4899" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Scene({ regions, selectedRegion, onRegionClick }) {
  const texture = useTexture('/models/heart.png');

  const regionList = [
    { id: 'leftAtrium', name: 'Left Atrium', position: [0.75, 0.45, 0.3], size: 0.35, color: '#ec4899' },
    { id: 'rightAtrium', name: 'Right Atrium', position: [-0.75, 0.45, 0.3], size: 0.35, color: '#3b82f6' },
    { id: 'leftVentricle', name: 'Left Ventricle', position: [0.55, -0.45, 0.2], size: 0.4, color: '#f43f5e' },
    { id: 'rightVentricle', name: 'Right Ventricle', position: [-0.55, -0.45, 0.2], size: 0.38, color: '#6366f1' },
    { id: 'aorta', name: 'Aorta', position: [0.1, 1.35, 0.1], size: 0.2, color: '#f59e0b' },
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[0, 0, 6]} intensity={0.6} color="#00d4ff" />

      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
        <mesh scale={[3.8, 3.8, 1]} position={[0, 0, 0]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial 
            map={texture} 
            transparent={true} 
            blending={THREE.AdditiveBlending} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        <BloodParticles />
        {regionList.map((region) => (
          <HeartRegion
            key={region.id}
            region={region}
            position={region.position}
            size={region.size}
            color={region.color}
            selected={selectedRegion === region.id}
            onClick={(r) => onRegionClick(r.id)}
          />
        ))}
      </Float>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.8}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export default function Heart3D({ selectedRegion, onRegionClick }) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        className="three-canvas"
        dpr={[1, 2]}
        shadows
      >
        <Suspense fallback={null}>
          <Scene selectedRegion={selectedRegion} onRegionClick={onRegionClick} />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-slate-500 glass px-3 py-1 rounded-full border border-white/10">
        🖱️ Drag to rotate • Scroll to zoom • Click regions to explore
      </div>
    </div>
  );
}
