// src/components/home/Hero.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { scrollTo } from '@/utils/helpers';

export default function Hero() {
  const canvasRef = useRef(null);

  // Subtle particle canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const particles = [];

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 169, 81, ${p.opacity})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
<section className="relative h-screen flex items-center overflow-hidden pt-[90px]">
        {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Radial glow */}
      <div className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse 60% 70% at 75% 45%, rgba(200,169,81,0.07) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 20% 70%, rgba(184,79,46,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Grid lines */}
      <div className="absolute inset-0 z-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(200,169,81,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,81,1) 1px, transparent 1px)', backgroundSize: '80px 80px' }}
      />

      {/* Content */}
      <div className="relative z-10 px-8 md:px-14 max-w-[850px]">
        {/* Tag */}
        <div className="anim-fade-up delay-100 inline-flex items-center gap-3 border border-border px-5 py-2.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="section-tag">New — Winter Archive 2025</span>
        </div>

        {/* Headline */}
        <h1 className="font-display anim-fade-up delay-200 text-[clamp(52px,8vw,110px)] font-300 leading-[0.92] mb-8 text-balance">
          Objects that<br/>
          <em className="italic text-gold">outlive</em> their<br/>
          moment.
        </h1>

        {/* Sub */}
        <p className="anim-fade-up delay-300 font-body text-[1.05rem] text-cream-dim leading-relaxed max-w-[460px] mb-10 font-300">
          We curate from ateliers that treat craft as a moral position. No fast anything. Only pieces that were made to be handed down.
        </p>

        {/* CTAs */}
        <div className="anim-fade-up delay-400 flex flex-wrap gap-4">
          <Link to="/shop" className="btn-gold">
            <span>Explore Collection</span>
          </Link>
          <Link to="/about" className="btn-ghost">
            Our Philosophy
          </Link>
        </div>

        {/* Stats */}
        <div className="anim-fade-up delay-600 flex gap-10 mt-8 pt-8 border-t border-border/40">
          {[
            { num: '34+', label: 'Curated Pieces' },
            { num: '12',   label: 'Atelier Partners' },
            { num: '94%',  label: 'Customer Retention' },
          ].map(({ num, label }) => (
            <div key={label}>
              <p className="font-display text-[1.8rem] text-gold leading-tight mb-1">{num}</p>
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim pb-2">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('marquee')}
        className="absolute bottom-24 left-14 flex items-center gap-3 group"
      >
        <div className="w-px h-14 bg-gold/30 relative overflow-hidden">
          <div className="w-full bg-gold absolute top-0 left-0 h-full
                          animate-[slideInUp_1.5s_ease_infinite]
                          origin-top" />
        </div>
        <span className="text-[0.58rem] tracking-[0.3em] uppercase text-cream-dim
                         group-hover:text-gold transition-colors duration-300">
          Scroll
        </span>
      </button>

      {/* Floating label — top right */}
      <div className="absolute top-1/2 right-14 -translate-y-1/2 hidden lg:block anim-fade-up delay-700">
        <div className="border border-border bg-ink/70 backdrop-blur-md px-6 py-5">
          <p className="section-tag mb-2">Featured Piece</p>
          <p className="font-display text-xl mb-1">Obsidian Chronograph II</p>
          <p className="text-gold text-sm font-600">₹3,200</p>
        </div>
      </div>
    </section>
  );
}
