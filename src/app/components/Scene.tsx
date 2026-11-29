"use client";

import { Environment, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Bulb from "./Bulb";
import { useRef, useContext, useEffect, useState } from "react";
import LightContext from "../contexts/LightContext";
import { LightContextType } from "../contexts/LightContext";
import { createNoise3D } from "simplex-noise";

const noise3D = createNoise3D();

// software WebGL (no usable GPU) can't animate a full-screen scene smoothly
const SOFTWARE_RENDERER =
  /swiftshader|basic render|llvmpipe|softpipe|software/i;

function isSoftwareRenderer(gl: THREE.WebGLRenderer) {
  const ctx = gl.getContext();
  const info = ctx.getExtension("WEBGL_debug_renderer_info");
  const renderer = ctx.getParameter(
    info ? info.UNMASKED_RENDERER_WEBGL : ctx.RENDERER,
  );
  return typeof renderer === "string" && SOFTWARE_RENDERER.test(renderer);
}

function WavyPlane({ animate }: { animate: boolean }) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const { value } = useContext<LightContextType>(LightContext);
  // plane geometry
  const geometryRef = useRef<THREE.PlaneGeometry | null>(null);
  // own elapsed time: R3F resets its clock whenever the frameloop is paused
  const elapsed = useRef(0);
  // when not animating, shape the wave once and then leave it still
  const shaped = useRef(false);

  useFrame((_, delta) => {
    if (!animate && shaped.current) return;
    if (geometryRef.current && meshRef.current) {
      shaped.current = true;
      if (animate) elapsed.current += delta;
      const time = elapsed.current;
      const geometry = geometryRef.current;

      const position = geometry.attributes.position;
      const array = position.array as Float32Array;

      for (let i = 0; i < array.length; i += 3) {
        const x = array[i];
        const y = array[i + 1];

        // base wave motion
        const wave =
          Math.sin(x * 0.5 + time * 0.2) * Math.cos(y * 0.5 + time * 0.2) * 2;

        // smooth noise variation
        const noise = noise3D(x * 0.3, y * 0.3, time * 0.5) * 1.5;

        array[i + 2] = wave + noise;
      }

      position.needsUpdate = true;
      // scale by frame time so the spin speed doesn't depend on refresh rate
      if (animate) meshRef.current.rotation.z += 0.006 * delta;
    }
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2.2, 0, 0]}
      position={[0, -10, 0]}
    >
      <planeGeometry ref={geometryRef} args={[1000, 1000, 60, 60]} />
      <meshStandardMaterial
        wireframe
        color="#000000"
        opacity={value ? 0.5 : 0.3}
        transparent
      />
    </mesh>
  );
}

export default function Scene({ onLoaded }: { onLoaded: () => void }) {
  const { value } = useContext<LightContextType>(LightContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // the canvas is 150vh tall, so at a 2x pixel ratio it fills ~6x the pixels of a 1x screen;
  // cap it at 1.5 and drop to 1 if the frame rate falls
  const [dpr, setDpr] = useState(1.5);
  // without a GPU, render only when something changes (bulb drag/toggle) instead of every frame
  const [software, setSoftware] = useState(false);

  // stop rendering once the scene is scrolled out of view
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-[150vh] relative z-0">
      <Canvas
        frameloop={!visible ? "never" : software ? "demand" : "always"}
        dpr={[1, dpr]}
        camera={{ position: [0, 0, 100], fov: 50 }}
        onCreated={({ gl }) => setSoftware(isSoftwareRenderer(gl))}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} />
        <Bulb onLoaded={onLoaded} />
        <WavyPlane animate={!software} />
        <Environment
          files="/studio_small_03_1k.hdr"
          background={false}
          environmentIntensity={value ? 2 : 0.5}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#E0E0E0] dark:to-black transition-colors duration-500 ease-in-out" />
    </div>
  );
}
