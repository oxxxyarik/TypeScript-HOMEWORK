import { validateCityName } from './validateCity';
import { errors } from '../utils/dictionarty';

describe('Валидация города (validateCityName)', () => {
  test('выдаёт предупреждение, если есть экранирование', () => {
    const result = validateCityName('<script>');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.city.escape);
  });

  test('пропускает название с восклицательным знаком или дефисами', () => {
    const result = validateCityName('Mos-cow!');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.city.valid);
  });

  test('пропускает название со спецсимволами (Ağrı)', () => {
    const result = validateCityName('Ağrı');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.city.valid);
  });

  test('пропускает название из одной буквы', () => {
    const result = validateCityName('A');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe(errors.city.valid);
  });

  test('не пропускает недопустимые символы (например, цифры или @)', () => {
    const result = validateCityName('Moscow123');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe(errors.city.invalid);
  });
});