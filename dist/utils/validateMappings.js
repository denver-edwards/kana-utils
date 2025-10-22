"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateMappings = validateMappings;
const basicKana_1 = require("../constants/basicKana");
const kanaMaps_1 = require("../constants/kanaMaps");
function validateMappings() {
    // Test that all basic Hiragana have Katakana equivalents
    for (const hira of basicKana_1.BASIC_HIRAGANA) {
        if (!kanaMaps_1.HIRAGANA_TO_KATAKANA_MAP[hira]) {
            console.warn(`Missing Katakana mapping for: ${hira}`);
        }
    }
    // Test that all basic Katakana have Hiragana equivalents
    for (const kata of basicKana_1.BASIC_KATAKANA) {
        if (!kanaMaps_1.KATAKANA_TO_HIRAGANA_MAP[kata]) {
            console.warn(`Missing Hiragana mapping for: ${kata}`);
        }
    }
    console.log('Mapping validation complete!');
}
//# sourceMappingURL=validateMappings.js.map