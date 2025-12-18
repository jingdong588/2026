// 祝福语数据
const blessings2026 = [
    "✨ 告别2025，拥抱2026！愿你新的一年心想事成，万事如意！",
    "🎉 2026新年快乐！愿你的每一天都充满阳光和欢笑！",
    "🌟 新年新气象，2026年愿你事业腾飞，健康平安！",
    "❤️ 跨年之际，感谢有你陪伴。2026年，愿我们继续同行！",
    "🎊 2026年来临，祝你财源滚滚，幸福满满，好运连连！",
    "🚀 踏上2026的新征程，愿你勇往直前，梦想成真！",
    "🎇 烟花绽放时，许下2026年的心愿，愿所有美好如期而至！",
    "🍀 2026年，愿你拥有绿码般的顺遂，生活安康，心想事成！",
    "💫 时光流转，岁月更迭。2026年，愿你遇见更好的自己！",
    "🎆 跨年钟声敲响时，愿2026年带给你无限的希望与可能！"
];

const creativeBlessings = [
    { emoji: "🎄🎅", text: "圣诞的余温还未散去，新年的钟声已然敲响。2026，双倍快乐！" },
    { emoji: "💰📈", text: "2026，祝你股票长红，钱包鼓鼓，财富自由！" },
    { emoji: "🌏✈️", text: "新的一年，愿你踏遍山河，看尽世间繁华，2026旅途愉快！" },
    { emoji: "💻🚀", text: "致程序员：2026，愿你的代码无bug，需求不改，准时下班！" },
    { emoji: "📚🎓", text: "学子们，2026年金榜题名，学业有成，前程似锦！" },
    { emoji: "🏠❤️", text: "2026，愿你的家充满温馨，爱意满满，幸福安康！" },
    { emoji: "🍷🥂", text: "举起酒杯，为2025干杯，为2026祝福！新年快乐！" },
    { emoji: "🎵🎶", text: "让美妙的旋律伴随你跨入2026，每一天都有好心情！" }
];

const resolutions = [
    "学习一门新技能",
    "读30本书",
    "坚持每周锻炼",
    "每天早睡早起",
    "存钱实现一个小目标",
    "去3个新地方旅行",
    "减少屏幕使用时间",
    "学会做5道新菜",
    "每天写感恩日记",
    "每月做一次志愿者"
];

const wishes = [
    "事业有成", "健康平安", "爱情甜蜜", "财源广进",
    "学业进步", "家庭幸福", "旅行愉快", "梦想成真"
];

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 显示当前日期
    const currentDate = new Date();
    document.getElementById('current-date').textContent = currentDate.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });

    // 初始化倒计时
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // 随机显示一条祝福语预览
    showRandomBlessingPreview();

    // 添加一些交互效果
    addCardHoverEffects();

    // 初始化祝福语列表
    loadAllBlessings();
});

// 更新倒计时
function updateCountdown() {
    const now = new Date();
    const newYear2026 = new Date('January 1, 2026 00:00:00');
    const diff = newYear2026 - now;

    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// 显示随机祝福语预览
function showRandomBlessingPreview() {
    const randomIndex = Math.floor(Math.random() * blessings2026.length);
    document.getElementById('blessing-preview').innerHTML = `<p>${blessings2026[randomIndex]}</p >`;
}

// 显示所有祝福语
function showBlessings() {
    hideAllContainers();
    document.getElementById('blessings-container').style.display = 'block';

    // 滚动到祝福语区域
    document.getElementById('blessings-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 隐藏所有容器
function hideAllContainers() {
    document.getElementById('blessings-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'none';
    document.getElementById('resolution-container').style.display = 'none';
    document.getElementById('countdown-animation-container').style.display = 'none';
}

// 隐藏祝福语
function hideBlessings() {
    document.getElementById('blessings-container').style.display = 'none';
}

// 加载所有祝福语
function loadAllBlessings() {
    const blessingsList = document.getElementById('blessings-list');
    blessingsList.innerHTML = '';

    blessings2026.forEach((blessing, index) => {
        const blessingItem = document.createElement('div');
        blessingItem.className = 'blessing-item';
        blessingItem.innerHTML = `
            <div>
                <span class="blessing-number">${index + 1}</span>
                <span class="blessing-text">${blessing}</span>
            </div>
        `;
        blessingsList.appendChild(blessingItem);
    });
}

// 显示创意祝福
function showCreativeBlessings() {
    hideAllContainers();

    const blessingsList = document.getElementById('blessings-list');
    blessingsList.innerHTML = '';

    creativeBlessings.forEach((item, index) => {
        const blessingItem = document.createElement('div');
        blessingItem.className = 'blessing-item';
        blessingItem.innerHTML = `
            <div>
                <span class="blessing-number">${index + 1}</span>
                <span style="font-size: 1.5rem; margin-right: 10px;">${item.emoji}</span>
                <span class="blessing-text">${item.text}</span>
            </div>
        `;
        blessingsList.appendChild(blessingItem);
    });

    document.getElementById('blessings-container').style.display = 'block';
    document.getElementById('blessings-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 生成个性化祝福
function generatePersonalBlessing() {
    const userName = document.getElementById('user-name').value.trim() || '亲爱的朋友';

    // 随机选择3个愿望
    const shuffledWishes = [...wishes].sort(() => 0.5 - Math.random());
    const selectedWishes = shuffledWishes.slice(0, 3);

    let blessingText;
    if (selectedWishes.length === 1) {
        blessingText = `${userName}，祝你2026年${selectedWishes[0]}！`;
    } else {
        const lastWish = selectedWishes.pop();
        blessingText = `${userName}，祝你2026年${selectedWishes.join('、')}和${lastWish}！`;
    }

    // 添加一些装饰
    const emojis = ['✨', '🎉', '🌟', '❤️', '🎊', '🚀', '🎇', '🍀'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    document.getElementById('result-content').innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 3rem; margin-bottom: 20px;">${randomEmoji}</div>
            <p style="font-size: 1.5rem; margin-bottom: 30px; line-height: 1.6;">${blessingText}</p >
            <p style="color: #ffcc00; font-style: italic;">—— 来自2026跨年祝福生成器的祝福</p >
        </div>
    `;

    hideAllContainers();
    document.getElementById('result-container').style.display = 'block';

    document.getElementById('result-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 隐藏结果
function hideResult() {
    document.getElementById('result-container').style.display = 'none';
}

// 显示新年决心
function showResolutions() {
    hideAllContainers();

    const resolutionContent = document.getElementById('resolution-content');
    let html = '<div style="text-align: center; padding: 20px;">';
    html += '<h3 style="color: #00ffcc; margin-bottom: 25px;">🎯 你的2026年新年决心可以包括：</h3>';
    html += '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">';

    resolutions.forEach((resolution, index) => {
        html += `
            <div style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 10px; border-left: 4px solid #ff9a00;">
                <span style="color: #ffcc00; margin-right: 10px;">${index + 1}.</span>
                <span>${resolution}</span>
            </div>
        `;
    });

    html += '</div>';
    html += '<p style="margin-top: 30px; font-size: 1.2rem; color: #ffcc00;">💪 2026，让我们一起成为更好的自己！</p >';
    html += '</div>';

    resolutionContent.innerHTML = html;
    document.getElementById('resolution-container').style.display = 'block';

    document.getElementById('resolution-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 隐藏新年决心
function hideResolution() {
    document.getElementById('resolution-container').style.display = 'none';
}

// 开始倒计时动画
function startCountdown() {
    hideAllContainers();
    document.getElementById('countdown-animation-container').style.display = 'block';

    const countdownNumber = document.getElementById('countdown-number');
    const countdownText = document.querySelector('.countdown-text');

    let count = 10;
    countdownNumber.textContent = count;
    countdownText.textContent = "准备迎接2026年！";

    const countdownInterval = setInterval(() => {
        count--;
        countdownNumber.textContent = count;

        if (count === 0) {
            clearInterval(countdownInterval);
            countdownNumber.textContent = '🎊';
            countdownText.textContent = "欢迎来到2026年！新年快乐！";

            // 播放庆祝音效（模拟）
            playCelebrationSound();

            // 显示烟花
            setTimeout(() => {
                startFireworks();
            }, 1000);
        }
    }, 1000);

    document.getElementById('countdown-animation-container').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 隐藏倒计时动画
function hideCountdownAnimation() {
    document.getElementById('countdown-animation-container').style.display = 'none';
}

// 开始烟花
function startFireworks() {
    // 烟花功能由fireworks.js处理
    // 这里只是显示一个提示
    alert("🎆 烟花表演开始！请欣赏屏幕上的烟花效果！\n\n（注：这是一个简化的烟花模拟，实际烟花效果需要更复杂的动画实现）");
}

// 播放庆祝音效（模拟）
function playCelebrationSound() {
    // 在实际应用中，这里可以播放音频文件
    // 由于浏览器限制，这里只模拟
    console.log("播放庆祝音效：🎵 新年快乐！");
}

// 添加卡片悬停效果
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
        });
    });
}

// 分享功能
function shareOnWeibo() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("2026年跨年祝福语生成器 - 送上你的新年祝福！");
    window.open(`https://service.weibo.com/share/share.php?url=${url}&title=${title}`, '_blank');
}

function shareOnWeChat() {
    alert("微信分享功能：\n\n请点击微信右上角的分享按钮，将本页面分享给朋友或朋友圈。");
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert("链接已复制到剪贴板！");
    }).catch(err => {
        console.error('复制失败:', err);
        prompt("请手动复制以下链接：", url);
    });
}

function resetApp() {
    if (confirm("确定要重置应用吗？所有输入和选择将被清除。")) {
        document.getElementById('user-name').value = '';
        hideAllContainers();
        showRandomBlessingPreview();
        alert("应用已重置！");
    }
}
// 简单的烟花效果模拟
class Fireworks {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.particles = [];
        this.animationId = null;
        this.isActive = false;
    }

    start() {
        if (this.isActive) return;

        this.isActive = true;
        this.container.innerHTML = '';
        this.container.style.position = 'fixed';
        this.container.style.top = '0';
        this.container.style.left = '0';
        this.container.style.width = '100%';
        this.container.style.height = '100%';
        this.container.style.pointerEvents = 'none';
        this.container.style.zIndex = '1000';

        this.createFireworks();
        this.animate();

        // 30秒后自动停止
        setTimeout(() => {
            this.stop();
        }, 30000);
    }

    stop() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.container.innerHTML = '';
    }

    createFireworks() {
        // 创建多个烟花爆炸
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createExplosion(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight / 2
                );
            }, i * 600);
        }

        // 持续创建新烟花
        this.interval = setInterval(() => {
            if (this.isActive) {
                this.createExplosion(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight / 2
                );
            } else {
                clearInterval(this.interval);
            }
        }, 800);
    }

    createExplosion(x, y) {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        const particleCount = 50 + Math.floor(Math.random() * 50);

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.opacity = '1';

            this.container.appendChild(particle);

            this.particles.push({
                element: particle,
                x: x,
                y: y,
                angle: Math.random() * Math.PI * 2,
                speed: 2 + Math.random() * 3,
                friction: 0.95,
                gravity: 0.1,
                opacity: 1,
                life: 100 + Math.random() * 50
            });
        }
    }

    animate() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];

            particle.x += Math.cos(particle.angle) * particle.speed;
            particle.y += Math.sin(particle.angle) * particle.speed + particle.gravity;

            particle.speed *= particle.friction;
            particle.life--;
            particle.opacity = particle.life / 150;

            if (particle.life <= 0) {
                particle.element.remove();
                this.particles.splice(i, 1);
            } else {
                particle.element.style.left = `${particle.x}px`;
                particle.element.style.top = `${particle.y}px`;
                particle.element.style.opacity = particle.opacity;
                particle.element.style.transform = `scale(${particle.opacity})`;
            }
        }

        if (this.isActive) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
}

// 初始化烟花
const fireworks = new Fireworks('fireworks-container');

// 导出函数供主脚本调用
window.startFireworks = function() {
    fireworks.start();
};
// 精确的实时倒计时
class RealTimeCountdown {
    constructor() {
        this.targetDate = new Date('January 1, 2026 00:00:00 GMT+08:00');
        this.intervalId = null;
        this.isRunning = false;
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.updateDisplay();

        this.intervalId = setInterval(() => {
            this.updateDisplay();
        }, 1000);
    }

    stop() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    }

    updateDisplay() {
        const now = new Date();
        const diff = this.targetDate - now;

        if (diff <= 0) {
            this.stop();
            this.showNewYearMessage();
            return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // 更新页面显示
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');

        if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');

        // 添加动画效果
        this.animateNumber(secondsElement, seconds);
    }

    animateNumber(element, newValue) {
        if (element && element.dataset.lastValue !== newValue.toString()) {
            element.style.transform = 'scale(1.2)';
            element.style.color = '#ff0058';

            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.color = '#00ffcc';
            }, 300);

            element.dataset.lastValue = newValue.toString();
        }
    }

    showNewYearMessage() {
        // 当倒计时结束时显示消息
        alert("🎊 2026年新年快乐！ 🎊\n\n愿新的一年带给你无限的幸福与成功！");

        // 更新页面显示
        const countdownDisplay = document.getElementById('countdown-display');
        if (countdownDisplay) {
            countdownDisplay.innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <div style="font-size: 3rem; margin-bottom: 20px;">🎉🎊✨</div>
                    <h3 style="color: #ffcc00;">2026年已到来！</h3>
                    <p>新年快乐！</p >
                </div>
            `;
        }
    }
}

// 初始化倒计时
const countdown = new RealTimeCountdown();

// 页面加载后自动开始
document.addEventListener('DOMContentLoaded', function() {
    countdown.start();
});

// 导出函数供主脚本调用
window.updateCountdown = function() {
    countdown.updateDisplay();
};