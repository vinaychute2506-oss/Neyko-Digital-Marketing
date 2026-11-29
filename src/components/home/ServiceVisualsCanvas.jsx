"use client";
import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "@/lib/mediaHooks";
import WebGLFallbackBoundary from "@/components/ui/WebGLFallbackBoundary";

// 1. Brand & Social (Orbiting Sphere & Ring)
function BrandSocialVisual({ reducedMotion }) {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      if (meshRef.current) {
        meshRef.current.rotation.y = elapsed * 0.25;
      }
      if (ringRef.current) {
        ringRef.current.rotation.x = elapsed * 0.4;
        ringRef.current.rotation.y = elapsed * 0.15;
      }
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.55, 12, 12]} />
        <meshBasicMaterial color="#6B7BFF" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.85, 0.008, 4, 32]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

// 2. Content Production (Rotating Creative Frame)
function ContentProductionVisual({ reducedMotion }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      if (meshRef.current) {
        meshRef.current.rotation.y = elapsed * 0.3;
        meshRef.current.rotation.x = Math.sin(elapsed * 0.5) * 0.2;
      }
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.9, 0.6, 0.9]} />
      <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.5} />
    </mesh>
  );
}

// 3. Growth & Performance (3D Rising Bar Structure)
function GrowthPerformanceVisual({ reducedMotion }) {
  const bar1 = useRef();
  const bar2 = useRef();
  const bar3 = useRef();

  useFrame((state) => {
    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      if (bar1.current) bar1.current.scale.y = 1 + Math.sin(elapsed * 1.5) * 0.25;
      if (bar2.current) bar2.current.scale.y = 1 + Math.sin(elapsed * 1.5 + 1) * 0.3;
      if (bar3.current) bar3.current.scale.y = 1 + Math.sin(elapsed * 1.5 + 2) * 0.35;
    }
  });

  return (
    <group position={[-0.45, -0.3, 0]}>
      <mesh ref={bar1} position={[0, 0.2, 0]}>
        <boxGeometry args={[0.18, 0.4, 0.18]} />
        <meshBasicMaterial color="#4D8DFF" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={bar2} position={[0.45, 0.35, 0]}>
        <boxGeometry args={[0.18, 0.7, 0.18]} />
        <meshBasicMaterial color="#6B7BFF" wireframe transparent opacity={0.6} />
      </mesh>
      <mesh ref={bar3} position={[0.9, 0.5, 0]}>
        <boxGeometry args={[0.18, 1.0, 0.18]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

// 4. Digital & Data (Connected Polyhedron Node System)
function DigitalDataVisual({ reducedMotion }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      if (meshRef.current) {
        meshRef.current.rotation.y = elapsed * 0.2;
        meshRef.current.rotation.z = elapsed * 0.15;
      }
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.65, 0]} />
      <meshBasicMaterial color="#4D5EF6" wireframe transparent opacity={0.55} />
    </mesh>
  );
}

function SceneRouter({ serviceId, reducedMotion }) {
  switch (serviceId) {
    case "growth-performance":
      return <GrowthPerformanceVisual reducedMotion={reducedMotion} />;
    case "brand-social":
      return <BrandSocialVisual reducedMotion={reducedMotion} />;
    case "content-production":
      return <ContentProductionVisual reducedMotion={reducedMotion} />;
    case "digital-data":
      return <DigitalDataVisual reducedMotion={reducedMotion} />;
    default:
      return (
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[0.5, 0.05, 8, 32]} />
          <meshBasicMaterial color="#6B7BFF" wireframe transparent opacity={0.45} />
        </mesh>
      );
  }
}

export default function ServiceVisualsCanvas({ serviceId }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);

    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasMounted(true);
        }
      },
      { rootMargin: "200px" }
    );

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
      className="w-full h-[100px] relative overflow-hidden select-none pointer-events-none"
      style={{ touchAction: "pan-y" }}
    >
      {hasMounted ? (
        <WebGLFallbackBoundary label="Capability Visual Accent" compact>
          <Canvas
            frameloop={isInViewport && isTabVisible ? "always" : "never"}
            camera={{ position: [0, 0, 2], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.5} />
            <SceneRouter serviceId={serviceId} reducedMotion={reducedMotion} />
          </Canvas>
        </WebGLFallbackBoundary>
      ) : (
        <div className="w-full h-full flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-[#8B5CF6]/5 blur-lg" />
        </div>
      )}
    </div>
  );
}
