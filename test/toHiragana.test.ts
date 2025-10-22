// test/toHiragana.test.ts

import { toHiragana } from '../src/converters/toHiragana';

describe('toHiragana', () => {
  test('converts basic Katakana to Hiragana', () => {
    expect(toHiragana('アイウエオ')).toBe('あいうえお');
    expect(toHiragana('カキクケコ')).toBe('かきくけこ');
  });

  test('converts dakuten Katakana to Hiragana', () => {
    expect(toHiragana('ガギグゲゴ')).toBe('がぎぐげご');
    expect(toHiragana('ザジズゼゾ')).toBe('ざじずぜぞ');
  });

  test('converts handakuten Katakana to Hiragana', () => {
    expect(toHiragana('パピプペポ')).toBe('ぱぴぷぺぽ');
  });

  test('leaves Hiragana unchanged', () => {
    expect(toHiragana('あいうえお')).toBe('あいうえお');
    expect(toHiragana('かきくけこ')).toBe('かきくけこ');
  });

  test('handles mixed text', () => {
    expect(toHiragana('コンニチハ世界')).toBe('こんにちは世界');
    expect(toHiragana('今日ハイイ天気')).toBe('今日はいい天気');
  });

  test('handles youon (small kana combinations)', () => {
    expect(toHiragana('キャキュキョ')).toBe('きゃきゅきょ');
    expect(toHiragana('シャシュショ')).toBe('しゃしゅしょ');
  });

  test('converts half-width Katakana to Hiragana', () => {
    expect(toHiragana('ｺﾝﾆﾁﾊ')).toBe('こんにちは');
    expect(toHiragana('ｷｬｷｭｷｮ')).toBe('きゃきゅきょ');
  });

  test('handles empty string', () => {
    expect(toHiragana('')).toBe('');
  });
});
