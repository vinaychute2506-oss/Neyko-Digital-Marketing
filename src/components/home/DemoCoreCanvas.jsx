"use client";
import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion, useIsMobile } from "@/lib/mediaHooks";
import WebGLFallbackBoundary from "@/components/ui/WebGLFallbackBoundary";

// Precalculated deterministic particle descriptors (outside render body)
function createSeededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const demoRand = createSeededRandom(42);
const STATIC_DEMO_PARTICLES_60 = Array.from({ length: 60 }, () => {
  const theta = demoRand() * Math.PI * 2;
  const phi = Math.acos(demoRand() * 2 - 1);
  const defaultRadius = 1.2 + demoRand() * 1.0;
  return {
    theta,
    phi,
    defaultRadius,
    radius: defaultRadius,
    speed: 0.02 + demoRand() * 0.03,
    offset: demoRand() * 100
  };
});
const STATIC_DEMO_PARTICLES_30 = STATIC_DEMO_PARTICLES_60.slice(0, 30);

function CoreProcessor({ loading, hasResult, isMobile, reducedMotion }) {
  const coreRef = useRef();
  const pointsRef = useRef();

  const particleCount = isMobile ? 30 : 60;
  const particles = isMobile ? STATIC_DEMO_PARTICLES_30 : STATIC_DEMO_PARTICLES_60;
  const pointPositions = useMemo(() => new Float32Array(particleCount * 3), [particleCount]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const positions = pointsRef.current?.geometry.attributes.position.array;

    // 1. Core rotation based on active states
    if (coreRef.current && !reducedMotion) {
      const rotSpeed = loading ? 0.12 : hasResult ? 0.03 : 0.01;
      coreRef.current.rotation.y += rotSpeed;
      coreRef.current.rotation.x += rotSpeed * 0.5;
    }

    // 2. Animate particle coordinates
    if (positions && !reducedMotion) {
      particles.forEach((p, idx) => {
        let targetRadius = p.defaultRadius;

        if (loading) {
          // Particles converge into the core on load
          targetRadius = 0.5 + Math.sin(elapsed * 4 + p.offset) * 0.2;
        } else if (hasResult) {
          // Relaxed orbit upon result generation
          targetRadius = p.defaultRadius + Math.sin(elapsed * 1.5 + p.offset) * 0.2;
        }

        const currentTheta = p.theta + elapsed * p.speed;
        const x = targetRadius * Math.sin(p.phi) * Math.cos(currentTheta);
        const y = targetRadius * Math.sin(p.phi) * Math.sin(currentTheta);
        const z = targetRadius * Math.cos(p.phi);

        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
      });

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Central Interactive Processor Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshPhysicalMaterial
          color={loading ? "#8B5CF6" : hasResult ? "#6B7BFF" : "#10111A"}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
          transparent={true}
          opacity={0.85}
        />
      </mesh>

      {/* Internal Core Accent Glow */}
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial
          color={loading ? "#4D8DFF" : hasResult ? "#8B5CF6" : "#4D5EF6"}
          wireframe={false}
          transparent={true}
          opacity={0.4}
        />
      </mesh>

      {/* Dynamic Data Particle Swarm */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pointPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color={loading ? "#4D8DFF" : hasResult ? "#8B5CF6" : "#6B7BFF"}
          transparent={true}
          opacity={0.75}
        />
      </points>

      {/* Lighting Suite */}
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 2]} intensity={loading ? 2.5 : 1.2} color="#8B5CF6" />
      <pointLight position={[-2, -2, -1]} intensity={0.8} color="#4D8DFF" />
    </group>
  );
}

export default function DemoCoreCanvas({ loading, hasResult }) {
  const containerRef = useRef(null);
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    // Track tab visibility
    const handleVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);

    // Preload mount observer with 200px margin
    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasMounted(true);
        }
      },
      { rootMargin: "200px" }
    );

    // Viewport visibility observer to control frameloop
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        setIsInViewport(!!entries[0]?.isIntersecting);
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      mountObserver.observe(containerRef.current);
      visibilityObserver.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      mountObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[180px] md:h-[220px] relative overflow-hidden select-none pointer-events-none"
      style={{ touchAction: "pan-y" }}
    >
      {hasMounted ? (
        <WebGLFallbackBoundary label="Planning Framework Visualizer" compact>
          <Canvas
            frameloop={isInViewport && isTabVisible ? "always" : "never"}
            camera={{ position: [0, 0, 3], fov: 50 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            className="w-full h-full"
          >
            <CoreProcessor
              loading={loading}
              hasResult={hasResult}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </WebGLFallbackBoundary>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border border-[#8B5CF6]/30 border-t-[#8B5CF6] animate-spin opacity-50" />
        </div>
      )}
    </div>
  );
}
