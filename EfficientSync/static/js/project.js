'use strict';

// Switch the existing local files. Clips never start playing automatically.
document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const video = gallery.querySelector('video');
  const errorMessage = gallery.querySelector('.video-error');
  gallery.querySelectorAll('[data-video]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      video.pause();
      gallery.querySelectorAll('[data-video]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      video.poster = button.dataset.poster;
      video.querySelector('source').src = button.dataset.video;
      video.setAttribute('aria-label', button.dataset.label);
      gallery.querySelector('.player-title').textContent = button.dataset.label;
      gallery.querySelector('.video-original').href = button.dataset.video;
      errorMessage.querySelector('a').href = button.dataset.video;
      errorMessage.hidden = true;
      video.load();
    });
  });
  video.addEventListener('error', () => { errorMessage.hidden = false; });
  video.querySelector('source').addEventListener('error', () => { errorMessage.hidden = false; });
});

// Only one audio track plays at a time.
document.addEventListener('play', event => {
  if (event.target.tagName !== 'VIDEO') return;
  document.querySelectorAll('video').forEach(video => { if (video !== event.target) video.pause(); });
}, true);

const copyButton = document.getElementById('copy-citation');
copyButton.addEventListener('click', async () => {
  const citation = document.getElementById('bibtex');
  const status = document.getElementById('copy-status');
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(citation.textContent.trim());
    status.textContent = 'BibTeX copied to clipboard.';
  } catch (_) {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C (or ⌘C) to copy.';
  }
});
