chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

// Open welcome page on first install
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('welcome.html')
    });
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "captureTab") {
    chrome.tabs.captureVisibleTab({ format: "jpeg", quality: 85 })
      .then((dataUrl) => sendResponse({ success: true, dataUrl }))
      .catch((err) => {
        console.error("captureVisibleTab error:", err);
        sendResponse({ success: false, error: String(err?.message || err) });
      });
    return true;
  }

  // Handle requests from welcome page to open side panel
  if (message.action === 'openSidePanel') {
    console.log('[Background] Opening side panel for window:', _sender.tab?.windowId);
    if (_sender.tab?.windowId) {
      chrome.sidePanel.open({ windowId: _sender.tab.windowId })
        .then(() => {
          console.log('[Background] Side panel opened successfully');
          sendResponse({ success: true });
        })
        .catch((err) => {
          console.error('[Background] Failed to open side panel:', err);
          sendResponse({ success: false, error: err.message });
        });
    } else {
      console.error('[Background] No windowId found in sender');
      sendResponse({ success: false, error: 'No windowId' });
    }
    return true; // Keep message channel open for async response
  }
});
