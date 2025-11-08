let particles = [];

function setup() {
  createCanvas(800, 800);
  background(20);
}

function draw() {
  // Very subtle fade
  fill(20, 10);
  noStroke();
  rect(0, 0, width, height);
  
  // Update and draw each particle
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    
    // Move
    p.x += p.vx;
    p.y += p.vy;
    
    // Slow down over time
    p.vx *= 0.99;
    p.vy *= 0.99;
    
    // Fade out
    p.life -= 1;
    
    // Remove dead particles
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    
    // Draw with fading opacity
    let alpha = map(p.life, 0, 100, 0, 200);
    fill(p.r, p.g, p.b, alpha);
    circle(p.x, p.y, p.size);
  }
}

function mouseDragged() {
  // Spawn multiple particles per frame for denser trails
  for (let i = 0; i < 3; i++) {
    particles.push({
      x: mouseX + random(-10, 10),
      y: mouseY + random(-10, 10),
      vx: random(-3, 3),
      vy: random(-3, 3),
      r: random(150, 255),
      g: random(50, 150),
      b: random(200, 255),
      size: random(3, 12),
      life: 100
    });
  }
}