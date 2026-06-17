const ModelParser = require('../server/models/ModelParser');

describe('ModelParser - 字符串规则验证 (parseStringRule方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  const parseString = (rule, fieldName = 'testField') => {
    return parser.parseRule(rule, 'string', fieldName);
  };

  describe('有效等价类 - format验证', () => {
    test('chineseName 格式应该验证通过', () => {
      const result = parseString({ format: 'chineseName' });
      expect(result.format).toBe('chineseName');
    });

    test('englishName 格式应该验证通过', () => {
      const result = parseString({ format: 'englishName' });
      expect(result.format).toBe('englishName');
    });

    test('email 格式应该验证通过', () => {
      const result = parseString({ format: 'email' });
      expect(result.format).toBe('email');
    });

    test('phone 格式应该验证通过', () => {
      const result = parseString({ format: 'phone' });
      expect(result.format).toBe('phone');
    });

    test('idCard 格式应该验证通过', () => {
      const result = parseString({ format: 'idCard' });
      expect(result.format).toBe('idCard');
    });

    test('address 格式应该验证通过', () => {
      const result = parseString({ format: 'address' });
      expect(result.format).toBe('address');
    });

    test('company 格式应该验证通过', () => {
      const result = parseString({ format: 'company' });
      expect(result.format).toBe('company');
    });

    test('title 格式应该验证通过', () => {
      const result = parseString({ format: 'title' });
      expect(result.format).toBe('title');
    });

    test('sentence 格式应该验证通过', () => {
      const result = parseString({ format: 'sentence' });
      expect(result.format).toBe('sentence');
    });

    test('paragraph 格式应该验证通过', () => {
      const result = parseString({ format: 'paragraph' });
      expect(result.format).toBe('paragraph');
    });

    test('url 格式应该验证通过', () => {
      const result = parseString({ format: 'url' });
      expect(result.format).toBe('url');
    });

    test('ip 格式应该验证通过', () => {
      const result = parseString({ format: 'ip' });
      expect(result.format).toBe('ip');
    });

    test('uuid 格式应该验证通过', () => {
      const result = parseString({ format: 'uuid' });
      expect(result.format).toBe('uuid');
    });

    test('custom 格式且提供 pattern 应该验证通过', () => {
      const result = parseString({ format: 'custom', pattern: '^[a-z]+$' });
      expect(result.format).toBe('custom');
      expect(result.pattern).toBe('^[a-z]+$');
    });

    test('不提供 format 时默认值为 null', () => {
      const result = parseString({});
      expect(result.format).toBeNull();
    });
  });

  describe('有效等价类 - pattern验证', () => {
    test('简单的正则表达式应该验证通过', () => {
      const result = parseString({ pattern: '\\d+' });
      expect(result.pattern).toBe('\\d+');
    });

    test('包含特殊字符的正则表达式应该验证通过', () => {
      const result = parseString({ pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' });
      expect(result.pattern).toBeDefined();
    });
  });

  describe('有效等价类 - 默认值验证', () => {
    test('不提供任何规则时应该有默认值', () => {
      const result = parseString({});
      expect(result.minLength).toBe(1);
      expect(result.maxLength).toBe(20);
      expect(result.pattern).toBeNull();
      expect(result.options).toEqual([]);
      expect(result.prefix).toBe('');
      expect(result.suffix).toBe('');
    });

    test('提供部分规则时未提供的使用默认值', () => {
      const result = parseString({ minLength: 5 });
      expect(result.minLength).toBe(5);
      expect(result.maxLength).toBe(20);
    });
  });

  describe('无效等价类 - format验证', () => {
    test('不存在的 format 应该抛出错误', () => {
      expect(() => parseString({ format: 'invalidFormat' })).toThrow('format 必须是');
    });

    test('空字符串的 format 应该被视为未提供（使用默认值）', () => {
      const result = parseString({ format: '' });
      expect(result.format).toBeNull();
    });

    test('数字类型的 format 应该抛出错误', () => {
      expect(() => parseString({ format: 123 })).toThrow('format 必须是');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseString({ format: 'invalid' }, 'myField');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('myField');
      }
    });
  });

  describe('无效等价类 - custom格式验证', () => {
    test('custom 格式没有提供 pattern 应该抛出错误', () => {
      expect(() => parseString({ format: 'custom' })).toThrow('custom 格式时必须提供 pattern');
    });

    test('custom 格式 pattern 为空字符串应该抛出错误', () => {
      expect(() => parseString({ format: 'custom', pattern: '' })).toThrow('custom 格式时必须提供 pattern');
    });

    test('custom 格式 pattern 为 null 应该抛出错误', () => {
      expect(() => parseString({ format: 'custom', pattern: null })).toThrow('custom 格式时必须提供 pattern');
    });
  });

  describe('无效等价类 - pattern正则表达式验证', () => {
    test('无效的正则表达式应该抛出错误', () => {
      expect(() => parseString({ pattern: '[invalid' })).toThrow('pattern 不是有效的正则表达式');
    });

    test('未闭合的括号应该抛出错误', () => {
      expect(() => parseString({ pattern: '(unclosed' })).toThrow('pattern 不是有效的正则表达式');
    });

    test('错误信息中应该包含字段名', () => {
      try {
        parseString({ pattern: '[invalid' }, 'myRegexField');
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('myRegexField');
      }
    });
  });
});
