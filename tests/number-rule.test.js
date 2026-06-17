const ModelParser = require('../server/models/ModelParser');

describe('ModelParser - 数字规则验证 (parseNumberRule方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  const parseNumber = (rule, fieldName = 'testField') => {
    return parser.parseRule(rule, 'number', fieldName);
  };

  describe('有效等价类 - min和max验证', () => {
    test('min 小于 max 应该验证通过', () => {
      const result = parseNumber({ min: 1, max: 100 });
      expect(result.min).toBe(1);
      expect(result.max).toBe(100);
    });

    test('min 等于 max 应该验证通过', () => {
      const result = parseNumber({ min: 50, max: 50 });
      expect(result.min).toBe(50);
      expect(result.max).toBe(50);
    });

    test('min 和 max 都为负数应该验证通过', () => {
      const result = parseNumber({ min: -100, max: -10 });
      expect(result.min).toBe(-100);
      expect(result.max).toBe(-10);
    });

    test('min 为负数，max 为正数应该验证通过', () => {
      const result = parseNumber({ min: -50, max: 50 });
      expect(result.min).toBe(-50);
      expect(result.max).toBe(50);
    });

    test('min 和 max 为小数应该验证通过', () => {
      const result = parseNumber({ min: 0.5, max: 99.9 });
      expect(result.min).toBe(0.5);
      expect(result.max).toBe(99.9);
    });

    test('min 和 max 为字符串数字应该被转换为数字', () => {
      const result = parseNumber({ min: '10', max: '20' });
      expect(result.min).toBe(10);
      expect(result.max).toBe(20);
      expect(typeof result.min).toBe('number');
      expect(typeof result.max).toBe('number');
    });

    test('只提供 min 应该使用默认 max', () => {
      const result = parseNumber({ min: 10 });
      expect(result.min).toBe(10);
      expect(result.max).toBe(100);
    });

    test('只提供 max 应该使用默认 min', () => {
      const result = parseNumber({ max: 50 });
      expect(result.min).toBe(0);
      expect(result.max).toBe(50);
    });
  });

  describe('有效等价类 - 默认值验证', () => {
    test('不提供任何规则时应该有默认值', () => {
      const result = parseNumber({});
      expect(result.min).toBe(0);
      expect(result.max).toBe(100);
      expect(result.decimal).toBe(0);
      expect(result.step).toBe(1);
    });

    test('提供部分规则时未提供的使用默认值', () => {
      const result = parseNumber({ decimal: 2 });
      expect(result.min).toBe(0);
      expect(result.max).toBe(100);
      expect(result.decimal).toBe(2);
      expect(result.step).toBe(1);
    });
  });

  describe('无效等价类 - min大于max验证', () => {
    test('min 大于 max 应该抛出错误', () => {
      expect(() => parseNumber({ min: 100, max: 10 })).toThrow('min 不能大于 max');
    });

    test('min 略大于 max 应该抛出错误', () => {
      expect(() => parseNumber({ min: 50.1, max: 50 })).toThrow('min 不能大于 max');
    });

    test('min 为正数，max 为负数应该抛出错误', () => {
      expect(() => parseNumber({ min: 10, max: -10 })).toThrow('min 不能大于 max');
    });

    test('min 为字符串数字且大于 max 应该抛出错误', () => {
      expect(() => parseNumber({ min: '100', max: '50' })).toThrow('min 不能大于 max');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseNumber({ min: 100, max: 10 }, 'age');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('age');
      }
    });
  });

  describe('边界值等价类', () => {
    test('min 为 0，max 为 0 应该验证通过', () => {
      const result = parseNumber({ min: 0, max: 0 });
      expect(result.min).toBe(0);
      expect(result.max).toBe(0);
    });

    test('min 和 max 为极大值应该验证通过', () => {
      const result = parseNumber({ min: -999999999, max: 999999999 });
      expect(result.min).toBe(-999999999);
      expect(result.max).toBe(999999999);
    });
  });
});
