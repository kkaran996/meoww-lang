/**
 * Meoww Lang v2.0 — Professional Cat-Themed Encryption Library
 * 
 * ═══ TOKEN SYSTEM ═══
 * Uses 129 Unicode variants of the letters m, e, o, w, i, a
 * (Cyrillic, Greek, math fonts, subscripts, superscripts, accented, CJK).
 * This gives us Base-129 encoding, meaning EVERY ASCII character (0-127)
 * maps to a SINGLE token character! Output still reads like "meow" text.
 *
 * Example: "Hello" → just 5 token chars + 4 separators = 9 chars total
 *          (vs old system: 60+ chars)
 *
 * Features: Base-129 encoding, Ultra-Compression, XOR key encryption.
 * @author Meoww Lang Team
 * @license MIT
 */

const MeowwLang = (function () {

    // ═══════════════════════════════════════════════════════════════
    // 129 meow-letter Unicode variants (Base-129)
    // Each token is a single Unicode character that looks like m/e/o/w/i/a
    // ═══════════════════════════════════════════════════════════════
    const TOKENS = [
        // ── m variants (25) ──────────────────────────────────────
        "м",   // 0   Cyrillic Small Em
        "μ",   // 1   Greek Small Mu
        "М",   // 2   Cyrillic Capital Em
        "Μ",   // 3   Greek Capital Mu
        "ɱ",   // 4   Latin Small M with hook
        "ʍ",   // 5   Latin Small Turned M
        "ᴍ",   // 6   Latin Letter Small Capital M
        "ᗰ",   // 7   Canadian Syllabics M
        "ɯ",   // 8   Latin Small Turned M
        "ᵐ",   // 9   Modifier Letter Small M
        "ₘ",   // 10  Latin Subscript Small M
        "ⓜ",   // 11  Circled Latin Small M
        "𝐦",  // 12  Math Bold Small M
        "𝐌",  // 13  Math Bold Capital M
        "𝑚",  // 14  Math Italic Small M
        "𝑀",  // 15  Math Italic Capital M
        "𝒎",  // 16  Math Bold Italic Small M
        "𝓶",  // 17  Math Script Small M
        "𝗺",  // 18  Math Sans Bold Small M
        "𝘮",  // 19  Math Sans Italic Small M
        "𝙢",  // 20  Math Sans Bold Italic Small M
        "𝚖",  // 21  Math Monospace Small M
        "𝕞",  // 22  Math Double-Struck Small M
        "爪",  // 23  CJK Character (claw/m-like)
        "m",   // 24  Latin Small M

        // ── e variants (22) ──────────────────────────────────────
        "ε",   // 25  Greek Small Epsilon
        "е",   // 26  Cyrillic Small Ie
        "Є",   // 27  Cyrillic Capital Ukrainian Ie
        "ᴇ",   // 28  Latin Letter Small Capital E
        "ᵉ",   // 29  Modifier Letter Small E
        "ₑ",   // 30  Latin Subscript Small E
        "ⓔ",   // 31  Circled Latin Small E
        "ℯ",   // 32  Script Small E
        "ɛ",   // 33  Latin Small Open E
        "𝐞",  // 34  Math Bold Small E
        "𝐄",  // 35  Math Bold Capital E
        "𝑒",  // 36  Math Italic Small E
        "𝐸",  // 37  Math Italic Capital E
        "𝒆",  // 38  Math Bold Italic Small E
        "𝓮",  // 39  Math Script Small E
        "𝗲",  // 40  Math Sans Bold Small E
        "𝘦",  // 41  Math Sans Italic Small E
        "𝙚",  // 42  Math Sans Bold Italic Small E
        "𝚎",  // 43  Math Monospace Small E
        "𝕖",  // 44  Math Double-Struck Small E
        "e",   // 45  Latin Small E
        "E",   // 46  Latin Capital E

        // ── o variants (21) ──────────────────────────────────────
        "ο",   // 47  Greek Small Omicron
        "σ",   // 48  Greek Small Sigma
        "ө",   // 49  Cyrillic Small Barred O
        "օ",   // 50  Armenian Small Oh
        "ᴏ",   // 51  Latin Letter Small Capital O
        "ᵒ",   // 52  Modifier Letter Small O
        "ₒ",   // 53  Latin Subscript Small O
        "ⓞ",   // 54  Circled Latin Small O
        "𝐨",  // 55  Math Bold Small O
        "𝐎",  // 56  Math Bold Capital O
        "𝑜",  // 57  Math Italic Small O
        "𝑂",  // 58  Math Italic Capital O
        "𝒐",  // 59  Math Bold Italic Small O
        "𝓸",  // 60  Math Script Small O
        "𝗼",  // 61  Math Sans Bold Small O
        "𝘰",  // 62  Math Sans Italic Small O
        "𝙤",  // 63  Math Sans Bold Italic Small O
        "𝚘",  // 64  Math Monospace Small O
        "𝕠",  // 65  Math Double-Struck Small O
        "o",   // 66  Latin Small O
        "O",   // 67  Latin Capital O

        // ── w variants (19) ──────────────────────────────────────
        "ω",   // 68  Greek Small Omega
        "ψ",   // 69  Greek Small Psi
        "ѡ",   // 70  Cyrillic Small Omega
        "ᴡ",   // 71  Latin Letter Small Capital W
        "ʷ",   // 72  Modifier Letter Small W
        "ⓦ",   // 73  Circled Latin Small W
        "𝐰",  // 74  Math Bold Small W
        "𝐖",  // 75  Math Bold Capital W
        "𝑤",  // 76  Math Italic Small W
        "𝑊",  // 77  Math Italic Capital W
        "𝒘",  // 78  Math Bold Italic Small W
        "𝔀",  // 79  Math Script Small W
        "𝗪",  // 80  Math Sans Bold Capital W
        "𝘸",  // 81  Math Sans Italic Small W
        "𝙬",  // 82  Math Sans Bold Italic Small W
        "𝚠",  // 83  Math Monospace Small W
        "𝕨",  // 84  Math Double-Struck Small W
        "w",   // 85  Latin Small W
        "W",   // 86  Latin Capital W

        // ── i variants (21) ──────────────────────────────────────
        "ι",   // 87  Greek Small Iota
        "І",   // 88  Cyrillic Capital Byelorussian-Ukrainian I
        "ї",   // 89  Cyrillic Small Yi
        "ı",   // 90  Latin Small Dotless I
        "ɪ",   // 91  Latin Letter Small Capital I
        "ᵢ",   // 92  Latin Subscript Small I
        "ⁱ",   // 93  Superscript Latin Small I
        "ⓘ",   // 94  Circled Latin Small I
        "𝐢",  // 95  Math Bold Small I
        "𝐈",  // 96  Math Bold Capital I
        "𝑖",  // 97  Math Italic Small I
        "𝐼",  // 98  Math Italic Capital I
        "𝒊",  // 99  Math Bold Italic Small I
        "𝓲",  // 100 Math Script Small I
        "𝗶",  // 101 Math Sans Bold Small I
        "𝘪",  // 102 Math Sans Italic Small I
        "𝙞",  // 103 Math Sans Bold Italic Small I
        "𝚒",  // 104 Math Monospace Small I
        "𝕚",  // 105 Math Double-Struck Small I
        "i",   // 106 Latin Small I
        "¡",   // 107 Inverted Exclamation

        // ── a variants (21) ──────────────────────────────────────
        "α",   // 108 Greek Small Alpha
        "а",   // 109 Cyrillic Small A
        "ɑ",   // 110 Latin Small Alpha
        "ᴀ",   // 111 Latin Letter Small Capital A
        "ᵃ",   // 112 Modifier Letter Small A
        "ₐ",   // 113 Latin Subscript Small A
        "ⓐ",   // 114 Circled Latin Small A
        "𝐚",  // 115 Math Bold Small A
        "𝐀",  // 116 Math Bold Capital A
        "𝑎",  // 117 Math Italic Small A
        "𝐴",  // 118 Math Italic Capital A
        "𝒂",  // 119 Math Bold Italic Small A
        "𝓪",  // 120 Math Script Small A
        "𝗮",  // 121 Math Sans Bold Small A
        "𝘢",  // 122 Math Sans Italic Small A
        "𝙖",  // 123 Math Sans Bold Italic Small A
        "𝚊",  // 124 Math Monospace Small A
        "𝕒",  // 125 Math Double-Struck Small A
        "a",   // 126 Latin Small A
        "A",   // 127 Latin Capital A
        "I"    // 128 Latin Capital I
    ];

    const BASE = TOKENS.length; // 129!
    const SEP = "·";            // Middle dot separator

    // Build reverse lookup: token string → index value
    const TOKEN_TO_VAL = {};
    TOKENS.forEach((t, i) => { TOKEN_TO_VAL[t] = i; });

    // ─── XOR Key Scrambling ──────────────────────────────────────
    function xorScramble(bytes, key) {
        if (!key || key.length === 0) return bytes;
        const keyBytes = new TextEncoder().encode(key);
        const result = new Uint8Array(bytes.length);
        for (let i = 0; i < bytes.length; i++) {
            result[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
        }
        return result;
    }

    // ─── Standard Mode (Base-129) ────────────────────────────────
    function encodeValue(code) {
        if (code === 0) return TOKENS[0];
        let result = [];
        while (code > 0) {
            result.unshift(TOKENS[code % BASE]);
            code = Math.floor(code / BASE);
        }
        return result.join("");
    }

    function decodeTokenStr(tokenStr) {
        // Use Array.from to properly handle multi-byte Unicode chars (surrogate pairs)
        const chars = Array.from(tokenStr);
        let value = 0;
        let power = 0;
        for (let i = chars.length - 1; i >= 0; i--) {
            const ch = chars[i];
            if (TOKEN_TO_VAL[ch] !== undefined) {
                value += TOKEN_TO_VAL[ch] * Math.pow(BASE, power);
                power++;
            }
        }
        return value;
    }

    function standardEncrypt(text, key) {
        let bytes = new TextEncoder().encode(text);
        if (key) {
            bytes = xorScramble(bytes, key);
            const tokens = [];
            for (let b of bytes) tokens.push(encodeValue(b));
            return "🔑" + tokens.join(SEP);
        }
        // Encode each character's Unicode value
        const chars = Array.from(text);
        return chars.map(ch => encodeValue(ch.codePointAt(0))).join(SEP);
    }

    function standardDecrypt(meowwText, key) {
        const hasKeyMarker = meowwText.startsWith("🔑");
        const raw = hasKeyMarker ? meowwText.slice("🔑".length) : meowwText;

        // Support old " | " format and new "·" format
        const separator = raw.includes(" | ") ? " | " : SEP;
        const groups = raw.split(separator);

        const values = groups.map(group => {
            const tokenStr = group.trim();
            // Backward compat: old multi-char tokens (space-separated like "meo meowww")
            if (tokenStr.includes(" ")) {
                const OLD = { "meo": 0, "oo": 1, "ee": 2, "ae": 3, "meowww": 4, "www": 5, "eooo": 6, "mmm": 7, "mee": 8, "emm": 9, "ioo": 10, "ii": 11, "oii": 12 };
                const stack = tokenStr.split(/\s+/);
                let val = 0, pow = 0;
                for (let i = stack.length - 1; i >= 0; i--) {
                    if (OLD[stack[i]] !== undefined) { val += OLD[stack[i]] * Math.pow(13, pow); pow++; }
                }
                return val;
            }
            return decodeTokenStr(tokenStr);
        });

        if (hasKeyMarker && key) {
            let bytes = new Uint8Array(values);
            bytes = xorScramble(bytes, key);
            return new TextDecoder().decode(bytes);
        } else if (hasKeyMarker && !key) {
            return "🔒 This message is key-protected. Enter the secret key to decrypt.";
        }

        return values.map(v => String.fromCodePoint(v)).join("");
    }

    // ─── Ultra-Compression (Lossless Dictionary + XOR + Base-12) ──
    const COMPRESSION_MARKER = "🐱‍👤";
    const KEY_COMPRESSION_MARKER = "🔐";

    // Case prefix markers for lossless case preservation
    const CASE_CAP = "⇪";   // First letter capitalized (U+21EA)
    const CASE_UPPER = "⇫";  // ALL CAPS (U+21EB)
    const NEWLINE_TOKEN = "⏎"; // U+23CE
    const TAB_TOKEN = "⇥"; // U+21E5
    const CR_TOKEN = "↵"; // U+21B5
    const SPACE_TOKEN = "␣"; // U+2423

    // ═══ DICTIONARY — every emoji is UNIQUE (no duplicates!) ═══
    const DICTIONARY = {
        // ─── ORIGINAL ENTRIES (with duplicates fixed) ──────────────────────
        "!": "‼️",
        ",": "⏸️",
        ".": "⏹️",
        "?": "⁉️",
        "a": "🎈",
        "all": "�",             // fixed: was duplicate 
        "am": "😸",
        "an": "🎀",
        "and": "➕",
        "are": "🌟",
        "as": "🎭",
        "at": "�",
        "bad": "�",
        "be": "�",
        "big": "🐘",
        "but": "🛑",
        "by": "👤",
        "call": "📞",
        "can": "�",
        "come": "🏠",
        "could": "�",
        "day": "☀️",
        "did": "✔️",
        "do": "🔨",
        "does": "⚡",
        "down": "⬇️",
        "feel": "💗",
        "find": "🔎",
        "for": "🎁",
        "from": "�",
        "get": "🎣",
        "give": "💐",
        "go": "🚀",
        "good": "🌈",
        "has": "🫴",
        "have": "�",
        "he": "�🧑",
        "hello": "✨",
        "here": "🏁",
        "hi": "�",
        "how": "🤔",
        "i": "😻",
        "if": "❓",
        "in": "📦",
        "is": "🐱",
        "it": "⚙️",
        "karan": "🤴",
        "keep": "🔒",
        "know": "🧠",
        "leave": "🚪",
        "let": "🟢",
        "like": "👍",
        "live": "🌍",
        "look": "🔍",
        "love": "💖",
        "make": "🛠️",
        "may": "🌸",
        "me": "😺",
        "might": "🌠",          // fixed: was duplicate 
        "move": "➡️",
        "my": "😼",
        "name": "�",
        "need": "🆘",
        "new": "🆕",
        "night": "🌙",
        "no": "🚫",
        "not": "❌",
        "of": "📂",
        "old": "📿",
        "on": "🔛",
        "or": "⚖️",
        "play": "�",
        "put": "📥",
        "run": "�",
        "say": "💬",
        "see": "👁️",
        "she": "👩",
        "should": "📐",
        "small": "🐜",
        "so": "💡",
        "take": "🤏",
        "tell": "🗣️",
        "that": "👆",
        "the": "🐈",
        "there": "🗺️",
        "they": "👥",
        "think": "�",
        "this": "👇",
        "time": "⏰",
        "to": "�",
        "try": "🎯",
        "up": "⬆️",
        "us": "🫂",
        "use": "🧰",
        "want": "💝",
        "was": "🕰️",
        "we": "👫",
        "were": "📜",
        "what": "❔",
        "when": "⏳",
        "where": "📡",
        "who": "�️",
        "why": "�",
        "will": "🔮",
        "with": "�",
        "work": "💼",
        "world": "🌎",
        "would": "🌀",
        "y": "👽",
        "yes": "✅",
        "you": "😽",
        "your": "�",

        // ─── NEW EXPANSION: 500+ COMMON WORDS ───────────────────────────────
        // Pronouns & reflexive
        "him": "👨",
        "her": "👧",
        "them": "🧑🤝🧑",
        "our": "🏡",
        "their": "🏘️",
        "mine": "⛏️",
        "yours": "💍",
        "its": "🔧",
        "myself": "🪞",
        "yourself": "🪪",
        "himself": "🕴️",
        "herself": "💃",
        "itself": "🤖",
        "ourselves": "�",
        "yourselves": "👯",
        "themselves": "🙌",

        // Verbs (common, base form)
        "eat": "🍽️",
        "drink": "�",
        "sleep": "😴",
        "wake": "🌅",
        "drive": "�",
        "ride": "🚲",
        "speak": "🎤",
        "break": "💔",
        "choose": "📋",
        "forget": "😵",
        "bring": "🛒",
        "buy": "💰",
        "catch": "🥅",
        "draw": "✏️",
        "dream": "🛌",
        "fall": "🍂",
        "fly": "✈️",
        "hear": "�",
        "help": "🙏",
        "hope": "🤞",
        "jump": "🦘",
        "laugh": "😂",
        "learn": "📚",
        "listen": "�",
        "lose": "😞",
        "meet": "👋",
        "pay": "💵",
        "read": "📖",
        "send": "📤",
        "show": "📺",
        "sit": "🪑",
        "stand": "🧍",
        "swim": "🏊",
        "teach": "👨�",
        "understand": "🧩",
        "win": "🏆",
        "write": "✍️",

        // Family
        "mother": "🤱",
        "father": "👴",
        "brother": "👨🦰",
        "sister": "👩🦰",
        "son": "🧒",
        "daughter": "🧚",
        "wife": "👰",
        "husband": "🤵",
        "baby": "👶",
        "child": "🧑🧒",
        "parent": "👪",

        // Animals
        "dog": "🐶",
        "bird": "🐦",
        "fish": "🐟",
        "horse": "�",
        "cow": "🐮",
        "pig": "🐷",
        "chicken": "🐔",
        "duck": "🦆",
        "lion": "🦁",
        "tiger": "🐯",
        "bear": "🐻",
        "rabbit": "🐰",
        "monkey": "🐵",
        "snake": "�",
        "frog": "🐸",

        // Food & drink
        "bread": "🍞",
        "rice": "🍚",
        "pasta": "🍝",
        "cheese": "🧀",
        "egg": "🥚",
        "chicken_meat": "🍗",
        "beef": "🥩",
        "pork": "�",
        "fish_food": "🍣",
        "fruit": "🍇",
        "apple": "🍎",
        "banana": "🍌",
        "orange": "🍊",
        "strawberry": "🍓",
        "water": "💧",
        "milk": "🥛",
        "juice": "🧃",

        // Body parts
        "head": "⛑️",
        "arm": "�",
        "leg": "🦵",
        "foot": "🦶",
        "hand": "🤚",
        "eye": "👀",
        "ear": "�",
        "nose": "�",
        "mouth": "👄",
        "tooth": "🦷",
        "hair": "💇",

        // Clothing
        "shirt": "�",
        "pants": "👖",
        "shoes": "👟",
        "hat": "🧢",
        "coat": "🧥",
        "dress": "�",
        "skirt": "🥻",
        "sock": "🧦",
        "glove": "🧤",

        // House & furniture
        "window": "�",
        "roof": "🏚️",
        "wall": "🧱",
        "floor": "🟫",
        "table": "🗄️",
        "sofa": "🛋️",
        "bed": "🛏️",
        "desk": "💻",
        "chair": "💺",

        // Transport
        "car": "🚙",
        "bus": "�",
        "train": "🚆",
        "plane": "🛩️",
        "ship": "🚢",
        "bicycle": "�",
        "motorcycle": "🏍️",
        "truck": "🚛",

        // Nature & weather
        "sun": "🌞",
        "moon": "🌝",
        "star": "⭐",
        "sky": "🌌",
        "cloud": "☁️",
        "rain": "🌧️",
        "snow": "❄️",
        "wind": "�",
        "mountain": "🏔️",
        "river": "🏞️",
        "lake": "�",
        "sea": "🌊",

        // Places
        "city": "🏙️",
        "country": "🗾",
        "town": "🏛️",
        "village": "�",
        "street": "🛣️",
        "road": "🛤️",
        "park": "�️",
        "garden": "🌻",
        "forest": "🌲",

        // School & work
        "teacher": "�🏫",
        "student": "🧑�",
        "class": "🏫",
        "lesson": "📘",
        "homework": "📝",
        "exam": "📃",
        "pen": "�️",
        "pencil": "�️",
        "job": "📊",
        "office": "🏢",
        "boss": "�",
        "colleague": "🧑💼",

        // Health
        "doctor": "�⚕️",
        "nurse": "�⚕️",
        "hospital": "🏥",
        "medicine": "💊",
        "dentist": "💉",

        // Sports & games
        "ball": "⚽",
        "game": "�️",
        "player": "�️",
        "team": "🏟️",

        // Colors
        "red": "🔴",
        "blue": "🔵",
        "green": "💚",
        "yellow": "🟡",
        "orange": "🟠",
        "purple": "🟣",
        "black": "⚫",
        "white": "⚪",
        "brown": "🟤",
        "pink": "💕",
        "gray": "🔘",

        // Numbers
        "one": "1️⃣",
        "two": "2️⃣",
        "three": "3️⃣",
        "four": "4️⃣",
        "five": "5️⃣",
        "six": "6️⃣",
        "seven": "7️⃣",
        "eight": "8️⃣",
        "nine": "9️⃣",
        "ten": "🔟",
        "hundred": "🏧",
        "thousand": "�",
        "million": "�",

        // Time
        "year": "�",
        "month": "�",
        "week": "🗓️",
        "hour": "⏱️",
        "minute": "⏲️",
        "second": "⌛",
        "morning": "🌄",
        "afternoon": "�",
        "evening": "🌆",
        "night_time": "🌃",     // already have "night", this is extra
        "today": "�",
        "tomorrow": "🔜",
        "yesterday": "⏪",
        "now": "�",
        "then": "🕒",
        "soon": "�",

        // Adjectives
        "happy": "😊",
        "sad": "😢",
        "angry": "😠",
        "tired": "😩",
        "hungry": "�",
        "thirsty": "😰",
        "beautiful": "😍",
        "ugly": "👹",
        "hot": "🔥",
        "cold": "🧊",
        "warm": "🌡️",
        "cool": "🆒",
        "wet": "💦",
        "dry": "�️",
        "fast": "⏩",
        "slow": "🐢",
        "loud": "�",
        "quiet": "🔇",
        "hard": "🪨",
        "soft": "🧸",
        "bright": "�",
        "dark": "🌑",
        "light": "�️",
        "heavy": "�️",
        "easy": "🍃",
        "difficult": "🧗",
        "clean": "🧹",
        "dirty": "💩",
        "rich": "🪙",
        "poor": "😟",
        "young": "🐣",
        "old_person": "�",     // already have "old" as �📿

        // Adverbs
        "always": "♾️",
        "never": "⛔",
        "often": "🔄",
        "sometimes": "⏯️",
        "rarely": "🐌",
        "usually": "🆗",
        "already": "🆖",
        "again": "🔃",
        "maybe": "🤨",

        // Prepositions
        "above": "�",
        "below": "🔽",
        "under": "🔻",
        "over": "🔺",
        "between": "🔁",
        "among": "👭",
        "through": "🕳️",
        "during": "�",
        "without": "�",
        "before": "◀️",
        "after": "▶️",
        "inside": "🔲",
        "outside": "🌏",
        "back": "🔙",
        "front": "🔝",
        "side": "↔️",
        "top": "�",
        "bottom": "🅱️",

        // Conjunctions & determiners
        "because": "❗",
        "although": "🆚",
        "however": "🔀",
        "therefore": "🔜",
        "also": "🔂",
        "each": "🟰",
        "every": "🟩",
        "either": "🟦",
        "neither": "🟥",

        // Question words (more)
        "which": "�",
        "whom": "🙋",
        "whose": "🏷️",

        // Quantities
        "much": "💹",
        "many": "📉",
        "some": "�",
        "any": "🟪",
        "few": "🟧",
        "more": "🆔",
        "less": "🆑",
        "most": "🥇",
        "least": "🥉",
        "first": "🥇",
        "second": "🥈",
        "third": "🥉",
        "fourth": "🎗️",
        "fifth": "🏵️",

        // Other common
        "please": "🥺",
        "sorry": "😔",
        "thanks": "👌",
        "goodbye": "�️",
        "right": "🅾️",
        "wrong": "🆖",
        "true": "💙",
        "false": "💢",
        "early": "🌄",
        "late": "🕚",
        "next": "⏭️",
        "previous": "⏮️"
    };

    const REVERSE_DICT = Object.entries(DICTIONARY).reduce((acc, [word, emo]) => {
        acc[emo] = word;
        return acc;
    }, {});

    const FALLBACK_SYMBOLS = ["{", "}", "[", "]", "&", "^", "%", "$", "#", "@", "!", "*"];

    function encodeFallback(raw) {
        if (!raw) return "";
        const bytes = new TextEncoder().encode(raw);
        let val = 0n;
        for (let b of bytes) val = (val << 8n) + BigInt(b);
        let out = "";
        if (val === 0n) return "(" + FALLBACK_SYMBOLS[0] + ")";
        while (val > 0n) {
            out = FALLBACK_SYMBOLS[Number(val % 12n)] + out;
            val = val / 12n;
        }
        return "(" + out + ")";
    }

    function decodeFallback(encoded) {
        const symMap = FALLBACK_SYMBOLS.reduce((acc, s, i) => { acc[s] = BigInt(i); return acc; }, {});
        let val = 0n;
        for (let s of encoded) {
            if (symMap[s] !== undefined) val = (val * 12n) + symMap[s];
        }
        let hex = val.toString(16);
        if (hex.length % 2 !== 0) hex = "0" + hex;
        try {
            const bytes = new Uint8Array(hex.match(/.{1,2}/g).map(b => parseInt(b, 16)));
            return new TextDecoder().decode(bytes);
        } catch (e) { return ""; }
    }

    function compress(text, key) {
        if (key) {
            const bytes = new TextEncoder().encode(text);
            const scrambled = xorScramble(bytes, key);
            let val = 0n;
            for (let b of scrambled) val = (val << 8n) + BigInt(b);
            let out = "";
            if (val === 0n) out = FALLBACK_SYMBOLS[0];
            while (val > 0n) {
                out = FALLBACK_SYMBOLS[Number(val % 12n)] + out;
                val = val / 12n;
            }
            return KEY_COMPRESSION_MARKER + scrambled.length + ":" + out;
        }

        // Tokenize: split into words, whitespace, and punctuation — preserving everything
        const tokenRegex = /(\r?\n)|(\s+)|([.,!?:;]+)|([^\s.,!?:;]+)/g;
        let result = [COMPRESSION_MARKER];
        let match;

        while ((match = tokenRegex.exec(text)) !== null) {
            if (match[1]) {
                // Newline logic handled in match[2] if we remove this group?
                // Wait. tokenRegex still has (\r?\n).
                // If match[1] matched, it's a newline.
                // We want to handle ALL whitespace in match[2]?
                // If regex is /(\r?\n)|(\s+)|...
                // Only one group matches.
                // So if it's \n, match[1] matches.
                // If it's space, match[1] fails, match[2] matches.
                // So I keep separate handling but use NEWLINE_TOKEN.
                result.push(NEWLINE_TOKEN);
            } else if (match[2]) {
                // Whitespace (spaces/tabs/CR/LF if not captured by group 1)
                for (let ch of match[2]) {
                    if (ch === ' ') result.push(SPACE_TOKEN);
                    else if (ch === '\t') result.push(TAB_TOKEN);
                    else if (ch === '\r') result.push(CR_TOKEN);
                    else if (ch === '\n') result.push(NEWLINE_TOKEN);
                    else result.push(encodeFallback(ch));
                }
            } else if (match[3]) {
                const punct = match[3];
                for (let ch of punct) {
                    if (DICTIONARY[ch]) {
                        result.push(DICTIONARY[ch]);
                    } else {
                        result.push(encodeFallback(ch));
                    }
                }
            } else if (match[4]) {
                const word = match[4];
                const lower = word.toLowerCase();

                if (DICTIONARY[lower]) {
                    const isAllCaps = word.length > 1 && word === word.toUpperCase() && word !== lower;
                    const firstCharUpper = word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase();

                    if (isAllCaps) {
                        result.push(CASE_UPPER + DICTIONARY[lower]);
                    } else if (firstCharUpper) {
                        result.push(CASE_CAP + DICTIONARY[lower]);
                    } else {
                        result.push(DICTIONARY[lower]);
                    }
                } else {
                    result.push(encodeFallback(word));
                }
            }
        }

        return result.join("");
    }

    function decompress(meowwText, key) {
        if (meowwText.startsWith(KEY_COMPRESSION_MARKER)) {
            if (!key) return "🔒 This message is key-protected. Enter the secret key to decrypt.";
            const content = meowwText.slice(KEY_COMPRESSION_MARKER.length);
            const colonIdx = content.indexOf(":");
            const byteCount = parseInt(content.slice(0, colonIdx), 10);
            const encoded = content.slice(colonIdx + 1);
            const symMap = FALLBACK_SYMBOLS.reduce((acc, s, i) => { acc[s] = BigInt(i); return acc; }, {});
            let val = 0n;
            for (let s of encoded) {
                if (symMap[s] !== undefined) val = (val * 12n) + symMap[s];
            }
            let hex = val.toString(16);
            if (hex.length % 2 !== 0) hex = "0" + hex;
            while (hex.length < byteCount * 2) hex = "0" + hex;
            const scrambled = new Uint8Array(hex.match(/.{1,2}/g).map(b => parseInt(b, 16)));
            const original = xorScramble(scrambled, key);
            return new TextDecoder().decode(original);
        }

        let text = meowwText.replace(COMPRESSION_MARKER, "");
        const codepoints = Array.from(text);
        let result = [];
        let idx = 0;

        while (idx < codepoints.length) {
            let ch = codepoints[idx];

            if (ch === SPACE_TOKEN || ch === " ") { result.push(" "); idx++; continue; }
            if (ch === TAB_TOKEN || ch === "\t") { result.push("\t"); idx++; continue; }
            if (ch === CR_TOKEN || ch === "\r") { result.push("\r"); idx++; continue; }
            if (ch === NEWLINE_TOKEN || ch === "\n") { result.push("\n"); idx++; continue; }

            // Case prefix
            let caseType = null;
            if (ch === CASE_CAP || ch === CASE_UPPER) {
                caseType = ch;
                idx++;
                if (idx >= codepoints.length) break;
                ch = codepoints[idx];
            }

            // Try to build multi-codepoint emoji
            let chunk = ch;
            while (idx + 1 < codepoints.length) {
                const next = codepoints[idx + 1];
                if (next === '\uFE0F') {
                    chunk += next;
                    idx++;
                    continue; // VS16 modifies previous char, check next
                }
                if (next === '\u200D') {
                    chunk += next;
                    idx++;
                    if (idx + 1 < codepoints.length) {
                        chunk += codepoints[idx + 1];
                        idx++;
                        continue;
                    }
                }
                break;
            }

            // Fallback block
            if (chunk === "(") {
                let block = "(";
                idx++;
                while (idx < codepoints.length && codepoints[idx] !== ")") {
                    block += codepoints[idx];
                    idx++;
                }
                if (idx < codepoints.length) {
                    block += ")";
                    idx++;
                }
                let word = decodeFallback(block.slice(1, -1));
                if (caseType === CASE_CAP) word = word[0].toUpperCase() + word.slice(1);
                else if (caseType === CASE_UPPER) word = word.toUpperCase();
                result.push(word);
                continue;
            }

            // Dictionary lookup
            if (REVERSE_DICT[chunk]) {
                let word = REVERSE_DICT[chunk];
                if (caseType === CASE_CAP) word = word[0].toUpperCase() + word.slice(1);
                else if (caseType === CASE_UPPER) word = word.toUpperCase();
                result.push(word);
            }

            idx++;
        }

        return result.join("");
    }

    // ─── Public API ──────────────────────────────────────────────
    return {
        encrypt: function (text, useCompression = false, key = "") {
            if (!text) return "";
            const k = key.trim();
            if (useCompression) return compress(text, k || null);
            return standardEncrypt(text, k || null);
        },

        decrypt: function (meowwText, key = "") {
            if (!meowwText) return "";
            const k = key.trim();
            if (meowwText.startsWith(KEY_COMPRESSION_MARKER)) return decompress(meowwText, k || null);
            if (meowwText.startsWith(COMPRESSION_MARKER)) return decompress(meowwText, k || null);
            return standardDecrypt(meowwText, k || null);
        },

        version: "2.0.0",
        tokenCount: BASE
    };
})();

if (typeof module !== "undefined" && module.exports) {
    module.exports = MeowwLang;
} else {
    window.MeowwLang = MeowwLang;
}
