(function () {
  'use strict';

  const publicLink = 'https://gitmas.lol';
  const reportCaption =
    'Three ghosts inspected my GitHub repositories.\nApparently, I have unfinished business. 🎄👻\n\nSummon yours at https://gitmas.lol\n\n#AGitmasCarol';
  const sampleCaption =
    'A little Christmas preview of what your GitHub\nghosts might have to say. 🎄👻\n\nSummon yours at https://gitmas.lol\n\n#AGitmasCarol';
  const preview = document.getElementById('share-preview');
  const downloadButton = document.getElementById('download-png');
  const nativeButton = document.getElementById('native-share');
  const copyCaptionButton = document.getElementById('copy-caption');
  const copyLinkButton = document.getElementById('copy-link');
  const sampleLabel = document.getElementById('share-sample-label');
  const privacyReminder = document.getElementById('share-privacy');
  const captionText = document.getElementById('share-caption');
  const status = document.getElementById('share-status');
  let loadedUrl = '';
  let exportApi = null;
  let pngFile = null;
  let currentCaption = reportCaption;

  function setStatus(message, isError) {
    status.textContent = message;
    status.setAttribute('role', isError ? 'alert' : 'status');
    status.setAttribute('aria-live', isError ? 'assertive' : 'polite');
  }

  function clearStatus() {
    setStatus('', false);
  }

  function setCaption(fixture) {
    const isSample = fixture !== 'live';
    currentCaption = isSample ? sampleCaption : reportCaption;
    sampleLabel.hidden = !isSample;
    privacyReminder.textContent = isSample
      ? 'This sample card contains fictional repository details, not your GitHub activity.'
      : 'Your card includes public repository details. Review it before sharing.';
    captionText.textContent = currentCaption;
  }

  async function prepareNativeShare(api, fixture) {
    nativeButton.hidden = true;
    pngFile = null;
    if (
      typeof File !== 'function' ||
      typeof navigator.share !== 'function' ||
      typeof navigator.canShare !== 'function'
    ) {
      return;
    }
    try {
      const blob = await api.toBlob();
      if (!blob || blob.type !== 'image/png') return;
      const filename = fixture === 'sample' ? 'a-gitmas-carol-sample.png' : 'a-gitmas-carol.png';
      const file = new File([blob], filename, { type: 'image/png' });
      if (!navigator.canShare({ files: [file] })) return;
      pngFile = file;
      nativeButton.hidden = false;
    } catch {
      nativeButton.hidden = true;
    }
  }

  function loadPreview(fixture) {
    setCaption(fixture);
    const url = `/export.html?fixture=${encodeURIComponent(fixture)}&embed=1${fixture === 'live' ? '' : '&sample=1'}`;
    if (url === loadedUrl && exportApi) return;
    loadedUrl = url;
    exportApi = null;
    pngFile = null;
    downloadButton.disabled = true;
    nativeButton.hidden = true;
    status.setAttribute('aria-busy', 'true');
    preview.addEventListener(
      'load',
      async () => {
        try {
          const api = preview.contentWindow.GitmasExport;
          if (!api || !api.ready || (await api.ready) !== true) {
            throw new Error('The rendered card is unavailable.');
          }
          exportApi = api;
          downloadButton.disabled = false;
          await prepareNativeShare(api, fixture);
        } catch {
          setStatus(
            'The card preview could not be generated. Try again or return to the report.',
            true
          );
        } finally {
          status.removeAttribute('aria-busy');
        }
      },
      { once: true }
    );
    preview.src = url;
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-dialog-open="share-dialog"]');
    if (!trigger) return;
    clearStatus();
    loadPreview(document.body.dataset.reportFixture || 'complete');
  });

  downloadButton.addEventListener('click', () => {
    clearStatus();
    try {
      if (!exportApi) throw new Error('The card is not ready yet.');
      const fixture = document.body.dataset.reportFixture || 'complete';
      exportApi.download(fixture === 'live' ? 'a-gitmas-carol.png' : 'a-gitmas-carol-sample.png');
      setStatus('PNG download started.', false);
    } catch {
      setStatus('The PNG could not be downloaded. Please try again.', true);
    }
  });

  nativeButton.addEventListener('click', async () => {
    clearStatus();
    try {
      if (!pngFile) throw new Error('File sharing is not available.');
      await navigator.share({
        files: [pngFile],
        title: 'A Gitmas Carol',
        text: currentCaption
      });
      setStatus('The share sheet was closed.', false);
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      setStatus('Sharing could not be completed. Download the PNG instead.', true);
    }
  });

  copyCaptionButton.addEventListener('click', async () => {
    clearStatus();
    try {
      await navigator.clipboard.writeText(currentCaption);
      setStatus('Caption copied.', false);
    } catch {
      setStatus('Could not copy the caption. Select it above to copy manually.', true);
    }
  });

  copyLinkButton.addEventListener('click', async () => {
    clearStatus();
    try {
      await navigator.clipboard.writeText(publicLink);
      setStatus('Gitmas link copied.', false);
    } catch {
      setStatus('Could not copy the link. Copy https://gitmas.lol manually.', true);
    }
  });
})();
