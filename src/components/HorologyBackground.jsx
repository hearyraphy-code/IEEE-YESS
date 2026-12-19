import React, { useEffect, useRef } from 'react';

const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

const DIGITAL_TOKENS = [
  '2026·T₀',
  '2089.04',
  '1500 CE',
  '−66 MYA',
  '2145.11',
  '2640 CE',
  '00:58:14',
  '04:19:52',
  '11:42:08',
  '1850.09',
  '0100 CE',
  'γ=1.004',
  'Δτ=−38µs',
  '23:59:59',
  '07:03:21',
  '14:27:06',
  '2500 BCE',
  '19:08:44',
  'c=299792',
  '09:15:30',
];

export default function HorologyBackground({ intensity = 'full' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Intensity multipliers keep things tasteful and never an eyesore
    const scale = intensity === 'calm' ? 0.35 : intensity === 'subtle' ? 0.65 : 1.0;

    const mouse = { x: width * 0.5, y: height * 0.5, tx: width * 0.5, ty: height * 0.5 };

    // Curated asymmetric positions for ancient/hybrid clock dials (edges & breathing gaps)
    const dials = [
      { nx: 0.08, ny: 0.16, r: 175, speed: 0.00018, dir: 1, style: 'roman', alpha: 0.11, hands: [1.1, 3.8, 0.2], color: 'brass' },
      { nx: 0.91, ny: 0.21, r: 225, speed: 0.00011, dir: -1, style: 'hybrid', alpha: 0.095, hands: [4.2, 1.5, 5.1], color: 'emerald' },
      { nx: 0.14, ny: 0.78, r: 205, speed: 0.00013, dir: 1, style: 'astrolabe', alpha: 0.085, hands: [2.4, 5.0, 1.2], color: 'emerald' },
      { nx: 0.87, ny: 0.76, r: 165, speed: 0.00021, dir: -1, style: 'roman', alpha: 0.095, hands: [0.6, 2.9, 4.4], color: 'brass' },
      { nx: 0.50, ny: 0.06, r: 270, speed: 0.00007, dir: 1, style: 'astrolabe', alpha: 0.055, hands: [5.5, 0.9, 3.1], color: 'emerald' },
      { nx: 0.54, ny: 0.92, r: 240, speed: 0.00009, dir: -1, style: 'hybrid', alpha: 0.05, hands: [3.1, 4.7, 0.5], color: 'brass' },
    ];

    // Scattered free-floating clock hands (subtle antique brass & emerald wisps)
    const freeHands = Array.from({ length: 18 }, (_, i) => ({
      nx: (i * 0.173 + 0.07) % 0.94 + 0.03,
      ny: (i * 0.291 + 0.11) % 0.88 + 0.06,
      len: 28 + (i % 5) * 14,
      angle: (i * 1.37) % (Math.PI * 2),
      speed: (i % 2 === 0 ? 1 : -1) * (0.0004 + (i % 4) * 0.00025),
      depth: 0.35 + (i % 4) * 0.18,
      isBrass: i % 3 === 0,
      alpha: 0.055 + (i % 3) * 0.022,
    }));

    // Scattered random digital chrono-numbers (fade smoothly in and out, never flashy)
    const floatingNumbers = Array.from({ length: 28 }, (_, i) => ({
      nx: Math.random() * 0.94 + 0.03,
      ny: Math.random() * 0.92 + 0.04,
      text: DIGITAL_TOKENS[i % DIGITAL_TOKENS.length],
      phase: Math.random() * Math.PI * 2,
      fadeSpeed: 0.004 + Math.random() * 0.005,
      size: 10 + (i % 3) * 2,
      driftY: (Math.random() - 0.5) * 0.04,
      isBrass: i % 4 === 0,
      isDynamicTime: i % 5 === 0,
      offsetSec: Math.floor(Math.random() * 86400),
      depth: 0.2 + Math.random() * 0.6,
    }));

    // Soft floating emerald Time-Stone dust motes
    const motes = Array.from({ length: 46 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.7 + 0.4,
      vy: -(Math.random() * 0.16 + 0.04),
      vx: (Math.random() - 0.5) * 0.08,
      alpha: Math.random() * 0.35 + 0.08,
      twinkle: Math.random() * Math.PI * 2,
      brass: Math.random() > 0.78,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let t = 0;

    const drawHand = (cx, cy, angle, length, widthPx, color, tipGlow = false) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-length * 0.18, 0);
      ctx.lineTo(length, 0);
      ctx.strokeStyle = color;
      ctx.lineWidth = widthPx;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Delicate watchmaker diamond counterweight
      ctx.beginPath();
      ctx.arc(-length * 0.18, 0, Math.max(1.5, widthPx * 1.15), 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (tipGlow) {
        ctx.beginPath();
        ctx.arc(length, 0, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.restore();
    };

    const drawClockDial = (dial, timeNow) => {
      const ox = (mouse.x - width * 0.5) * 0.022;
      const oy = (mouse.y - height * 0.5) * 0.022;
      const cx = dial.nx * width - ox * (dial.r / 200);
      const cy = dial.ny * height - oy * (dial.r / 200);
      const r = Math.min(dial.r, Math.max(115, width * 0.19));
      const a = dial.alpha * scale;
      if (a <= 0.005) return;

      const primary =
        dial.color === 'brass'
          ? `rgba(212, 175, 99, ${a})`
          : `rgba(52, 211, 153, ${a})`;
      const secondary =
        dial.color === 'brass'
          ? `rgba(52, 211, 153, ${a * 0.65})`
          : `rgba(212, 175, 99, ${a * 0.62})`;
      const faint =
        dial.color === 'brass'
          ? `rgba(212, 175, 99, ${a * 0.42})`
          : `rgba(16, 185, 129, ${a * 0.42})`;

      ctx.save();
      ctx.translate(cx, cy);

      // Soft emerald ambient halo behind dial
      const halo = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.15);
      halo.addColorStop(
        0,
        dial.color === 'brass'
          ? `rgba(16, 185, 129, ${a * 0.35})`
          : `rgba(16, 185, 129, ${a * 0.5})`
      );
      halo.addColorStop(1, 'rgba(4, 9, 8, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Rotating outer rings
      ctx.save();
      ctx.rotate(timeNow * dial.speed * dial.dir);

      ctx.strokeStyle = primary;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = faint;
      ctx.lineWidth = 0.8;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.91, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner astrolabe ring
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.64, 0, Math.PI * 2);
      ctx.stroke();

      // Fine 60-minute tick marks
      for (let i = 0; i < 60; i++) {
        const ang = (i * Math.PI * 2) / 60;
        const isHour = i % 5 === 0;
        const r1 = r * (isHour ? 0.86 : 0.92);
        const r2 = r * 0.985;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
        ctx.strokeStyle = isHour ? primary : faint;
        ctx.lineWidth = isHour ? 1.4 : 0.7;
        ctx.stroke();
      }

      // Numerals (Roman for ancient, hybrid digital 00-11 for future)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < 12; i++) {
        const ang = (i * Math.PI * 2) / 12 - Math.PI / 2;
        const nr = r * 0.76;
        const nx = Math.cos(ang) * nr;
        const ny = Math.sin(ang) * nr;
        const isDigital = dial.style === 'hybrid' && i % 2 === 1;
        const label = isDigital ? String(i === 0 ? 12 : i).padStart(2, '0') : ROMAN[i];

        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(ang + Math.PI / 2);
        ctx.font = isDigital
          ? `600 ${Math.round(r * 0.068)}px "JetBrains Mono", monospace`
          : `500 ${Math.round(r * 0.078)}px Georgia, "Times New Roman", serif`;
        ctx.fillStyle = isDigital ? secondary : primary;
        ctx.fillText(label, 0, 0);
        ctx.restore();
      }

      // Subtle inner hex/astrolabe geometry for Time-Stone vibe
      if (dial.style === 'astrolabe') {
        ctx.strokeStyle = faint;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3;
          const x = Math.cos(ang) * r * 0.62;
          const y = Math.sin(ang) * r * 0.62;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.restore();

      // Clock center hub & smoothly sweeping hands
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fillStyle = primary;
      ctx.fill();

      drawHand(0, 0, dial.hands[0] + timeNow * 0.00004 * dial.dir, r * 0.44, 2.2, primary);
      drawHand(0, 0, dial.hands[1] + timeNow * 0.00024 * dial.dir, r * 0.66, 1.4, secondary);
      drawHand(0, 0, dial.hands[2] + timeNow * 0.0012 * dial.dir, r * 0.80, 0.8, primary, true);

      ctx.restore();
    };

    const formatDriftClock = (secBase, tVal) => {
      const total = Math.floor(secBase + tVal * 0.016) % 86400;
      const h = String(Math.floor(total / 3600)).padStart(2, '0');
      const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
      const s = String(total % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    };

    const render = (now) => {
      t = now;
      mouse.x += (mouse.tx - mouse.x) * 0.035;
      mouse.y += (mouse.ty - mouse.y) * 0.035;

      // Multi-tone atmospheric gradient base (NOT flat single color!)
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#040908'); // Obsidian pine
      bg.addColorStop(0.32, '#061511'); // Deep jade shadow
      bg.addColorStop(0.68, '#071419'); // Abyssal slate-teal
      bg.addColorStop(1, '#090b08'); // Dark warm charcoal bronze edge
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Soft breathing Time-Stone emerald light pools (zero harsh neon!)
      const pulse = 0.85 + Math.sin(now * 0.0006) * 0.15;

      const g1 = ctx.createRadialGradient(
        width * 0.16 + (mouse.x - width * 0.5) * 0.04,
        height * 0.24 + (mouse.y - height * 0.5) * 0.04,
        20,
        width * 0.16,
        height * 0.24,
        Math.max(width, height) * 0.52
      );
      g1.addColorStop(0, `rgba(16, 185, 129, ${0.14 * pulse * scale})`);
      g1.addColorStop(0.45, `rgba(6, 78, 59, ${0.09 * scale})`);
      g1.addColorStop(1, 'rgba(4, 9, 8, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.84 - (mouse.x - width * 0.5) * 0.03,
        height * 0.36 - (mouse.y - height * 0.5) * 0.03,
        20,
        width * 0.84,
        height * 0.36,
        Math.max(width, height) * 0.52
      );
      g2.addColorStop(0, `rgba(212, 175, 99, ${0.085 * scale})`); // Warm antique brass pool
      g2.addColorStop(0.4, `rgba(13, 148, 136, ${0.08 * scale})`); // Deep teal pool
      g2.addColorStop(1, 'rgba(4, 9, 8, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const g3 = ctx.createRadialGradient(
        width * 0.5,
        height * 0.88,
        10,
        width * 0.5,
        height * 0.88,
        Math.max(width, height) * 0.45
      );
      g3.addColorStop(0, `rgba(5, 150, 105, ${0.11 * pulse * scale})`);
      g3.addColorStop(1, 'rgba(4, 9, 8, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      // Draw ancient/hybrid clock dials
      for (const dial of dials) {
        drawClockDial(dial, now);
      }

      // Draw free-floating random clock hands scattered gently across space
      for (const h of freeHands) {
        const px = h.nx * width - (mouse.x - width * 0.5) * 0.03 * h.depth;
        const py = h.ny * height - (mouse.y - height * 0.5) * 0.03 * h.depth;
        const col = h.isBrass
          ? `rgba(212, 175, 99, ${h.alpha * scale})`
          : `rgba(52, 211, 153, ${h.alpha * scale})`;
        drawHand(px, py, h.angle + now * h.speed, h.len, 1.1, col, false);
      }

      // Draw drifting digital chrono-numbers (ancient + future numerals mixed gently)
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const n of floatingNumbers) {
        n.phase += n.fadeSpeed;
        const wave = Math.sin(n.phase) * 0.5 + 0.5;
        const a = (0.025 + wave * 0.13) * scale;
        const x = n.nx * width - (mouse.x - width * 0.5) * 0.028 * n.depth;
        const y =
          ((n.ny * height + now * n.driftY * 0.12) % height + height) % height -
          (mouse.y - height * 0.5) * 0.028 * n.depth;

        const label = n.isDynamicTime ? formatDriftClock(n.offsetSec, now) : n.text;
        ctx.font = `500 ${n.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = n.isBrass
          ? `rgba(229, 198, 127, ${a})`
          : `rgba(110, 231, 183, ${a})`;
        ctx.fillText(label, x, y);
      }
      ctx.restore();

      // Soft emerald/gold dust motes drifting upward like Time-Stone sparks
      for (const m of motes) {
        m.twinkle += 0.018;
        m.y += m.vy;
        m.x += m.vx;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;
        const a = m.alpha * (0.45 + 0.55 * Math.sin(m.twinkle)) * scale;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.brass
          ? `rgba(229, 198, 127, ${a})`
          : `rgba(52, 211, 153, ${a})`;
        ctx.fill();
      }

      // Soft readability vignette around viewport center
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.18,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vig.addColorStop(0, 'rgba(4, 10, 8, 0.28)');
      vig.addColorStop(1, 'rgba(2, 6, 5, 0.52)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
