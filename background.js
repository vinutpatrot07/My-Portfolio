// background.js - Premium Interactive Particle & Bokeh Background

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.createElement("canvas");
  canvas.id = "bg-canvas";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const bokehs = [];

  const mouse = {
    x: null,
    y: null,
    radius: 120, // Interaction radius
  };

  // Track mouse position
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Spawn new particles on click
  window.addEventListener("click", (e) => {
    // Avoid click spawning when clicking active buttons/links to avoid noise
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
      return;
    }
    const isMobile = window.innerWidth < 768;
    if (particles.length > 200) return;
    const spawnCount = isMobile ? 3 : 6;
    for (let i = 0; i < spawnCount; i++) {
      particles.push(new ConstellationParticle(e.clientX, e.clientY));
    }
  });

  // Handle Resize
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    }, 200);
  });

  // Particle Classes
  class ConstellationParticle {
    constructor(x, y) {
      this.x = x !== undefined ? x : Math.random() * width;
      this.y = y !== undefined ? y : Math.random() * height;
      
      // Speed and Direction
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      
      this.radius = Math.random() * 1.5 + 1; // 1 to 2.5px
      
      // Color palette matching portfolio (cyan / deep blue hues)
      const colors = [
        "rgba(0, 238, 255, ", // Cyan #0ef
        "rgba(0, 180, 255, ", // Light blue
        "rgba(0, 100, 255, ", // Deep blue
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.4 + 0.4; // opacity between 0.4 and 0.8
      this.glow = false;
    }

    update() {
      // Gentle drift
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around edges
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Mouse interactive push
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          // Push away from mouse
          const force = (mouse.radius - distance) / mouse.radius;
          const forceX = (dx / distance) * force * 0.8;
          const forceY = (dy / distance) * force * 0.8;
          
          this.x += forceX;
          this.y += forceY;
          
          // Glow brighter near mouse
          this.glow = true;
        } else {
          this.glow = false;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.colorBase + (this.glow ? "1)" : `${this.alpha})`);
      if (this.glow) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#0ef";
      }
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow
    }
  }

  class BokehBubble {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      
      // Bokeh drifts upwards slowly
      this.vx = (Math.random() - 0.5) * 0.15;
      this.vy = -(Math.random() * 0.25 + 0.05); // always up
      
      this.radius = Math.random() * 10 + 5; // 5 to 15px
      this.alpha = Math.random() * 0.04 + 0.02; // very subtle/translucent
      
      // Soft cyan / blue colors
      const colors = [
        "rgba(0, 238, 255, ",
        "rgba(0, 160, 255, ",
        "rgba(0, 90, 255, ",
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      
      // Pulse animation
      this.pulseSpeed = Math.random() * 0.008 + 0.003;
      this.pulseTime = Math.random() * Math.PI;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around edges (sides wrap, bottom respawns at top)
      if (this.x < -this.radius) this.x = width + this.radius;
      if (this.x > width + this.radius) this.x = -this.radius;
      if (this.y < -this.radius) {
        this.y = height + this.radius;
        this.x = Math.random() * width;
      }

      this.pulseTime += this.pulseSpeed;
    }

    draw() {
      const currentAlpha = this.alpha + Math.sin(this.pulseTime) * 0.012;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      
      // Gradient fill for bubble look
      const grad = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      grad.addColorStop(0, this.colorBase + `${currentAlpha * 0.3})`);
      grad.addColorStop(0.8, this.colorBase + `${currentAlpha})`);
      grad.addColorStop(1, "rgba(0, 238, 255, 0)");
      
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  // Initialize
  function init() {
    particles.length = 0;
    bokehs.length = 0;

    const isMobile = window.innerWidth < 768;
    const currentParticleCount = isMobile ? 35 : 90;
    const currentBokehCount = isMobile ? 12 : 30;

    for (let i = 0; i < currentParticleCount; i++) {
      particles.push(new ConstellationParticle());
    }

    for (let i = 0; i < currentBokehCount; i++) {
      bokehs.push(new BokehBubble());
    }
  }

  // Draw connections between nearby particles
  function drawConnections() {
    const isMobile = window.innerWidth < 768;
    const maxDist = isMobile ? 80 : 110;
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < maxDist) {
          // Opacity fades as distance increases
          const opacity = (1 - dist / maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          
          ctx.strokeStyle = `rgba(0, 238, 255, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
      
      // Also connect to mouse
      if (mouse.x !== null && mouse.y !== null) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          const opacity = (1 - dist / mouse.radius) * 0.3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 238, 255, ${opacity})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw bokeh bubbles first (background layer)
    for (let i = 0; i < bokehs.length; i++) {
      bokehs[i].update();
      bokehs[i].draw();
    }

    // Draw connection lines
    drawConnections();

    // Draw constellation particles (foreground layer)
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    requestAnimationFrame(animate);
  }

  init();
  animate();
});
