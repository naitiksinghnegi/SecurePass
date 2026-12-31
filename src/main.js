"use strict";

const sets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/~"
};

const output = document.querySelector("#password-output");
const lengthInput = document.querySelector("#length-range");
const lengthValue = document.querySelector("#length-value");
const strengthLabel = document.querySelector("#strength-label");
const strengthFill = document.querySelector("#strength-fill");
const entropyLabel = document.querySelector("#entropy-label");
const message = document.querySelector("#message");
const generateButton = document.querySelector("#generate-button");
const copyButton = document.querySelector("#copy-button");
let currentPassword = "";

function secureIndex(max) {
  if (!Number.isSafeInteger(max) || max < 1 || max > 256) {
    throw new Error("Invalid character pool.");
  }
  const range = 256;
  const limit = Math.floor(range / max) * max;
  const byte = new Uint8Array(1);
  do {
    crypto.getRandomValues(byte);
  } while (byte[0] >= limit);
  return byte[0] % max;
}

function secureShuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function estimateStrength(length, poolSize) {
  const entropy = length * Math.log2(poolSize);
  let level = "Weak";
  let score = 1;
  if (entropy >= 100) { level = "Excellent"; score = 4; }
  else if (entropy >= 75) { level = "Strong"; score = 3; }
  else if (entropy >= 50) { level = "Good"; score = 2; }
  return { entropy: Math.round(entropy), level, score };
}

function generatePassword() {
  if (!globalThis.crypto?.getRandomValues) {
    message.textContent = "This browser does not support secure password generation.";
    return;
  }

  const length = Number(lengthInput.value);
  const selected = Object.keys(sets).filter(key => document.querySelector("#" + key).checked);
  if (selected.length === 0) {
    message.textContent = "Select at least one character type.";
    return;
  }
  if (length < selected.length) {
    message.textContent = "Increase the length to fit all selected character types.";
    return;
  }

  const pool = selected.map(key => sets[key]).join("");
  const chars = selected.map(key => sets[key][secureIndex(sets[key].length)]);
  while (chars.length < length) chars.push(pool[secureIndex(pool.length)]);
  currentPassword = secureShuffle(chars).join("");
  output.textContent = currentPassword;
  output.classList.remove("placeholder");

  const strength = estimateStrength(length, pool.length);
  strengthLabel.textContent = strength.level;
  strengthFill.style.width = (strength.score * 25) + "%";
  strengthFill.dataset.level = strength.level.toLowerCase();
  entropyLabel.textContent = strength.entropy + " bits";
  message.textContent = "Password generated securely in your browser.";
  copyButton.disabled = false;
}

async function copyPassword() {
  if (!currentPassword) {
    message.textContent = "Generate a password before copying.";
    return;
  }
  try {
    await navigator.clipboard.writeText(currentPassword);
    message.textContent = "Password copied to clipboard.";
    copyButton.textContent = "✓";
    window.setTimeout(() => { copyButton.textContent = "▢"; }, 1400);
  } catch {
    message.textContent = "Clipboard access is unavailable. Select and copy the password manually.";
  }
}

lengthInput.addEventListener("input", () => {
  lengthValue.textContent = lengthInput.value + " characters";
});
generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);
copyButton.disabled = true;
generatePassword();
