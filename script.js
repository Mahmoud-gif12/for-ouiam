const q = (id) => document.getElementById(id);
let musicStarted = false;

// --- OS Logic & Dual Timezone System ---
q('unlock-btn').onclick = () => {
    const pwd = q('password-input').value.toLowerCase().trim();
    if (pwd === 'ouiam') {
        if(!musicStarted) { q('bg-music').play().catch(()=>{}); musicStarted = true; }
        q('lock-screen').classList.add('hidden');
        q('home-screen').classList.remove('hidden');
    } else {
        q('lock-message').innerText = pwd === 'mahmoud' ? "That's my name! Type yours ❤️" : "Access Denied.";
    }
};

function openApp(id) {
    q('home-screen').classList.add('hidden');
    q(id).classList.remove('hidden');
    
    if(id === 'app-game') startGame();
    if(id === 'app-letter') startLetter();
    if(id === 'app-distance') startDistanceCounter();
    if(id === 'app-weather') setWeather('rain'); 
}

function closeApp() {
    document.querySelectorAll('.app-screen').forEach(app => app.classList.add('hidden'));
    q('home-screen').classList.remove('hidden');
    
    // Reset Story App
    if (q('bar-top')) { q('bar-top').classList.remove('active'); q('bar-bottom').classList.remove('active'); }
    q('netflix-dashboard').classList.remove('hidden');
    q('netflix-dashboard').style.opacity = '1';
    q('movie-phase').classList.add('hidden');
    storyStarted = false;
    q('chat-container').innerHTML = '<div class="typing-indicator hidden" id="typing"><span></span><span></span><span></span></div>';
    q('finale-wrapper').classList.add('hidden');
    q('secret-page').classList.add('hidden');
    q('countdown-container').classList.add('hidden');
    q('secret-btn').classList.add('hidden');
    q('story-home-btn').classList.add('hidden');
    q('no-btn').style.display = 'inline-block';
    q('yes-btn').innerText = "Yes, forever 💞";
}

setInterval(() => {
    const now = new Date();

    // Mahmoud's Time (China)
    const mOptions = { timeZone: 'Asia/Shanghai', hour: 'numeric', minute: '2-digit', hour12: true };
    q('m-time').innerText = now.toLocaleTimeString('en-US', mOptions);

    // Ouiam's Time (Morocco)
    const oOptions = { timeZone: 'Africa/Casablanca', hour: 'numeric', minute: '2-digit', hour12: true };
    q('o-time').innerText = now.toLocaleTimeString('en-US', oOptions);

    // Calculate Day/Night icon for each specific timezone
    const mHour = parseInt(now.toLocaleTimeString('en-US', { timeZone: 'Asia/Shanghai', hour: 'numeric', hour12: false }));
    const oHour = parseInt(now.toLocaleTimeString('en-US', { timeZone: 'Africa/Casablanca', hour: 'numeric', hour12: false }));

    q('m-weather').innerText = (mHour >= 6 && mHour < 18) ? '☀️' : '🌙';
    q('o-weather').innerText = (oHour >= 6 && oHour < 18) ? '☀️' : '🌙';
}, 1000);

// --- APP 1: Story (Netflix -> WhatsApp) ---
let storyStarted = false;

q('play-story-btn').onclick = () => {
    q('netflix-dashboard').style.opacity = '0';
    setTimeout(() => {
        q('netflix-dashboard').classList.add('hidden');
        q('movie-phase').classList.remove('hidden');
        q('bar-top').classList.add('active');
        q('bar-bottom').classList.add('active');
        startStorySequence();
    }, 500);
};

async function startStorySequence() {
    if(storyStarted) return; storyStarted = true;
    const messages = ["Hey beautiful ✨", "I coded a whole operating system.", "Just to ask you one question...", "Wait for it."];
    const chat = q('chat-container'), typing = q('typing');
    for (let msg of messages) {
        typing.classList.remove('hidden'); chat.appendChild(typing); chat.scrollTop = chat.scrollHeight;
        await new Promise(r => setTimeout(r, 1500));
        typing.classList.add('hidden');
        const div = document.createElement('div'); div.className = 'wa-msg'; div.innerText = msg;
        chat.appendChild(div); chat.scrollTop = chat.scrollHeight;
    }
    setTimeout(() => {
        q('whatsapp-wrapper').classList.add('hidden');
        q('finale-wrapper').classList.remove('hidden');
        initParticles();
        setTimeout(() => q('countdown-container').classList.remove('hidden'), 3000);
        setTimeout(() => q('secret-btn').classList.remove('hidden'), 4000);
    }, 1500);
}

const pCanvas = q('particle-canvas'), pCtx = pCanvas.getContext('2d');
let particles = [];
function initParticles() {
    pCanvas.width = window.innerWidth; pCanvas.height = 200;
    pCtx.fillStyle = "white"; pCtx.font = `bold ${Math.min(window.innerWidth/4, 80)}px Poppins`;
    pCtx.textAlign = "center"; pCtx.fillText("Ouiam ❤️", pCanvas.width/2, 100);
    const data = pCtx.getImageData(0,0, pCanvas.width, pCanvas.height);
    pCtx.clearRect(0,0, pCanvas.width, pCanvas.height);
    for(let y=0; y<data.height; y+=4) {
        for(let x=0; x<data.width; x+=4) {
            if(data.data[(y*4*data.width)+(x*4)+3] > 128) particles.push({ x: Math.random()*pCanvas.width, y: Math.random()*pCanvas.height, dx: x, dy: y });
        }
    }
    animateParticles();
}
function animateParticles() {
    pCtx.clearRect(0,0, pCanvas.width, pCanvas.height);
    pCtx.fillStyle = '#E50914';
    particles.forEach(p => { p.x += (p.dx - p.x)*0.05; p.y += (p.dy - p.y)*0.05; pCtx.beginPath(); pCtx.arc(p.x, p.y, 2, 0, Math.PI*2); pCtx.fill(); });
    requestAnimationFrame(animateParticles);
}

setInterval(() => {
    const d = new Date("July 4, 2026 00:00:00").getTime() - Date.now();
    if(q("countdown")) q("countdown").innerHTML = `${Math.floor(d/(86400000))}d ${Math.floor((d%86400000)/3600000)}h ${Math.floor((d%3600000)/60000)}m ${Math.floor((d%60000)/1000)}s`;
}, 1000);

q('secret-btn').onclick = () => q('secret-page').classList.remove('hidden');
const runAway = (e) => { e.preventDefault(); q('no-btn').style.transform = `translate(${(Math.random()*150)-75}px, ${(Math.random()*150)-75}px)`; };
q('no-btn').onmouseover = runAway; q('no-btn').ontouchstart = runAway;
q('yes-btn').onclick = (e) => { 
    e.target.innerText = "I love you too! ❤️"; 
    q('no-btn').style.display = 'none'; 
    q('story-home-btn').classList.remove('hidden'); 
};

// --- APP 2: Vault & Domain Expansion ---
const letters = { miss: { t: "When You Miss Me", b: "Look at the moon. It's the exact same one I'm looking at. I'm just a call away." }, sad: { t: "When You Are Sad", b: "Take a deep breath. I am immensely proud of you, and I love you." } };
window.openLetter = (k) => { q('letter-title').innerText = letters[k].t; q('letter-body').innerText = letters[k].b; q('letter-modal').classList.remove('hidden'); };
window.closeLetter = () => q('letter-modal').classList.add('hidden');

let lastTap = 0;
q('app-vault').addEventListener('touchstart', (e) => { const time = new Date().getTime(); if (time - lastTap < 300) q('domain-expansion').classList.remove('hidden'); lastTap = time; });
q('app-vault').addEventListener('dblclick', () => q('domain-expansion').classList.remove('hidden'));
window.closeDomain = () => q('domain-expansion').classList.add('hidden');

// --- APP 3: Universe Map ---
window.showStar = (msg) => {
    q('star-message').innerText = msg; q('star-message').classList.remove('hidden');
    const s = document.createElement('div');
    s.style.cssText = `position:absolute; width:100px; height:2px; background:linear-gradient(90deg, white, transparent); top:${Math.random()*50}vh; left:${Math.random()*100}vw; transform:rotate(-45deg); z-index:100;`;
    s.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-200px, 200px)' }], { duration: 500 });
    document.body.appendChild(s); setTimeout(()=>s.remove(), 500);
};

// --- APP 4: Heartbeat ---
let beatSpd = 2.0;
q('beating-heart').onclick = (e) => {
    beatSpd = Math.max(0.3, beatSpd - 0.2); e.target.style.animationDuration = beatSpd + 's';
    q('heart-msg').innerText = beatSpd <= 0.5 ? "My heart is racing! 💓" : "You make it beat faster...";
};

// --- APP 5: Game (Bunny 🐰) ---
const gCanvas = q('game-canvas'), gCtx = gCanvas.getContext('2d');
let gameOn = false, dinoY = 100, vel = 0, jump = false, obsX = 300, score = 0;
function startGame() { gCanvas.width = 300; gCanvas.height = 150; gameOn = true; dinoY = 100; vel = 0; obsX = 300; score = 0; gameLoop(); }
window.endGame = () => { gameOn = false; };
gCanvas.onclick = () => { if(!jump) { vel = -8; jump = true; } };

function gameLoop() {
    if(!gameOn) return;
    gCtx.fillStyle = "#000"; gCtx.fillRect(0,0,300,150);
    vel += 0.6; dinoY += vel; if(dinoY > 120) { dinoY = 120; jump = false; }
    
    gCtx.font = "24px Arial"; gCtx.fillText("🐰", 48, dinoY + 18);
    
    obsX -= 4; if(obsX < -20) { obsX = 300; score++; }
    gCtx.fillStyle = "#e50914"; gCtx.font = "20px Arial"; gCtx.fillText("❤️", obsX, 140);
    gCtx.fillStyle = "#fff"; gCtx.font = "10px 'Press Start 2P'"; gCtx.fillText(`Score: ${score}`, 10, 20);
    if(obsX < 70 && obsX > 30 && dinoY > 100) { gameOn = false; alert("Game Over! Score: " + score); startGame(); return; }
    if(score >= 5) { gameOn = false; alert("You caught my heart! You Win! ❤️"); return; }
    requestAnimationFrame(gameLoop);
}

// --- APP 6: Cinematic Letter ---
let letterTyping = false;
function startLetter() {
    if(letterTyping) return; letterTyping = true;
    const txt = "I wrote this code so you always have a place to visit when you miss me. I love you, ";
    q('typed-letter').innerHTML = ''; q('glowing-name').classList.add('hidden'); q('movie-ending').classList.add('hidden');
    let i = 0;
    function type() {
        if(i < txt.length) { q('typed-letter').innerHTML += txt.charAt(i); i++; setTimeout(type, [',','.'].includes(txt.charAt(i-1)) ? 500 : 50); }
        else { setTimeout(() => { q('glowing-name').classList.remove('hidden'); setTimeout(() => q('movie-ending').classList.remove('hidden'), 3000); letterTyping = false; }, 1000); }
    }
    type();
}

// --- APP 7: Thoughts (50 Random Thoughts) ---
const thoughts = [
    "I wonder if you’re smiling right now ❤️", "I wish I could pause time whenever we talk.", "You are the best notification on my phone.", "Every day closer to July 4th is a victory.", "I'm so incredibly proud of you.", "Just hearing your voice makes my day better.", "I was just thinking about your laugh.", "You look beautiful today. I don't even need to see you to know that.", "Distance means nothing when someone means everything.", "I can't wait to finally hold your hand.", "You are my favorite daydream.", "I love the way your mind works.", "If I could teleport, I'd be sitting next to you right now.", "You make the miles between us feel like millimeters.", "I was just remembering the first time we talked.", "You are the missing piece I didn't know I was looking for.", "I smile at my phone way too much because of you.", "I'm counting down the seconds until July 4th.", "You have my whole heart, all the way in Morocco.", "I love how passionate you are about the things you care about.", "I hope you know how deeply loved you are.", "You make every difficult day worth it.", "I'd cross the world twice just to see you smile.", "You're my safe place.", "I love that we can talk about absolutely anything.", "Just a random reminder: you are incredible.", "I wish I could send you a real hug right now.", "You are the best part of my every day.", "I'm so lucky to have you in my life.", "Even 10,460 kilometers away, I feel closest to you.", "I love learning new things about you.", "You have the most beautiful soul.", "I can't wait for the day we don't have to say goodbye through a screen.", "My favorite place to be is inside your thoughts.", "You inspire me to be a better man.", "I was just looking at our pictures and smiling.", "No matter what time it is, I'm always thinking of you.", "You are completely, absolutely, and undeniably amazing.", "I love how we understand each other without even trying.", "My heart skips a beat every time your name pops up.", "You're the first thing I think about when I wake up.", "You're the last thing on my mind before I sleep.", "I cherish every single conversation we have.", "10,460 kilometers is nothing compared to how much I love you.", "I love your sense of humor.", "You are my greatest adventure.", "I can't wait to make a million memories with you.", "You make my world so much brighter.", "I love you more than words could ever explain.", "Forever isn't long enough with you."
];
q('think-btn').onclick = () => {
    q('thought-display').style.opacity = '0';
    setTimeout(() => { q('thought-display').innerText = `"${thoughts[Math.floor(Math.random() * thoughts.length)]}"`; q('thought-display').style.opacity = '1'; }, 300);
};

// --- APP 8: Distance Tracker ---
let distanceStarted = false;
function startDistanceCounter() {
    if (distanceStarted) return; distanceStarted = true;
    const counter = q('km-counter');
    let currentKm = 0; const targetKm = 10460; const duration = 2000; const interval = 20;
    const increment = targetKm / (duration / interval);
    const updateCount = setInterval(() => {
        currentKm += increment;
        if (currentKm >= targetKm) { clearInterval(updateCount); counter.innerText = "10,460"; }
        else { counter.innerText = Math.ceil(currentKm).toLocaleString(); }
    }, interval);
}

// --- APP 9: Daily Note ---
const dailyNotes = [
    "Day 1: I love how much you care about the little things.", 
    "Day 2: Just a reminder that you are my favorite person in the world.", 
    "Day 3: I hope you slept well. I was dreaming about you.", 
    "Day 4: Distance means so little when someone means so much.", 
    "Day 5: You make me want to be a better man every single day."
];
q('daily-envelope').onclick = () => {
    const today = new Date().toDateString();
    const lastOpened = localStorage.getItem('lastOpenedDate');
    let noteIndex = parseInt(localStorage.getItem('noteIndex')) || 0;

    if (lastOpened === today) q('daily-message').innerText = "You already opened today's note! Come back tomorrow for another one. ❤️";
    else if (noteIndex >= dailyNotes.length) q('daily-message').innerText = "You've read all the current notes! I need to write you more...";
    else {
        q('daily-message').innerText = dailyNotes[noteIndex];
        localStorage.setItem('lastOpenedDate', today);
        localStorage.setItem('noteIndex', noteIndex + 1);
    }
};

// --- APP 10: Weather of Emotions ---
function setWeather(type) {
    const bgEffect = q('weather-background-effect');
    const icon = q('weather-icon');
    const emotionText = q('today-emotion');

    bgEffect.className = ''; 
    icon.style.transform = 'scale(0.5)';

    setTimeout(() => {
        if (type === 'rain') {
            bgEffect.classList.add('weather-rain');
            icon.innerText = '🌧️';
            emotionText.innerText = "Today's emotion: Missing You";
        } else if (type === 'sun') {
            bgEffect.classList.add('weather-sun');
            icon.innerText = '☀️';
            emotionText.innerText = "Today's emotion: Pure Happiness ❤️";
        } else if (type === 'stars') {
            bgEffect.classList.add('weather-stars');
            icon.innerText = '🌟';
            emotionText.innerText = "Today's emotion: Deep Connection 💫";
        }
        icon.style.transform = 'scale(1)';
    }, 300);
}