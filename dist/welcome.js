// --- Interactive Tutorial (5 steps) ---
const TOTAL_STEPS = 5;
let currentStep = 1;

function nextStep(step) {
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const el  = document.getElementById('step-' + i);
    const dot = document.getElementById('dot-' + i);
    if (el)  el.classList.remove('active');
    if (dot) dot.classList.remove('active');
  }
  const target    = document.getElementById('step-' + step);
  const targetDot = document.getElementById('dot-' + step);
  if (target)    target.classList.add('active');
  if (targetDot) targetDot.classList.add('active');
  currentStep = step;
}

function simulateTutor(step) {
  const responseEl = document.getElementById('demo-response-' + step);
  if (!responseEl) return;
  responseEl.innerText = 'Thinking…';
  responseEl.style.color = '#94a3b8';
  setTimeout(() => {
    if (step === 1) {
      responseEl.style.color = '#4f46e5';
      responseEl.innerText = 'Fractions can feel tricky at first! What part is throwing you off — what a fraction represents, or how to work with them (add, subtract, multiply)?';
    } else if (step === 2) {
      responseEl.style.color = '#4f46e5';
      responseEl.innerText = 'Close, but not quite 5. Look at the denominator again — what do you divide or multiply to get there?';
    } else if (step === 3) {
      responseEl.style.color = '#4f46e5';
      responseEl.innerText = 'Yes! Multiplying is exactly the right move here. Try it out — what do you get?';
    }
  }, 700);
}

// --- Microphone permission UI ---
const micCard   = document.getElementById('mic-card');
const micBtn    = document.getElementById('mic-btn');
const micStatus = document.getElementById('mic-status');

function setMicGranted() {
  if (micCard)   micCard.className   = 'perm-card granted';
  if (micBtn)  { micBtn.className    = 'btn-perm ok'; micBtn.textContent = '✓ Allowed'; micBtn.disabled = true; }
  if (micStatus) { micStatus.className = 'perm-status status-granted'; micStatus.textContent = 'Microphone access granted'; }
}
function setMicDenied() {
  if (micCard)   micCard.className   = 'perm-card denied';
  if (micBtn)  { micBtn.className    = 'btn-perm no'; micBtn.textContent = '✗ Blocked'; micBtn.disabled = true; }
  if (micStatus) { micStatus.className = 'perm-status status-denied'; micStatus.textContent = 'Blocked — open chrome://settings/content/microphone to re-enable'; }
}
function setMicPrompt() {
  if (micCard)   micCard.className   = 'perm-card';
  if (micBtn)  { micBtn.className    = 'btn-perm ask'; micBtn.textContent = 'Allow Microphone'; micBtn.disabled = false; }
  if (micStatus) { micStatus.className = 'perm-status status-prompt'; micStatus.textContent = 'Permission not yet granted'; }
}

async function checkMicStatus() {
  try {
    const result = await navigator.permissions.query({ name: 'microphone' });
    if (result.state === 'granted') setMicGranted();
    else if (result.state === 'denied') setMicDenied();
    else setMicPrompt();
    result.onchange = () => {
      if (result.state === 'granted') setMicGranted();
      else if (result.state === 'denied') setMicDenied();
      else setMicPrompt();
    };
  } catch {
    setMicPrompt();
  }
}

async function requestMic() {
  if (micBtn) { micBtn.textContent = 'Waiting…'; micBtn.disabled = true; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop());
    setMicGranted();
  } catch (err) {
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      setMicDenied();
    } else {
      setMicPrompt();
      if (micStatus) micStatus.textContent = 'Error: ' + err.message;
    }
  }
}

if (micBtn) micBtn.addEventListener('click', requestMic);
checkMicStatus();

// --- CTA buttons ---
document.getElementById('openThinQr').addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.sendMessage({ action: 'openSidePanel' }, () => {
      if (chrome.runtime.lastError) console.error('Error:', chrome.runtime.lastError);
      window.close();
    });
  } else {
    window.close();
  }
});

document.getElementById('viewSettings').addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.sendMessage({ action: 'openSidePanel', view: 'settings' }, () => {
      if (chrome.runtime.lastError) console.error('Error:', chrome.runtime.lastError);
      window.close();
    });
  } else {
    window.close();
  }
});
