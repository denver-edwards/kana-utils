"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UNICODE_RANGES = void 0;
exports.isInUnicodeRange = isInUnicodeRange;
exports.UNICODE_RANGES = {
    HIRAGANA: [0x3040, 0x309F], // ぁ-ん
    KATAKANA: [0x30A0, 0x30FF], // ァ-ンミ
    KATAKANA_HALF: [0xFF65, 0xFF9F], // ｡-ﾟ
    KANJI: [0x4E00, 0x9FAF], // 一-龯
};
function isInUnicodeRange(char, [start, end]) {
    const code = char.charCodeAt(0);
    return code >= start && code <= end;
}
//# sourceMappingURL=unicodeRanges.js.map