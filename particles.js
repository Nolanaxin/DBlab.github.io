(function() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width, height;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // 网站配色：深海军蓝、亮蓝、金色
    const colors = [
        { r: 0, g: 33, b: 61 },     // #00213d
        { r: 3, g: 169, b: 244 },     // #03a9f4
        { r: 212, g: 175, b: 55 }   // #d4af37
    ];

    const particles = [];
    const maxParticles = 80;

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 3 + 1;
            const speed = Math.random() * 1.5 + 0.5;
            const angle = Math.random() * Math.PI * 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed - 0.5;
            this.life = 1;
            this.decay = Math.random() * 0.02 + 0.01;
            const color = colors[Math.floor(Math.random() * colors.length)];
            this.r = color.r;
            this.g = color.g;
            this.b = color.b;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.03; // 轻微重力
            this.vx *= 0.98;
            this.life -= this.decay;
        }

        draw() {
            if (this.life <= 0) return;
            const alpha = this.life * 0.8;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.r}, ${this.g}, ${this.b}, ${alpha})`;
            ctx.fill();
        }
    }

    let mouseX = 0, mouseY = 0;
    let lastX = 0, lastY = 0;
    let isMoving = false;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMoving = true;

        const dx = mouseX - lastX;
        const dy = mouseY - lastY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // 根据移动距离生成粒子
        const count = Math.min(Math.floor(dist / 5), 3);
        for (let i = 0; i < count; i++) {
            if (particles.length < maxParticles) {
                particles.push(new Particle(
                    mouseX + (Math.random() - 0.5) * 8,
                    mouseY + (Math.random() - 0.5) * 8
                ));
            }
        }

        lastX = mouseX;
        lastY = mouseY;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].life <= 0) {
                particles.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
})();
