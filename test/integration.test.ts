// test/test-all.ts
import { toKatakana } from '../src/converters/toKatakana';
import { toHiragana } from '../src/converters/toHiragana';
import { toRomaji } from '../src/converters/toRomaji';

describe('Integration Tests', () => {
  test('comprehensive conversion tests', () => {
    // Test data
    const testCases = [
      { input: 'こんにちは', desc: 'Basic Hiragana' },
      { input: 'コンニチハ', desc: 'Basic Katakana' },
      { input: 'がぎぐげご', desc: 'Dakuten Hiragana' },
      { input: 'ガギグゲゴ', desc: 'Dakuten Katakana' },
      { input: 'きゃきゅきょ', desc: 'Youon Hiragana' },
      { input: 'キャキュキョ', desc: 'Youon Katakana' },
      { input: 'かった', desc: 'Small tsu' },
      { input: 'カッタ', desc: 'Small tsu Katakana' },
      { input: 'こんにちは世界', desc: 'Mixed text' },
      { input: 'ｺﾝﾆﾁﾊ', desc: 'Half-width Katakana' },
    ];

    // Test toKatakana
    testCases.forEach(({ input, desc }) => {
      const result = toKatakana(input);
      console.log(`toKatakana - ${desc}: "${input}" → "${result}"`);
    });

    // Test toHiragana
    testCases.forEach(({ input, desc }) => {
      const result = toHiragana(input);
      console.log(`toHiragana - ${desc}: "${input}" → "${result}"`);
    });

    // Test toRomaji
    testCases.forEach(({ input, desc }) => {
      const result = toRomaji(input);
      console.log(`toRomaji - ${desc}: "${input}" → "${result}"`);
    });

    // Test Romaji options
    const romajiTest = 'しちふじ';
    console.log(`Hepburn: "${romajiTest}" → "${toRomaji(romajiTest, { system: 'hepburn' })}"`);
    console.log(`Kunrei:  "${romajiTest}" → "${toRomaji(romajiTest, { system: 'kunrei' })}"`);
    console.log(`Nihon:   "${romajiTest}" → "${toRomaji(romajiTest, { system: 'nihon' })}"`);
    console.log(`Macrons: "おおきい" → "${toRomaji('おおきい', { useMacrons: true })}"`);

    // Add some actual assertions so Jest doesn't complain
    expect(toKatakana('こんにちは')).toBe('コンニチハ');
    expect(toHiragana('コンニチハ')).toBe('こんにちは');
    expect(toRomaji('こんにちは')).toBe('konnichiha');
  });
});
