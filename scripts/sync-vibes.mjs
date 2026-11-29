import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const rawCreds = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!rawCreds) {
    throw new Error("Missing FIREBASE_SERVICE_ACCOUNT secret");
}

initializeApp({
    credential: cert(JSON.parse(rawCreds))
});

const db = getFirestore();

const SIMPLE_DEV_BADGES = [
    "⚡ Ship Mode",
    "☕ Focus Boost",
    "🚀 Launch Vibe",
    "🛠️ Quick Fix",
    "💻 Code Flow",
    "✨ Clean Build"
];

function isSimpleSentence(text) {
    if (typeof text !== "string") return false;
    const cleaned = text.trim();
    const wordCount = cleaned.split(/\s+/).filter(Boolean).length;
    return cleaned.length >= 12 && cleaned.length <= 95 && wordCount <= 14;
}

async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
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

async function fetchNewVibes() {
    const collected = [];

    // Provider 1: naas.isalman.dev
    try {
        const data = await fetchJsonWithTimeout("https://naas.isalman.dev/no");
        if (typeof data?.reason === "string") {
            const cleanReason = data.reason.trim().replace(/[.!]+$/, "");
            if (isSimpleSentence(cleanReason)) {
                const badge = SIMPLE_DEV_BADGES[Math.floor(Math.random() * SIMPLE_DEV_BADGES.length)];
                collected.push(`${badge}: When things slow down today, remember — ${cleanReason.toLowerCase()}.`);
            }
        }
    } catch (err) {
        console.warn("Primary vibe API failed:", err.message);
    }

    // Provider 2: api.adviceslip.com
    try {
        const data = await fetchJsonWithTimeout("https://api.adviceslip.com/advice");
        const advice = data?.slip?.advice;
        if (isSimpleSentence(advice)) {
            const badge = SIMPLE_DEV_BADGES[Math.floor(Math.random() * SIMPLE_DEV_BADGES.length)];
            collected.push(`${badge}: ${advice.trim()}`);
        }
    } catch (err) {
        console.warn("Backup vibe API failed:", err.message);
    }

    return collected;
}

async function run() {
    const freshVibes = await fetchNewVibes();
    if (freshVibes.length === 0) {
        console.log("No new valid vibes fetched this run.");
        return;
    }

    const docRef = db.collection("vibe_state").doc("pool");
    const snap = await docRef.get();
    const existing = Array.isArray(snap.data()?.items) ? snap.data().items : [];

    // Deduplicate and keep the latest 25 vibes in a single document
    const merged = [...new Set([...freshVibes, ...existing])].slice(0, 25);

    await docRef.set({
        items: merged,
        updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });

    console.log(`Updated vibe_state/pool with ${merged.length} vibes.`);
}

run().catch((err) => {
    console.error("Sync failed:", err);
    process.exit(1);
});