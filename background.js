// Rules apply only to requests with no tab (the popup), so emailnator
// opened in normal tabs is untouched.
const TAB_NONE = -1;
const ADS = [
  "googlesyndication.com", "googletagmanager.com", "google-analytics.com",
  "doubleclick.net", "fundingchoicesmessages.google.com", "adservice.google.com",
  "googleadservices.com"
];

async function installRules() {
  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [1, 2],
    addRules: [
      { // emailnator sends X-Frame-Options: SAMEORIGIN; allow it in our popup only
        id: 1, priority: 1,
        action: { type: "modifyHeaders", responseHeaders: [
          { header: "x-frame-options", operation: "remove" },
          { header: "frame-options", operation: "remove" }
        ]},
        condition: { urlFilter: "||emailnator.com", resourceTypes: ["sub_frame"],
                     initiatorDomains: [chrome.runtime.id] }
      },
      { // skip ads/trackers inside the popup so it opens faster
        id: 2, priority: 1,
        action: { type: "block" },
        condition: { requestDomains: ADS, tabIds: [TAB_NONE] }
      }
    ]
  });
}
installRules();
chrome.runtime.onInstalled.addListener(installRules);
chrome.runtime.onStartup.addListener(installRules);
