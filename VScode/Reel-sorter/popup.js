document.getElementById('scrapeBtn').addEventListener('click', () => {
  console.log("[Reels Scraper Popup] Scrape button clicked.");
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript(
      {
        target: { tabId: tabs[0].id },
        files: ['content.js']
      },
      () => {
        // After the script is injected, send a message to it
        chrome.tabs.sendMessage(tabs[0].id, { action: "scrape" }, (response) => {
          // Check if the runtime is still valid, which can happen if the page is closed.
          if (chrome.runtime.lastError) {
            console.error("[Reels Scraper Popup] Error sending message:", chrome.runtime.lastError.message);
            alert("Could not communicate with the Instagram page. Please reload the page and try again.");
            return;
          }

          console.log("[Reels Scraper Popup] Received response from content script:", response);

          if (response && response.length > 0) {
            downloadCSV(response);
          } else {
            alert("No Reels found. Please right-click on the Instagram page, choose 'Inspect', and check the 'Console' tab for error messages from '[Reels Scraper]'.");
          }
        });
      }
    );
  });
});

function downloadCSV(data) {
  let csvContent = "data:text/csv;charset=utf-8,Link,View Count\n";
  data.forEach(item => {
    // Sanitize data in case view counts have commas
    const viewCount = `"${item.viewCount}"`;
    csvContent += `${item.link},${viewCount}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "reels_data.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}