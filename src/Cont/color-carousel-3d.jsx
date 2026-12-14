import { useEffect, useRef, useState } from 'react';

// Cele 7 culori ale curcubeului, cu nuanțe intermediare între ele
const COLORS = [
  { name: 'Roșu', hex: '#FF0000' },
  { name: 'Roșu-portocaliu', hex: '#FF5300' },
  { name: 'Portocaliu', hex: '#FFA500' },
  { name: 'Galben-portocaliu', hex: '#FFD200' },
  { name: 'Galben', hex: '#FFFF00' },
  { name: 'Galben-verzui', hex: '#80E400' },
  { name: 'Verde', hex: '#00C800' },
  { name: 'Turcoaz', hex: '#00C8A0' },
  { name: 'Azuriu', hex: '#0096FF' },
  { name: 'Albastru', hex: '#0000FF' },
  { name: 'Indigo', hex: '#4000FF' },
  { name: 'Indigo-violet', hex: '#6000FF' },
  { name: 'Violet', hex: '#8000FF' },
];

// Hexagon regulat cu vârful în sus
const HEXAGON = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

const N = COLORS.length;
const STEP = 360 / N;
const SPEED = 14; // grade pe secundă

// Dimensiuni de bază pe tip de ecran: lățimea cardului și raza orizontală a elipsei (Rx).
// Raza verticală (Ry) e mereu jumătate din Rx, deci lățimea elipsei = 2 × înălțimea ei.
const SIZES = {
  mobile: { cardW: 32, rx: 146 },
  tablet: { cardW: 58, rx: 270 },
  desktop: { cardW: 78, rx: 360 },
};

const ColorCarousel = ({ className = 'bg-[#0f0a1f] py-16' }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [vw, setVw] = useState(1024);

  const cardRefs = useRef([]);
  const angleRef = useRef(0);
  const speedRef = useRef(0);
  const targetRef = useRef(SPEED);

  useEffect(() => {
    const update = () => setVw(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const base = vw < 768 ? SIZES.mobile : vw < 1024 ? SIZES.tablet : SIZES.desktop;
  // Elipsa trebuie să încapă în ecran, ca toate culorile să se vadă
  // Pe telefon: elipsă verticală, îngustă, centrată pe marginea dreaptă
const vertical = vw < 768;
const rx = vertical
  ? 40
  : Math.max(100, Math.min(base.rx, Math.floor((vw - base.cardW - 32) / 2)));
const ry = vertical ? 180 : Math.round(rx / 2);
const cardW = vertical ? 32 : Math.min(base.cardW, Math.floor(rx / 4.5));
const cardH = Math.round(cardW * 1.1547);

const width = vertical ? 0 : 2 * rx + Math.round(cardW * 1.3);
const height = 2 * ry + Math.round(cardH * 1.3);


  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    targetRef.current = paused || reducedMotion ? 0 : SPEED;
  }, [paused, reducedMotion]);

  useEffect(() => {
    let raf;
    let last = performance.now();
    let lastActive = -1;

    const apply = () => {
      const angle = angleRef.current;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const theta = ((i * STEP - angle) * Math.PI) / 180;
        const cos = Math.cos(theta);
        const x = rx * Math.sin(theta);
        const y = -ry * cos;
        // cardul din vârf e mai mare și mai opac, cele de jos sunt mai mici și mai estompate
        const scale = 1 + 0.25 * Math.max(0, cos);
        el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        el.style.opacity = String(0.55 + 0.45 * ((cos + 1) / 2));
        el.style.zIndex = String(Math.round((cos + 1) * 10));
      });
      const idx = Math.round(angle / STEP) % N;
      if (idx !== lastActive) {
        lastActive = idx;
        setActive(idx);
      }
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      speedRef.current += (targetRef.current - speedRef.current) * Math.min(1, dt * 3);
      angleRef.current = (angleRef.current + speedRef.current * dt) % 360;
      apply();
      raf = requestAnimationFrame(frame);
    };

    apply();
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [rx, ry]);

  return (
    <section
      aria-roledescription="carusel"
      aria-label="Culorile curcubeului"
      className={`w-full ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}>
      <div className="relative mx-auto shrink-0" style={{ width, height }}>
        {COLORS.map((color, i) => (
          <div
            key={color.hex}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            role="img"
            aria-label={color.name}
            className="absolute"
            style={{
              width: cardW,
              height: cardH,
              left: '50%',
              top: '50%',
              marginLeft: -cardW / 2,
              marginTop: -cardH / 2,
              clipPath: HEXAGON,
              backgroundColor: color.hex,
              willChange: 'transform',
            }}
          />
        ))}

        {/* Anunț doar pentru cititoarele de ecran, invizibil pe pagină */}
        <span role="status" aria-live="polite" className="sr-only">
          {COLORS[active].name}
        </span>
      </div>
    </section>
  );
};

export default ColorCarousel;