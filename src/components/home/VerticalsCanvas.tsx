"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const VerticalsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check WebGL availability before creating context
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) {
      console.warn("VerticalsCanvas: WebGL not available, skipping render.");
      return;
    }
    const loseExt = gl.getExtension("WEBGL_lose_context");
    if (loseExt) loseExt.loseContext();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight || window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      console.warn("VerticalsCanvas: Failed to create WebGL renderer.", e);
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

    // 1. Constellation Particles
    const particleCount = 80;
    const maxDistance = 2.5;
    const positions = new Float32Array(particleCount * 3);
    const particleData: { velocity: THREE.Vector3; numConnections: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      particleData.push({
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.004
        ),
        numConnections: 0,
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x7c3aed,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointCloud);

    // 2. Dynamic Connecting Lines
    const maxLineSegments = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineColors = new Float32Array(maxLineSegments * 6);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(linesMesh);

    // 3. Floating 3D Wireframe Polyhedrons (Accent floating crystals)
    const crystalGroup = new THREE.Group();
    const crystalGeo = new THREE.OctahedronGeometry(0.35, 0);
    const crystalMat = new THREE.MeshBasicMaterial({
      color: 0x00bcd4,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });

    const crystals: THREE.Mesh[] = [];
    const crystalPositions = [
      [-7, 3, -2],
      [7, -3, -1],
      [-5, -4, 0],
      [6, 4, -3],
    ];

    crystalPositions.forEach(([x, y, z]) => {
      const mesh = new THREE.Mesh(crystalGeo, crystalMat);
      mesh.position.set(x, y, z);
      crystalGroup.add(mesh);
      crystals.push(mesh);
    });

    scene.add(crystalGroup);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", updateSize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      let vertexIndex = 0;
      let colorIndex = 0;
      let numConnected = 0;

      const pos = particleGeometry.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < particleCount; i++) {
        particleData[i].numConnections = 0;
      }

      for (let i = 0; i < particleCount; i++) {
        let px = pos.getX(i) + particleData[i].velocity.x;
        let py = pos.getY(i) + particleData[i].velocity.y;
        let pz = pos.getZ(i) + particleData[i].velocity.z;

        if (px < -9 || px > 9) particleData[i].velocity.x *= -1;
        if (py < -6 || py > 6) particleData[i].velocity.y *= -1;
        if (pz < -3 || pz > 3) particleData[i].velocity.z *= -1;

        pos.setXYZ(i, px, py, pz);

        // Check connections with other particles
        for (let j = i + 1; j < particleCount; j++) {
          const dx = pos.getX(i) - pos.getX(j);
          const dy = pos.getY(i) - pos.getY(j);
          const dz = pos.getZ(i) - pos.getZ(j);
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            const alpha = 1.0 - dist / maxDistance;

            linePositions[vertexIndex++] = pos.getX(i);
            linePositions[vertexIndex++] = pos.getY(i);
            linePositions[vertexIndex++] = pos.getZ(i);

            linePositions[vertexIndex++] = pos.getX(j);
            linePositions[vertexIndex++] = pos.getY(j);
            linePositions[vertexIndex++] = pos.getZ(j);

            // Purple to Cyan gradient connections
            lineColors[colorIndex++] = 0.48 * alpha; // R
            lineColors[colorIndex++] = 0.23 * alpha; // G
            lineColors[colorIndex++] = 0.93 * alpha; // B

            lineColors[colorIndex++] = 0.0 * alpha;  // R
            lineColors[colorIndex++] = 0.74 * alpha; // G
            lineColors[colorIndex++] = 0.83 * alpha; // B

            numConnected++;
          }
        }
      }

      pos.needsUpdate = true;
      lineGeometry.setDrawRange(0, numConnected * 2);
      (lineGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (lineGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;

      // Rotate crystals
      crystals.forEach((mesh, index) => {
        mesh.rotation.x = elapsedTime * (0.2 + index * 0.05);
        mesh.rotation.y = elapsedTime * (0.3 + index * 0.05);
        mesh.position.y += Math.sin(elapsedTime * 1.5 + index) * 0.003;
      });

      // Smooth camera parallax
      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (-mouseY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateSize);
      cancelAnimationFrame(animationFrameId);
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
    />
  );
};
