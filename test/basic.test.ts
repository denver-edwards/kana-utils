import { toKatakana } from '../src/converters/toKatakana';
import { toHiragana } from '../src/converters/toHiragana';

describe('kana-utils', () => {
  test('converts katakana to hiragana', () => {
    expect(toHiragana('コンニチハ')).toBe('こんにちは');
  });

  test('converts hiragana to katakana', () => {
    expect(toKatakana('こんにちは')).toBe('コンニチハ');
  });
});
