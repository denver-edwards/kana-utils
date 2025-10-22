export const UNICODE_RANGES = {
  HIRAGANA: [0x3040, 0x309F] as [number, number],     // ぁ-ん
  KATAKANA: [0x30A0, 0x30FF] as [number, number],     // ァ-ンミ
  KATAKANA_HALF: [0xFF65, 0xFF9F] as [number, number], // ｡-ﾟ
  KANJI: [0x4E00, 0x9FAF] as [number, number],        // 一-龯
};

export function isInUnicodeRange(char: string, [start, end]: [number, number]): boolean {
  const code = char.charCodeAt(0);
  return code >= start && code <= end;
}
