import React, { useEffect, useRef } from "react";
export default function ParticleLayer({ active }: { active: boolean }){
  const ref = useRef<HTMLCanvasElement|null>(null);
  useEffect(()=>{
    if(!active) return;
    const canvas = ref.current!; const ctx = canvas.getContext('2d')!;
    canvas.width = window.innerWidth; canvas.height = 200;
    let particles:any[] = [];
    for(let i=0;i<40;i++){
      particles.push({
        x: Math.random()*canvas.width,
        y: 100 + Math.random()*40,
        vx: (Math.random()-0.5)*6,
        vy: -Math.random()*8 - 2,
        life: 60 + Math.random()*40,
        color: ['#00d4ff','#a855f7','#ffd166','#6ee7b7'][Math.floor(Math.random()*4)]
      });
    }
    let raf = 0;
    function step(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p=>{
        p.x += p.vx; p.y += p.vy; p.vy += 0.3; p.life--;
        ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x,p.y,3,0,Math.PI*2); ctx.fill();
      });
      particles = particles.filter(p=>p.life>0);
      if(particles.length>0) raf = requestAnimationFrame(step);
    }
    step();
    return ()=> cancelAnimationFrame(raf);
  },[active]);
  return <canvas ref={ref} className="particle-canvas" style={{height:200}} />;
}
