/**
 * Web Summary — Content Script
 * Extracts readable article text from the current webpage.
 */
function extractArticleText() {
  const article = document.querySelector('article') || document.querySelector('main');
  if (article) {
    return article.innerText.slice(0, 12000);
  }

  const paras = Array.from(document.querySelectorAll('p'))
    .map((p) => p.innerText.trim())
    .filter(Boolean);
  return paras.join('\n').slice(0, 12000);
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'GET_PAGE_TEXT') {
    sendResponse({
      text: extractArticleText(),
      url: location.href,
      title: document.title
    });
  }
  return true;
});
