// --- Microphone permission UI ---
const micCard = document.getElementById('mic-card');
const micBtn  = document.getElementById('mic-btn');
const micStatus = document.getElementById('mic-status');

function setMicGranted() {
  micCard.className = 'permission-card granted';
  micBtn.className  = 'btn-permission granted-btn';
  micBtn.textContent = '✓ Allowed';
  micBtn.disabled   = true;
  micStatus.className = 'permission-status status-granted';
  micStatus.textContent = 'Microphone access granted';
}
function setMicDenied() {
  micCard.className = 'permission-card denied';
  micBtn.className  = 'btn-permission denied-btn';
  micBtn.textContent = '✗ Blocked';
  micBtn.disabled   = true;
  micStatus.className = 'permission-status status-denied';
  micStatus.textContent = 'Blocked — open chrome://settings/content/microphone to re-enable';
}
function setMicPrompt() {
  micCard.className = 'permission-card';
  micBtn.className  = 'btn-permission ask';
  micBtn.textContent = 'Allow Microphone';
  micBtn.disabled   = false;
  micStatus.className = 'permission-status status-prompt';
  micStatus.textContent = 'Permission not yet granted';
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
    setMicPrompt(); // Permissions API unavailable — just show the button
  }
}

async function requestMic() {
  micBtn.textContent = 'Waiting...';
  micBtn.disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop());
    setMicGranted();
  } catch (err) {
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      setMicDenied();
    } else {
      setMicPrompt();
      micStatus.textContent = 'Error: ' + err.message;
    }
  }
}

// Attach event listener for mic button
if (micBtn) {
  micBtn.addEventListener('click', requestMic);
}

checkMicStatus();

document.getElementById('openThinQr').addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.sendMessage({ action: 'openSidePanel' }, (response) => {
      console.log('openSidePanel response:', response);
      if (chrome.runtime.lastError) {
        console.error('Error:', chrome.runtime.lastError);
      }
      window.close();
    });
  } else {
    window.close();
  }
});

document.getElementById('viewSettings').addEventListener('click', () => {
  if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.sendMessage({ action: 'openSidePanel', view: 'settings' }, (response) => {
      console.log('openSidePanel response:', response);
      if (chrome.runtime.lastError) {
        console.error('Error:', chrome.runtime.lastError);
      }
      window.close();
    });
  } else {
    window.close();
  }
});
