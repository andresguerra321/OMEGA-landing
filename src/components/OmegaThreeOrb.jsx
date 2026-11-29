import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    float wave =
      sin(position.x * 2.2 + uTime * 0.55) *
      cos(position.y * 2.0 - uTime * 0.45) *
      sin(position.z * 2.1 + uTime * 0.35);

    float displacement = wave * 0.055;
    vDisplacement = displacement;

    vec3 displaced = position + normal * displacement;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uCoreColor;
  uniform vec3 uRimColor;
  uniform vec3 uGlowColor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Efecto Fresnel suave para el limbo cobalto
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    // Luz direccional arriba a la derecha coherente con la dirección de arte
    vec3 lightDir = normalize(vec3(0.65, 0.72, 0.5));
    float keyLight = max(dot(normal, lightDir), 0.0);

    vec3 color = mix(uCoreColor, uRimColor, fresnel * 0.85 + keyLight * 0.16);
    color += uGlowColor * pow(fresnel, 4.0) * 0.75;
    color += uRimColor * max(vDisplacement, 0.0) * 1.4;

    float alpha = clamp(0.18 + fresnel * 0.82, 0.0, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Orbe WebGL suave en Three.js con limbo Fresnel cobalto, desplazamiento orgánico sutil,
 * pausa automática fuera de viewport (IntersectionObserver) y respeto a prefers-reduced-motion.
 */
export function OmegaThreeOrb({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return undefined;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const geometry = new THREE.IcosahedronGeometry(1.5, 48);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uCoreColor: { value: new THREE.Color('#060912') },
        uRimColor: { value: new THREE.Color('#2F6FED') },
        uGlowColor: { value: new THREE.Color('#93C5FD') },
      },
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 400;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const onPointerMove = (event) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 0.35;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 0.25;
    };

    let isVisible = true;
    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.05 },
      );
      observer.observe(container);
    }

    window.addEventListener('resize', resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let frameId = 0;
    const startTime = performance.now();

    const renderFrame = (now) => {
      if (isVisible) {
        const elapsed = (now - startTime) * 0.001;
        material.uniforms.uTime.value = elapsed;

        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        mesh.rotation.y = elapsed * 0.14 + pointer.x;
        mesh.rotation.x = Math.sin(elapsed * 0.18) * 0.08 + pointer.y;

        renderer.render(scene, camera);
      }

      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      observer?.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className={className} />;
}
