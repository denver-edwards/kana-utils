import { BASIC_HIRAGANA, BASIC_KATAKANA } from '../constants/basicKana';
import { HIRAGANA_TO_KATAKANA_MAP, KATAKANA_TO_HIRAGANA_MAP } from '../constants/kanaMaps';

export function validateMappings(): void {
  // Test that all basic Hiragana have Katakana equivalents
  for (const hira of BASIC_HIRAGANA) {
    if (!HIRAGANA_TO_KATAKANA_MAP[hira]) {
      console.warn(`Missing Katakana mapping for: ${hira}`);
    }
  }

  // Test that all basic Katakana have Hiragana equivalents
  for (const kata of BASIC_KATAKANA) {
    if (!KATAKANA_TO_HIRAGANA_MAP[kata]) {
      console.warn(`Missing Hiragana mapping for: ${kata}`);
    }
  }

  console.log('Mapping validation complete!');
}
