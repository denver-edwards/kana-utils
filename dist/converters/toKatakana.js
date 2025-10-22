"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toKatakana = toKatakana;
const kanaMaps_1 = require("../constants/kanaMaps");
const unicodeRanges_1 = require("../constants/unicodeRanges");
function toKatakana(text) {
    if (!text)
        return '';
    let result = '';
    let i = 0;
    while (i < text.length) {
        const currentChar = text[i];
        // Check if current character is Hiragana
        if ((0, unicodeRanges_1.isInUnicodeRange)(currentChar, unicodeRanges_1.UNICODE_RANGES.HIRAGANA)) {
            // Handle youon - look ahead 2 characters
            if (i + 1 < text.length) {
                const twoChar = currentChar + text[i + 1];
                // Check if is a youon combination that has a direct mapping
                if (twoChar in kanaMaps_1.HIRAGANA_TO_KATAKANA_MAP) {
                    result += kanaMaps_1.HIRAGANA_TO_KATAKANA_MAP[twoChar];
                    i += 2;
                    continue;
                }
            }
            // Single character conversion
            result += kanaMaps_1.HIRAGANA_TO_KATAKANA_MAP[currentChar] || currentChar;
            i++;
        }
        else if ((0, unicodeRanges_1.isInUnicodeRange)(currentChar, unicodeRanges_1.UNICODE_RANGES.KATAKANA)) {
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
//# sourceMappingURL=toKatakana.js.map