"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion, useIsMobile } from "@/lib/mediaHooks";
import WebGLFallbackBoundary from "@/components/ui/WebGLFallbackBoundary";

// Precomputed deterministic particle cloud coordinates (45 points = 135 floats)
function createSeededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const heroRand = createSeededRandom(108);
const STATIC_HERO_PARTICLES_45 = (() => {
  const pos = [];
  for (let i = 0; i < 45; i++) {
    const theta = heroRand() * Math.PI * 2;
    const phi = Math.acos(heroRand() * 2 - 1);
    const r = 2.0 + heroRand() * 1.8;
    pos.push(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  }
  return new Float32Array(pos);
})();
const STATIC_HERO_PARTICLES_25 = STATIC_HERO_PARTICLES_45.slice(0, 25 * 3);

// Stylized 3D Glass Monogram & Prisms
function GlassMonogram({ reducedMotion, isMobile }) {
  const groupRef = useRef();
  const sphere1Ref = useRef();
  const sphere2Ref = useRef();
  const sphere3Ref = useRef();
  const capsuleRef = useRef();
  const ringRef = useRef();
  const ring2Ref = useRef();
  const pointsRef = useRef();

  // Glass Material Parameters matching the iridescent reference
  const glassMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#EBF2FF"),
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.08,
      ior: 1.5,
      thickness: 1.4,
      attenuationColor: new THREE.Color("#B7A8FF"),
      attenuationDistance: 1.8,
      specularIntensity: 1.0,
      specularColor: new THREE.Color("#FFFFFF"),
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });
  }, []);

  const iridescentSphereMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#F3F0FF"),
      transmission: 0.85,
      transparent: true,
      roughness: 0.12,
      ior: 1.48,
      thickness: 1.1,
      attenuationColor: new THREE.Color("#6B7BFF"),
      attenuationDistance: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
  }, []);

  // Geometry for stylized geometric N sculpture: 3 faceted extruded / prism pillars
  const leftPillarGeo = useMemo(() => new THREE.BoxGeometry(0.55, 3.4, 0.7), []);
  const rightPillarGeo = useMemo(() => new THREE.BoxGeometry(0.55, 3.4, 0.7), []);
  const diagonalGeo = useMemo(() => new THREE.BoxGeometry(0.55, 3.6, 0.7), []);
  const capsuleGeo = useMemo(() => new THREE.CapsuleGeometry(0.32, 0.9, 16, 32), []);

  // Soft floating particle cloud coordinates
  const particles = isMobile ? STATIC_HERO_PARTICLES_25 : STATIC_HERO_PARTICLES_45;

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // 1. Subtle rhythmic float of main 3D group
      if (groupRef.current) {
        groupRef.current.position.y = Math.sin(elapsed * 0.6) * 0.1;
        groupRef.current.rotation.y = Math.sin(elapsed * 0.3) * 0.08;
      }

      // 2. Individual floating spheres & capsule bobs
      if (sphere1Ref.current) {
        sphere1Ref.current.position.y = -0.3 + Math.sin(elapsed * 0.8 + 1.2) * 0.14;
        sphere1Ref.current.rotation.x = elapsed * 0.1;
      }
      if (sphere2Ref.current) {
        sphere2Ref.current.position.y = 1.6 + Math.cos(elapsed * 0.7 + 0.5) * 0.12;
      }
      if (sphere3Ref.current) {
        sphere3Ref.current.position.y = -1.4 + Math.sin(elapsed * 0.9 + 2.0) * 0.1;
      }
      if (capsuleRef.current) {
        capsuleRef.current.position.y = 0.5 + Math.cos(elapsed * 0.7) * 0.15;
        capsuleRef.current.rotation.z = -0.5 + Math.sin(elapsed * 0.5) * 0.1;
      }

      // 3. Orbital rings rotation
      if (ringRef.current) {
        ringRef.current.rotation.z = elapsed * 0.05;
        ringRef.current.rotation.x = Math.PI / 4 + Math.sin(elapsed * 0.04) * 0.1;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z = -elapsed * 0.04;
      }

      // 4. Mouse-tracking camera parallax on desktop
      if (!isMobile) {
        const targetX = state.pointer.x * 0.7;
        const targetY = state.pointer.y * 0.5 + 0.2;
        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
        state.camera.lookAt(0, 0, 0);
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      {/* Central Glass 'N' Geometric Monogram Sculpture */}
      <group position={[0, 0, 0]}>
        {/* Left vertical glass pillar */}
        <mesh
          geometry={leftPillarGeo}
          material={glassMaterial}
          position={[-1.0, 0, 0]}
          castShadow
        />
        {/* Right vertical glass pillar */}
        <mesh
          geometry={rightPillarGeo}
          material={glassMaterial}
          position={[1.0, 0, 0]}
          castShadow
        />
        {/* Diagonal glass connector */}
        <mesh
          geometry={diagonalGeo}
          material={glassMaterial}
          position={[0, 0, 0.1]}
          rotation={[0, 0, -0.58]}
          castShadow
        />
        {/* Subtle internal iridescent prism core */}
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[0.55, 0]} />
          <meshPhysicalMaterial
            color="#6B7BFF"
            emissive="#4D8DFF"
            emissiveIntensity={0.35}
            roughness={0.2}
            transmission={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>

      {/* Floating Glass Pearl Spheres matching reference */}
      <mesh
        ref={sphere1Ref}
        position={[-2.2, -0.3, 0.7]}
        geometry={useMemo(() => new THREE.SphereGeometry(0.62, 32, 32), [])}
        material={iridescentSphereMaterial}
      />
      <mesh
        ref={sphere2Ref}
        position={[2.1, 1.6, -0.3]}
        geometry={useMemo(() => new THREE.SphereGeometry(0.42, 32, 32), [])}
        material={iridescentSphereMaterial}
      />
      <mesh
        ref={sphere3Ref}
        position={[-1.7, 1.8, -0.8]}
        geometry={useMemo(() => new THREE.SphereGeometry(0.3, 32, 32), [])}
        material={iridescentSphereMaterial}
      />

      {/* Floating Glass Capsule matching reference */}
      <mesh
        ref={capsuleRef}
        position={[2.4, 0.5, 0.4]}
        rotation={[0.3, 0.2, -0.5]}
        geometry={capsuleGeo}
        material={glassMaterial}
      />

      {/* Orbital accent rings */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[3.2, 0.004, 8, 80]} />
        <meshBasicMaterial color="#6B7BFF" opacity={0.35} transparent />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 6, -Math.PI / 4, 0]}>
        <torusGeometry args={[2.5, 0.003, 6, 64]} />
        <meshBasicMaterial color="#8B5CF6" opacity={0.25} transparent />
      </mesh>

      {/* Ambient floating data points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#6B7BFF"
          size={isMobile ? 0.05 : 0.07}
          sizeAttenuation={true}
          transparent
          opacity={0.65}
        />
      </points>

      {/* Soft ground reflection plane illusion */}
      <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 32]} />
        <meshBasicMaterial
          color="#DDD5FF"
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}

export default function HeroCanvas() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <div
      className="w-full h-[280px] sm:h-[360px] md:h-[460px] lg:h-[520px] relative select-none cursor-default pointer-events-none lg:pointer-events-auto"
      style={{ touchAction: "pan-y" }}
    >
      <WebGLFallbackBoundary label="NEYKO Geometric Emblem">
        <Canvas
          camera={{ position: [0, 0.1, isMobile ? 5.8 : 6.0], fov: isMobile ? 52 : 46 }}
          gl={{ antialias: true, alpha: true }}
        >
          {/* Soft balanced studio lighting for glass refractions */}
          <ambientLight intensity={1.1} color="#FFFFFF" />

          {/* Key cyan-blue light */}
          <directionalLight position={[4, 5, 4]} intensity={2.0} color="#4D8DFF" />

          {/* Fill soft violet light */}
          <pointLight position={[-4, 3, 3]} intensity={2.2} color="#B7A8FF" />

          {/* Subtle magenta rim light from behind */}
          <pointLight position={[2, -3, -2]} intensity={1.2} color="#8B5CF6" />

          {/* Top white specular highlight */}
          <directionalLight position={[0, 6, 2]} intensity={1.5} color="#FFFFFF" />

          <GlassMonogram reducedMotion={reducedMotion} isMobile={isMobile} />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}
