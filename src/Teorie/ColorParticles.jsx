import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const FALLBACK = "rgb(255, 0, 0)";

// Citește culoarea setată de roată în variabila CSS --theme-color
const readThemeColor = () => {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue("--theme-color")
    .trim();
  return v || FALLBACK;
};

function Spheres({ color, count }) {
  const mesh = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const themeColor = useRef(FALLBACK);
  const lastRead = useRef(0);

  const current = useMemo(() => new THREE.Color(color || readThemeColor()), []);
  const target = useMemo(() => new THREE.Color(), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const reduceMotion = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 18,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 8 - 2,
        scale: 0.08 + Math.random() * 0.34,
        speed: 0.15 + Math.random() * 0.45,
        offset: Math.random() * Math.PI * 2,
        hue: (Math.random() - 0.5) * 0.08,
        light: (Math.random() - 0.5) * 0.45,
      })),
    [count]
  );

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = reduceMotion ? 0 : clock.elapsedTime;

    // Fără prop `color`, urmărește variabila CSS --theme-color (verificată de ~5 ori/s)
    if (!color && clock.elapsedTime - lastRead.current > 0.2) {
      themeColor.current = readThemeColor();
      lastRead.current = clock.elapsedTime;
    }
    target.set(color || themeColor.current);
    current.lerp(target, 0.06);

    particles.forEach((p, i) => {
      dummy.position.set(
        p.x + Math.sin(t * p.speed + p.offset) * 0.45,
        p.y + Math.cos(t * p.speed + p.offset) * 0.55,
        p.z
      );
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);

      tmp.copy(current).offsetHSL(p.hue, 0, p.light);
      m.setColorAt(i, tmp);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;

    m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, mouse.current.x * 0.18, 0.04);
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, mouse.current.y * 0.1, 0.04);
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial roughness={0.25} metalness={0.15} />
    </instancedMesh>
  );
}

/**
 * Props:
 *  - color:      culoare CSS; dacă lipsește, folosește variabila --theme-color
 *  - count:      numărul de sfere (implicit 140)
 *  - opacity:    opacitatea întregului strat (0-1)
 *  - fadeBottom: dacă e true, sferele se sting treptat spre marginea de jos (0 la bottom)
 */
export default function ColorParticles({
  color,
  count = 140,
  opacity = 1,
  fadeBottom = false,
}) {
  const mask = fadeBottom
    ? "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)"
    : undefined;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 55 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} />
        <pointLight position={[-6, -3, 2]} intensity={0.8} />
        <Spheres color={color} count={count} />
      </Canvas>
    </div>
  );
}