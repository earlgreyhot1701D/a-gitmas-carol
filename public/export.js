(function () {
  'use strict';

  function exportFixtureUrl(selected) {
    return selected === 'sample' ? '/sample.json' : `/fixtures/${selected}.json`;
  }
  globalThis.getExportFixtureUrl = exportFixtureUrl;

  const canvas = document.getElementById('export-canvas');
  const context = canvas.getContext('2d');
  const width = 1600;
  const height = 900;

  function safeRepositoryName(fullName) {
    const parts = fullName.split('/');
    return parts.length > 1 ? parts.slice(1).join('/') : fullName;
  }

  function countLabel(section, singular, plural) {
    if (section.total === null) return 'Count unavailable';
    if (section.status === 'partial' && section.total === 0) return 'None found so far';
    if (section.status === 'partial') {
      return `At least ${section.total} ${section.total === 1 ? singular : plural} found`;
    }
    return `${section.total} ${section.total === 1 ? singular : plural}`;
  }

  function fitText(text, maxWidth) {
    if (context.measureText(text).width <= maxWidth) return text;
    let fitted = text;
    while (fitted.length > 1 && context.measureText(`${fitted}…`).width > maxWidth) {
      fitted = fitted.slice(0, -1);
    }
    return `${fitted}…`;
  }

  function wrapText(text, maxWidth) {
    const lines = [];
    let line = '';
    for (const word of text.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function utcHumanDate(value) {
    const date = new Date(value);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  }

  function containRect(imageWidth, imageHeight, boxWidth, boxHeight) {
    const scale = Math.min(boxWidth / imageWidth, boxHeight / imageHeight);
    const width = imageWidth * scale;
    const height = imageHeight * scale;
    return { x: (boxWidth - width) / 2, y: (boxHeight - height) / 2, width, height };
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });
  }

  async function render() {
    const params = new URLSearchParams(location.search);
    const fixture = params.get('fixture') || 'complete';
    const allowed = new Set(['complete', 'empty', 'partial', 'unavailable', 'live', 'sample']);
    const selected = allowed.has(fixture) ? fixture : 'complete';
    const sample = selected === 'sample' || params.get('sample') === '1';
    let model;
    if (selected === 'live') {
      model = window.parent.carolReport;
      if (!model) {
        location.replace('/');
        return;
      }
    } else {
      const response = await fetch(exportFixtureUrl(selected));
      if (!response.ok) throw new Error('The local export fixture could not be opened.');
      model = await response.json();
    }
    await Promise.all([
      document.fonts.load('540 72px Cinzel'),
      document.fonts.load('530 28px Fraunces'),
      document.fonts.load('550 28px "Cormorant Garamond"'),
      document.fonts.load('600 26px "Source Sans 3"'),
      document.fonts.load('400 18px "IBM Plex Mono"')
    ]);

    context.fillStyle = '#090A0B';
    context.fillRect(0, 0, width, height);

    context.fillStyle = '#F5EBD7';
    context.textAlign = 'center';
    context.font = '540 72px "Cinzel", Georgia, serif';
    context.fillText('✦  A GITMAS CAROL  ✦', width / 2, 78);

    context.font = '600 26px "Source Sans 3", system-ui, sans-serif';
    context.fillStyle = '#D9B774';
    context.fillText(
      sample
        ? selected === 'sample'
          ? 'SAMPLE REPORT · 15 DECEMBER 2026 UTC'
          : `SYNTHETIC SAMPLE · ${model.year}`
        : `${model.login} · ${model.year}`,
      width / 2,
      118
    );

    context.font = '420 20px "Source Sans 3", system-ui, sans-serif';
    context.fillStyle = '#F5EBD7';
    const opening = model.story.opening.split('\n');
    context.fillText(opening[0], width / 2, 150);

    context.strokeStyle = 'rgba(217, 183, 116, 0.42)';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(56, 194);
    context.lineTo(width - 56, 194);
    context.stroke();

    const columns = [
      {
        key: 'past',
        title: 'Ghost of Commits Past',
        art: '/art/past.webp',
        count: countLabel(model.ghosts.past, 'repository', 'repositories'),
        dialogue: model.story.ghosts.past
      },
      {
        key: 'present',
        title: 'Ghost of Commits Present',
        art: '/art/present.webp',
        count: countLabel(model.ghosts.present, 'repository', 'repositories'),
        dialogue: model.story.ghosts.present
      },
      {
        key: 'future',
        title: 'Ghost of Commits Yet to Come',
        art: '/art/future.webp',
        count: countLabel(model.ghosts.future, 'file', 'files'),
        dialogue: model.story.ghosts.future
      }
    ];

    const images = await Promise.all(columns.map((column) => loadImage(column.art)));
    const columnWidth = 496;
    const columnsLeft = 56;
    const imageTop = 206;
    context.strokeStyle = 'rgba(217, 183, 116, 0.38)';
    context.lineWidth = 1;
    for (const dividerX of [552, 1048]) {
      context.beginPath();
      context.moveTo(dividerX, 194);
      context.lineTo(dividerX, 724);
      context.stroke();
    }

    for (let index = 0; index < columns.length; index += 1) {
      const column = columns[index];
      const section = model.ghosts[column.key];
      const x = columnsLeft + index * columnWidth;
      const center = x + columnWidth / 2;
      const contained = containRect(
        images[index].naturalWidth,
        images[index].naturalHeight,
        176,
        176
      );
      context.drawImage(
        images[index],
        center - 88 + contained.x,
        imageTop + contained.y,
        contained.width,
        contained.height
      );
      context.textAlign = 'center';
      context.fillStyle = '#F5EBD7';
      context.font = '530 28px "Fraunces", Georgia, serif';
      context.fillText(column.title, center, 390);

      const dialogue =
        model.repoStatus === 'partial' || model.repoStatus === 'unavailable'
          ? column.key === 'future'
            ? model.searchStatus === 'partial' || model.searchStatus === 'unavailable'
              ? ''
              : column.dialogue
            : ''
          : column.dialogue;
      if (dialogue) {
        const completeZeroFuture =
          column.key === 'future' && section.status === 'complete' && section.total === 0;
        if (completeZeroFuture) {
          let fontSize = 20;
          let lines;
          while (true) {
            context.font = `italic 550 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
            lines = wrapText(dialogue, columnWidth - 64);
            if (lines.length <= 2 || fontSize === 14) break;
            fontSize -= 2;
          }
          const lineHeight = fontSize * 1.1;
          let baseline = 425 - ((lines.length - 1) * lineHeight) / 2;
          for (const line of lines) {
            context.fillText(line, center, baseline);
            baseline += lineHeight;
          }
        } else {
          context.font = 'italic 550 28px "Cormorant Garamond", Georgia, serif';
          context.fillText(dialogue, center, 428);
        }
      }

      context.font = '640 26px "Source Sans 3", system-ui, sans-serif';
      context.fillStyle = '#D9B774';
      context.fillText(column.count, center, 466);

      context.textAlign = 'left';
      let rowY = 508;
      const rows = (section.rows || []).slice(0, 3);
      for (const row of rows) {
        const rowX = x + 32;
        const rowWidth = columnWidth - 64;
        context.fillStyle = '#F5EBD7';
        context.font = '620 24px "Source Sans 3", system-ui, sans-serif';
        const name = safeRepositoryName(row.fullName);
        context.fillText(fitText(name, rowWidth), rowX, rowY);
        rowY += 24;
        context.fillStyle = '#D6C9B4';
        context.font = '420 20px "Source Sans 3", system-ui, sans-serif';
        if (column.key === 'past') {
          context.fillText(`Last push ${utcHumanDate(row.pushedAt)}`, rowX, rowY, rowWidth);
        } else if (column.key === 'present') {
          const days = Math.max(
            0,
            Math.floor((Date.parse(model.asOf) - Date.parse(row.pushedAt)) / 86400000)
          );
          context.fillText(
            days === 0 ? 'Today' : days === 1 ? '1 day ago' : `${days} days ago`,
            rowX,
            rowY,
            rowWidth
          );
        } else {
          context.font = '400 18px "IBM Plex Mono", Consolas, monospace';
          context.fillText(`${row.marker || 'TODO'} · ${row.path}`, rowX, rowY, rowWidth);
        }
        rowY += 30;
        context.strokeStyle = 'rgba(217, 183, 116, 0.22)';
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(rowX, rowY - 23);
        context.lineTo(rowX + rowWidth, rowY - 23);
        context.stroke();
      }
      if (section.total !== null && section.total > rows.length) {
        context.fillStyle = '#D6C9B4';
        context.font = '420 20px "Source Sans 3", system-ui, sans-serif';
        const noun = column.key === 'future' ? 'files' : 'repositories';
        context.fillText(
          `Showing ${rows.length} of ${section.total} ${noun}`,
          x + 32,
          rowY,
          columnWidth - 64
        );
      }
    }

    const between =
      model.betweenCount === null
        ? 'Count unavailable'
        : `${model.betweenCount} ${model.betweenCount === 1 ? 'repository' : 'repositories'}`;
    context.textAlign = 'left';
    context.fillStyle = '#D9B774';
    context.font = '420 20px "Source Sans 3", system-ui, sans-serif';
    context.fillText(`Between Ghosts: ${between}`, 56, 760);
    context.textAlign = 'right';
    context.fillText('gitmas.lol', width - 56, 760);

    context.textAlign = 'center';
    context.fillStyle = '#F5EBD7';
    context.font = '600 36px "Fraunces", Georgia, serif';
    const morning = model.story.christmasMorning;
    const quote = morning.excerpt || morning.headline;
    if (context.measureText(quote).width > 1450) {
      context.font = '600 30px "Fraunces", Georgia, serif';
    }
    context.fillText(quote, width / 2, 816, 1450);
    context.font = 'italic 550 28px "Cormorant Garamond", Georgia, serif';
    context.fillStyle = '#F5EBD7';
    context.fillText(model.story.christmasMorning.closing, width / 2, 862);

    context.textAlign = 'left';
    context.font = '420 16px "Source Sans 3", system-ui, sans-serif';
    context.fillStyle = '#D9B774';
    context.fillText('clewlabs.org', 56, 890);
  }

  const downloadButton = document.getElementById('download-export');
  const params = new URLSearchParams(location.search);
  const embedded = params.get('embed') === '1';
  document.body.classList.toggle('export-embed', embedded);
  downloadButton.parentElement.hidden = embedded;

  function download(filename) {
    const link = document.createElement('a');
    link.download = filename || 'a-gitmas-carol.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function toBlob() {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('The rendered card could not be encoded.'));
      }, 'image/png');
    });
  }

  const ready = render()
    .then(() => true)
    .catch(() => {
      context.fillStyle = '#090A0B';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#F5EBD7';
      context.textAlign = 'center';
      context.font = '540 72px "Cinzel", Georgia, serif';
      context.fillText('A Gitmas Carol', width / 2, 120);
      context.font = 'italic 24px Georgia, serif';
      context.fillText('The local export could not be opened.', width / 2, 200);
      return false;
    });

  ready.then((success) => {
    downloadButton.disabled = !success;
  });
  downloadButton.addEventListener('click', () => {
    try {
      download();
    } catch {
      downloadButton.disabled = true;
    }
  });
  globalThis.GitmasExport = Object.freeze({ ready, toBlob, download, width, height });
})();
