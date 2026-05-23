import { validateDate } from './validateDate';
import { errors } from '../utils/dictionarty';

describe('Валидация даты (validateDate)', () => {
  test('пропускает корректную дату в формате ДД.ММ.ГГГГ', () => {
    const result = validateDate('23.05.2026');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.date.valid);
  });

  test('не пропускает спецсимволы', () => {
    const result = validateDate('23/05/2025');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.invalidCharacters);
  });

  test('не пропускает буквенные значения', () => {
    const result = validateDate('23.may.2025');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.invalidCharacters);
  });

  test('выдаёт предупреждение, если дата раньше текущей', () => {
    const result = validateDate('01.01.2020');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.past);
  });

  test('не пропускает неверный формат (например, ДД-ММ-ГГГГ)', () => {
    const result = validateDate('12-12-2025');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.date.pattern);
  });
});