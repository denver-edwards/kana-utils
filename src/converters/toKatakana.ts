import { HIRAGANA_TO_KATAKANA_MAP } from '../constants/kanaMaps';
import { isInUnicodeRange, UNICODE_RANGES } from '../constants/unicodeRanges';

export function toKatakana(text: string): string {
  if (!text) return '';

  let result = '';
  let i = 0;

  while (i < text.length) {
    const currentChar = text[i];

    // Check if current character is Hiragana
    if (isInUnicodeRange(currentChar, UNICODE_RANGES.HIRAGANA)) {
      // Handle youon - look ahead 2 characters
      if (i + 1 < text.length) {
        const twoChar = currentChar + text[i + 1];

        // Check if is a youon combination that has a direct mapping
        if (twoChar in HIRAGANA_TO_KATAKANA_MAP) {
          result += HIRAGANA_TO_KATAKANA_MAP[twoChar];
          i += 2;
          continue;
        }
      }

      // Single character conversion
      result += HIRAGANA_TO_KATAKANA_MAP[currentChar] || currentChar;
      i++;
    }
    else if (isInUnicodeRange(currentChar, UNICODE_RANGES.KATAKANA)) {
      result += currentChar;
      i++;
    }
    // Check if Romaji - handle later
    else if (/[a-zA-Z]/.test(currentChar)) {
      // just pass through Romaji
      result += currentChar;
      i++;
    }
    // Any other character (kanji, symbols, etc.) - pass through
    else {
      result += currentChar;
      i++;
    }
  }

  return result;
}
