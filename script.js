const btn = document.getElementById('celebrateBtn');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let animationRunning = false; // 🔥 prevent multiple runs

// =======================
// 🔥 IMAGE SLIDER LOGIC
// =======================
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
const slideIntervalTime = 4000;



function nextSlide() {
    slides[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add('active');
}

// 🔥 start slider
setInterval(nextSlide, slideIntervalTime);


// =======================
// 🎊 PARTICLE SYSTEM
// =======================
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 6 + 3;
        this.speed = Math.random() * 4 + 2;
        this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
    }

    update() {
        this.y += this.speed;

        // 🔥 reset instead of overflow
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 🔥 initialize particles
function initParticles() {
    particles = []; // clear old particles
    for (let i = 0; i < 120; i++) {
        particles.push(new Particle());
    }
}

// 🔥 animation loop
function animateParticles() {
    if (!animationRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateParticles);
}


// =======================
// 🎉 BUTTON CLICK
// =======================
btn.addEventListener('click', () => {
    if (animationRunning) return; // 🔥 prevent multiple clicks

    canvas.style.display = 'block';

    initParticles();
    animationRunning = true;
    animateParticles();

    // 🔥 button update
    btn.innerText = "Enjoy your day! ✨";
    btn.disabled = true;
});


// =======================
// 📱 RESPONSIVE FIX
// =======================
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});