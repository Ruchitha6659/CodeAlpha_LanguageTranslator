const translateBtn = document.getElementById('translate-btn');
const copyBtn = document.getElementById('copy-btn');
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const sourceLang = document.getElementById('source-lang');
const targetLang = document.getElementById('target-lang');

translateBtn.addEventListener('click', async () => {
  const text = inputText.value.trim();
  if (!text) { alert('Please enter some text!'); return; }

  translateBtn.textContent = 'Translating...';
  translateBtn.disabled = true;

  try {
    const langPair = `${sourceLang.value}|${targetLang.value}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.responseData && data.responseData.translatedText) {
      outputText.textContent = data.responseData.translatedText;
    } else {
      outputText.textContent = 'Translation failed. Try again.';
    }

  } catch (error) {
    outputText.textContent = 'Error: ' + error.message;
  }

  translateBtn.textContent = 'Translate';
  translateBtn.disabled = false;
});

copyBtn.addEventListener('click', () => {
  const text = outputText.textContent;
  if (!text || text === 'Translation appears here...') {
    alert('Nothing to copy yet!'); return;
  }
  navigator.clipboard.writeText(text);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => copyBtn.textContent = 'Copy', 2000);
});