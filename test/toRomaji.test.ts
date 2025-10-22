// test/toRomaji.test.ts

import { toRomaji } from '../src/converters/toRomaji';

describe('toRomaji', () => {
  test('converts basic Hiragana to Romaji', () => {
    expect(toRomaji('あいうえお')).toBe('aiueo');
    expect(toRomaji('かきくけこ')).toBe('kakikukeko');
  });

  test('converts basic Katakana to Romaji', () => {
    expect(toRomaji('アイウエオ')).toBe('aiueo');
    expect(toRomaji('カキクケコ')).toBe('kakikukeko');
  });

  test('handles dakuten and handakuten', () => {
    expect(toRomaji('がぎぐげご')).toBe('gagigugego');
    expect(toRomaji('ぱぴぷぺぽ')).toBe('papipupepo');
  });

  test('handles small tsu (double consonants)', () => {
    expect(toRomaji('かった')).toBe('katta');
    expect(toRomaji('きっぷ')).toBe('kippu');
    expect(toRomaji('ざっし')).toBe('zasshi');
  });

  test('handles youon (small kana combinations)', () => {
    expect(toRomaji('きゃきゅきょ')).toBe('kyakyukyo');
    expect(toRomaji('しゃしゅしょ')).toBe('shashusho');
    expect(toRomaji('ちゃちゅちょ')).toBe('chachucho');
  });

  test('handles long vowel mark in Katakana', () => {
    expect(toRomaji('メール')).toBe('meeru');
    expect(toRomaji('コーヒー')).toBe('koohii');
  });

  test('handles mixed text', () => {
    expect(toRomaji('こんにちは世界')).toBe('konnichiha世界');
    expect(toRomaji('東京と大阪')).toBe('東京to大阪');
  });

  test('supports different romanization systems', () => {
    expect(toRomaji('しちふじ', { system: 'hepburn' })).toBe('shichifuji');
    expect(toRomaji('しちふじ', { system: 'kunrei' })).toBe('sitihuzi');
    expect(toRomaji('しちふじ', { system: 'nihon' })).toBe('sitihuzi');
  });

  test('supports macrons for long vowels', () => {
    expect(toRomaji('おおきい', { useMacrons: true })).toBe('ōkii');
    expect(toRomaji('ゆうびん', { useMacrons: true })).toBe('yūbin');
  });

  test('handles empty string', () => {
    expect(toRomaji('')).toBe('');
  });

  test('handles edge cases', () => {
    expect(toRomaji('んんん')).toBe('nnn');
    expect(toRomaji('っ')).toBe(''); // Standalone small tsu
  });
});
