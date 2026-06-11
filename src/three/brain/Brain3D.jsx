import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function BrainRegion({ region, position, size, color, selected, onClick }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const targetScale = hovered || selected ? 1.12 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    if (selected) {
      meshRef.current.rotation.y = t * 0.3;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick(region.id); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <sphereGeometry args={[size, 64, 64]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.7 : hovered ? 0.35 : 0.12}
          roughness={0.2}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.15}
          transmission={0.3}
          thickness={0.8}
          transparent
          opacity={selected ? 1 : 0.8}
          wireframe={false}
        />
      </mesh>
      {/* Selection ring */}
      {selected && (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[size * 1.4, 0.015, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[size * 1.4, 0.01, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={0.5} />
          </mesh>
        </>
      )}
      {hovered && !selected && (
        <Html center distanceFactor={5}>
          <div className="bg-black/80 backdrop-blur text-white text-xs px-2 py-1 rounded-lg border border-white/20 whitespace-nowrap pointer-events-none">
            {region.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// Neural network particles
function NeuralParticles() {
  const ref = useRef();
  const count = 100;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 0.8 + Math.random() * 0.6;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.1;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8b5cf6" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

// Brain core mesh
function BrainCore() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.9, 64, 64]} />
      <meshPhysicalMaterial
        color="#0d0d1a"
        emissive="#1a0a2e"
        emissiveIntensity={0.4}
        roughness={0.4}
        metalness={0.2}
        clearcoat={0.9}
        clearcoatRoughness={0.3}
        transmission={0.5}
        thickness={1.0}
        transparent
        opacity={0.75}
        wireframe={false}
      />
    </mesh>
  );
}

const brainRegions = [
  { id: 'frontalLobe', name: 'Frontal Lobe', position: [0, 0.55, 0.85], size: 0.45, color: '#00d4ff' },
  { id: 'temporalLobe', name: 'Temporal Lobe', position: [-1.1, 0, 0.1], size: 0.38, color: '#a78bfa' },
  { id: 'parietalLobe', name: 'Parietal Lobe', position: [0, 0.7, -0.3], size: 0.42, color: '#34d399' },
  { id: 'occipitalLobe', name: 'Occipital Lobe', position: [0, 0.1, -1.1], size: 0.38, color: '#fb923c' },
  { id: 'cerebellum', name: 'Cerebellum', position: [0, -0.75, -0.75], size: 0.4, color: '#f472b6' },
];

function Scene({ selectedRegion, onRegionClick }) {
  const texture = useTexture('/models/brain.png');

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, 3, 3]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[0, -5, 3]} intensity={0.6} color="#00d4ff" />

      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
        <mesh scale={[3.5, 3.5, 1]} position={[0, 0, 0]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial 
            map={texture} 
            transparent={true} 
            blending={THREE.AdditiveBlending} 
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        <NeuralParticles />
        {brainRegions.map((region) => (
          <BrainRegion
            key={region.id}
            region={region}
            position={region.position}
            size={region.size}
            color={region.color}
            selected={selectedRegion === region.id}
            onClick={onRegionClick}
          />
        ))}
      </Float>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.6}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export default function Brain3D({ selectedRegion, onRegionClick }) {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} className="three-canvas" dpr={[1, 2]} shadows>
        <Suspense fallback={null}>
          <Scene selectedRegion={selectedRegion} onRegionClick={onRegionClick} />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-slate-500 glass px-3 py-1 rounded-full border border-white/10">
        🖱️ Drag to rotate • Scroll to zoom • Click lobes to explore
      </div>
    </div>
  );
}
