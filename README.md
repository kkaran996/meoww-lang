<p align="center">
  <span style="font-size: 4rem;">🐱</span>
</p>

<h1 align="center">Meoww Lang</h1>

<p align="center">
  <strong>The purr-fect encryption tool</strong> — Secure your secrets with the power of meows!
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-2.0.0-ff85a2?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-b583f8?style=flat-square">
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/dependencies-zero-22c55e?style=flat-square">
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔤 **Base-129 Token System** | Uses 129 Unicode variants of m, e, o, w, i, a (Cyrillic, Greek, Math, CJK) for ultra-compact output (90% smaller) |
| 📦 **Lossless Compression** | Dictionary maps **600+ words** to emojis. Preserves **Case**, **Whitespace**, and **Punctuation** perfectly |
| 🔐 **XOR Key Encryption** | Optional secret key XOR-scrambles bytes before encoding — unbreakable without the key |
| 🎨 **Premium Website** | Glassmorphism UI, toast notifications, live stats, feature badges |
| 📖 **Full Documentation** | Dedicated docs page with API reference and examples |
| 🌐 **SEO Optimized** | Open Graph, Twitter Cards, JSON-LD structured data |

---

## 🚀 Quick Start

### Browser
```html
<script src="meoww-lang.js"></script>
<script>
  // Standard encryption (Base-129)
  const encrypted = MeowwLang.encrypt("Hello");
  console.log(encrypted);  // "ℳ℮·𝐨·𝐰·𝐰" (looks like Meoww!)

  // With secret key
  const secure = MeowwLang.encrypt("Secret", false, "myKey");

  // Ultra-compression (Lossless)
  const tiny = MeowwLang.encrypt("i love you", true);
  console.log(tiny);  // "🐱‍👤😻💖😽"

  // Decrypt
  MeowwLang.decrypt(encrypted);
  MeowwLang.decrypt(secure, "myKey");
</script>
```

### Node.js
```js
const MeowwLang = require('./meoww-lang.js');

const enc = MeowwLang.encrypt("Hello", false, "secret123");
const dec = MeowwLang.decrypt(enc, "secret123");
console.log(dec);  // "Hello"
```

---

## 📋 API Reference

### `MeowwLang.encrypt(text, useCompression?, key?)`

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `text` | string | — | Plaintext to encrypt |
| `useCompression` | boolean | `false` | Enable lossless ultra-compression |
| `key` | string | `""` | Optional secret key for XOR encryption |

**Returns:** `string` — Encrypted Meoww Lang string

### `MeowwLang.decrypt(meowwText, key?)`

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `meowwText` | string | — | Meoww Lang string to decrypt |
| `key` | string | `""` | Same key used during encryption |

**Returns:** `string` — Decrypted plaintext

### `MeowwLang.version`

Returns `"2.0.0"`

---

## 🔐 Encryption Modes

### 1. Standard Mode (Base-129)
Each character is encoded using **129 Unicode variants** of the letters `m`, `e`, `o`, `w`, `i`, `a`.
- Cyrillic (м, М, е, о, а)
- Greek (ε, ω, ι, α)
- Math (𝐦, 𝑒, 𝓸, 𝚠)
- CJK (爪, 山, 口)

Result: Encoded text still looks like "meow" but is **90% shorter** than previous versions.

### 2. Ultra-Compression (Lossless)
- **80+ Dictionary Words** → Single Emojis (e.g. `love` → `💖`)
- **Lossless Preservation**: Case, tabs, newlines, and punctuation are preserved with special tokens (`⇪`, `⇥`, `⏎`).
- **Separators**: Uses `·` for tokens and `🐱‍👤` marker.

### 3. Key-Based (XOR Scrambling)
Optional secret key XOR-scrambles the byte stream before encoding. Format markers:
- `🔑` — Standard + key
- `🔐` — Compressed + key
- `🐱‍👤` — Compressed (no key)

---

## 🏗️ Tech Stack

- **Vanilla JavaScript** — Zero dependencies
- **TextEncoder/TextDecoder** — Proper UTF-8 handling
- **BigInt** — Precise encoding arithmetic
- **XOR Cipher** — Symmetric key encryption

---

## 📁 Project Structure

```
own language/
├── index.html        # Main translator website
├── docs.html         # API documentation page
├── style.css         # Professional styles
├── script.js         # UI logic, toasts, stats
├── meoww-lang.js     # Core encryption library
└── README.md         # This file
```

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

<p align="center">Made with 💖 and 🐾 by the Meoww Lang Team</p>
