import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDb9O0gO8nI7aMpYVbRUXBDHL1Chr2fHNk",
  authDomain: "letsdoit-cf8b3.firebaseapp.com",
  projectId: "letsdoit-cf8b3",
  storageBucket: "letsdoit-cf8b3.firebasestorage.app",
  messagingSenderId: "693966054701",
  appId: "1:693966054701:web:94029df9546a1595441fa4",
  measurementId: "G-ZT73XZT2CB"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

function buildVibeShareUrl() {
    const shareUrl = new URL("https://letsdoit.co.in/");
    shareUrl.hash = "vibes";
    return shareUrl.toString();
}

// WhatsApp Share Helper
window.shareOnWhatsApp = function(textMessage) {
    const shareUrl = buildVibeShareUrl();
    const fullMessage = `${textMessage}\n\nTry it yourself at: ${shareUrl}`;
    const encodedText = encodeURIComponent(fullMessage);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, "_blank", "noopener,noreferrer");
};

// Live Animated Canvas Script
const canvas = document.getElementById('festiveCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Sparkle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * -1.5 - 0.5;
        this.speedX = (Math.random() - 0.5) * 1;
        this.color = ['#f43f5e', '#fbbf24', '#a855f7', '#38bdf8', '#ffffff'][Math.floor(Math.random() * 5)];
        this.alpha = Math.random();
        this.fade = Math.random() * 0.02 + 0.005;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha -= this.fade;
        if (this.alpha <= 0 || this.y < 0) {
            this.y = canvas.height + 10;
            this.x = Math.random() * canvas.width;
            this.alpha = 1;
        }
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 70; i++) particles.push(new Sparkle());
function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateCanvas);
}
animateCanvas();

// Tab Switcher
window.switchTab = function(tabName) {
    ['Math', 'Reaction', 'Age', 'Vibe', 'Word', 'Habit'].forEach(t => {
        const tabEl = document.getElementById(`tab${t}`);
        const btnEl = document.getElementById(`btn${t}`);
        if (t === tabName) {
            tabEl.classList.remove('hidden');
            tabEl.classList.add('block');
            btnEl.className = "px-3 py-1.5 rounded-lg bg-pink-500/20 text-pink-300 border border-pink-500/30 font-bold transition whitespace-nowrap";
        } else {
            tabEl.classList.remove('block');
            tabEl.classList.add('hidden');
            btnEl.className = "px-3 py-1.5 rounded-lg hover:bg-slate-800 transition text-slate-300 whitespace-nowrap";
        }
    });
    if (tabName === 'Word' && currentScrambled === '') window.loadNewWord();
    if (tabName === 'Habit') window.renderHabits();
};

// 1. Math Puzzle Logic
let mathScore = 0, mathTime = 30, mathInterval = null, correctMathAns = 0;
window.startMath = function() {
    mathScore = 0; mathTime = 30;
    document.getElementById('mathScore').innerText = `Score: ${mathScore}`;
    document.getElementById('mathStartBtn').classList.add('hidden');
    document.getElementById('mathShareArea').classList.add('hidden');
    document.getElementById('mathInputArea').classList.remove('hidden');
    document.getElementById('mathInputArea').classList.add('flex');
    nextMath();
    if (mathInterval) clearInterval(mathInterval);
    mathInterval = setInterval(() => {
        mathTime--;
        document.getElementById('mathTimer').innerText = `Time Left: ${mathTime}s`;
        if (mathTime <= 0) {
            clearInterval(mathInterval);
            document.getElementById('mathQuestion').innerText = `Game Over! Score: ${mathScore}`;
            document.getElementById('mathInputArea').classList.remove('flex');
            document.getElementById('mathInputArea').classList.add('hidden');

            const shareArea = document.getElementById('mathShareArea');
            shareArea.classList.remove('hidden');
            shareArea.innerHTML = `
                <button onclick="window.shareOnWhatsApp('I just scored ${mathScore} points on the Quick Math Challenge! 🧠 Can you beat my score?')" class="px-5 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-500 transition inline-flex items-center gap-2">
                    <i class="fa-brands fa-whatsapp text-sm"></i> Share Score on WhatsApp
                </button>
            `;

            document.getElementById('mathStartBtn').classList.remove('hidden');
            document.getElementById('mathStartBtn').innerText = 'Play Again';
            document.getElementById('mathTimer').innerText = '';
        }
    }, 1000);
};
function nextMath() {
    const n1 = Math.floor(Math.random() * 20) + 1;
    const n2 = Math.floor(Math.random() * 20) + 1;
    const ops = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    if (op === '+') correctMathAns = n1 + n2;
    else if (op === '-') correctMathAns = n1 - n2;
    else correctMathAns = n1 * n2;

    document.getElementById('mathQuestion').innerText = `${n1} ${op} ${n2} = ?`;
    document.getElementById('mathAnswer').value = '';
    document.getElementById('mathAnswer').focus();
}
window.checkMath = function() {
    const rawVal = document.getElementById('mathAnswer').value;
    if (rawVal === '') return;
    if (parseInt(rawVal, 10) === correctMathAns) {
        mathScore += 10;
        document.getElementById('mathScore').innerText = `Score: ${mathScore}`;
    }
    nextMath();
};

// 2. Reflex Speed Test Logic (with Random Round Colors)
let reactionState = 'idle'; // 'idle' | 'waiting' | 'ready'
let startTime = 0;
let timeoutId = null;
let lastReactionMs = null;

const IDLE_BOX_CLASS = "bg-slate-900/80 p-12 rounded-2xl border border-slate-700 text-center cursor-pointer select-none transition min-h-[180px] flex flex-col items-center justify-center space-y-2";

const WAIT_THEMES = [
    "bg-rose-900/85 border-rose-500 shadow-lg shadow-rose-900/40",
    "bg-amber-900/85 border-amber-500 shadow-lg shadow-amber-900/40",
    "bg-purple-900/85 border-purple-500 shadow-lg shadow-purple-900/40",
    "bg-indigo-900/85 border-indigo-500 shadow-lg shadow-indigo-900/40",
    "bg-fuchsia-900/85 border-fuchsia-500 shadow-lg shadow-fuchsia-900/40"
];

const GO_THEMES = [
    "bg-emerald-600 border-emerald-300 shadow-lg shadow-emerald-600/50",
    "bg-cyan-600 border-cyan-300 shadow-lg shadow-cyan-600/50",
    "bg-lime-600 border-lime-300 shadow-lg shadow-lime-600/50",
    "bg-teal-600 border-teal-300 shadow-lg shadow-teal-600/50",
    "bg-sky-600 border-sky-300 shadow-lg shadow-sky-600/50"
];

function pickRandomTheme(list, excludeClass = "") {
    const candidates = list.filter(item => item !== excludeClass);
    const pool = candidates.length > 0 ? candidates : list;
    return pool[Math.floor(Math.random() * pool.length)];
}

function applyBoxTheme(themeClasses) {
    const box = document.getElementById('reactionBox');
    box.className = `p-12 rounded-2xl border text-center cursor-pointer select-none transition min-h-[180px] flex flex-col items-center justify-center space-y-2 ${themeClasses}`;
}

function renderReflexIdle(titleText, descText, showReplay = false) {
    const title = document.getElementById('reactionTitle');
    const desc = document.getElementById('reactionDesc');
    const shareArea = document.getElementById('reactionShareArea');

    if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
    }

    reactionState = 'idle';
    document.getElementById('reactionBox').className = IDLE_BOX_CLASS;
    title.innerText = titleText;
    desc.innerText = descText;

    if (showReplay && typeof lastReactionMs === 'number') {
        shareArea.classList.remove('hidden');
        shareArea.innerHTML = `
            <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button type="button" onclick="event.stopPropagation(); window.startReactionRound();" class="px-5 py-2.5 festive-bg-gradient text-white font-bold rounded-xl text-xs hover:opacity-90 transition shadow-md">
                    <i class="fa-solid fa-rotate-right mr-1.5"></i> Play Again
                </button>
                <button type="button" onclick="event.stopPropagation(); window.shareOnWhatsApp('My reaction speed is ${lastReactionMs} ms! ⚡ Can you beat me?')" class="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-500 transition inline-flex items-center gap-2">
                    <i class="fa-brands fa-whatsapp text-sm"></i> Share Score on WhatsApp
                </button>
            </div>
        `;
    } else {
        shareArea.classList.add('hidden');
        shareArea.innerHTML = '';
    }
}

window.startReactionRound = function() {
    const title = document.getElementById('reactionTitle');
    const desc = document.getElementById('reactionDesc');
    const shareArea = document.getElementById('reactionShareArea');

    if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
    }

    reactionState = 'waiting';
    shareArea.classList.add('hidden');
    shareArea.innerHTML = '';

    const waitTheme = pickRandomTheme(WAIT_THEMES);
    const goTheme = pickRandomTheme(GO_THEMES);

    applyBoxTheme(waitTheme);
    title.innerText = "Wait for the Color Change...";
    desc.innerText = "Don't click until the box lights up!";

    const randomTime = Math.floor(Math.random() * 2500) + 1500;
    timeoutId = setTimeout(() => {
        if (reactionState !== 'waiting') return;
        reactionState = 'ready';
        startTime = Date.now();
        applyBoxTheme(goTheme);
        title.innerText = "CLICK NOW!";
        desc.innerText = "⚡ GO GO GO!";
    }, randomTime);
};

window.handleReactionClick = function() {
    if (reactionState === 'idle') {
        window.startReactionRound();
    } else if (reactionState === 'waiting') {
        renderReflexIdle(
            "Too Soon! ❌",
            "You clicked before the signal changed. Click anywhere in the box to try again.",
            false
        );
    } else if (reactionState === 'ready') {
        lastReactionMs = Date.now() - startTime;
        renderReflexIdle(
            `Your Time: ${lastReactionMs} ms! 🚀`,
            "Click the box or press Play Again to beat your score.",
            true
        );
    }
};

// 3. Exact Age Calculator Logic
window.calculateAge = function() {
    const dob = document.getElementById('dobInput').value;
    const res = document.getElementById('ageResult');
    if (!dob) {
        alert("Please select your date of birth!");
        return;
    }
    const birthDate = new Date(dob);
    const now = new Date();
    const diffTime = Math.abs(now - birthDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    res.classList.remove('hidden');
    res.innerHTML = `
        <div>⏳ Total Days Lived: <b>${diffDays.toLocaleString()} days</b></div>
        <div>⏰ Total Hours Lived: <b>${diffHours.toLocaleString()} hours</b></div>
        <div>✨ Total Minutes Lived: <b>${diffMinutes.toLocaleString()} minutes</b></div>
        <div class="pt-2">
            <button onclick="window.shareOnWhatsApp('I have lived exactly ${diffDays.toLocaleString()} days (${diffHours.toLocaleString()} hours)! ⏳ Check your life milestones:')" class="w-full py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-500 transition flex items-center justify-center gap-2">
                <i class="fa-brands fa-whatsapp text-sm"></i> Share Milestones on WhatsApp
            </button>
        </div>
    `;
};

// 4. Daily Developer Vibe (Firestore Pool + Seen Tracking + Clipboard Copy)
const vibes = [
    "⚡ Ship Mode: Your code will work on the first try today.",
    "☕ Coffee Boost: Take a short break with tea or coffee—the fix will click.",
    "🚀 Deploy Day: Push your clean update and ship it live today.",
    "🎨 UI Polish: Small layout tweaks will make your page look super clean.",
    "🛡️ Bug Squash: You will find and fix that tricky bug faster than expected.",
    "🧹 Clean Code: Keep functions short and simple today—future you will thank you.",
    "🧪 Test First: Check one edge case before you ship and save yourself a headache.",
    "💾 Save Often: Commit small changes step by step so nothing gets lost."
];

let firestoreVibePool = null; // null = not fetched yet, [] = fetched
const SEEN_VIBES_KEY = "letsdoit_seen_vibes_v1";

function getSeenVibes() {
    try {
        const raw = localStorage.getItem(SEEN_VIBES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveSeenVibes(seenList) {
    try {
        localStorage.setItem(SEEN_VIBES_KEY, JSON.stringify(seenList));
    } catch {
        // Ignore storage quota or privacy-mode errors
    }
}

function markVibeSeen(vibeText) {
    if (!vibeText || typeof vibeText !== "string") return;
    const seen = getSeenVibes();
    if (!seen.includes(vibeText)) {
        seen.push(vibeText);
        saveSeenVibes(seen);
    }
}

async function getFirestoreVibe() {
    try {
        if (firestoreVibePool === null) {
            const snap = await getDoc(doc(db, "vibe_state", "pool"));
            const items = snap.exists() ? snap.data()?.items : [];
            firestoreVibePool = Array.isArray(items)
                ? items.filter(txt => typeof txt === "string" && txt.trim().length > 0)
                : [];
        }

        if (firestoreVibePool.length > 0) {
            let seen = getSeenVibes().filter(item => firestoreVibePool.includes(item));
            let unseen = firestoreVibePool.filter(item => !seen.includes(item));

            if (unseen.length === 0) {
                seen = [];
                unseen = [...firestoreVibePool];
            }

            const chosen = unseen[Math.floor(Math.random() * unseen.length)];
            seen.push(chosen);
            saveSeenVibes(seen);
            return chosen;
        }
    } catch (err) {
        console.warn("Firestore vibe read failed, falling back to local vibes:", err);
    }
    return null;
}

let isLoadingVibe = false;
let currentVibeText = "";
let copyResetTimer = null;

function resetCopyButtonState() {
    if (copyResetTimer) {
        clearTimeout(copyResetTimer);
        copyResetTimer = null;
    }
    const icon = document.getElementById('vibeCopyIcon');
    const label = document.getElementById('vibeCopyText');
    if (icon) icon.className = "fa-regular fa-copy text-sm";
    if (label) label.innerText = "Copy";
}

function showVibeActionButtons() {
    const copyBtn = document.getElementById('vibeCopyBtn');
    const shareBtn = document.getElementById('vibeShareBtn');
    copyBtn.classList.remove('hidden');
    copyBtn.classList.add('inline-flex');
    shareBtn.classList.remove('hidden');
    shareBtn.classList.add('inline-flex');
    resetCopyButtonState();
}

function displayVibe(vibeText) {
    currentVibeText = vibeText;
    const display = document.getElementById('vibeDisplay');
    if (display) {
        display.innerText = `"${vibeText}"`;
    }
    showVibeActionButtons();
    markVibeSeen(vibeText);
}

window.generateVibe = async function() {
    if (isLoadingVibe) return;
    isLoadingVibe = true;

    const revealBtn = document.getElementById('vibeRevealBtn');
    revealBtn.disabled = true;

    const dbVibe = await getFirestoreVibe();
    const chosen = dbVibe || vibes[Math.floor(Math.random() * vibes.length)];
    displayVibe(chosen);

    setTimeout(() => {
        isLoadingVibe = false;
        revealBtn.disabled = false;
    }, 800);
};

window.copyCurrentVibe = async function() {
    if (!currentVibeText) return;

    const icon = document.getElementById('vibeCopyIcon');
    const label = document.getElementById('vibeCopyText');
    let copied = false;

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(currentVibeText);
            copied = true;
        }
    } catch {
        copied = false;
    }

    if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = currentVibeText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
            copied = document.execCommand('copy');
        } catch {
            copied = false;
        }
        document.body.removeChild(helper);
    }

    if (copied && icon && label) {
        icon.className = "fa-solid fa-check text-sm text-emerald-400";
        label.innerText = "Copied!";
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(resetCopyButtonState, 2000);
    }
};

window.shareCurrentVibe = async function() {
    if (!currentVibeText) return;
    
    if (typeof window.gtag === "function") {
    window.gtag("event", "vibe_shared", {
        method: "whatsapp"
    });
}

    const shareUrl = buildVibeShareUrl();
    const shareMessage = `My Daily Vibe today: "${currentVibeText}" 🔮\n\nTry it yourself at: ${shareUrl}`;
    const file = await createVibeCardFile(currentVibeText);

    // Best-effort clipboard copy so the text + clickable link are ready to paste if WhatsApp omits text with an image
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(shareMessage);
        }
    } catch {
        // Ignore clipboard permission errors
    }

    if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        try {
            await navigator.share({
                files: [file],
                text: shareMessage
            });
            return;
        } catch (err) {
            if (err?.name === "AbortError") return;
        }
    }

    if (file) {
        const downloadUrl = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "daily-vibe.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    }

    window.shareOnWhatsApp(`My Daily Vibe today: "${currentVibeText}" 🔮`);
};

async function createVibeCardFile(vibeText) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(0.5, "#3b0764");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header & domain
    ctx.fillStyle = "#f472b6";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText("letsdoit.co.in  •  DAILY DEVELOPER VIBE", 72, 96);

    // Vibe quote (wrapped)
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 40px sans-serif";
    const words = `"${vibeText}"`.split(" ");
    let line = "";
    let y = 210;
    for (const word of words) {
        const testLine = line ? `${line} ${word}` : word;
        if (ctx.measureText(testLine).width > canvas.width - 144) {
            ctx.fillText(line, 72, y);
            line = word;
            y += 56;
        } else {
            line = testLine;
        }
    }
    if (line) ctx.fillText(line, 72, y);

    // Footer link
    ctx.fillStyle = "#c084fc";
    ctx.font = "26px sans-serif";
    ctx.fillText("Try it yourself at: https://letsdoit.co.in/#vibes", 72, canvas.height - 72);

    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    return blob ? new File([blob], "daily-vibe.png", { type: "image/png" }) : null;
}

// 5. Word Scramble Game Logic (with Rate Limiter & Local Fallback)
const wordList = ["TAILWIND", "FIRESTORE", "JAVASCRIPT", "GITHUB", "VERCEL", "REACT", "FESTIVAL", "DATABASE"];
let currentWord = "", currentScrambled = "";

const API_RATE_CONFIG = {
    storageKey: 'letsdoit_word_api_calls',
    maxCalls: 15,
    windowMs: 10 * 60 * 1000,
    cooldownMs: 3000
};
let lastApiCallAt = 0;
let isLoadingWord = false;

function getRecentApiCalls(now) {
    try {
        const raw = JSON.parse(localStorage.getItem(API_RATE_CONFIG.storageKey) || '[]');
        const valid = Array.isArray(raw)
            ? raw.filter(ts => typeof ts === 'number' && (now - ts) < API_RATE_CONFIG.windowMs)
            : [];
        localStorage.setItem(API_RATE_CONFIG.storageKey, JSON.stringify(valid));
        return valid;
    } catch {
        return [];
    }
}

function recordApiCall(now) {
    const recent = getRecentApiCalls(now);
    recent.push(now);
    try {
        localStorage.setItem(API_RATE_CONFIG.storageKey, JSON.stringify(recent));
    } catch {
        // Ignore storage errors
    }
}

function canCallWordApi() {
    const now = Date.now();
    if (now - lastApiCallAt < API_RATE_CONFIG.cooldownMs) {
        const waitSec = Math.ceil((API_RATE_CONFIG.cooldownMs - (now - lastApiCallAt)) / 1000);
        return { allowed: false, reason: `Wait ${waitSec}s (local word)` };
    }
    const recent = getRecentApiCalls(now);
    if (recent.length >= API_RATE_CONFIG.maxCalls) {
        return { allowed: false, reason: `Limit reached (local word)` };
    }
    return { allowed: true, now };
}

function scrambleLetters(word) {
    const clean = word.replace(/[^A-Za-z]/g, '').toUpperCase();
    if (clean.length < 2) return clean;

    const chars = clean.split('');
    for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    const shuffled = chars.join('');
    return shuffled === clean ? clean.split('').reverse().join('') : shuffled;
}

async function fetchJsonWithTimeout(url, timeoutMs = 4000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

const WORD_PROVIDERS = [
    {
        name: "randomapi",
        url: "https://randomapi.dev/api/words?minLength=5&maxLength=8&count=1",
        extractWord: (data) => data?.data?.[0]?.word
    },
    {
        name: "random-word-api",
        url: "https://random-word-api.herokuapp.com/word?number=1",
        extractWord: (data) => Array.isArray(data) ? data[0] : null
    },
    {
        name: "requiems",
        url: "https://requiems.xyz/v1/text/words/random",
        extractWord: (data) => data?.word
    }
];

async function getWordFromFallbackApis() {
    for (const provider of WORD_PROVIDERS) {
        try {
            const payload = await fetchJsonWithTimeout(provider.url);
            const candidate = provider.extractWord(payload);
            if (typeof candidate === "string") {
                const lettersOnly = candidate.replace(/[^A-Za-z]/g, "");
                if (lettersOnly.length >= 4 && lettersOnly.length <= 10) {
                    return lettersOnly.toUpperCase();
                }
            }
        } catch (err) {
            console.warn(`Word provider "${provider.name}" failed, trying next:`, err);
        }
    }
    return null;
}

window.loadNewWord = async function() {
    if (isLoadingWord) return;
    isLoadingWord = true;

    const box = document.getElementById('scrambledWordBox');
    const msg = document.getElementById('wordMessage');
    const wordInput = document.getElementById('wordInput');
    wordInput.value = '';
    document.getElementById('wordShareArea').classList.add('hidden');

    const check = canCallWordApi();
    let usedApi = false;

    if (check.allowed) {
        lastApiCallAt = check.now;
        recordApiCall(check.now);
        msg.innerText = "Unscramble";
        msg.className = "text-[10px] font-bold bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/30 uppercase tracking-wider";

        const apiWord = await getWordFromFallbackApis();
        if (apiWord) {
            currentWord = apiWord;
            usedApi = true;
        } else {
            currentWord = wordList[Math.floor(Math.random() * wordList.length)];
        }
    } else {
        currentWord = wordList[Math.floor(Math.random() * wordList.length)];
        msg.innerText = check.reason;
        msg.className = "text-[10px] font-bold bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full uppercase tracking-wider";
    }

    currentScrambled = scrambleLetters(currentWord);
    box.innerText = currentScrambled;
    wordInput.focus();

    setTimeout(() => {
        isLoadingWord = false;
        if (usedApi) {
            msg.innerText = "Unscramble";
            msg.className = "text-[10px] font-bold bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/30 uppercase tracking-wider";
        }
    }, API_RATE_CONFIG.cooldownMs);
};

window.checkWord = function() {
    const guess = document.getElementById('wordInput').value.trim().toUpperCase();
    const msg = document.getElementById('wordMessage');
    const shareArea = document.getElementById('wordShareArea');
    if (!guess) return;

    if (guess === currentWord) {
        msg.innerText = "Correct! 🎉";
        msg.className = "text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30 uppercase tracking-wider";
        shareArea.classList.remove('hidden');
        shareArea.innerHTML = `
            <button onclick="window.shareOnWhatsApp('I just unscrambled the daily word (${currentWord})! 🎉 Can you solve the next one?')" class="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-500 transition inline-flex items-center gap-2">
                <i class="fa-brands fa-whatsapp text-sm"></i> Share Win on WhatsApp
            </button>
        `;
    } else {
        msg.innerText = "Try Again!";
        msg.className = "text-[10px] font-bold bg-rose-500/20 text-rose-300 px-2.5 py-1 rounded-full border border-rose-500/30 uppercase tracking-wider";
    }
};

// 6. Habit Tracker Logic
let habits = JSON.parse(localStorage.getItem('letsdoit_habits')) || [
    { text: "Code for 30 minutes", done: true },
    { text: "Drink 8 glasses of water", done: false }
];

window.renderHabits = function() {
    const list = document.getElementById('habitList');
    list.innerHTML = '';
    habits.forEach((h, index) => {
        list.innerHTML += `
            <div class="flex items-center justify-between p-3 rounded-xl border border-slate-700 bg-slate-900/60">
                <label class="flex items-center gap-2 cursor-pointer text-xs font-medium ${h.done ? 'line-through text-slate-500' : 'text-slate-200'}">
                    <input type="checkbox" ${h.done ? 'checked' : ''} onchange="window.toggleHabit(${index})" class="rounded text-rose-600 focus:ring-rose-500 w-4 h-4 bg-slate-800 border-slate-600">
                    ${h.text}
                </label>
                <button onclick="window.deleteHabit(${index})" class="text-slate-500 hover:text-rose-400 text-xs"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    });
    localStorage.setItem('letsdoit_habits', JSON.stringify(habits));
};

window.addHabit = function() {
    const input = document.getElementById('newHabitInput');
    if (input.value.trim()) {
        habits.push({ text: input.value.trim(), done: false });
        input.value = '';
        window.renderHabits();
    }
};

window.toggleHabit = function(index) {
    habits[index].done = !habits[index].done;
    window.renderHabits();
};

window.deleteHabit = function(index) {
    habits.splice(index, 1);
    window.renderHabits();
};

function applySharedVibeFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const sharedVibe = params.get("vibe");
    if (!sharedVibe || !sharedVibe.trim()) return;
    displayVibe(sharedVibe.trim());
}

function syncSectionWithHash() {
    const hash = window.location.hash.replace(/^#/, "").toLowerCase();
    if (hash === "vibes") {
        window.switchTab("Vibe");
        const el = document.getElementById("vibes");
        if (el) {
            requestAnimationFrame(() => {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }
    }
}

syncSectionWithHash();
window.addEventListener("DOMContentLoaded", syncSectionWithHash);
window.addEventListener("hashchange", syncSectionWithHash);

// Enter Key Support
document.addEventListener('DOMContentLoaded', () => {
    const mathInput = document.getElementById('mathAnswer');
    if (mathInput) {
        mathInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.checkMath();
            }
        });
    }

    const wordInput = document.getElementById('wordInput');
    if (wordInput) {
        wordInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.checkWord();
            }
        });
    }

    const habitInput = document.getElementById('newHabitInput');
    if (habitInput) {
        habitInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.addHabit();
            }
        });
    }
});