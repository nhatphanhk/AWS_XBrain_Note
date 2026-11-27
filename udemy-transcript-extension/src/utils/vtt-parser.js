/**
 * WebVTT parser, cue deduplicator, and multi-format transcript formatter.
 */

const ENTITY_MAP = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
};

function decodeHtmlEntities(text) {
  return text.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (match) => ENTITY_MAP[match] || match);
}

/**
 * Parse a WebVTT timestamp ("MM:SS.mmm" or "HH:MM:SS.mmm") into seconds.
 */
export function parseTimestampToSeconds(ts) {
  const clean = ts.trim().replace(',', '.');
  const parts = clean.split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

/**
 * Format seconds as MM:SS (or HH:MM:SS if >= 1 hour).
 */
export function formatDisplayTime(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

/**
 * Format seconds as SRT timestamp "HH:MM:SS,mmm".
 */
function formatSrtTimestamp(totalSeconds) {
  const msTotal = Math.max(0, Math.round(totalSeconds * 1000));
  const h = Math.floor(msTotal / 3600000);
  const m = Math.floor((msTotal % 3600000) / 60000);
  const s = Math.floor((msTotal % 60000) / 1000);
  const ms = msTotal % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

/**
 * Clean cue payload text (remove VTT inline tags, normalize whitespace).
 */
function cleanCueText(rawText) {
  const withoutTags = rawText
    .replace(/<[^>]+>/g, '')
    .replace(/\r/g, '');
  const decoded = decodeHtmlEntities(withoutTags);
  return decoded
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Parse raw WebVTT string into normalized cues: [{ start, end, text }].
 */
export function parseVtt(vttText) {
  if (!vttText || typeof vttText !== 'string') return [];

  const normalized = vttText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = normalized.split('\n');
  const cues = [];
  const timeLineRe = /^((?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{3})\s*-->\s*((?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{3})(?:\s.*)?$/;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    const match = line.match(timeLineRe);
    if (!match) {
      i += 1;
      continue;
    }

    const start = parseTimestampToSeconds(match[1]);
    const end = parseTimestampToSeconds(match[2]);
    i += 1;

    const textLines = [];
    while (i < lines.length && lines[i].trim() !== '') {
      textLines.push(lines[i]);
      i += 1;
    }

    const text = cleanCueText(textLines.join('\n'));
    if (text) {
      const prev = cues[cues.length - 1];
      // Deduplicate rolling/identical consecutive cues
      if (prev && prev.text === text) {
        prev.end = Math.max(prev.end, end);
      } else {
        cues.push({ start, end, text });
      }
    }
  }

  return cues;
}

/**
 * Group cues into readable time-bounded blocks (~40-55s), preferring sentence boundaries.
 */
export function groupCuesIntoBlocks(cues, targetSeconds = 45, maxSeconds = 60) {
  if (!cues.length) return [];

  const blocks = [];
  let current = {
    start: cues[0].start,
    end: cues[0].end,
    parts: [cues[0].text],
  };

  for (let i = 1; i < cues.length; i += 1) {
    const cue = cues[i];
    const lastText = current.parts[current.parts.length - 1] || '';
    const elapsed = cue.end - current.start;
    const endsSentence = /[.?!]["'”’)]*$/.test(lastText);

    const shouldSplit =
      (elapsed >= targetSeconds && endsSentence) ||
      elapsed >= maxSeconds;

    if (shouldSplit) {
      blocks.push({
        start: current.start,
        end: current.end,
        text: current.parts.join(' ').replace(/\s+/g, ' ').trim(),
      });
      current = {
        start: cue.start,
        end: cue.end,
        parts: [cue.text],
      };
    } else {
      current.end = Math.max(current.end, cue.end);
      current.parts.push(cue.text);
    }
  }

  if (current.parts.length) {
    blocks.push({
      start: current.start,
      end: current.end,
      text: current.parts.join(' ').replace(/\s+/g, ' ').trim(),
    });
  }

  return blocks;
}

/**
 * Build continuous clean paragraphs (~4 sentences each) from cues for non-timed formats.
 */
function buildCleanParagraphs(cues, sentencesPerParagraph = 4) {
  const fullText = cues.map((c) => c.text).join(' ').replace(/\s+/g, ' ').trim();
  if (!fullText) return '';

  const sentences = fullText.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [fullText];
  const paragraphs = [];
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    paragraphs.push(
      sentences
        .slice(i, i + sentencesPerParagraph)
        .map((s) => s.trim())
        .join(' ')
    );
  }
  return paragraphs.join('\n\n');
}

/**
 * Format a lecture transcript into the requested output format.
 *
 * @param {string} vttText - Raw WebVTT text
 * @param {'md_timed'|'md_clean'|'txt'|'vtt'|'srt'} format
 * @param {object} meta - { courseTitle, sectionLabel, lectureNumber, lectureTitle, lectureUrl }
 */
export function formatTranscript(vttText, format, meta) {
  const {
    courseTitle = '',
    sectionLabel = '',
    lectureNumber = '',
    lectureTitle = 'Untitled Lecture',
    lectureUrl = '',
  } = meta || {};

  if (format === 'vtt') {
    return vttText;
  }

  const cues = parseVtt(vttText);

  if (format === 'srt') {
    return cues
      .map(
        (cue, idx) =>
          `${idx + 1}\n${formatSrtTimestamp(cue.start)} --> ${formatSrtTimestamp(cue.end)}\n${cue.text}`
      )
      .join('\n\n') + '\n';
  }

  if (format === 'txt') {
    const body = buildCleanParagraphs(cues);
    const header = [
      lectureTitle,
      courseTitle ? `Course: ${courseTitle}` : '',
      sectionLabel ? `Section: ${sectionLabel}` : '',
      lectureUrl ? `URL: ${lectureUrl}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `${header}\n${'='.repeat(50)}\n\n${body}\n`;
  }

  const mdHeaderLines = [
    `# ${lectureTitle}`,
    '',
    courseTitle ? `> **Khóa học (Course):** ${courseTitle}  ` : '',
    sectionLabel ? `> **Chương (Section):** ${sectionLabel}  ` : '',
    lectureNumber ? `> **Bài giảng (Lecture):** ${lectureNumber}  ` : '',
    lectureUrl ? `> **Link bài học:** [Xem trên Udemy](${lectureUrl})  ` : '',
    '',
    '---',
    '',
    '## 📝 Nội dung bài giảng (Transcript)',
  ].filter((line) => line !== null && line !== undefined);

  if (format === 'md_clean') {
    const body = buildCleanParagraphs(cues);
    return `${mdHeaderLines.join('\n')}\n\n${body}\n`;
  }

  // Default: 'md_timed' (matches AWS_Resources format)
  const blocks = groupCuesIntoBlocks(cues);
  const blockSections = blocks.map(
    (b) => `### ⏱️ [${formatDisplayTime(b.start)} - ${formatDisplayTime(b.end)}]\n\n${b.text}`
  );

  return `${mdHeaderLines.join('\n')}\n${blockSections.join('\n\n')}\n`;
}

/**
 * Get file extension for a chosen format.
 */
export function getExtensionForFormat(format) {
  switch (format) {
    case 'txt':
      return 'txt';
    case 'vtt':
      return 'vtt';
    case 'srt':
      return 'srt';
    case 'md_clean':
    case 'md_timed':
    default:
      return 'md';
  }
}

/**
 * Sanitize a file or folder name so it is valid on Windows, macOS, and Linux.
 */
export function sanitizeFilename(name, maxLength = 85) {
  if (!name) return 'untitled';
  const cleaned = String(name)
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/, '');

  const truncated = cleaned.length > maxLength ? cleaned.slice(0, maxLength).trim() : cleaned;
  return truncated || 'untitled';
}
