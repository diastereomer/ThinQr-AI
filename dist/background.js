chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

// Open welcome page on first install and create context menu
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('welcome.html')
    });
  }
  
  chrome.contextMenus.create({
    id: "thinqr-guide",
    title: "Guide me through this with ThinQr",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "thinqr-guide" && tab?.windowId) {
    chrome.sidePanel.open({ windowId: tab.windowId });
    chrome.storage.local.set({ pendingSelection: info.selectionText });
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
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
