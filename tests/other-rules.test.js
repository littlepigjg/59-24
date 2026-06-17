const ModelParser = require('../server/models/ModelParser');

describe('ModelParser - 布尔规则验证 (parseBooleanRule方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  const parseBoolean = (rule, fieldName = 'testField') => {
    return parser.parseRule(rule, 'boolean', fieldName);
  };

  describe('有效等价类 - probability验证', () => {
    test('probability 为 0 应该验证通过', () => {
      const result = parseBoolean({ probability: 0 });
      expect(result.probability).toBe(0);
    });

    test('probability 为 1 应该验证通过', () => {
      const result = parseBoolean({ probability: 1 });
      expect(result.probability).toBe(1);
    });

    test('probability 为 0.5 应该验证通过', () => {
      const result = parseBoolean({ probability: 0.5 });
      expect(result.probability).toBe(0.5);
    });

    test('probability 为 0.001 应该验证通过', () => {
      const result = parseBoolean({ probability: 0.001 });
      expect(result.probability).toBe(0.001);
    });

    test('probability 为 0.999 应该验证通过', () => {
      const result = parseBoolean({ probability: 0.999 });
      expect(result.probability).toBe(0.999);
    });

    test('probability 为字符串数字应该被转换', () => {
      const result = parseBoolean({ probability: '0.3' });
      expect(result.probability).toBe(0.3);
      expect(typeof result.probability).toBe('number');
    });
  });

  describe('有效等价类 - 默认值验证', () => {
    test('不提供 probability 时默认值为 0.5', () => {
      const result = parseBoolean({});
      expect(result.probability).toBe(0.5);
    });
  });

  describe('无效等价类 - probability验证', () => {
    test('probability 小于 0 应该抛出错误', () => {
      expect(() => parseBoolean({ probability: -0.1 })).toThrow('probability 必须在 0 到 1 之间');
    });

    test('probability 远小于 0 应该抛出错误', () => {
      expect(() => parseBoolean({ probability: -100 })).toThrow('probability 必须在 0 到 1 之间');
    });

    test('probability 大于 1 应该抛出错误', () => {
      expect(() => parseBoolean({ probability: 1.1 })).toThrow('probability 必须在 0 到 1 之间');
    });

    test('probability 远大于 1 应该抛出错误', () => {
      expect(() => parseBoolean({ probability: 100 })).toThrow('probability 必须在 0 到 1 之间');
    });

    test('probability 为字符串且小于0应该抛出错误', () => {
      expect(() => parseBoolean({ probability: '-0.5' })).toThrow('probability 必须在 0 到 1 之间');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseBoolean({ probability: 2 }, 'isActive');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('isActive');
      }
    });
  });

  describe('边界值等价类', () => {
    test('probability 刚好为 0 应该验证通过', () => {
      const result = parseBoolean({ probability: 0 });
      expect(result.probability).toBe(0);
    });

    test('probability 刚好为 1 应该验证通过', () => {
      const result = parseBoolean({ probability: 1 });
      expect(result.probability).toBe(1);
    });
  });
});

describe('ModelParser - 枚举规则验证 (parseEnumRule方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  const parseEnum = (rule, fieldName = 'testField') => {
    return parser.parseRule(rule, 'enum', fieldName);
  };

  describe('有效等价类 - options验证', () => {
    test('有一个选项的 options 应该验证通过', () => {
      const result = parseEnum({ options: ['A'] });
      expect(result.options).toEqual(['A']);
    });

    test('有多个选项的 options 应该验证通过', () => {
      const result = parseEnum({ options: ['A', 'B', 'C'] });
      expect(result.options).toEqual(['A', 'B', 'C']);
    });

    test('数字类型的 options 应该验证通过', () => {
      const result = parseEnum({ options: [1, 2, 3] });
      expect(result.options).toEqual([1, 2, 3]);
    });

    test('混合类型的 options 应该验证通过', () => {
      const result = parseEnum({ options: ['A', 1, true] });
      expect(result.options).toEqual(['A', 1, true]);
    });

    test('提供 weights 应该验证通过', () => {
      const result = parseEnum({ options: ['A', 'B'], weights: [0.3, 0.7] });
      expect(result.options).toEqual(['A', 'B']);
      expect(result.weights).toEqual([0.3, 0.7]);
    });
  });

  describe('有效等价类 - 默认值验证', () => {
    test('不提供 weights 时默认值为空数组', () => {
      const result = parseEnum({ options: ['A'] });
      expect(result.weights).toEqual([]);
    });
  });

  describe('无效等价类 - options验证', () => {
    test('缺少 options 应该抛出错误', () => {
      expect(() => parseEnum({})).toThrow('必须提供 options 数组');
    });

    test('options 为空数组应该抛出错误', () => {
      expect(() => parseEnum({ options: [] })).toThrow('必须提供 options 数组');
    });

    test('options 为字符串应该抛出错误', () => {
      expect(() => parseEnum({ options: 'notArray' })).toThrow('必须提供 options 数组');
    });

    test('options 为数字应该抛出错误', () => {
      expect(() => parseEnum({ options: 123 })).toThrow('必须提供 options 数组');
    });

    test('options 为对象应该抛出错误', () => {
      expect(() => parseEnum({ options: { a: 1 } })).toThrow('必须提供 options 数组');
    });

    test('options 为 null 应该抛出错误', () => {
      expect(() => parseEnum({ options: null })).toThrow('必须提供 options 数组');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseEnum({}, 'status');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('status');
      }
    });
  });
});

describe('ModelParser - 引用规则验证 (parseReferenceRule方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  const parseReference = (rule, fieldName = 'testField') => {
    return parser.parseRule(rule, 'reference', fieldName);
  };

  describe('有效等价类 - model和field验证', () => {
    test('提供 model 和 field 应该验证通过', () => {
      const result = parseReference({ model: 'user', field: 'id' });
      expect(result.model).toBe('user');
      expect(result.field).toBe('id');
    });

    test('提供 unique 属性应该验证通过', () => {
      const result = parseReference({ model: 'user', field: 'id', unique: true });
      expect(result.unique).toBe(true);
    });
  });

  describe('有效等价类 - 默认值验证', () => {
    test('不提供 unique 时默认值为 false', () => {
      const result = parseReference({ model: 'user', field: 'id' });
      expect(result.unique).toBe(false);
    });
  });

  describe('无效等价类 - model验证', () => {
    test('缺少 model 应该抛出错误', () => {
      expect(() => parseReference({ field: 'id' })).toThrow('必须指定引用的 model');
    });

    test('model 为空字符串应该抛出错误', () => {
      expect(() => parseReference({ model: '', field: 'id' })).toThrow('必须指定引用的 model');
    });

    test('model 为数字应该抛出错误', () => {
      expect(() => parseReference({ model: 123, field: 'id' })).toThrow('必须指定引用的 model');
    });

    test('model 为对象应该抛出错误', () => {
      expect(() => parseReference({ model: {}, field: 'id' })).toThrow('必须指定引用的 model');
    });

    test('model 为 null 应该抛出错误', () => {
      expect(() => parseReference({ model: null, field: 'id' })).toThrow('必须指定引用的 model');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseReference({ field: 'id' }, 'userId');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('userId');
      }
    });
  });

  describe('无效等价类 - field验证', () => {
    test('缺少 field 应该抛出错误', () => {
      expect(() => parseReference({ model: 'user' })).toThrow('必须指定引用的 field');
    });

    test('field 为空字符串应该抛出错误', () => {
      expect(() => parseReference({ model: 'user', field: '' })).toThrow('必须指定引用的 field');
    });

    test('field 为数字应该抛出错误', () => {
      expect(() => parseReference({ model: 'user', field: 123 })).toThrow('必须指定引用的 field');
    });

    test('field 为对象应该抛出错误', () => {
      expect(() => parseReference({ model: 'user', field: {} })).toThrow('必须指定引用的 field');
    });

    test('field 为 null 应该抛出错误', () => {
      expect(() => parseReference({ model: 'user', field: null })).toThrow('必须指定引用的 field');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseReference({ model: 'user' }, 'userId');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('userId');
      }
    });
  });
});
