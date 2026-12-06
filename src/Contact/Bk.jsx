import { useRef, useEffect } from 'react';

// Culorile site-ului (RGB): cyan #22d3ee, magenta #EE22D3, portocaliu #EE3D22
const PALETTE = ['34,211,238', '238,34,211', '238,61,34'];
const pickColor = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];
const degToRad = (deg) => deg * (Math.PI / 180);

class Star {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = Math.floor(Math.random() * 2) + 1;
    const alpha = (Math.floor(Math.random() * 10) + 1) / 10 / 2;
    // majoritatea stelelor albe, o parte colorate în paleta site-ului
    const rgb = Math.random() < 0.7 ? '255,255,255' : pickColor();
    this.rgb = rgb;
    this.color = `rgba(${rgb},${alpha})`;
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.shadowColor = `rgb(${this.rgb})`;
    ctx.shadowBlur = this.r * 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    ctx.fill();
  }

  move(ctx, height, backgroundSpeed) {
    this.y -= 0.15 + backgroundSpeed / 100;
    if (this.y <= -10) this.y = height + 10;
    this.draw(ctx);
  }
}

class Dot {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = Math.floor(Math.random() * 5) + 1;
    this.speed = 0.5;
    this.a = 0.5;
    this.aReduction = 0.005;
    this.rgb = pickColor();
    this.dir = Math.floor(Math.random() * 140) + 200;
  }

  draw(ctx) {
    ctx.fillStyle = `rgba(${this.rgb},${this.a})`;
    ctx.shadowColor = `rgb(${this.rgb})`;
    ctx.shadowBlur = this.r * 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, 2 * Math.PI, false);
    ctx.fill();
  }

  link(ctx, dots, index) {
    const p1 = dots[index - 1];
    if (!p1) return;
    const p2 = dots[index - 2];
    const p3 = dots[index - 3];

    ctx.strokeStyle = `rgba(${this.rgb},${this.a / 2})`;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(this.x, this.y);
    if (p2) ctx.lineTo(p2.x, p2.y);
    if (p3) ctx.lineTo(p3.x, p3.y);
    ctx.stroke();
  }

  // returnează false când punctul a dispărut complet
  move(ctx, dots, index, dotsSpeed) {
    this.a -= this.aReduction;
    if (this.a <= 0) return false;

    const step = this.speed + dotsSpeed / 100;
    this.x += Math.cos(degToRad(this.dir)) * step;
    this.y += Math.sin(degToRad(this.dir)) * step;

    this.draw(ctx);
    this.link(ctx, dots, index);
    return true;
  }
}

const StarDotsAnimation = ({ params }) => {
  const canvasRef = useRef(null);
  const paramsRef = useRef({ maxDistFromCursor: 50, dotsSpeed: 0, backgroundSpeed: 0 });

  // parametrii se citesc la fiecare cadru, fără să repornim animația
  paramsRef.current = { ...paramsRef.current, ...params };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let stars = [];
    let dots = [];
    let frameId;
    let moveTimeout;
    const mouse = { x: 0, y: 0, moving: false };

    const setSize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const resize = () => {
      setSize();
      stars = Array.from(
        { length: 80 },
        () => new Star(Math.random() * canvas.width, Math.random() * canvas.height)
      );
    };

    // Cât de dese sunt punctele (mărește valorile pentru și mai puține)
    const MIN_MOVE = 45; // px parcurși de cursor între două puncte
    const MIN_DELAY = 90; // ms între două puncte
    const MAX_DOTS = 18; // maxim de puncte vizibile simultan
    let lastSpawn = { x: -9999, y: -9999, t: 0 };

    const spawnDot = (now) => {
      if (!mouse.moving || dots.length >= MAX_DOTS) return;
      if (now - lastSpawn.t < MIN_DELAY) return;
      if (Math.hypot(mouse.x - lastSpawn.x, mouse.y - lastSpawn.y) < MIN_MOVE) return;

      const { maxDistFromCursor } = paramsRef.current;
      const offset = () =>
        (Math.random() > 0.5 ? -1 : 1) * (Math.floor(Math.random() * maxDistFromCursor) + 1);
      dots.push(new Dot(mouse.x + offset(), mouse.y + offset()));
      lastSpawn = { x: mouse.x, y: mouse.y, t: now };
    };

    const animate = (now = performance.now()) => {
      const { dotsSpeed, backgroundSpeed } = paramsRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => star.move(ctx, canvas.height, backgroundSpeed));

      dots = dots.filter((dot, i) => dot.move(ctx, dots, i, dotsSpeed));
      spawnDot(now);

      ctx.shadowBlur = 0;
      frameId = requestAnimationFrame(animate);
    };

    // ascultăm pe window, ca animația să reacționeze și când cursorul e peste card
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.moving = true;
      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        mouse.moving = false;
      }, 100);
    };

    resize();
    const observer = new ResizeObserver(setSize);
    observer.observe(canvas.parentElement);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
      clearTimeout(moveTimeout);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0f0a1f] overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
};

export default StarDotsAnimation;