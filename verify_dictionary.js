const MeowwLang = require('./meoww-lang.js');

console.log("🐱 Verifying Expanded Dictionary (600+ words)...");

const tests = [
    { input: "tiger", expectedEmoji: "🐯" },
    { input: "lion", expectedEmoji: "🦁" },
    { input: "sun", expectedEmoji: "🌞" },
    { input: "apple", expectedEmoji: "🍎" },
    { input: "karan", expectedEmoji: "🤴" }, // Special
    { input: "computer", expectedEmoji: null }, // Fallback
];

let passCount = 0;

tests.forEach(test => {
    const enc = MeowwLang.encrypt(test.input, true);
    // Remove markers for checking
    const raw = enc.replace("🐱‍👤", "");

    if (test.expectedEmoji) {
        if (raw === test.expectedEmoji) {
            console.log(`✅ "${test.input}" -> "${raw}" (Correct)`);
            passCount++;
        } else {
            console.error(`❌ "${test.input}" -> "${raw}" (Expected "${test.expectedEmoji}")`);
        }
    } else {
        // Fallback check (should look like Base-12 encoded "computer")
        if (raw.startsWith("(") && raw.endsWith(")")) {
            console.log(`✅ "${test.input}" -> "${raw}" (Fallback Correct)`);
            passCount++;
        } else {
            console.error(`❌ "${test.input}" -> "${raw}" (Expected Fallback)`);
        }
    }

    // Round trip check
    const dec = MeowwLang.decrypt(enc);
    if (dec !== test.input) console.error(`❌ Decryption failed for "${test.input}" -> Got "${dec}"`);
});

const sentence = "The tiger runs in the forest with the sun";
const sentenceEnc = MeowwLang.encrypt(sentence, true);
// "The" -> 🐈 (Dictionary has "the": "🐈", so Case Cap "The" -> "⇪🐈"?)
// Let's check.
const sentenceDec = MeowwLang.decrypt(sentenceEnc);

console.log("\nFull Sentence Test:");
console.log(`Input: "${sentence}"`);
console.log(`Encrypted: "${sentenceEnc}"`);
console.log(`Decrypted: "${sentenceDec}"`);

if (sentence === sentenceDec) {
    console.log("✅ Sentence Round-Trip PASS");
} else {
    console.error("❌ Sentence Round-Trip FAIL");
    console.log(`Expected: "${sentence}"`);
    console.log(`Actual:   "${sentenceDec}"`);
}
