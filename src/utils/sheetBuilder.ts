import { encodeTicket, MAX_TICKET_NUM, MIN_TICKET_NUM, type TicketGroup } from './ticketCodec';
import { qrEncode, qrMinVersion, type QrGrid } from './qrEncoder';

export type SheetLayout = 'herma97x42' | '3x3' | '2x3';

export interface VariantConfig {
  enabled: boolean;
  start: number;
  end: number;
  label: string;
}

export interface GeneratorConfig {
  baseUrl: string;
  layout: SheetLayout;
  damen: VariantConfig;
  herren: VariantConfig;
  cardTitle: string;
  eventLine: string;
  shuffle: boolean;
  showRef: boolean;
  splitGender: boolean;
  includeGiftTags: boolean;
}

export interface GeneratedTicket {
  id: string;
  group: TicketGroup;
  groupIdx: 0 | 1;
  label: string;
  num: number;
  token: string;
  url: string;
  grid: QrGrid;
}

export interface GiftTagItem {
  id: string;
  group: TicketGroup;
  label: string;
  num: number;
}

export interface SheetBuildSuccess {
  ok: true;
  pages: GeneratedTicket[][];
  giftTagPages: GiftTagItem[][];
  totalCount: number;
  damenCount: number;
  herrenCount: number;
  syncVersion: number;
  modules: number;
  qrSizeMm: string;
  isPlaceholderUrl: boolean;
}

export interface SheetBuildError {
  ok: false;
  error: string;
  isPlaceholderUrl: boolean;
}

export type SheetBuildResult = SheetBuildSuccess | SheetBuildError;

export const MAX_TOTAL_TICKETS = 300;

export const DEFAULT_GENERATOR_CONFIG: GeneratorConfig = {
  baseUrl: 'https://redlast.github.io/wichteln/',
  layout: 'herma97x42',
  damen: {
    enabled: true,
    start: 1,
    end: 6,
    label: 'Damen',
  },
  herren: {
    enabled: true,
    start: 1,
    end: 6,
    label: 'Herren',
  },
  cardTitle: 'Wichtel-Los',
  eventLine: 'Weihnachtsfeier 2026',
  shuffle: true,
  showRef: false,
  splitGender: false,
  includeGiftTags: false,
};

export function shuffleItems<T>(arr: T[], rng: () => number = Math.random): T[] {
  const copy = arr.slice();
  for (let k = copy.length - 1; k > 0; k--) {
    const r = Math.floor(rng() * (k + 1));
    const tmp = copy[k];
    copy[k] = copy[r];
    copy[r] = tmp;
  }
  return copy;
}

export function chunkItems<T>(arr: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    pages.push(arr.slice(i, i + size));
  }
  return pages;
}

export function buildSheets(
  config: GeneratorConfig,
  rng: () => number = Math.random
): SheetBuildResult {
  const trimmedUrl = config.baseUrl.trim();
  const isPlaceholderUrl = /DEIN-NAME/i.test(trimmedUrl);

  let baseUrlObj: URL;
  try {
    baseUrlObj = new URL(trimmedUrl);
    if (baseUrlObj.protocol !== 'http:' && baseUrlObj.protocol !== 'https:') {
      return {
        ok: false,
        error: 'Bitte eine gültige URL inklusive https:// eingeben.',
        isPlaceholderUrl,
      };
    }
  } catch {
    return {
      ok: false,
      error: 'Bitte eine gültige URL inklusive https:// eingeben.',
      isPlaceholderUrl,
    };
  }

  if (!config.damen.enabled && !config.herren.enabled) {
    return {
      ok: false,
      error: 'Bitte mindestens eine Variante (Damen oder Herren) aktivieren.',
      isPlaceholderUrl,
    };
  }

  const damenLabel = config.damen.label.trim() || 'Damen';
  const herrenLabel = config.herren.label.trim() || 'Herren';

  type RawItem = { group: TicketGroup; groupIdx: 0 | 1; label: string; num: number };
  let damenRaw: RawItem[] = [];
  if (config.damen.enabled) {
    const { start, end } = config.damen;
    if (
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < MIN_TICKET_NUM ||
      end < start ||
      end > MAX_TICKET_NUM
    ) {
      return {
        ok: false,
        error: `Bitte gültigen Zahlenbereich für Damen (${MIN_TICKET_NUM} bis ${MAX_TICKET_NUM}) eingeben.`,
        isPlaceholderUrl,
      };
    }
    for (let i = start; i <= end; i++) {
      damenRaw.push({ group: 'damen', groupIdx: 0, label: damenLabel, num: i });
    }
    if (config.shuffle) {
      damenRaw = shuffleItems(damenRaw, rng);
    }
  }

  let herrenRaw: RawItem[] = [];
  if (config.herren.enabled) {
    const { start, end } = config.herren;
    if (
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < MIN_TICKET_NUM ||
      end < start ||
      end > MAX_TICKET_NUM
    ) {
      return {
        ok: false,
        error: `Bitte gültigen Zahlenbereich für Herren (${MIN_TICKET_NUM} bis ${MAX_TICKET_NUM}) eingeben.`,
        isPlaceholderUrl,
      };
    }
    for (let j = start; j <= end; j++) {
      herrenRaw.push({ group: 'herren', groupIdx: 1, label: herrenLabel, num: j });
    }
    if (config.shuffle) {
      herrenRaw = shuffleItems(herrenRaw, rng);
    }
  }

  const combinedRaw = [...damenRaw, ...herrenRaw];
  if (combinedRaw.length > MAX_TOTAL_TICKETS) {
    return {
      ok: false,
      error: `Bitte maximal ${MAX_TOTAL_TICKETS} Lose gleichzeitig erzeugen.`,
      isPlaceholderUrl,
    };
  }

  try {
    let syncVersion = 1;
    const prepared = combinedRaw.map((item) => {
      const token = encodeTicket(item.groupIdx, item.num);
      const u = new URL(baseUrlObj.toString());
      u.search = '';
      u.hash = '';
      u.searchParams.set('l', token);
      const url = u.toString();
      const v = qrMinVersion(url);
      if (v > syncVersion) syncVersion = v;
      return { ...item, token, url };
    });

    const encoded: GeneratedTicket[] = prepared.map((item) => ({
      id: `${item.group}-${item.num}-${item.token}`,
      group: item.group,
      groupIdx: item.groupIdx,
      label: item.label,
      num: item.num,
      token: item.token,
      url: item.url,
      grid: qrEncode(item.url, syncVersion),
    }));

    const damenEncoded = encoded.slice(0, damenRaw.length);
    const herrenEncoded = encoded.slice(damenRaw.length);
    const perPage =
      config.layout === 'herma97x42' ? 12 : config.layout === '2x3' ? 6 : 9;

    let pages: GeneratedTicket[][];
    if (config.splitGender) {
      pages = [];
      if (damenEncoded.length > 0) {
        pages.push(...chunkItems(damenEncoded, perPage));
      }
      if (herrenEncoded.length > 0) {
        pages.push(...chunkItems(herrenEncoded, perPage));
      }
    } else {
      pages = chunkItems(encoded, perPage);
    }

    let giftTagPages: GiftTagItem[][] = [];
    if (config.includeGiftTags) {
      const damenTags: GiftTagItem[] = [];
      if (config.damen.enabled) {
        for (let i = config.damen.start; i <= config.damen.end; i++) {
          damenTags.push({
            id: `tag-damen-${i}`,
            group: 'damen',
            label: damenLabel,
            num: i,
          });
        }
      }
      const herrenTags: GiftTagItem[] = [];
      if (config.herren.enabled) {
        for (let j = config.herren.start; j <= config.herren.end; j++) {
          herrenTags.push({
            id: `tag-herren-${j}`,
            group: 'herren',
            label: herrenLabel,
            num: j,
          });
        }
      }
      if (config.splitGender) {
        if (damenTags.length > 0) giftTagPages.push(...chunkItems(damenTags, perPage));
        if (herrenTags.length > 0) giftTagPages.push(...chunkItems(herrenTags, perPage));
      } else {
        giftTagPages = chunkItems([...damenTags, ...herrenTags], perPage);
      }
    }

    return {
      ok: true,
      pages,
      giftTagPages,
      totalCount: encoded.length,
      damenCount: damenEncoded.length,
      herrenCount: herrenEncoded.length,
      syncVersion,
      modules: syncVersion * 4 + 17,
      qrSizeMm:
        config.layout === 'herma97x42'
          ? '27 × 27 mm'
          : config.layout === '2x3'
            ? '44 × 44 mm'
            : '37 × 37 mm',
      isPlaceholderUrl,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Fehler bei der QR-Code-Erzeugung.',
      isPlaceholderUrl,
    };
  }
}
