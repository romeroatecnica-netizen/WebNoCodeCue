import {DEFAULT_LANG, isSupportedLang, type SupportedLang} from '../config/seo';

export interface CalculatorState {
  monthlyCost: number;
  monthlyVisits: number;
  adsenseRpm: number;
  affiliateConversionPct: number;
  affiliateCommission: number;
}

export interface WebNoCodeState {
  lang: SupportedLang;
  activeLessonId: string;
  checkedItems: Record<string, boolean>;
  notesByLesson: Record<string, string>;
  youtubeIdsByLesson: Record<string, string>;
  calculator: CalculatorState;
  openInNewTab: boolean;
}

export const STORAGE_KEY = 'webnocodecue_state_v1';
export const CONSENT_STORAGE_KEY = 'webnocodecue_consent_v1';

export const DEFAULT_CALCULATOR: CalculatorState = {
  monthlyCost: 12,
  monthlyVisits: 8000,
  adsenseRpm: 3.5,
  affiliateConversionPct: 0.4,
  affiliateCommission: 4.5,
};

export function createDefaultState(lang: SupportedLang = DEFAULT_LANG): WebNoCodeState {
  return {
    lang,
    activeLessonId: 'lesson-1',
    checkedItems: {},
    notesByLesson: {},
    youtubeIdsByLesson: {},
    calculator: {...DEFAULT_CALCULATOR},
    openInNewTab: true,
  };
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Validates a user-provided YouTube video ID or extracts it safely from a YouTube URL.
 * Returns null if invalid. Never invents video IDs.
 */
export function parseYoutubeId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    if (host === 'youtu.be' || host === 'www.youtu.be') {
      const candidate = url.pathname.replace(/^\//, '').split('/')[0];
      return YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = url.searchParams.get('v');
      if (vParam && YOUTUBE_ID_REGEX.test(vParam)) return vParam;

      const parts = url.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx !== -1 && parts[embedIdx + 1] && YOUTUBE_ID_REGEX.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUtf8Base64(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeStateToHash(state: WebNoCodeState): string {
  const compact = {
    l: state.lang,
    a: state.activeLessonId,
    c: Object.keys(state.checkedItems).filter((k) => state.checkedItems[k]),
    k: state.calculator,
  };
  return `#w=${encodeUtf8Base64(JSON.stringify(compact))}`;
}

export function decodeStateFromHash(hash: string): Partial<WebNoCodeState> | null {
  if (!hash || !hash.startsWith('#w=')) return null;
  try {
    const raw = hash.slice(3);
    const parsed = JSON.parse(decodeUtf8Base64(raw)) as {
      l?: string;
      a?: string;
      c?: unknown;
      k?: Partial<CalculatorState>;
    };
    const result: Partial<WebNoCodeState> = {};
    if (isSupportedLang(parsed.l)) {
      result.lang = parsed.l;
    }
    if (typeof parsed.a === 'string' && /^lesson-[1-6]$/.test(parsed.a)) {
      result.activeLessonId = parsed.a;
    }
    if (Array.isArray(parsed.c)) {
      const checked: Record<string, boolean> = {};
      for (const item of parsed.c) {
        if (typeof item === 'string' && item.length < 64) {
          checked[item] = true;
        }
      }
      result.checkedItems = checked;
    }
    if (parsed.k && typeof parsed.k === 'object') {
      result.calculator = sanitizeCalculator(parsed.k);
    }
    return result;
  } catch {
    return null;
  }
}

export function sanitizeCalculator(input: Partial<CalculatorState> | undefined): CalculatorState {
  const clamp = (val: unknown, fallback: number, min: number, max: number) => {
    const num = typeof val === 'number' ? val : Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  };
  return {
    monthlyCost: clamp(input?.monthlyCost, DEFAULT_CALCULATOR.monthlyCost, 0, 5000),
    monthlyVisits: clamp(input?.monthlyVisits, DEFAULT_CALCULATOR.monthlyVisits, 0, 5000000),
    adsenseRpm: clamp(input?.adsenseRpm, DEFAULT_CALCULATOR.adsenseRpm, 0, 100),
    affiliateConversionPct: clamp(input?.affiliateConversionPct, DEFAULT_CALCULATOR.affiliateConversionPct, 0, 20),
    affiliateCommission: clamp(input?.affiliateCommission, DEFAULT_CALCULATOR.affiliateCommission, 0, 500),
  };
}

export function loadStoredState(): Partial<WebNoCodeState> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WebNoCodeState>;
    return {
      lang: isSupportedLang(parsed.lang) ? parsed.lang : undefined,
      activeLessonId:
        typeof parsed.activeLessonId === 'string' && /^lesson-[1-6]$/.test(parsed.activeLessonId)
          ? parsed.activeLessonId
          : undefined,
      checkedItems:
        parsed.checkedItems && typeof parsed.checkedItems === 'object' ? parsed.checkedItems : undefined,
      notesByLesson:
        parsed.notesByLesson && typeof parsed.notesByLesson === 'object' ? parsed.notesByLesson : undefined,
      youtubeIdsByLesson:
        parsed.youtubeIdsByLesson && typeof parsed.youtubeIdsByLesson === 'object'
          ? parsed.youtubeIdsByLesson
          : undefined,
      calculator: parsed.calculator ? sanitizeCalculator(parsed.calculator) : undefined,
      openInNewTab: typeof parsed.openInNewTab === 'boolean' ? parsed.openInNewTab : undefined,
    };
  } catch {
    return null;
  }
}

export function saveStoredState(state: WebNoCodeState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportStateToCsv(state: WebNoCodeState): string {
  const rows: string[][] = [
    ['type', 'key', 'value'],
    ['meta', 'lang', state.lang],
    ['meta', 'activeLessonId', state.activeLessonId],
    ['calc', 'monthlyCost', String(state.calculator.monthlyCost)],
    ['calc', 'monthlyVisits', String(state.calculator.monthlyVisits)],
    ['calc', 'adsenseRpm', String(state.calculator.adsenseRpm)],
    ['calc', 'affiliateConversionPct', String(state.calculator.affiliateConversionPct)],
    ['calc', 'affiliateCommission', String(state.calculator.affiliateCommission)],
  ];

  for (const [itemId, checked] of Object.entries(state.checkedItems)) {
    if (checked) {
      rows.push(['check', itemId, '1']);
    }
  }
  for (const [lessonId, note] of Object.entries(state.notesByLesson)) {
    if (note.trim()) {
      rows.push(['note', lessonId, note]);
    }
  }
  for (const [lessonId, ytId] of Object.entries(state.youtubeIdsByLesson)) {
    const valid = parseYoutubeId(ytId);
    if (valid) {
      rows.push(['youtube', lessonId, valid]);
    }
  }

  return rows.map((r) => r.map(escapeCsvCell).join(',')).join('\n');
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"' && csvText[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && csvText[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

export function importStateFromCsv(csvText: string, baseState: WebNoCodeState): WebNoCodeState | null {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return null;

  const next: WebNoCodeState = {
    ...baseState,
    checkedItems: {},
    notesByLesson: {},
    youtubeIdsByLesson: {},
    calculator: {...baseState.calculator},
  };

  let foundValid = false;
  for (let i = 1; i < rows.length; i++) {
    const [type, key, value] = rows[i];
    if (!type || !key) continue;
    if (type === 'meta' && key === 'lang' && isSupportedLang(value)) {
      next.lang = value;
      foundValid = true;
    } else if (type === 'meta' && key === 'activeLessonId' && /^lesson-[1-6]$/.test(value)) {
      next.activeLessonId = value;
      foundValid = true;
    } else if (type === 'calc') {
      foundValid = true;
      const num = Number(value);
      if (Number.isFinite(num)) {
        if (key === 'monthlyCost') next.calculator.monthlyCost = num;
        if (key === 'monthlyVisits') next.calculator.monthlyVisits = num;
        if (key === 'adsenseRpm') next.calculator.adsenseRpm = num;
        if (key === 'affiliateConversionPct') next.calculator.affiliateConversionPct = num;
        if (key === 'affiliateCommission') next.calculator.affiliateCommission = num;
      }
    } else if (type === 'check' && value === '1') {
      next.checkedItems[key] = true;
      foundValid = true;
    } else if (type === 'note') {
      next.notesByLesson[key] = value.startsWith("'") ? value.slice(1) : value;
      foundValid = true;
    } else if (type === 'youtube') {
      const valid = parseYoutubeId(value);
      if (valid) {
        next.youtubeIdsByLesson[key] = valid;
        foundValid = true;
      }
    }
  }

  if (!foundValid) return null;
  next.calculator = sanitizeCalculator(next.calculator);
  return next;
}

export function importStateFromJson(jsonText: string, baseState: WebNoCodeState): WebNoCodeState | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<WebNoCodeState>;
    if (!parsed || typeof parsed !== 'object') return null;

    const cleanYt: Record<string, string> = {};
    if (parsed.youtubeIdsByLesson && typeof parsed.youtubeIdsByLesson === 'object') {
      for (const [k, v] of Object.entries(parsed.youtubeIdsByLesson)) {
        if (typeof v === 'string') {
          const valid = parseYoutubeId(v);
          if (valid) cleanYt[k] = valid;
        }
      }
    }

    const cleanChecks: Record<string, boolean> = {};
    if (parsed.checkedItems && typeof parsed.checkedItems === 'object') {
      for (const [k, v] of Object.entries(parsed.checkedItems)) {
        if (v === true) cleanChecks[k] = true;
      }
    }

    const cleanNotes: Record<string, string> = {};
    if (parsed.notesByLesson && typeof parsed.notesByLesson === 'object') {
      for (const [k, v] of Object.entries(parsed.notesByLesson)) {
        if (typeof v === 'string') cleanNotes[k] = v.slice(0, 4000);
      }
    }

    return {
      lang: isSupportedLang(parsed.lang) ? parsed.lang : baseState.lang,
      activeLessonId:
        typeof parsed.activeLessonId === 'string' && /^lesson-[1-6]$/.test(parsed.activeLessonId)
          ? parsed.activeLessonId
          : baseState.activeLessonId,
      checkedItems: cleanChecks,
      notesByLesson: cleanNotes,
      youtubeIdsByLesson: cleanYt,
      calculator: sanitizeCalculator(parsed.calculator),
      openInNewTab: typeof parsed.openInNewTab === 'boolean' ? parsed.openInNewTab : baseState.openInNewTab,
    };
  } catch {
    return null;
  }
}
