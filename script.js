document.addEventListener('DOMContentLoaded', () => {
    const inputArea = document.getElementById('input-text');
    const outputArea = document.getElementById('output-text');
    const btnEncrypt = document.getElementById('btn-encrypt');
    const btnDecrypt = document.getElementById('btn-decrypt');
    const btnCopy = document.getElementById('btn-copy');
    const chkCompress = document.getElementById('chk-compress');
    const secretKey = document.getElementById('secret-key');
    const btnToggleKey = document.getElementById('btn-toggle-key');
    const inputCount = document.getElementById('input-count');
    const outputCount = document.getElementById('output-count');
    const statsBar = document.getElementById('stats-bar');
    const statInput = document.getElementById('stat-input');
    const statOutput = document.getElementById('stat-output');
    const statRatio = document.getElementById('stat-ratio');

    // ─── Toast System ────────────────────────────────────────
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3200);
    }

    // ─── Character Counter ───────────────────────────────────
    function updateCharCount(textarea, countEl) {
        const len = textarea.value.length;
        countEl.textContent = len.toLocaleString() + ' char' + (len !== 1 ? 's' : '');
    }

    inputArea.addEventListener('input', () => updateCharCount(inputArea, inputCount));

    function updateStats() {
        const inLen = inputArea.value.length;
        const outLen = outputArea.value.length;
        if (outLen === 0) { statsBar.style.display = 'none'; return; }

        statsBar.style.display = 'flex';
        statInput.textContent = inLen.toLocaleString();
        statOutput.textContent = outLen.toLocaleString();

        if (inLen > 0) {
            const ratio = ((outLen / inLen) * 100).toFixed(0);
            if (outLen < inLen) {
                statRatio.textContent = `${100 - ratio}% smaller`;
                statRatio.className = 'stat-ratio savings';
            } else {
                statRatio.textContent = `${ratio - 100}% larger`;
                statRatio.className = 'stat-ratio expand';
            }
        } else {
            statRatio.textContent = '';
            statRatio.className = 'stat-ratio';
        }
        updateCharCount(outputArea, outputCount);
    }

    // ─── Key Toggle ──────────────────────────────────────────
    btnToggleKey.addEventListener('click', () => {
        const isPassword = secretKey.type === 'password';
        secretKey.type = isPassword ? 'text' : 'password';
        btnToggleKey.textContent = isPassword ? '🙈' : '👁️';
    });

    // ─── Encrypt ─────────────────────────────────────────────
    btnEncrypt.addEventListener('click', () => {
        const text = inputArea.value.trim();
        if (!text) {
            showToast('Please enter some text to meow-ify! 🐱', 'warning');
            return;
        }

        try {
            const key = secretKey.value;
            const encrypted = MeowwLang.encrypt(text, chkCompress.checked, key);
            outputArea.value = encrypted;
            updateStats();
            animateResult();

            if (key) {
                showToast('🔐 Encrypted with secret key!', 'success');
            } else {
                showToast('✨ Meow-ified successfully!', 'success');
            }
        } catch (err) {
            console.error(err);
            showToast('Meow-ops! Encryption failed.', 'error');
        }
    });

    // ─── Decrypt ─────────────────────────────────────────────
    btnDecrypt.addEventListener('click', () => {
        const text = inputArea.value.trim();
        if (!text) {
            showToast('Please enter some meows to translate! 🔍', 'warning');
            return;
        }

        try {
            // Basic validation — does it look like Meoww Lang?
            const looksValid = text.includes(' | ') ||
                text.includes('·') || // New Base-129 separator
                text.includes('meo') ||
                text.includes('🐱‍👤') ||
                text.includes('🐾') ||
                text.includes('🔑') ||
                text.includes('🔐') ||
                text.includes('{') ||
                text.includes('😻');

            if (!looksValid) {
                // Check if output has meoww content (user may have put input in wrong box)
                const outVal = outputArea.value.trim();
                const outValid = outVal.includes('meo') || outVal.includes('🐱‍👤') || outVal.includes('🔐') || outVal.includes('🔑');
                if (outValid) {
                    const temp = inputArea.value;
                    inputArea.value = outputArea.value;
                    outputArea.value = temp;
                    showToast('Swapped input/output for you! 🔄', 'info');
                } else {
                    showToast('That doesn\'t look like Meoww Lang! 😿', 'error');
                    return;
                }
            }

            const key = secretKey.value;
            const decrypted = MeowwLang.decrypt(inputArea.value, key);
            outputArea.value = decrypted;
            updateStats();
            animateResult();

            if (decrypted.startsWith('🔒')) {
                showToast('This message needs a secret key!', 'warning');
            } else {
                showToast('🔓 Decrypted successfully!', 'success');
            }
        } catch (err) {
            console.error(err);
            showToast('Decryption failed. Check your input and key.', 'error');
        }
    });

    // ─── Copy ────────────────────────────────────────────────
    btnCopy.addEventListener('click', async () => {
        if (!outputArea.value) {
            showToast('Nothing to copy yet!', 'warning');
            return;
        }

        try {
            await navigator.clipboard.writeText(outputArea.value);
            const originalIcon = btnCopy.innerHTML;
            btnCopy.innerHTML = '✅';
            btnCopy.style.background = 'var(--primary)';
            btnCopy.style.color = 'white';
            showToast('Copied to clipboard! 📋', 'success');

            setTimeout(() => {
                btnCopy.innerHTML = originalIcon;
                btnCopy.style.background = 'var(--glass)';
                btnCopy.style.color = 'var(--secondary)';
            }, 2000);
        } catch (err) {
            showToast('Failed to copy to clipboard.', 'error');
        }
    });

    // ─── Animation Helper ────────────────────────────────────
    function animateResult() {
        outputArea.style.transform = 'scale(1.01)';
        outputArea.style.borderColor = 'var(--primary)';
        setTimeout(() => {
            outputArea.style.transform = 'scale(1)';
            outputArea.style.borderColor = '#eddefa';
        }, 250);
    }



    // ─── Parallax Paws ───────────────────────────────────────
    document.addEventListener('mousemove', (e) => {
        const paws = document.querySelectorAll('.paw');
        const x = (e.clientX / window.innerWidth - 0.5) * 15;
        const y = (e.clientY / window.innerHeight - 0.5) * 15;
        paws.forEach((paw, i) => {
            const factor = (i + 1) * 0.4;
            paw.style.transform = `translate(${x * factor}px, ${y * factor}px) rotate(${(i * 15) - 15}deg)`;
        });
    });
});
