export type TicketGroup = 'damen' | 'herren';

export interface DecodedTicket {
  group: TicketGroup;
  label: string;
  num: number;
}

const MOD = 1048576; // 2^20
const MULT = 618033;
const INV_MULT = 600785; // (MULT * INV_MULT) % MOD === 1
const XOR_KEY = 0x5a3c7;

export const MIN_TICKET_NUM = 1;
export const MAX_TICKET_NUM = 4999;

/**
 * Bijectively encodes group (0 = Damen, 1 = Herren) and ticket number (1..4999)
 * with an integrity checksum into a 4-character lowercase Base36 token.
 */
export function encodeTicket(groupIdx: 0 | 1, num: number): string {
  if (!Number.isInteger(num) || num < MIN_TICKET_NUM || num > MAX_TICKET_NUM) {
    throw new RangeError(`Losnummer muss zwischen ${MIN_TICKET_NUM} und ${MAX_TICKET_NUM} liegen.`);
  }
  const val = groupIdx * 5000 + num;
  const checksum = (val * 37 + 13) % 97;
  const packed = val * 100 + checksum;
  const mixed = ((packed * MULT) % MOD) ^ XOR_KEY;
  return mixed.toString(36).padStart(4, '0');
}

/**
 * Decodes and validates a tamper-proof 4-character ticket code.
 * Returns null if the code is missing, malformed, out of range, or fails checksum verification.
 */
export function decodeTicket(code: string | null | undefined): DecodedTicket | null {
  if (!code || !/^[0-9a-z]{1,4}$/i.test(code.trim())) {
    return null;
  }
  const mixed = parseInt(code.trim().toLowerCase(), 36);
  if (Number.isNaN(mixed) || mixed < 0 || mixed >= MOD) {
    return null;
  }
  const packed = ((mixed ^ XOR_KEY) * INV_MULT) % MOD;
  const val = Math.floor(packed / 100);
  const checksum = packed % 100;

  if (val < 1 || val > 9999) {
    return null;
  }
  if ((val * 37 + 13) % 97 !== checksum) {
    return null;
  }
  if (val <= 4999) {
    return { group: 'damen', label: 'Damen', num: val };
  }
  if (val >= 5001) {
    return { group: 'herren', label: 'Herren', num: val - 5000 };
  }
  return null;
}
