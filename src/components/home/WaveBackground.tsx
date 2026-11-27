"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const WaveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check WebGL availability before creating context
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      console.warn("WaveBackground: WebGL not available, skipping render.");
      return;
    }
    // Immediately release the test context
    const loseExt = gl.getExtension("WEBGL_lose_context");
    if (loseExt) loseExt.loseContext();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      console.warn("WaveBackground: Failed to create WebGL renderer.", e);
      return;
    }

    const updateSize = () => {
      const width = canvas.parentElement?.clientWidth || window.innerWidth;
      const height = canvas.parentElement?.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    updateSize();

    // 1. Background Star Dust (Cosmic Atmosphere - Delicate fine dots)
    const starCount = 350;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 24;
      starPos[i + 1] = (Math.random() - 0.5) * 14 + 1;
      starPos[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.032,
      color: 0xdfcbfb,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 2. High-Density Fine Particle Ribbon Wave (Delicate small dots)
    const cols = 160;
    const rows = 90;
    const sepX = 0.22;
    const sepY = 0.18;
    const totalGrid = cols * rows;

    const positions = new Float32Array(totalGrid * 3);
    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        positions[idx * 3] = (ix - cols / 2) * sepX;
        positions[idx * 3 + 1] = (iy - rows / 2) * sepY;
        positions[idx * 3 + 2] = 0;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.042,
      color: 0xc084fc,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    // Positioned tilted along the lower portion of the hero viewport
    wavePoints.rotation.set(-1.25, 0.08, -0.28);
    wavePoints.position.set(-1.5, -2.6, 1.2);
    scene.add(wavePoints);

    // Resize Handler
    window.addEventListener("resize", updateSize);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 0.9;
      const pos = waveGeo.attributes.position as THREE.BufferAttribute;
      let i = 0;

      for (let ix = 0; ix < cols; ix++) {
        for (let iy = 0; iy < rows; iy++) {
          const u = ix * 0.09;
          const v = iy * 0.09;

          // Harmonic multi-wave formulation creating fluid crests and sweeps
          const z =
            Math.sin(u * 1.5 + time) * 0.55 +
            Math.cos(v * 1.2 + time * 0.8) * 0.45 +
            Math.sin((u + v) * 0.8 + time * 1.2) * 0.35;

          pos.setZ(i, z);
          i++;
        }
      }
      pos.needsUpdate = true;

      // Atmospheric twinkling rotation
      starField.rotation.y = time * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      window.removeEventListener("resize", updateSize);
      cancelAnimationFrame(animationFrameId);
      starGeo.dispose();
      starMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="wave-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
