"use client";

import { useEffect, useRef } from "react";

import { clamp } from "@/lib/utils";

/**
 * Lightweight Three.js composition: a wireframe icosahedron with a dark core and
 * orbiting accent spheres. Rendered client-side only, capped device pixel ratio,
 * pointer parallax, and fully static when reduced motion is requested.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frame = 0;
    let removeListeners = () => {};

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    void (async () => {
      const THREE = await import("three");
      if (disposed || !mount) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        mount.dataset.fallback = "true";
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.setClearAlpha(0);
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        42,
        mount.clientWidth / mount.clientHeight,
        0.1,
        60,
      );
      camera.position.set(0, 0, 6.4);

      const group = new THREE.Group();
      scene.add(group);

      // Wireframe shell
      const shellGeometry = new THREE.IcosahedronGeometry(2.05, 1);
      const shell = new THREE.LineSegments(
        new THREE.WireframeGeometry(shellGeometry),
        new THREE.LineBasicMaterial({
          color: 0x030303,
          transparent: true,
          opacity: 0.32,
        }),
      );
      group.add(shell);

      // Brand-green inner wireframe, slightly smaller and counter-rotating
      const innerShell = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.55, 0)),
        new THREE.LineBasicMaterial({
          color: 0x06fe24,
          transparent: true,
          opacity: 0.85,
        }),
      );
      group.add(innerShell);

      // Dark glass core
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.15, 2),
        new THREE.MeshStandardMaterial({
          color: 0x0b0b10,
          roughness: 0.28,
          metalness: 0.65,
          flatShading: true,
        }),
      );
      group.add(core);

      // Orbiting accent satellites
      const satellites = [
        { radius: 2.75, y: 0.35, speed: 0.38, color: 0x7c3aed, size: 0.1 },
        { radius: 3.05, y: -0.55, speed: -0.26, color: 0x00d4ff, size: 0.085 },
        { radius: 2.5, y: 0.95, speed: 0.5, color: 0xff9f1c, size: 0.07 },
        { radius: 3.2, y: -0.1, speed: -0.18, color: 0xff3d9a, size: 0.06 },
      ].map((config) => {
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(config.size, 20, 20),
          new THREE.MeshStandardMaterial({
            color: config.color,
            emissive: config.color,
            emissiveIntensity: 0.75,
            roughness: 0.4,
          }),
        );
        group.add(mesh);
        return { ...config, mesh, angle: Math.random() * Math.PI * 2 };
      });

      // Green orbit ring
      const ringGeometry = new THREE.TorusGeometry(2.42, 0.006, 8, 160);
      const ring = new THREE.Mesh(
        ringGeometry,
        new THREE.MeshBasicMaterial({ color: 0x06fe24, transparent: true, opacity: 0.65 }),
      );
      ring.rotation.x = Math.PI / 2.35;
      group.add(ring);

      scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
      keyLight.position.set(4, 5, 6);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x06fe24, 22, 12);
      rimLight.position.set(-3.4, -2.2, 3);
      scene.add(rimLight);
      const violetLight = new THREE.PointLight(0x7c3aed, 14, 12);
      violetLight.position.set(3, 2.6, -2);
      scene.add(violetLight);

      const pointer = { x: 0, y: 0 };
      const target = { x: 0, y: 0 };

      const onPointerMove = (event: PointerEvent) => {
        const rect = mount.getBoundingClientRect();
        pointer.x = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
        pointer.y = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      };

      const onPointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
      };

      const resize = () => {
        if (!mount) return;
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        if (width === 0 || height === 0) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);
      mount.addEventListener("pointermove", onPointerMove);
      mount.addEventListener("pointerleave", onPointerLeave);

      const clock = new THREE.Clock();
      let elapsed = 0;

      const render = () => {
        if (disposed) return;
        const delta = clock.getDelta();
        elapsed += delta;

        target.x += (pointer.x * 0.42 - target.x) * 0.05;
        target.y += (pointer.y * 0.3 - target.y) * 0.05;

        group.rotation.y = target.x + (reduceMotion ? 0.4 : elapsed * 0.16);
        group.rotation.x = -target.y + (reduceMotion ? -0.15 : Math.sin(elapsed * 0.22) * 0.12);
        innerShell.rotation.y = reduceMotion ? 0 : -elapsed * 0.34;
        innerShell.rotation.z = reduceMotion ? 0 : elapsed * 0.08;
        core.rotation.y = reduceMotion ? 0.2 : elapsed * 0.1;

        for (const satellite of satellites) {
          const angle = reduceMotion ? satellite.angle : satellite.angle + elapsed * satellite.speed;
          satellite.mesh.position.set(
            Math.cos(angle) * satellite.radius,
            satellite.y + Math.sin(angle * 1.6) * 0.18,
            Math.sin(angle) * satellite.radius,
          );
        }

        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };

      render();

      removeListeners = () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        mount.removeEventListener("pointermove", onPointerMove);
        mount.removeEventListener("pointerleave", onPointerLeave);
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
            object.geometry.dispose();
            const material = object.material;
            if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
            else material.dispose();
          }
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    })();

    return () => {
      disposed = true;
      removeListeners();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      {/* Static composition. The WebGL canvas renders on top of this, and it is
          what a visitor sees when WebGL is unavailable or blocked. */}
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <div className="absolute h-[74%] w-[74%] rounded-full border border-brand-black/20" />
        <div className="absolute h-[56%] w-[56%] rounded-full border border-brand-black/25" />
        <div className="absolute h-[38%] w-[38%] rounded-full border border-brand-green/70" />
        <div className="absolute h-[38%] w-[38%] rounded-full border border-brand-black/10 [transform:rotateX(70deg)]" />
        <div className="h-[42%] w-[42%] rounded-full bg-brand-black shadow-[inset_0_0_80px_rgba(3,3,3,0.9)]" />
        <div className="absolute h-[46%] w-[46%] rounded-full bg-brand-green/20 blur-[60px]" />
      </div>

      <div
        ref={mountRef}
        aria-hidden="true"
        className="absolute inset-0 z-10 [&[data-fallback]]:opacity-0"
      />
    </div>
  );
}
