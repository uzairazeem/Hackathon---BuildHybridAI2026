// Web Summary — Popup UI

var pageTitle = document.getElementById('pageTitle');
var inferenceBadge = document.getElementById('inferenceBadge');
var statusText = document.getElementById('statusText');
var output = document.getElementById('output');
var emptyState = document.getElementById('emptyState');
var btnQuick = document.getElementById('btnQuick');
var btnDeep = document.getElementById('btnDeep');
var btnOffline = document.getElementById('btnOffline');

var currentPage = { title: '', url: '', text: '' };

async function loadCurrentPage() {
  var tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  var tab = tabs[0];
  pageTitle.textContent = tab.title || tab.url;
  statusText.textContent = 'Extracting page text...';

  try {
    var results = await chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_TEXT' });
    currentPage = {
      title: results.title,
      url: results.url,
      text: results.text || ''
    };
  } catch (e) {
    currentPage = { title: tab.title, url: tab.url, text: '' };
  }

  statusText.textContent = currentPage.text ? 'Ready' : 'No readable text found';
  output.value = '';
  inferenceBadge.textContent = '—';
  inferenceBadge.className = 'badge badge-offline';
  emptyState.classList.toggle('hidden', !!currentPage.text.trim());
}

function setBadge(source, reason) {
  if (source === 'on-device') {
    inferenceBadge.textContent = 'ON-DEVICE';
    inferenceBadge.className = 'badge badge-ondevice';
    if (reason === 'offline') {
      statusText.textContent = 'Running locally (offline)';
    } else if (reason === 'cloud-failed') {
      statusText.textContent = 'Cloud failed — running locally';
    } else {
      statusText.textContent = 'Running locally (Gemini Nano 4)';
    }
  } else if (source === 'cloud') {
    inferenceBadge.textContent = 'CLOUD';
    inferenceBadge.className = 'badge badge-cloud';
    statusText.textContent = 'Running in cloud (Gemini 3.8 Flash)';
  } else {
    inferenceBadge.textContent = '—';
    inferenceBadge.className = 'badge badge-offline';
    statusText.textContent = 'Idle';
  }
}

async function summarize(mode) {
  if (!currentPage.text.trim()) {
    alert('No readable text found on this page. Try a news article or blog post.');
    return;
  }

  btnQuick.disabled = true;
  btnDeep.disabled = true;
  output.value = 'Summarizing...';
  setBadge('cloud');

  try {
    var res = await chrome.runtime.sendMessage({
      type: 'SUMMARIZE',
      text: currentPage.text,
      mode: mode,
      title: currentPage.title,
      url: currentPage.url
    });

    if (res.error) throw new Error(res.error);
    output.value = res.summary || '(empty summary)';
    setBadge(res.source || '—', res.reason);
    emptyState.classList.add('hidden');
  } catch (err) {
    output.value = 'Error: ' + err.message;
    setBadge('—');
  } finally {
    btnQuick.disabled = false;
    btnDeep.disabled = false;
  }
}

btnQuick.addEventListener('click', function () {
  console.log('[Web Summary] User clicked QUICK');
  summarize('quick');
});

btnDeep.addEventListener('click', function () {
  console.log('[Web Summary] User clicked DEEP');
  summarize('deep');
});

btnOffline.addEventListener('click', function () {
  alert(
    'Offline test: Turn on Airplane Mode, then click "Quick Summary".\n' +
    'It should still work via on-device inference.\n\n' +
    'Cloud test: Keep Wi-Fi on, make sure API key is set in background.js, then click "Deep Summary".'
  );
});

loadCurrentPage();
