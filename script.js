const tg = window.Telegram.WebApp;
tg.expand();

// Элементы
const snowToggle = document.getElementById('snowToggle');
const saveBtn = document.getElementById('saveBtn');
const previewStatus = document.getElementById('previewStatus');

// --- Отрисовка снега ---
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let width, height, particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Snowflake {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.5 + 0.5;
        this.speed = Math.random() * 0.8 + 0.2;
        this.swing = Math.random() * 1;
        this.opacity = Math.random() * 0.6 + 0.1;
    }
    update() {
        this.y += this.speed;
        this.x += Math.sin(this.y / 50) * 0.5 * this.swing;
        if (this.y > height) {
            this.y = -10;
            this.x = Math.random() * width;
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const num = Math.floor(window.innerWidth / 8);
    for (let i = 0; i < num; i++) particles.push(new Snowflake());
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    if (snowToggle.checked) {
        particles.forEach(p => {
            p.update();
            p.draw();
        });
    }
    requestAnimationFrame(animate);
}

initParticles();
animate();

// --- Логика переключателя ---
snowToggle.addEventListener('change', (e) => {
    previewStatus.textContent = e.target.checked ? "Эффект включен" : "Эффект выключен";
    if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
});

// --- Логика сохранения ---
saveBtn.addEventListener('click', () => {
    if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('medium');
    
    // Собираем настройки
    const settings = {
        snow: snowToggle.checked
    };
    
    // Отправляем данные в бота (Telegram их получит)
    tg.sendData(JSON.stringify(settings));
    
    // Закрываем мини-приложение (как это обычно бывает)
    tg.close();
});
