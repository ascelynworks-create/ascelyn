import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _targetRot = new THREE.Vector2();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const HeroCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !hasWebGLSupport()) {
      setFallbackMode(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl || isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 9.5 : 7.5);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const azureLight = new THREE.PointLight(0x008cff, 45, 25);
    azureLight.position.set(4, 3, 4);
    scene.add(azureLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 40, 25);
    violetLight.position.set(-4, -3, 3);
    scene.add(violetLight);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(isMobile ? 0.5 : 2.1, isMobile ? 0.4 : 0, 0);
    scene.add(rootGroup);

    // Core faceted prism
    const coreGeo = new THREE.OctahedronGeometry(1.55, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1326,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      reflectivity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Outer wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x008cff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Precision orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.65, 0.018, 12, 96);
    const azureAccentMat = new THREE.MeshStandardMaterial({
      color: 0x008cff,
      emissive: 0x008cff,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ring1 = new THREE.Mesh(ringGeo1, azureAccentMat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.15, 0.014, 12, 96);
    const violetAccentMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ring2 = new THREE.Mesh(ringGeo2, violetAccentMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, Math.PI * 0.12);
    rootGroup.add(ring2);

    // Orbiting geometric shards
    const shardCount = isMobile || isSoftwareGl ? 10 : 18;
    const shardGeo = new THREE.TetrahedronGeometry(0.14, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x7cc4ff,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.55,
      metalness: 0.7,
      roughness: 0.25,
    });

    interface ShardItem {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      angle: number;
      yOffset: number;
      tilt: number;
    }

    const shards: ShardItem[] = [];
    for (let i = 0; i < shardCount; i++) {
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      const radius = 2.4 + (i % 5) * 0.38;
      const angle = (i / shardCount) * Math.PI * 2;
      const yOffset = ((i % 4) - 1.5) * 0.65;
      const speed = 0.18 + (i % 4) * 0.06;
      const tilt = (i % 3) * 0.5;
      mesh.position.set(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius);
      rootGroup.add(mesh);
      shards.push({ mesh, radius, speed, angle, yOffset, tilt });
    }

    _targetRot.set(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      _targetRot.set(ny * 0.24, nx * 0.32);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      coreMesh.rotation.y = elapsed * 0.28;
      coreMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.22;

      wireMesh.rotation.y = -elapsed * 0.14;
      wireMesh.rotation.z = elapsed * 0.08;

      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.z = -elapsed * 0.18;

      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const a = s.angle + elapsed * s.speed;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          s.yOffset + Math.sin(elapsed * 0.9 + i) * 0.18,
          Math.sin(a) * s.radius
        );
        s.mesh.rotation.x = elapsed * 0.6 + s.tilt;
        s.mesh.rotation.y = elapsed * 0.8;
      }

      rootGroup.rotation.x += (_targetRot.x - rootGroup.rotation.x) * 0.05;
      rootGroup.rotation.y += (_targetRot.y - rootGroup.rotation.y) * 0.05;
      rootGroup.position.y = (isMobile ? 0.4 : 0) + Math.sin(elapsed * 0.8) * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      shardGeo.dispose();
      azureAccentMat.dispose();
      violetAccentMat.dispose();
      wireMat.dispose();
      shardMat.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {!fallbackMode ? (
        <div ref={mountRef} className="h-full w-full" />
      ) : (
        <div className="relative h-full w-full bg-[#080B12]">
          <div className="absolute top-1/4 right-[-5%] h-[500px] w-[500px] rounded-full bg-[#008CFF]/20 blur-[120px] animate-azure-ambient" />
          <div className="absolute bottom-1/4 right-[15%] h-[420px] w-[420px] rounded-full bg-[#7C3AED]/25 blur-[120px] animate-azure-ambient" />
          <svg
            viewBox="0 0 800 600"
            className="absolute right-0 top-1/2 h-[80%] w-auto -translate-y-1/2 opacity-55"
            fill="none"
          >
            <circle cx="480" cy="300" r="190" stroke="#7C3AED" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="480" cy="300" r="140" stroke="#008CFF" strokeOpacity="0.6" strokeWidth="1.5" />
            <polygon
              points="480,150 610,375 350,375"
              stroke="#8B5CF6"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}
      {/* Measured scrim ensuring crisp text legibility across mobile & desktop */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080B12]/95 via-[#080B12]/80 to-[#080B12]/35 md:via-[#080B12]/75 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/40 to-[#080B12]/45 md:via-transparent" />
    </div>
  );
};
