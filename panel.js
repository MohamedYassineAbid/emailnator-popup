const frame = document.getElementById("site");
const bar = document.getElementById("bar");
const BASE = "https://www.emailnator.com";

function go(path) {
  bar.className = "loading";
  frame.src = BASE + path;
}
frame.addEventListener("load", () => { bar.className = "done"; });

document.getElementById("home").onclick = () => go("/");
document.getElementById("inbox").onclick = () => go("/inbox");
document.getElementById("reload").onclick = async () => {
  const { lastUrl } = await chrome.storage.local.get("lastUrl");
  bar.className = "loading";
  frame.src = lastUrl || frame.src;
};
document.getElementById("tab").onclick = async () => {
  const { lastUrl } = await chrome.storage.local.get("lastUrl");
  chrome.tabs.create({ url: lastUrl || BASE + "/inbox" });
};

// Reopen the page you were on last time (same generated email).
chrome.storage.local.get("lastUrl").then(({ lastUrl }) => {
  if (lastUrl && lastUrl.startsWith(BASE)) {
    bar.className = "loading";
    frame.src = lastUrl;
  } else {
    go("/inbox");
  }
});
