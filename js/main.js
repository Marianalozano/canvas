/* ====== Canvas + Flip ====== */

/* Utilidad para contexto 2D */
function getCtx(id){
  const c = document.getElementById(id);
  return c ? c.getContext('2d') : null;
}

/* Helper esquinas redondeadas */
function roundedRect(ctx, x, y, w, h, r){
  ctx.beginPath();
  ctx.moveTo(x, y + r);
  ctx.arcTo(x, y + h, x + r, y + h, r);
  ctx.arcTo(x + w, y + h, x + w, y + h - r, r);
  ctx.arcTo(x + w, y, x + w - r, y, r);
  ctx.arcTo(x, y, x, y + r, r);
  ctx.stroke();
}

/* Demos */
const DEMOS = {
  c_rectangulos(ctx){
    ctx.fillStyle = '#000';
    ctx.fillRect(25, 25, 100, 100);
    ctx.clearRect(45, 45, 60, 60);
    ctx.strokeStyle = '#000';
    ctx.strokeRect(50, 50, 50, 50);
  },
  c_triangulo_simple(ctx){
    ctx.beginPath();
    ctx.moveTo(75, 50); ctx.lineTo(100, 75); ctx.lineTo(100, 25);
    ctx.fill();
  },
  c_carita(ctx){
    ctx.beginPath();
    ctx.arc(75, 75, 50, 0, Math.PI*2, true);
    ctx.moveTo(110, 75);
    ctx.arc(75, 75, 35, 0, Math.PI, false);
    ctx.moveTo(65, 65); ctx.arc(60, 65, 5, 0, Math.PI*2, true);
    ctx.moveTo(95, 65); ctx.arc(90, 65, 5, 0, Math.PI*2, true);
    ctx.stroke();
  },
  c_lineas_triangulos(ctx){
    ctx.beginPath();
    ctx.moveTo(25, 25); ctx.lineTo(105, 25); ctx.lineTo(25, 105); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(125,125); ctx.lineTo(125,45); ctx.lineTo(45,125); ctx.closePath(); ctx.stroke();
  },
  c_arcos(ctx){
    for(let i=0;i<4;i++){
      for(let j=0;j<3;j++){
        ctx.beginPath();
        const x = 25 + j*50, y = 25 + i*50;
        const end = Math.PI + (Math.PI*j)/2;
        const ccw = i%2!==0;
        ctx.arc(x, y, 20, 0, end, ccw);
        (i>1) ? ctx.fill() : ctx.stroke();
      }
    }
  },
  c_arcto(ctx){
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(50,20); ctx.lineTo(250,20); ctx.lineTo(250,180);
    ctx.strokeStyle = '#ccc'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(50,20); ctx.strokeStyle = '#000';
    ctx.arcTo(250,20,250,180,30); ctx.arcTo(250,180,50,180,30);
    ctx.lineTo(50,180); ctx.stroke();
  },
  c_cuadraticas(ctx){
    ctx.beginPath();
    ctx.moveTo(75,25);
    ctx.quadraticCurveTo(25,25,25,62.5);
    ctx.quadraticCurveTo(25,100,50,100);
    ctx.quadraticCurveTo(50,120,30,125);
    ctx.quadraticCurveTo(60,120,65,100);
    ctx.quadraticCurveTo(125,100,125,62.5);
    ctx.quadraticCurveTo(125,25,75,25);
    ctx.stroke();
  },
  c_bezier(ctx){
    ctx.beginPath();
    ctx.moveTo(75,40);
    ctx.bezierCurveTo(75,37,70,25,50,25);
    ctx.bezierCurveTo(20,25,20,62.5,20,62.5);
    ctx.bezierCurveTo(20,80,40,102,75,120);
    ctx.bezierCurveTo(110,102,130,80,130,62.5);
    ctx.bezierCurveTo(130,62.5,130,25,100,25);
    ctx.bezierCurveTo(85,25,75,37,75,40);
    ctx.fill();
  },
  c_rect_path(ctx){
    ctx.beginPath(); ctx.rect(20,20,80,60); ctx.stroke();
  },
  c_combinaciones(ctx){
    roundedRect(ctx,12,12,150,150,15);
    roundedRect(ctx,19,19,150,150,9);
    roundedRect(ctx,53,53,49,33,10);
    roundedRect(ctx,53,119,49,16,6);
    roundedRect(ctx,135,53,49,33,10);
    roundedRect(ctx,135,119,25,49,10);

    ctx.beginPath(); ctx.arc(37,37,13,Math.PI/7,-Math.PI/7,false);
    ctx.lineTo(31,37); ctx.fill();

    for(let i=0;i<8;i++) ctx.fillRect(51+i*16,35,4,4);
    for(let i=0;i<6;i++) ctx.fillRect(115,51+i*16,4,4);
    for(let i=0;i<8;i++) ctx.fillRect(51+i*16,99,4,4);

    ctx.beginPath();
    ctx.moveTo(83,116); ctx.lineTo(83,102);
    ctx.bezierCurveTo(83,94,89,88,97,88);
    ctx.bezierCurveTo(105,88,111,94,111,102);
    ctx.lineTo(111,116); ctx.lineTo(106.333,111.333);
    ctx.lineTo(101.666,116); ctx.lineTo(97,111.333);
    ctx.lineTo(92.333,116); ctx.lineTo(87.666,111.333);
    ctx.lineTo(83,116); ctx.fill();

    ctx.fillStyle='white';
    ctx.beginPath();
    ctx.moveTo(91,96);
    ctx.bezierCurveTo(88,96,87,99,87,101);
    ctx.bezierCurveTo(87,103,88,106,91,106);
    ctx.bezierCurveTo(94,106,95,103,95,101);
    ctx.bezierCurveTo(95,99,94,96,91,96);
    ctx.moveTo(103,96);
    ctx.bezierCurveTo(100,96,99,99,99,101);
    ctx.bezierCurveTo(99,103,100,106,103,106);
    ctx.bezierCurveTo(106,106,107,103,107,101);
    ctx.bezierCurveTo(107,99,106,96,103,96);
    ctx.fill();

    ctx.fillStyle='black';
    ctx.beginPath(); ctx.arc(101,102,2,0,Math.PI*2,true); ctx.fill();
    ctx.beginPath(); ctx.arc(89,102,2,0,Math.PI*2,true); ctx.fill();
  },
  c_path2d(ctx){
    const r = new Path2D(); r.rect(10,10,50,50);
    const c = new Path2D(); c.arc(100,35,25,0,Math.PI*2);
    ctx.stroke(r); ctx.fill(c);
    const combo = new Path2D(); combo.addPath(r); combo.addPath(c);
    ctx.globalAlpha=.2; ctx.fill(combo); ctx.globalAlpha=1;
  }
};

/* Init: dibuja y activa flips */
window.addEventListener('DOMContentLoaded', () => {
  // Dibujo
  Object.keys(DEMOS).forEach(id => {
    const ctx = getCtx(id); if (ctx) DEMOS[id](ctx);
  });

  // Flip: toggling sobre .flip-card (arregla el problema de click)
  document.querySelectorAll('[data-flip]').forEach(card => {
    const root = card.classList.contains('flip-card') ? card : card.closest('.flip-card');
    const toggle = () => root.classList.toggle('is-flipped');

    card.addEventListener('click', (e) => { e.preventDefault(); toggle(); });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') {
        e.preventDefault(); toggle();
      }
    });
  });
});
