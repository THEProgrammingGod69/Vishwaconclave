"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const textureLoader = new THREE.TextureLoader();

function createStarTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Failed to get canvas context");

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );

  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.2, "rgba(255,255,255,0.8)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

/* ---------------- SHADERS ---------------- */

const vertexShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uMouse;

  attribute vec3 aPositionTarget;
  attribute float aSize;

  varying vec3 vColor;

  void main() {
    vec3 positionStart = position;

    // Gentle ambient drift
    positionStart.x += sin(uTime * 0.3 + positionStart.y) * 0.4;
    positionStart.y += cos(uTime * 0.3 + positionStart.x) * 0.4;

    vec3 mixedPosition = mix(positionStart, aPositionTarget, uProgress);

    // Mouse repulsion
    float dist = distance(mixedPosition.xy, uMouse.xy);
    float influence = 1.0 - smoothstep(0.0, 8.0, dist);

    vec3 direction = normalize(
      mixedPosition - vec3(uMouse.x, uMouse.y, -2.0)
    );

    mixedPosition += direction * influence * 5.0 * (1.0 - uProgress);

    vec4 modelPosition = modelMatrix * vec4(mixedPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;

    gl_Position = projectionMatrix * viewPosition;

    gl_PointSize = aSize * (70.0 / -viewPosition.z);

    // Star → Silver Saturn color morph
    vColor = mix(
      vec3(0.7, 0.8, 1.0),
      vec3(0.75, 0.75, 0.78),
      uProgress
    );
  }
`;

const fragmentShader = `
  varying vec3 vColor;

  void main() {
    float strength = distance(gl_PointCoord, vec2(0.5));
    if (strength > 0.5) discard;

    gl_FragColor = vec4(vColor, 1.0);
  }
`;

/* ---------------- PLANETS ---------------- */

const planets = [
  { texture: "mercury.jpg", size: 2.0 },
  { texture: "venus.jpg", size: 1.8 },
  { texture: "earth.jpg", size: 2.0 },
  { texture: "mars.jpg", size: 1.5 },
  { texture: "jupiter.jpg", size: 2.5 },
  { texture: "saturn.jpg", size: 2.2 },
  { texture: "uranus.jpg", size: 1.8 },
  { texture: "neptune.jpg", size: 2.0 },
  { texture: "ceres.jpg", size: 1.5 },
  { texture: "eris.jpg", size: 2.0 },
  { texture: "haumea.jpg", size: 2.2 },
  { texture: "makemake.jpg", size: 2.5 },
];

/* ---------------- PLANETS LINE ---------------- */

const PlanetsLine = React.forwardRef<THREE.Group>((props, ref) => {
  const deepStarsRef = useRef<THREE.Points>(null!);
  const starTexture = useMemo(() => createStarTexture(), []);

  const starCount = 20000;

  // Generate cylindrical infinite star field
  const deepStars = useMemo(() => {
    const pos = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const radius = Math.random() * 70;
      const angle = Math.random() * Math.PI * 2;

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -Math.random() * 1200; // deeper range
    }

    return pos;
  }, []);

  // 🔥 Infinite star recycling
  useFrame(({ camera }) => {
    if (!deepStarsRef.current) return;

    const positions =
      deepStarsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      // When star passes camera, push it far back
      if (positions[i + 2] > camera.position.z + 20) {
        positions[i + 2] -= 1200;
      }
    }

    deepStarsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={ref} position={[0, -50, 0]}>
      
      {/* ⭐ Infinite Deep Space Stars */}
      <points ref={deepStarsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[deepStars, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          map={starTexture}
          size={0.18}
          transparent
          opacity={1}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 🪐 Realistic Planets */}
      {planets.map((planet, index) => {
        const texture = textureLoader.load(`/textures/${planet.texture}`);
        const spacing = 28;

        return (
          <mesh
            key={index}
            position={[
              index % 2 === 0 ? 6 : -6,
              (Math.random() - 0.5) * 1.2,
              -30 - index * spacing
            ]}
            scale={planet.size * 1.35}
          >
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial
              map={texture}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}
    </group>
  );
});

/* ---------------- MAIN SCENE ---------------- */

const Scene = () => {
  const pointsRef = useRef<THREE.Points>(null!);
  const planetsRef = useRef<THREE.Group>(null!);

  const { viewport, camera } = useThree();

  const count = 1500;

  const { positions, targetPositions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const targetPositions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Home stars
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 40;
      positions[i3 + 2] = (Math.random() - 0.5) * 40;

      // Saturn shape
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 3.5;
      const isRing = Math.random() > 0.2;

      targetPositions[i3] = isRing
        ? Math.cos(angle) * radius
        : (Math.random() - 0.5) * 4;

      targetPositions[i3 + 1] = (Math.random() - 0.5) *
        (isRing ? 0.25 : 4);

      targetPositions[i3 + 2] = isRing
        ? Math.sin(angle) * radius
        : (Math.random() - 0.5) * 4;

      // Smaller particles
      sizes[i] = Math.random() * 0.8 + 0.3;
    }

    return { positions, targetPositions, sizes };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
    }),
    []
  );

  /* ---------------- Mouse Tracking ---------------- */

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;

      uniforms.uMouse.value.x = x * (viewport.width / 2);
      uniforms.uMouse.value.y = y * (viewport.height / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [viewport, uniforms]);

  /* ---------------- Scroll Animations ---------------- */

  useEffect(() => {
    ScrollTrigger.defaults({
      scroller: ".about-scroll-container",
    });

    gsap.to(uniforms.uProgress, {
      value: 1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(pointsRef.current.position, {
      y: -20,
      scrollTrigger: {
        trigger: "#domains",
        start: "top bottom",
        end: "top center",
        scrub: true,
      },
    });

    gsap.to(planetsRef.current.position, {
      y: 0,
      scrollTrigger: {
        trigger: "#domains",
        start: "top bottom",
        end: "top center",
        scrub: true,
      },
    });

    gsap.to(camera.position, {
      z: -320,
      ease: "none",
      scrollTrigger: {
        trigger: "#domains",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    ScrollTrigger.refresh();

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [uniforms, camera]);

  /* ---------------- Frame Loop ---------------- */

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();

    if (pointsRef.current && uniforms.uProgress.value > 0.5) {
      pointsRef.current.rotation.y += 0.001;
      pointsRef.current.rotation.z += 0.0005;
    }

    if (planetsRef.current) {
      planetsRef.current.children.forEach((planet, i) => {
        planet.rotation.y += 0.001 + i * 0.0002;
      });
    }
  });

  return (
    <>
      {/* Stars / Saturn */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-aPositionTarget"
            args={[targetPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-aSize"
            args={[sizes, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
        />
      </points>

      {/* Planets */}
      <PlanetsLine ref={planetsRef} />
    </>
  );
};

export default Scene;
