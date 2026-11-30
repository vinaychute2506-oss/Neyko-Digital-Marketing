"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion, useIsMobile, useInViewport } from "@/lib/mediaHooks";
import WebGLFallbackBoundary from "@/components/ui/WebGLFallbackBoundary";
import NeykoLogo from "@/components/ui/NeykoLogo";

function createSeededRandom(seed) {
  let s = seed;
  return function () {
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
    const r = 2.2 + heroRand() * 1.5;
    pos.push(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  }
  return new Float32Array(pos);
})();
const STATIC_HERO_PARTICLES_25 = STATIC_HERO_PARTICLES_45.slice(0, 25 * 3);

// Map SVG 0..100 coordinates into centered 3D space (~3.4 units wide/tall)
function makeShapeFromSvgPoints(points) {
  const shape = new THREE.Shape();
  points.forEach(([sx, sy], idx) => {
    const x = (sx - 50) * 0.039;
    const y = (50 - sy) * 0.039;
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();
  return shape;
}

// Apply smooth Cyan -> Electric Blue -> Violet vertex gradient across X
function applyBrandVertexGradient(geometry) {
  const posAttr = geometry.attributes.position;
  const count = posAttr.count;
  const colors = new Float32Array(count * 3);

  const cyan = new THREE.Color("#00D2FF");
  const blue = new THREE.Color("#2E7BFF");
  const violet = new THREE.Color("#7C3AED");
  const tmp = new THREE.Color();

  const minX = -1.72;
  const spanX = 3.44;

  for (let i = 0; i < count; i++) {
    const x = posAttr.getX(i);
    const t = THREE.MathUtils.clamp((x - minX) / spanX, 0, 1);
    if (t < 0.5) {
      tmp.copy(cyan).lerp(blue, t * 2);
    } else {
      tmp.copy(blue).lerp(violet, (t - 0.5) * 2);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function Neyko3DLogo({ reducedMotion, isMobile }) {
  const groupRef = useRef();
  const logoGroupRef = useRef();
  const haloRef = useRef();
  const particlesRef = useRef();

  const brandMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.14,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.55,
      iridescenceIOR: 1.32,
      reflectivity: 0.92,
      specularIntensity: 1.0,
      specularColor: new THREE.Color("#FFFFFF"),
    });
  }, []);

  const { nBodyGeo, leftEyeGeo, rightEyeGeo } = useMemo(() => {
    const bodyShape = makeShapeFromSvgPoints([
      [8, 92],
      [8, 8],
      [27, 24],
      [15, 24],
      [15, 35],
      [85, 76],
      [85, 24],
      [73, 24],
      [92, 8],
      [92, 92],
      [15, 51],
      [15, 86],
    ]);

    const lEyeShape = makeShapeFromSvgPoints([
      [29, 35],
      [42, 36],
      [45, 41],
      [33, 41],
    ]);

    const rEyeShape = makeShapeFromSvgPoints([
      [71, 35],
      [58, 36],
      [55, 41],
      [67, 41],
    ]);

    const body = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.045,
      bevelSegments: 5,
      curveSegments: 8,
    });
    body.translate(0, 0, -0.21);
    body.computeVertexNormals();
    applyBrandVertexGradient(body);

    const eyeOpts = {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 6,
    };

    const lEye = new THREE.ExtrudeGeometry(lEyeShape, eyeOpts);
    lEye.translate(0, 0, -0.17);
    lEye.computeVertexNormals();
    applyBrandVertexGradient(lEye);

    const rEye = new THREE.ExtrudeGeometry(rEyeShape, eyeOpts);
    rEye.translate(0, 0, -0.17);
    rEye.computeVertexNormals();
    applyBrandVertexGradient(rEye);

    return { nBodyGeo: body, leftEyeGeo: lEye, rightEyeGeo: rEye };
  }, []);

  const particles = isMobile ? STATIC_HERO_PARTICLES_25 : STATIC_HERO_PARTICLES_45;

  useFrame((state) => {
    if (reducedMotion) return;
    const elapsed = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.y = 0.05 + Math.sin(elapsed * 0.65) * 0.08;
    }

    if (logoGroupRef.current) {
      const targetRotY = isMobile
        ? Math.sin(elapsed * 0.45) * 0.14
        : state.pointer.x * 0.24 + Math.sin(elapsed * 0.4) * 0.1;
      const targetRotX = isMobile ? 0 : -state.pointer.y * 0.14;

      logoGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.y,
        targetRotY,
        0.05
      );
      logoGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.x,
        targetRotX,
        0.05
      );
      logoGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.z,
        Math.sin(elapsed * 0.35) * 0.025,
        0.04
      );
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = elapsed * 0.08;
      const haloScale = 1 + Math.sin(elapsed * 0.9) * 0.015;
      haloRef.current.scale.set(haloScale, haloScale, 1);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsed * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {/* Signature 3D Extruded NEYKO N Mark */}
      <group ref={logoGroupRef}>
        <mesh geometry={nBodyGeo} material={brandMaterial} castShadow receiveShadow />
        <mesh geometry={leftEyeGeo} material={brandMaterial} castShadow />
        <mesh geometry={rightEyeGeo} material={brandMaterial} castShadow />
      </group>

      {/* Restrained orbital halo ring */}
      <mesh ref={haloRef} position={[0, 0, -0.35]} rotation={[0.25, -0.18, 0]}>
        <torusGeometry args={[2.55, 0.006, 8, 96]} />
        <meshBasicMaterial color="#6B7BFF" opacity={0.28} transparent />
      </mesh>

      {/* Subtle ambient particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#6B7BFF"
          size={isMobile ? 0.045 : 0.06}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>

      {/* Soft lavender reflection disc */}
      <mesh position={[0, -2.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.2, 32]} />
        <meshBasicMaterial color="#DDD5FF" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function HeroLogoFallback() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-3xl border border-white/90 bg-gradient-to-br from-[#F6F5FF] via-white/85 to-[#EDE9FE] shadow-[0_12px_40px_rgba(105,91,180,0.08)] p-8 select-none"
      aria-label="NEYKO Official Brand Mark"
    >
      <NeykoLogo className="w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_14px_28px_rgba(46,123,255,0.22)]" />
      <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-semibold mt-4">
        NEYKO. // BRAND SYSTEM
      </span>
    </div>
  );
}

export default function HeroCanvas() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const containerRef = useRef(null);
  const inView = useInViewport(containerRef);

  return (
    <div
      ref={containerRef}
      className="w-full h-[240px] sm:h-[310px] md:h-[370px] lg:h-[420px] relative select-none cursor-default pointer-events-none lg:pointer-events-auto"
      style={{ touchAction: "pan-y" }}
    >
      <WebGLFallbackBoundary
        label="NEYKO Official 3D Brand Mark"
        fallback={<HeroLogoFallback />}
      >
        <Canvas
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.05, isMobile ? 5.6 : 5.4], fov: isMobile ? 50 : 44 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.35} color="#FFFFFF" />
          <directionalLight position={[4, 5, 5]} intensity={2.1} color="#FFFFFF" />
          <pointLight position={[-4, 2, 4]} intensity={1.8} color="#00D2FF" />
          <pointLight position={[4, -2, 3]} intensity={1.8} color="#8B5CF6" />
          <directionalLight position={[0, -4, -3]} intensity={0.9} color="#B7A8FF" />

          <Neyko3DLogo reducedMotion={reducedMotion} isMobile={isMobile} />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}
