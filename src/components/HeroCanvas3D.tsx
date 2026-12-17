import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _targetLook = new THREE.Vector3(0, 0, 0);
const _dummy = new THREE.Object3D();

export default function HeroCanvas3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050409);
    scene.fog = new THREE.FogExp2(0x050409, 0.048);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 10.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm rose-pink key light + cool violet hemisphere fill + amethyst rim light
    const hemiLight = new THREE.HemisphereLight(0xa855f7, 0x090714, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf472b6, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9333ea, 2.6);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    // Materials with clear roughness/metalness contrast
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x120e1e,
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const roseMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0xec4899,
      metalness: 0.92,
      roughness: 0.16,
      anisotropy: 0.8,
      clearcoat: 0.6,
    });

    const amethystCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      metalness: 0.12,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1,
      ior: 1.75,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0x9333ea),
      clearcoat: 1.0,
    });

    const wireAccentMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xc026d3,
      emissiveIntensity: 0.5,
      metalness: 0.6,
      roughness: 0.3,
      wireframe: true,
    });

    // Composite Sculpture 1: Cinema Aperture Gimbal + Crystal Core (right-background anchor)
    const primarySculpture = new THREE.Group();
    primarySculpture.position.set(3.2, 0.25, -1.2);

    const coreGeo = new THREE.OctahedronGeometry(1.18, 0);
    const coreMesh = new THREE.Mesh(coreGeo, amethystCrystalMat);
    primarySculpture.add(coreMesh);

    const innerCageGeo = new THREE.OctahedronGeometry(1.26, 0);
    const innerCage = new THREE.Mesh(innerCageGeo, wireAccentMat);
    primarySculpture.add(innerCage);

    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.065, 20, 72);
    const outerRing = new THREE.Mesh(outerRingGeo, obsidianMat);
    outerRing.rotation.x = Math.PI * 0.32;
    primarySculpture.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.75, 0.038, 16, 64);
    const innerRing = new THREE.Mesh(innerRingGeo, roseMetalMat);
    innerRing.rotation.y = Math.PI * 0.38;
    primarySculpture.add(innerRing);

    // Architectural brackets around ring
    const finGeo = new THREE.BoxGeometry(0.18, 0.52, 0.14);
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(finGeo, roseMetalMat);
      const angle = (i * Math.PI) / 2;
      fin.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0);
      fin.rotation.z = angle;
      outerRing.add(fin);
    }

    scene.add(primarySculpture);

    // Composite Sculpture 2: Floating Obsidian Prism Assembly (left-upper depth)
    const leftPrismGroup = new THREE.Group();
    leftPrismGroup.position.set(-4.3, 1.4, -2.6);

    const prismShaftGeo = new THREE.CylinderGeometry(0.45, 0.72, 2.3, 6);
    const prismShaft = new THREE.Mesh(prismShaftGeo, obsidianMat);
    leftPrismGroup.add(prismShaft);

    const prismCapGeo = new THREE.ConeGeometry(0.45, 0.75, 6);
    const prismCap = new THREE.Mesh(prismCapGeo, amethystCrystalMat);
    prismCap.position.y = 1.52;
    leftPrismGroup.add(prismCap);

    const collarGeo = new THREE.TorusGeometry(0.88, 0.03, 12, 48);
    const collar = new THREE.Mesh(collarGeo, roseMetalMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = -0.35;
    leftPrismGroup.add(collar);

    leftPrismGroup.rotation.z = -0.35;
    scene.add(leftPrismGroup);

    // Composite Sculpture 3: Lower Crystal Shard Ring (lower-left accent)
    const lowerGroup = new THREE.Group();
    lowerGroup.position.set(-3.4, -2.1, -1.8);

    const shardGeo = new THREE.IcosahedronGeometry(0.65, 0);
    const shard = new THREE.Mesh(shardGeo, amethystCrystalMat);
    lowerGroup.add(shard);

    const haloGeo = new THREE.TorusGeometry(1.05, 0.025, 12, 48);
    const halo = new THREE.Mesh(haloGeo, roseMetalMat);
    halo.rotation.x = 1.1;
    lowerGroup.add(halo);
    scene.add(lowerGroup);

    // Instanced ambient crystalline particles
    const PARTICLE_COUNT = 56;
    const particleGeo = new THREE.OctahedronGeometry(0.045, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0x9333ea,
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.8,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, PARTICLE_COUNT);
    particles.frustumCulled = false;

    const particleSeeds: Array<{ x: number; y: number; z: number; speed: number; scale: number; phase: number }> = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const seed = {
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 8,
        z: -1 - Math.random() * 6,
        speed: 0.3 + Math.random() * 0.5,
        scale: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      };
      particleSeeds.push(seed);
      _dummy.position.set(seed.x, seed.y, seed.z);
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        primarySculpture.position.y = 0.25 + Math.sin(elapsed * 0.7) * 0.22;
        coreMesh.rotation.y += delta * 0.35;
        coreMesh.rotation.x += delta * 0.18;
        innerCage.rotation.copy(coreMesh.rotation);
        outerRing.rotation.z += delta * 0.22;
        outerRing.rotation.y = Math.sin(elapsed * 0.4) * 0.35;
        innerRing.rotation.x -= delta * 0.32;

        leftPrismGroup.position.y = 1.4 + Math.cos(elapsed * 0.55) * 0.18;
        leftPrismGroup.rotation.y += delta * 0.24;

        lowerGroup.position.y = -2.1 + Math.sin(elapsed * 0.65 + 1.2) * 0.16;
        shard.rotation.x += delta * 0.28;
        halo.rotation.z -= delta * 0.4;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const s = particleSeeds[i];
          _dummy.position.set(
            s.x + Math.sin(elapsed * s.speed + s.phase) * 0.16,
            s.y + Math.cos(elapsed * s.speed + s.phase) * 0.2,
            s.z
          );
          _dummy.rotation.set(elapsed * 0.4 + s.phase, elapsed * 0.3, 0);
          _dummy.scale.setScalar(s.scale);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.65, 3.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.3 + pointer.y * 0.4, 3.5, delta);
        camera.lookAt(_targetLook);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      [coreGeo, innerCageGeo, outerRingGeo, innerRingGeo, finGeo, prismShaftGeo, prismCapGeo, collarGeo, shardGeo, haloGeo, particleGeo].forEach((g) => g.dispose());
      [obsidianMat, roseMetalMat, amethystCrystalMat, wireAccentMat, particleMat].forEach((m) => m.dispose());
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full pointer-events-none" aria-hidden="true" />;
}
