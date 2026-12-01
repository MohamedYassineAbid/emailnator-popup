// Runs inside the emailnator frame in the popup and reports the current page,
// so the popup can reopen the same inbox next time.
if (window.top !== window) {
  let last = "";
  const report = () => {
    if (location.href !== last) {
      last = location.href;
      chrome.storage.local.set({ lastUrl: last });
    }
  };
  report();
  setInterval(report, 1000); // catches in-page navigation (Next.js)
}
