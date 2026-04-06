'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  { id: 1, title: 'Trường THCS Nguyễn Trãi - 50 năm xây dựng và phát triển', color: 'linear-gradient(135deg, #BAE6FD 0%, #0369a1 100%)', icon: '🏛️' },
  { id: 2, title: 'Lễ khai giảng năm học mới 2025-2026', color: 'linear-gradient(135deg, #7DD3FC 0%, #0c4a6e 100%)', icon: '🔔' },
  { id: 3, title: 'Hoạt động trải nghiệm sáng tạo cho học sinh', color: 'linear-gradient(135deg, #BAE6FD 0%, #075985 100%)', icon: '🎨' },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="hero-slider" style={{ position: 'relative', height: '100%', width: '100%', overflow: 'hidden' }}>
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: slide.color,
            opacity: index === current ? 1 : 0,
            transition: 'opacity 0.8s ease-in-out',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            textAlign: 'center',
            padding: '0 40px',
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 16 }}>{slide.icon}</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, textTransform: 'uppercase', margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.4)' }}>
            {slide.title}
          </h2>
        </div>
      ))}

      {/* Controls */}
      <button onClick={prev} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', padding: 8, borderRadius: '50%', cursor: 'pointer', zIndex: 10 }}>
        <ChevronLeft size={24} />
      </button>
      <button onClick={next} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', padding: 8, borderRadius: '50%', cursor: 'pointer', zIndex: 10 }}>
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 15, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 10 }}>
        {SLIDES.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrent(idx)}
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: idx === current ? '#fff' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'background 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  );
}
