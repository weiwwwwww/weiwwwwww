'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const zh = document.documentElement.lang === 'zh-CN';
  const say = (en, cn) => zh ? cn : en;
  const alternate = byId('language');
  function linkLanguage() {
    alternate.hash = /^#(?:check|list|ids|zip|photos|cuts|git|takeout)$/.test(location.hash)
      ? location.hash : '';
  }
  linkLanguage();
  window.addEventListener('hashchange', linkLanguage);

  const input = byId('file');
  const result = byId('result');
  if (!window.crypto?.subtle || typeof window.Blob?.prototype?.arrayBuffer !== 'function') return;

  const entries = [...document.querySelectorAll('[data-sha][data-file][data-size]')]
    .map(el => el.dataset);
  if (!entries.length || entries.some(e => !/^[0-9a-f]{64}$/.test(e.sha) || !/^[1-9]\d*$/.test(e.size))) return;

  byId('enhanced').hidden = false;
  byId('fallback').hidden = true;
  let generation = 0;
  const update = (text, state) => {
    result.textContent = text;
    result.dataset.state = state;
  };
  const mismatch = say(
    'No match for these versions. Check which release you chose, or download it again.',
    '文件与本页列出的版本均不一致。请核对下载的版本，或重新下载。'
  );

  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    const run = ++generation;
    // Allow selecting the same file again. A renamed download can still match.
    input.value = '';
    const candidates = entries.filter(e => Number(e.size) === file.size);
    if (!candidates.length) {
      update(mismatch, 'error');
      return;
    }
    update(say('Comparing…', '正在核对…'), 'busy');
    try {
      const buffer = await file.arrayBuffer();
      const bytes = await crypto.subtle.digest('SHA-256', buffer);
      if (run !== generation) return;
      const hex = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
      const found = candidates.find(e => e.sha === hex);
      if (!found) {
        update(mismatch, 'error');
        return;
      }
      update(say('Matches ' + found.file + ' on this page.', '与本页的 ' + found.file + ' 一致。'), 'ok');
    } catch {
      if (run === generation) {
        update(say('Unable to read this file. See SHA256SUMS.txt for manual comparison.',
          '无法核对文件，请使用 SHA256SUMS.txt 手动比对。'), 'error');
      }
    }
  });
})();
