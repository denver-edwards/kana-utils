// test/toKatakana.test.ts

import { toKatakana } from '../src/converters/toKatakana';

describe('toKatakana', () => {
  test('converts basic Hiragana to Katakana', () => {
    expect(toKatakana('あいうえお')).toBe('アイウエオ');
    expect(toKatakana('かきくけこ')).toBe('カキクケコ');
  });

  test('converts dakuten Hiragana to Katakana', () => {
    expect(toKatakana('がぎぐげご')).toBe('ガギグゲゴ');
    expect(toKatakana('ざじずぜぞ')).toBe('ザジズゼゾ');
  });

  test('converts handakuten Hiragana to Katakana', () => {
    expect(toKatakana('ぱぴぷぺぽ')).toBe('パピプペポ');
  });

  test('leaves Katakana unchanged', () => {
    expect(toKatakana('アイウエオ')).toBe('アイウエオ');
    expect(toKatakana('カキクケコ')).toBe('カキクケコ');
  });

  test('handles mixed text', () => {
    expect(toKatakana('こんにちは世界')).toBe('コンニチハ世界');
    expect(toKatakana('今日はいい天気')).toBe('今日ハイイ天気');
  });

  test('handles youon (small kana combinations)', () => {
    expect(toKatakana('きゃきゅきょ')).toBe('キャキュキョ');
    expect(toKatakana('しゃしゅしょ')).toBe('シャシュショ');
  });

  test('handles empty string', () => {
    expect(toKatakana('')).toBe('');
  });
});
