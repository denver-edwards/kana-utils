import { KATAKANA_TO_HIRAGANA_MAP } from '../constants/kanaMaps';
import { isInUnicodeRange, UNICODE_RANGES } from '../constants/unicodeRanges';

export function toHiragana(text: string): string {
  if (!text) return '';

  let result = '';
  let i = 0;

  while (i < text.length) {
    const currentChar = text[i];

    // Check if current character is Katakana
    if (isInUnicodeRange(currentChar, UNICODE_RANGES.KATAKANA)) {
      // Handle youon (small kana combinations) - look ahead 2 characters
      if (i + 1 < text.length) {
        const twoChar = currentChar + text[i + 1];

        // Check if is a youon combination that has a direct mapping
        if (twoChar in KATAKANA_TO_HIRAGANA_MAP) {
          result += KATAKANA_TO_HIRAGANA_MAP[twoChar];
          i += 2;
          continue;
        }
      }

      // Single character conversion
      result += KATAKANA_TO_HIRAGANA_MAP[currentChar] || currentChar;
      i++;
    }
    // Check if already Hiragana - leave as is
    else if (isInUnicodeRange(currentChar, UNICODE_RANGES.HIRAGANA)) {
      result += currentChar;
      i++;
    }
    // Check if Romaji - handle later
    else if (/[a-zA-Z]/.test(currentChar)) {
      result += currentChar;
      i++;
    }
    // Handle half-width Katakana
    else if (isInUnicodeRange(currentChar, UNICODE_RANGES.KATAKANA_HALF)) {
      // Convert half-width Katakana to full-width first, then to Hiragana
      const fullWidthChar = halfWidthToFullWidth(text, i);
      if (fullWidthChar.converted) {
        result += KATAKANA_TO_HIRAGANA_MAP[fullWidthChar.char] || fullWidthChar.char;
        i += fullWidthChar.charsUsed;
      } else {
        result += currentChar;
        i++;
      }
    }
    // Any other character (kanji, symbols, etc.) - pass through
    else {
      result += currentChar;
      i++;
    }
  }

  return result;
}

// Helper function to convert half-width Katakana to full-width
function halfWidthToFullWidth(text: string, currentIndex: number): { converted: boolean; char: string; charsUsed: number } {
  const halfWidthToFullWidthMap: Record<string, string> = {
    'ｱ': 'ア', 'ｲ': 'イ', 'ｳ': 'ウ', 'ｴ': 'エ', 'ｵ': 'オ',
    'ｶ': 'カ', 'ｷ': 'キ', 'ｸ': 'ク', 'ｹ': 'ケ', 'ｺ': 'コ',
    'ｻ': 'サ', 'ｼ': 'シ', 'ｽ': 'ス', 'ｾ': 'セ', 'ｿ': 'ソ',
    'ﾀ': 'タ', 'ﾁ': 'チ', 'ﾂ': 'ツ', 'ﾃ': 'テ', 'ﾄ': 'ト',
    'ﾅ': 'ナ', 'ﾆ': 'ニ', 'ﾇ': 'ヌ', 'ﾈ': 'ネ', 'ﾉ': 'ノ',
    'ﾊ': 'ハ', 'ﾋ': 'ヒ', 'ﾌ': 'フ', 'ﾍ': 'ヘ', 'ﾎ': 'ホ',
    'ﾏ': 'マ', 'ﾐ': 'ミ', 'ﾑ': 'ム', 'ﾒ': 'メ', 'ﾓ': 'モ',
    'ﾔ': 'ヤ', 'ﾕ': 'ユ', 'ﾖ': 'ヨ',
    'ﾗ': 'ラ', 'ﾘ': 'リ', 'ﾙ': 'ル', 'ﾚ': 'レ', 'ﾛ': 'ロ',
    'ﾜ': 'ワ', 'ｦ': 'ヲ', 'ﾝ': 'ン',
    'ｧ': 'ァ', 'ｨ': 'ィ', 'ｩ': 'ゥ', 'ｪ': 'ェ', 'ｫ': 'ォ',
    'ｬ': 'ャ', 'ｭ': 'ュ', 'ｮ': 'ョ', 'ｯ': 'ッ',
    'ｰ': 'ー',
  };

  // Combined dakuten mappings (2-character combinations)
  const combinedHalfWidthMap: Record<string, string> = {
    'ｶﾞ': 'ガ', 'ｷﾞ': 'ギ', 'ｸﾞ': 'グ', 'ｹﾞ': 'ゲ', 'ｺﾞ': 'ゴ',
    'ｻﾞ': 'ザ', 'ｼﾞ': 'ジ', 'ｽﾞ': 'ズ', 'ｾﾞ': 'ゼ', 'ｿﾞ': 'ゾ',
    'ﾀﾞ': 'ダ', 'ﾁﾞ': 'ヂ', 'ﾂﾞ': 'ヅ', 'ﾃﾞ': 'デ', 'ﾄﾞ': 'ド',
    'ﾊﾞ': 'バ', 'ﾋﾞ': 'ビ', 'ﾌﾞ': 'ブ', 'ﾍﾞ': 'ベ', 'ﾎﾞ': 'ボ',
    'ﾊﾟ': 'パ', 'ﾋﾟ': 'ピ', 'ﾌﾟ': 'プ', 'ﾍﾟ': 'ペ', 'ﾎﾟ': 'ポ',
  };

  const currentChar = text[currentIndex];

  // Handle 2-character combinations for dakuten in half-width
  if (currentIndex + 1 < text.length) {
    const twoChar = currentChar + text[currentIndex + 1];
    if (twoChar in combinedHalfWidthMap) {
      return {
        converted: true,
        char: combinedHalfWidthMap[twoChar],
        charsUsed: 2
      };
    }
  }

  // Single character mapping
  if (currentChar in halfWidthToFullWidthMap) {
    return {
      converted: true,
      char: halfWidthToFullWidthMap[currentChar],
      charsUsed: 1
    };
  }

  // No mapping found
  return {
    converted: false,
    char: currentChar,
    charsUsed: 1
  };
}
