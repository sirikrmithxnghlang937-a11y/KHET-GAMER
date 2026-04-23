// ==================== 
// LOVE LETTER WEBSITE
// Interactive Features
// ====================

// ===== CONFIGURATION =====
// แก้ไขข้อมูลตรงนี้ตามต้องการ

const CONFIG = {
    // รหัส PIN (รูปแบบ: DDMM เช่น วันที่ 14 เดือน 2 = 1402)
    PIN_CODE: '2026',
    
    // ชื่อคนรับจดหมาย
    RECIPIENT_NAME:'ขอบคุณในช่วงเวลา 💕',
    
    // เนื้อหาจดหมาย (แก้ไขได้ตามใจ)
    LETTER_LINES: [
        'เธอรู้ไหม?',
        'ทุกวันที่ได้อยู่กับเธอ',
        'คือความสุขที่สุดในโลก',
        '',
        'ยิ้มของเธอ',
        'ทำให้วันที่แย่ของฉัน',
        'กลายเป็นวันที่ดีได้เสมอ',
        '',
        'ฉันอยากบอกเธอว่า...',
        'ขอบคุณที่เข้ามาในชีวิต',
        'และทำให้ทุกวันพิเศษ',
        '',
        'รักเธอนะ 💕'
    ],
    
    // ลายเซ็น
    SIGNATURE: 'จากคนที่รักเธอ',
    // รูปภาพในแกลเลอรี่ (URL หรือ path ไปยังรูป)
    // ถ้าไม่มีรูป ให้ปล่อย array ว่าง
    GALLERY_PHOTOS: [
        // เพิ่มรูปได้ที่นี่ เช่น:
        
        // { src: 'images/photo1.jpg', caption: 'วันที่เราไปเที่ยวด้วยกันครั้งแรก 💕' },
        // { src: 'images/photo2.jpg', caption: 'ความทรงจำดีๆ ของเรา 🥰' },
        
    ]
};

// ===== STATE MANAGEMENT =====

let currentPin = '';
let isMusicPlaying = false;
let typingInterval = null;
let isLetterOpen = false;

// ===== INITIALIZATION =====

document.addEventListener('DOMContentLoaded', () => {
    initFloatingElements();
    initGallery();
    initCounter();
    initEnvelope();
});

// ===== FLOATING BACKGROUND =====

function initFloatingElements() {
    const heartsContainer = document.getElementById('floatingHearts');
    const flowersContainer = document.getElementById('floatingFlowers');
    
    const hearts = ['💕', '💖', '💗', '💓', '💝', '🤍', '💘'];
    const flowers = ['🌸', '🌺', '🌷', '💐', '🌹', '🌻', '🌼'];
    
    // Create floating hearts
    for (let i = 0; i < 20; i++) {
        createFloatingElement(heartsContainer, hearts, 'floating-heart', i);
    }
    
    // Create floating flowers
    for (let i = 0; i < 10; i++) {
        createFloatingElement(flowersContainer, flowers, 'floating-flower', i + 20);
    }
}

function createFloatingElement(container, items, className, index) {
    const el = document.createElement('div');
    el.className = className;
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.animationDelay = (Math.random() * 15) + 's';
    el.style.animationDuration = (10 + Math.random() * 10) + 's';
    el.style.fontSize = (15 + Math.random() * 20) + 'px';
    container.appendChild(el);
}

// ===== PIN SYSTEM =====

function enterPin(num) {
    if (currentPin.length < 4) {
        currentPin += num;
        updatePinDots();
        
        if (currentPin.length === 4) {
            setTimeout(checkPin, 200);
        }
    }
}

function clearPin() {
    currentPin = '';
    updatePinDots();
    document.getElementById('pinError').classList.remove('show');
}

function updatePinDots() {
    const dots = document.querySelectorAll('.pin-dots span');
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function checkPin() {
    if (currentPin === CONFIG.PIN_CODE) {
        // Correct PIN
        document.getElementById('pinScreen').classList.add('hidden');
        setTimeout(() => {
            document.getElementById('pinScreen').style.display = 'none';
        }, 500);
    } else {
        // Wrong PIN
        document.getElementById('pinError').classList.add('show');
        currentPin = '';
        updatePinDots();
        
        // Shake animation
        const container = document.querySelector('.pin-container');
        container.style.animation = 'shake 0.5s';
        setTimeout(() => {
            container.style.animation = '';
        }, 500);
    }
}

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// ===== NAVIGATION =====

function goToMain() {
    document.getElementById('landingPage').classList.add('hidden');
    setTimeout(() => {
        document.getElementById('landingPage').style.display = 'none';
        document.getElementById('mainPage').classList.add('active');
    }, 800);
}

// ===== ENVELOPE & LETTER =====

function initEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.addEventListener('click', openEnvelope);
}

function openEnvelope() {
    if (isLetterOpen) return;
    
    isLetterOpen = true;
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');
    
    // Start typing after envelope opens
    setTimeout(() => {
        startTyping();
    }, 600);
}

function startTyping() {
    const nameEl = document.getElementById('typingName');
    const contentEl = document.getElementById('letterContent');
    const signatureEl = document.getElementById('letterSignature');
    
    // Type recipient name first
    typeText(nameEl, 'ถึง: ' + CONFIG.RECIPIENT_NAME, 0, 100, () => {
        // Then type letter content
        setTimeout(() => {
            typeLetterContent(contentEl, 0, () => {
                // Finally type signature
                setTimeout(() => {
                    typeText(signatureEl, CONFIG.SIGNATURE, 0, 80, null);
                }, 500);
            });
        }, 300);
    });
}

function typeText(element, text, index, speed, callback) {
    if (index === 0) {
        element.innerHTML = '<span class="typing-cursor"></span>';
    }
    
    if (index < text.length) {
        element.innerHTML = text.substring(0, index + 1) + '<span class="typing-cursor"></span>';
        setTimeout(() => {
            typeText(element, text, index + 1, speed, callback);
        }, speed);
    } else {
        element.innerHTML = text;
        if (callback) callback();
    }
}

function typeLetterContent(element, lineIndex, callback) {
    if (lineIndex === 0) {
        element.innerHTML = '';
    }
    
    if (lineIndex < CONFIG.LETTER_LINES.length) {
        const line = CONFIG.LETTER_LINES[lineIndex];
        const p = document.createElement('p');
        p.innerHTML = '<span class="typing-cursor"></span>';
        element.appendChild(p);
        
        if (line === '') {
            p.innerHTML = '<br>';
            setTimeout(() => {
                typeLetterContent(element, lineIndex + 1, callback);
            }, 200);
        } else {
            typeParagraph(p, line, 0, 50, () => {
                setTimeout(() => {
                    typeLetterContent(element, lineIndex + 1, callback);
                }, 300);
            });
        }
    } else {
        if (callback) callback();
    }
}

function typeParagraph(element, text, index, speed, callback) {
    if (index < text.length) {
        element.innerHTML = text.substring(0, index + 1) + '<span class="typing-cursor"></span>';
        setTimeout(() => {
            typeParagraph(element, text, index + 1, speed, callback);
        }, speed + Math.random() * 50);
    } else {
        element.innerHTML = text;
        if (callback) callback();
    }
}

// ===== MUSIC CONTROL =====

function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const musicControl = document.querySelector('.music-control');
    const musicIcon = document.getElementById('musicIcon');
    
    if (isMusicPlaying) {
        music.pause();
        isMusicPlaying = false;
        musicControl.classList.remove('playing');
        musicIcon.textContent = '🎵';
        musicControl.querySelector('.music-text').textContent = 'เพลงประกอบ';
    } else {
        music.play().catch(e => {
            console.log('Audio play failed:', e);
            alert('กรุณากดเปิดเพลงเองนะ 💕 (บางเบราว์เซอร์ไม่อนุญาต auto-play)');
        });
        isMusicPlaying = true;
        musicControl.classList.add('playing');
        musicIcon.textContent = '💿';
        musicControl.querySelector('.music-text').textContent = 'กำลังเล่น...';
    }
}

// ===== GALLERY =====

function initGallery() {
    const grid = document.getElementById('galleryGrid');
    
    if (CONFIG.GALLERY_PHOTOS.length > 0) {
        // Remove placeholder
        const placeholder = grid.querySelector('.gallery-placeholder');
        if (placeholder) placeholder.remove();
        
        // Add photos
        CONFIG.GALLERY_PHOTOS.forEach(photo => {
            addGalleryItem(grid, photo);
        });
    }
}

function addGalleryItem(grid, photo) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = 'lazy';
    
    const caption = document.createElement('div');
    caption.className = 'gallery-caption';
    caption.textContent = photo.caption;
    
    item.appendChild(img);
    item.appendChild(caption);
    grid.appendChild(item);
}

function addPhotoPrompt() {
    const caption = prompt('ใส่ caption สำหรับรูปนี้:', 'วันที่เรา... 💕');
    if (caption) {
        alert('เพื่อเพิ่มรูปภาพ ให้แก้ไขไฟล์ script.js ในส่วน GALLERY_PHOTOS 💕');
    }
}

// ===== LOVE COUNTER =====

function initCounter() {
    const startDate = new Date(CONFIG.ANNIVERSARY_DATE);
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    document.getElementById('daysCounter').textContent = diffDays + ' วัน';
    document.getElementById('startDate').textContent = formatDate(startDate);
}

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('th-TH', options);
}

// ===== INTERACTIVE BUTTONS =====

function showILoveYou() {
    // Show modal
    const modal = document.getElementById('loveModal');
    modal.classList.add('active');
    
    // Create floating text
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingText('I LOVE YOU 💕');
        }, i * 300);
    }
    
    // Create heart rain
    createHeartRain();
}

function createFloatingText(text) {
    const el = document.createElement('div');
    el.className = 'love-popup';
    el.textContent = text;
    el.style.left = Math.random() * 80 + 10 + '%';
    el.style.top = '50%';
    document.body.appendChild(el);
    
    setTimeout(() => {
        el.remove();
    }, 3000);
}

function createHeartRain() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '🤍', '💘', '🌸', '🌺'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (20 + Math.random() * 30) + 'px';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 100);
    }
}

function playKissSound() {
    // Try to play the sound
    const kissSound = document.getElementById('kissSound');
    kissSound.play().catch(e => {
        // If audio fails, show visual feedback instead
        showKissEffect();
    });
    
    // Show visual effect
    showKissEffect();
}

function showKissEffect() {
    // Create kiss emoji popup
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const kiss = document.createElement('div');
            kiss.className = 'love-popup';
            kiss.textContent = '😘💋';
            kiss.style.left = (45 + Math.random() * 10) + '%';
            kiss.style.top = '40%';
            kiss.style.fontSize = '50px';
            document.body.appendChild(kiss);
            
            setTimeout(() => {
                kiss.remove();
            }, 3000);
        }, i * 400);
    }
    
    // Create floating hearts
    createHeartRain();
}

function showSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.classList.add('active');
    
    // Animate surprise hearts
    const heartsContainer = document.getElementById('surpriseHearts');
    heartsContainer.innerHTML = '';
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.textContent = ['💖', '💕', '💗', '💝'][Math.floor(Math.random() * 4)];
            heart.style.animation = `bounce 0.5s ${i * 0.1}s`;
            heartsContainer.appendChild(heart);
        }, i * 100);
    }
}

// ===== MODAL CONTROL =====

function closeModal() {
    document.getElementById('loveModal').classList.remove('active');
}

function closeSurprise() {
    document.getElementById('surpriseModal').classList.remove('active');
}

// Close modals on outside click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ===== EASTER EGGS =====

// Secret code: Type "love" anywhere
let keyBuffer = '';
document.addEventListener('keydown', (e) => {
    keyBuffer += e.key.toLowerCase();
    if (keyBuffer.length > 10) keyBuffer = keyBuffer.slice(-10);
    
    if (keyBuffer.includes('love')) {
        createHeartRain();
        showFloatingText('รักนะ 💕');
        keyBuffer = '';
    }
});

function showFloatingText(text) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.top = '20%';
    el.style.left = '50%';
    el.style.transform = 'translateX(-50%)';
    el.style.fontSize = '40px';
    el.style.color = '#ff69b4';
    el.style.fontWeight = 'bold';
    el.style.zIndex = '9999';
    el.style.textShadow = '0 0 20px #ffb6c1';
    el.style.animation = 'popupFloat 2s forwards';
    el.textContent = text;
    document.body.appendChild(el);
    
    setTimeout(() => el.remove(), 2000);
}

// Click heart easter egg
document.addEventListener('click', (e) => {
    if (e.target.closest('.special-btn')) return;
    
    // 10% chance to create a small heart on click
    if (Math.random() < 0.1) {
        const heart = document.createElement('div');
        heart.textContent = '💕';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.animation = 'popupFloat 1s forwards';
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
});

// ===== UTILITY =====

// Prevent zoom on double tap (mobile)
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

console.log('💕 Love Letter Website Loaded 💕');
console.log('พิมพ์ "love" บนคีย์บอร์ดเพื่อ easter egg!');
