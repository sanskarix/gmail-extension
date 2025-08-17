function performScrape() {
  console.log("[Reels Scraper] Scrape function initiated.");
  const reels = [];
  const linkElements = document.querySelectorAll('a[href^="/reel/"]');

  console.log(`[Reels Scraper] Found ${linkElements.length} Reel links to process.`);

  linkElements.forEach((linkElement, index) => {
    const link = 'https://www.instagram.com' + linkElement.getAttribute('href');
    let viewCount = 'N/A';

    // Strategy: Travel up from the link to its parent container div
    const postContainer = linkElement.closest('div._aabd, ._ac7v'); // Look for either class

    if (postContainer) {
      // Now find the stats overlay within that container
      const engagementElement = postContainer.querySelector('div._aae-');
      if (engagementElement) {
        const numbers = engagementElement.querySelectorAll('span');
        if (numbers.length > 0) {
          viewCount = numbers[numbers.length - 1].innerText;
        }
      }
    }
    
    // Add to list if not already present
    if (!reels.some(reel => reel.link === link)) {
        reels.push({ link, viewCount });
    }
  });

  return reels;
}

function waitForElementsAndScrape(sendResponse) {
  let attempts = 0;
  const maxAttempts = 35; // 35 * 200ms = 7 seconds
  const interval = 200; // Check every 200 milliseconds

  const poller = setInterval(() => {
    attempts++;
    const elements = document.querySelectorAll('a[href^="/reel/"]');

    if (elements.length > 0) {
      console.log(`[Reels Scraper] Reels found after ${attempts * interval}ms. Running scrape.`);
      clearInterval(poller);
      const data = performScrape();
      sendResponse(data);
    } else if (attempts >= maxAttempts) {
      console.log(`[Reels Scraper] Timed out after ${maxAttempts * interval}ms. No Reels found.`);
      clearInterval(poller);
      sendResponse([]); // Send back an empty array on timeout
    }
  }, interval);
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "scrape") {
    console.log("[Reels Scraper] Message received. Starting to wait for elements...");
    // Call the waiting function, which will handle the response asynchronously
    waitForElementsAndScrape(sendResponse);
    // Return true to indicate that the response will be sent asynchronously
    return true;
  }
});