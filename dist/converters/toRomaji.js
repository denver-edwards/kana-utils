"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toRomaji = toRomaji;
const romajiMaps_1 = require("../constants/romajiMaps");
const unicodeRanges_1 = require("../constants/unicodeRanges");
function toRomaji(text, options = {}) {
    const { system = 'hepburn', useMacrons = false } = options;
    if (!text)
        return '';
    let result = '';
    let i = 0;
    while (i < text.length) {
        const currentChar = text[i];
        if ((0, unicodeRanges_1.isInUnicodeRange)(currentChar, unicodeRanges_1.UNICODE_RANGES.HIRAGANA) ||
            (0, unicodeRanges_1.isInUnicodeRange)(currentChar, unicodeRanges_1.UNICODE_RANGES.KATAKANA)) {
            // Handle small tsu (っ/ッ) - next character will be doubled
            if (currentChar === 'っ' || currentChar === 'ッ') {
                if (i + 1 < text.length) {
                    const nextChar = text[i + 1];
                    const nextRomaji = romajiMaps_1.HEPBURN_COMBINED_MAP[nextChar];
                    if (nextRomaji && nextRomaji.length > 0) {
                        result += nextRomaji.charAt(0);
                        i++;
                        continue;
                    }
                }
                i++;
                continue;
            }
            // Handle long vowel sequences for macron conversion
            if (useMacrons) {
                // Check for おお, おう, うう patterns
                if ((currentChar === 'お' || currentChar === 'オ') && i + 1 < text.length) {
                    const nextChar = text[i + 1];
                    if (nextChar === 'お' || nextChar === 'オ' || nextChar === 'う' || nextChar === 'ウ') {
                        result += 'ō';
                        i += 2;
                        continue;
                    }
                }
                if ((currentChar === 'う' || currentChar === 'ウ') && i + 1 < text.length) {
                    const nextChar = text[i + 1];
                    if (nextChar === 'う' || nextChar === 'ウ') {
                        result += 'ū';
                        i += 2;
                        continue;
                    }
                }
            }
            // Handle youon
            if (i + 1 < text.length) {
                const twoChar = currentChar + text[i + 1];
                if (twoChar in romajiMaps_1.HEPBURN_COMBINED_MAP) {
                    result += applySystemRules(romajiMaps_1.HEPBURN_COMBINED_MAP[twoChar], system);
                    i += 2;
                    continue;
                }
            }
            // Handle long vowel mark in Katakana (ー)
            if (currentChar === 'ー') {
                if (result.length > 0) {
                    const lastChar = result.charAt(result.length - 1);
                    if ('aeiou'.includes(lastChar.toLowerCase())) {
                        result += lastChar;
                    }
                    else {
                        result += '-';
                    }
                }
                else {
                    result += '-';
                }
                i++;
                continue;
            }
            // Single character conversion
            const romaji = romajiMaps_1.HEPBURN_COMBINED_MAP[currentChar];
            if (romaji !== undefined) {
                result += applySystemRules(romaji, system);
            }
            else {
                result += currentChar; // include the character if no mapping
            }
            i++;
        }
        else {
            // Preserve non-kana characters (kanji, symbols, etc.)
            result += currentChar;
            i++;
        }
    }
    // Apply macron replacement for any remaining patterns
    if (useMacrons) {
        result = applyMacronReplacement(result);
    }
    return result;
}
function applySystemRules(romaji, system) {
    if (system === 'kunrei') {
        return romaji
            .replace(/shi/gi, 'si')
            .replace(/chi/gi, 'ti')
            .replace(/tsu/gi, 'tu')
            .replace(/fu/gi, 'hu')
            .replace(/ji/gi, 'zi')
            .replace(/dji/gi, 'di')
            .replace(/dzu/gi, 'du');
    }
    else if (system === 'nihon') {
        return romaji
            .replace(/shi/gi, 'si')
            .replace(/chi/gi, 'ti')
            .replace(/tsu/gi, 'tu')
            .replace(/fu/gi, 'hu')
            .replace(/ji/gi, 'zi')
            .replace(/dji/gi, 'di')
            .replace(/dzu/gi, 'du')
            .replace(/^o$/gi, 'wo');
    }
    return romaji;
}
function applyMacronReplacement(text) {
    return text
        .replace(/ou/gi, 'ō')
        .replace(/oo/gi, 'ō')
        .replace(/uu/gi, 'ū')
        .replace(/kō/gi, 'kō')
        .replace(/sō/gi, 'sō')
        .replace(/tō/gi, 'tō')
        .replace(/nō/gi, 'nō')
        .replace(/hō/gi, 'hō')
        .replace(/mō/gi, 'mō')
        .replace(/yō/gi, 'yō')
        .replace(/rō/gi, 'rō')
        .replace(/wō/gi, 'wō')
        .replace(/gō/gi, 'gō')
        .replace(/zō/gi, 'zō')
        .replace(/dō/gi, 'dō')
        .replace(/bō/gi, 'bō')
        .replace(/pō/gi, 'pō');
}
//# sourceMappingURL=toRomaji.js.map