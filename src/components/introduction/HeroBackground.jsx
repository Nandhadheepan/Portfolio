import { useEffect, useRef } from "react";

const HeroBackground = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = container.offsetWidth);
    let height = (canvas.height = container.offsetHeight);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.offsetWidth;
      height = canvas.height = container.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particle Palette: Primary (#7C3AED), Secondary (#4F46E5), Accent (#06B6D4)
    const particleColors = [
      "rgba(124, 58, 237, 0.35)",
      "rgba(79, 70, 229, 0.30)",
      "rgba(6, 182, 212, 0.30)",
    ];

    const particles = Array.from({ length: 32 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      color: particleColors[Math.floor(Math.random() * particleColors.length)],
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1,
      alpha: Math.random() * 0.5 + 0.2,
      fadeSpeed: Math.random() * 0.004 + 0.002,
      growing: Math.random() > 0.5,
    }));

    // Mouse Parallax smooth lerp
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      // Lerp mouse
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      const normX = (mouseX - width / 2) / (width / 2);
      const normY = (mouseY - height / 2) / (height / 2);

      // Move glowing blobs gently with mouse parallax
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${normX * 25}px, ${normY * 25}px, 0)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${normX * -30}px, ${normY * -30}px, 0)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${normX * 20}px, ${normY * -20}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Draw subtle particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        if (p.growing) {
          p.alpha += p.fadeSpeed;
          if (p.alpha >= 0.7) p.growing = false;
        } else {
          p.alpha -= p.fadeSpeed;
          if (p.alpha <= 0.15) p.growing = true;
        }

        const offsetX = (p.x - mouseX) * 0.015;
        const offsetY = (p.y - mouseY) * 0.015;

        ctx.beginPath();
        ctx.arc(p.x + offsetX, p.y + offsetY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-white"
    >
      {/* 1. Slow-Moving Glowing Blobs */}
      <div
        ref={blob1Ref}
        className="absolute -top-32 -left-20 w-[550px] h-[550px] rounded-full blur-[100px] opacity-45 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          background: "radial-gradient(circle, #7C3AED 0%, #4F46E5 60%, transparent 80%)",
          animation: "floatBlob1 14s ease-in-out infinite alternate",
        }}
      />
      <div
        ref={blob2Ref}
        className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full blur-[110px] opacity-40 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          background: "radial-gradient(circle, #06B6D4 0%, #4F46E5 60%, transparent 80%)",
          animation: "floatBlob2 18s ease-in-out infinite alternate",
        }}
      />
      <div
        ref={blob3Ref}
        className="absolute bottom-5 left-1/3 w-[600px] h-[400px] rounded-full blur-[120px] opacity-35 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          background: "radial-gradient(circle, #7C3AED 0%, #06B6D4 55%, transparent 80%)",
          animation: "floatBlob3 16s ease-in-out infinite alternate",
        }}
      />

      {/* 2. Subtle Light Rays Sweep Layer */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(125deg, transparent 30%, rgba(124, 58, 237, 0.15) 45%, rgba(6, 182, 212, 0.15) 55%, transparent 70%)",
          backgroundSize: "250% 250%",
          animation: "lightRaySweep 15s ease infinite",
        }}
      />

      {/* 3. Glassmorphism Light Diffusion Blur */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[30px] pointer-events-none" />

      {/* 4. Canvas Floating Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

      {/* 5. Fade Naturally into Pure White at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none z-10" />

      {/* CSS Keyframe Animations for Blobs & Light Rays */}
      <style>{`
        @keyframes floatBlob1 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, 40px) scale(1.08); }
          100% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes floatBlob2 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-40px, 30px) scale(1.06); }
          100% { transform: translate(20px, -30px) scale(0.98); }
        }
        @keyframes floatBlob3 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(25px, -35px) scale(1.05); }
          100% { transform: translate(-30px, 25px) scale(0.96); }
        }
        @keyframes lightRaySweep {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
      `}</style>
    </div>
  );
};

export default HeroBackground;
