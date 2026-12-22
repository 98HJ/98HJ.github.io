/* Animated research illustrations. All signals and trajectories are illustrative. */
(function () {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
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
        const sample = Math.round(90 + 55 * Math.sin(t));
        ctx.globalAlpha = .4;
        ctx.fillRect(sample*5, 30, 3, 444);
        for (let k = 0; k < 3; k++) {
          ctx.globalAlpha = .95 - k*.17;
          ctx.beginPath();
          let marker;
          for (let i = 0; i <= 180; i++) {
            const u = i / 180;
            const pulse = Math.sin(Math.PI*u) ** 2;
            const y = 116 + 136*k + pulse * (48*Math.sin(u*(18+k*9)-t*2) + 12*Math.cos(u*63+k));
            ctx.lineTo(i*5, y);
            if (i === sample) marker = y;
          }
          ctx.stroke();
          dot(sample*5, marker, 10);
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
