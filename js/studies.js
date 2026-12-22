/* Animated research illustrations. All signals and trajectories are illustrative. */
(function () {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  // Front panel with sleeves, neckline and stitching. Coordinates use the 900 × 504 canvas.
  const garment = new Path2D(
    'M185 58 Q240 75 295 58 L370 88 Q384 93 391 112 L446 292 L380 316 ' +
    'L340 202 Q327 307 352 438 Q240 459 128 438 Q153 307 140 202 ' +
    'L100 316 L34 292 L89 112 Q96 93 110 88 Z'
  );
  const seams = new Path2D(
    'M185 58 C185 137 295 137 295 58 M172 63 C176 154 304 154 308 63 ' +
    'M110 88 Q113 154 140 202 M370 88 Q367 154 340 202 ' +
    'M39 280 L105 303 M441 280 L375 303 M131 425 Q240 445 349 425'
  );
  document.querySelectorAll('canvas.study').forEach(canvas => {
    const ctx = canvas.getContext('2d');
    let visible = false, frame = 0, last = -100;
    function dot(x, y, radius) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    function draw(time) {
      const t = motion.matches ? 0 : time / 1500;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ctx.strokeStyle = getComputedStyle(canvas).color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = .22;
      for (let x = 30; x < 900; x += 42) {
        for (let y = 21; y < 504; y += 42) dot(x, y, 1.8);
      }
      if (canvas.dataset.study === 'touch') {
        const x = 450 + 90 * Math.sin(t), y = 252 + 42 * Math.sin(2*t);
        for (let i = 0; i < 12; i++) {
          const phase = (i + t*2) % 12;
          ctx.globalAlpha = .85 * (1 - phase/12);
          ctx.beginPath();
          ctx.ellipse(x, y, 30 + phase*26, 25 + phase*17, -.26, 0, 2*Math.PI);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        dot(x, y, 14);
      } else if (canvas.dataset.study === 'signal') {
        ctx.save();
        ctx.globalAlpha = .08;
        ctx.fill(garment);
        ctx.globalAlpha = .8;
        ctx.stroke(garment);
        ctx.globalAlpha = .45;
        ctx.setLineDash([6, 6]);
        ctx.stroke(seams);
        ctx.restore();

        // Link the shoulder, sleeve and torso to three synchronized traces.
        const points = [[330, 116], [394, 252], [282, 388]];
        const sample = Math.round(90 + 55 * Math.sin(t));
        for (let k = 0; k < 3; k++) {
          const [x, y] = points[k];
          const phase = (t + k/3) % 1;
          ctx.globalAlpha = .5 * (1 - phase);
          dot(x, y, 12 + phase*26);
          ctx.globalAlpha = 1;
          dot(x, y, 9);
          ctx.globalAlpha = .48;
          ctx.fillRect(x, y-1, 464-x, 2);
          ctx.globalAlpha = 1 - k*.16;
          ctx.beginPath();
          let markerY;
          for (let i = 0; i <= 180; i++) {
            const u = i / 180;
            const pulse = Math.sin(Math.PI*u) ** 2;
            const traceY = y + pulse * (48*Math.sin(u*(18+k*9)-t*2) + 12*Math.cos(u*63+k));
            ctx.lineTo(464 + i*2.2, traceY);
            if (i === sample) markerY = traceY;
          }
          ctx.stroke();
          dot(464 + sample*2.2, markerY, 8);
        }
      } else {
        for (let j = 0; j < 7; j++) {
          ctx.globalAlpha = .17 + j*.12;
          ctx.beginPath();
          for (let i = 0; i <= 150; i++) {
            const u = i / 150;
            const x = 85 + 730*u;
            const y = 265 + (j-3)*21 + 100*Math.sin(7*u+t+j*.14) + 34*Math.sin(14*u-t);
            ctx.lineTo(x,y);
          }
          ctx.stroke();
          const u = .5 + .39*Math.sin(t-j*.14);
          dot(85 + 730*u, 265 + (j-3)*21 + 100*Math.sin(7*u+t+j*.14) + 34*Math.sin(14*u-t), 10);
        }
      }
    }
    function tick(time) {
      if (time-last >= 40) { draw(time); last = time; }
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      draw(performance.now());
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }).observe(canvas);
    motion.addEventListener('change', refresh);
    new MutationObserver(refresh).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  });
})();
