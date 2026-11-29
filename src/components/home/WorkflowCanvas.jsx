"use client";
import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion, useIsMobile } from "@/lib/mediaHooks";
import WebGLFallbackBoundary from "@/components/ui/WebGLFallbackBoundary";

function createSeededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const wfRand = createSeededRandom(777);
const STATIC_WF_PARTICLES_24 = Array.from({ length: 24 }, () => ({
  t: wfRand(),
  speed: 0.008 + wfRand() * 0.012,
  fromIdx: Math.floor(wfRand() * 8)
}));
const STATIC_WF_PARTICLES_12 = STATIC_WF_PARTICLES_24.slice(0, 12);

const stages = [
  { label: "STRATEGY", index: 0 },
  { label: "CREATIVE", index: 1 },
  { label: "CONTENT", index: 2 },
  { label: "MEDIA", index: 3 },
  { label: "TECH & WEB", index: 4 },
  { label: "AUTOMATION", index: 5 },
  { label: "TRACKING", index: 6 },
  { label: "IMPROVE", index: 7 }
];

function WorkflowScene({ scrollProgress, isMobile, reducedMotion }) {
  const coreRef = useRef();
  const nodesGroupRef = useRef();
  const particleGroupRef = useRef();

  // Active step calculated from scroll progress (0.0 to 1.0 mapping to steps 0-7)
  const activeStep = useMemo(() => {
    return Math.max(0, Math.min(7, Math.floor(scrollProgress * 8.5)));
  }, [scrollProgress]);

  // Generate node positions in circle
  const nodePositions = useMemo(() => {
    return stages.map((_, idx) => {
      const angle = (idx / 8) * Math.PI * 2;
      const radius = isMobile ? 2.4 : 3.0;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      );
    });
  }, [isMobile]);

  // Particle tracking variables for lines
  const particles = isMobile ? STATIC_WF_PARTICLES_12 : STATIC_WF_PARTICLES_24;

  const particlePos = useMemo(() => new Float32Array(particles.length * 3), [particles]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    // 1. Slow core rotation
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = elapsed * 0.15;
      coreRef.current.rotation.x = elapsed * 0.08;
    }

    // 2. Slow nodes group drift
    if (nodesGroupRef.current && !reducedMotion && !isMobile) {
      nodesGroupRef.current.rotation.z = Math.sin(elapsed * 0.1) * 0.05;
    }

    // 3. Update particle positions along splines connecting consecutive nodes
    if (particleGroupRef.current && !reducedMotion) {
      const positions = particleGroupRef.current.geometry.attributes.position.array;
      particles.forEach((p, idx) => {
        p.t += p.speed;
        if (p.t > 1) {
          p.t = 0;
          p.fromIdx = (p.fromIdx + 1) % 8;
        }

        const nextIdx = (p.fromIdx + 1) % 8;
        const start = nodePositions[p.fromIdx];
        const end = nodePositions[nextIdx];

        // Linear interpolation along circular arc
        const currentPos = new THREE.Vector3().lerpVectors(start, end, p.t);
        
        positions[idx * 3] = currentPos.x;
        positions[idx * 3 + 1] = currentPos.y;
        positions[idx * 3 + 2] = currentPos.z + 0.05;
      });
      particleGroupRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // 4. Subtle scroll-driven camera rotation
    if (!isMobile && !reducedMotion) {
      const targetAngle = scrollProgress * Math.PI * 0.3 - (Math.PI * 0.15);
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(targetAngle) * 0.8, 0.05);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, scrollProgress * 0.4 - 0.2, 0.05);
      state.camera.lookAt(0, 0, 0);
    }
  });

  return (
    <group>
      {/* Central Core (AI Processor representation) */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Nodes group */}
      <group ref={nodesGroupRef}>
        {stages.map((stage, idx) => {
          const pos = nodePositions[idx];
          const isActive = idx === activeStep;

          return (
            <group key={stage.label} position={pos}>
              {/* Outer Glow Ring on Active Node */}
              {isActive && (
                <mesh>
                  <ringGeometry args={[0.22, 0.26, 32]} />
                  <meshBasicMaterial color="#6B7BFF" transparent opacity={0.7} side={THREE.DoubleSide} />
                </mesh>
              )}

              {/* Central node orb */}
              <mesh>
                <sphereGeometry args={[isActive ? 0.15 : 0.1, 16, 16]} />
                <meshBasicMaterial
                  color={isActive ? "#4D8DFF" : "#ffffff"}
                  transparent
                  opacity={isActive ? 1.0 : 0.35}
                />
              </mesh>

              {/* Node Label Text */}
              <Text
                font="/fonts/geist-regular.ttf"
                position={[0, -0.35, 0.1]}
                fontSize={0.11}
                color={isActive ? "#10111A" : "#5F6475"}
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
                textAlign="center"
              >
                {stage.label}
              </Text>
            </group>
          );
        })}
      </group>

      {/* Data Flow Line Ring paths */}
      <mesh>
        <torusGeometry args={[isMobile ? 2.4 : 3.0, 0.003, 4, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.06} transparent />
      </mesh>

      {/* Connection Flow Particles */}
      <points ref={particleGroupRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#6B7BFF"
          size={isMobile ? 0.04 : 0.06}
          sizeAttenuation={true}
          transparent
          opacity={0.75}
        />
      </points>
    </group>
  );
}

export default function WorkflowCanvas() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    // Track tab visibility to pause render loop
    const handleVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);

    // 1. Preload / Mount observer with 200px rootMargin
    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasMounted(true);
        }
      },
      { rootMargin: "200px" }
    );

    // 2. Exact viewport visibility observer to control frameloop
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

    // Track vertical viewport scroll progress of the component section wrapper
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionHeight = rect.height;

      // Scroll progress mapping from entrance to exit
      const rawProgress = (viewportHeight - rect.top) / (viewportHeight + sectionHeight);
      setScrollProgress(Math.max(0, Math.min(1, rawProgress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      mountObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[320px] md:h-[420px] relative overflow-hidden select-none pointer-events-none"
      style={{ touchAction: "pan-y" }}
    >
      {hasMounted ? (
        <WebGLFallbackBoundary label="Connected System Orbit">
          <Canvas
            frameloop={isInViewport && isTabVisible ? "always" : "never"}
            camera={{ position: [0, 0, 5], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.5} />
            <WorkflowScene
              scrollProgress={scrollProgress}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </WebGLFallbackBoundary>
      ) : (
        <div className="w-full h-full flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 rounded-full bg-[#8B5CF6]/5 blur-2xl" />
        </div>
      )}
    </div>
  );
}
