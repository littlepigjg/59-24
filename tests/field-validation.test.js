const ModelParser = require('../server/models/ModelParser');

describe('ModelParser - 字段验证 (parseField方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  describe('有效等价类 - 字段名格式', () => {
    test('纯字母开头的字段名应该验证通过', () => {
      const field = { name: 'username', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('username');
    });

    test('下划线开头的字段名应该验证通过', () => {
      const field = { name: '_privateField', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('_privateField');
    });

    test('字母数字组合的字段名应该验证通过', () => {
      const field = { name: 'user123', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('user123');
    });

    test('字母数字下划线组合的字段名应该验证通过', () => {
      const field = { name: 'user_name_01', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('user_name_01');
    });

    test('单个字母的字段名应该验证通过', () => {
      const field = { name: 'a', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('a');
    });

    test('单个下划线的字段名应该验证通过', () => {
      const field = { name: '_', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.name).toBe('_');
    });
  });

  describe('有效等价类 - 字段类型', () => {
    test('string 类型应该验证通过', () => {
      const field = { name: 'name', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('string');
    });

    test('number 类型应该验证通过', () => {
      const field = { name: 'age', type: 'number' };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('number');
    });

    test('boolean 类型应该验证通过', () => {
      const field = { name: 'active', type: 'boolean' };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('boolean');
    });

    test('date 类型应该验证通过', () => {
      const field = { name: 'createdAt', type: 'date' };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('date');
    });

    test('enum 类型应该验证通过', () => {
      const field = { name: 'status', type: 'enum', rule: { options: ['a', 'b'] } };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('enum');
    });

    test('reference 类型应该验证通过', () => {
      const field = { name: 'userId', type: 'reference', rule: { model: 'user', field: 'id' } };
      const result = parser.parseField(field, 0);
      expect(result.type).toBe('reference');
    });
  });

  describe('无效等价类 - 字段本身验证', () => {
    test('字段为 null 应该抛出错误', () => {
      expect(() => parser.parseField(null, 0)).toThrow('第 1 个字段必须是对象');
    });

    test('字段为 undefined 应该抛出错误', () => {
      expect(() => parser.parseField(undefined, 0)).toThrow('第 1 个字段必须是对象');
    });

    test('字段为字符串应该抛出错误', () => {
      expect(() => parser.parseField('不是对象', 0)).toThrow('第 1 个字段必须是对象');
    });

    test('字段为数字应该抛出错误', () => {
      expect(() => parser.parseField(123, 0)).toThrow('第 1 个字段必须是对象');
    });

    test('字段为数组应该抛出错误', () => {
      expect(() => parser.parseField([], 0)).toThrow('第 1 个字段必须包含 name 属性');
    });

    test('错误信息中应该包含正确的字段序号', () => {
      expect(() => parser.parseField(null, 2)).toThrow('第 3 个字段必须是对象');
    });
  });

  describe('无效等价类 - 字段名存在性验证', () => {
    test('缺少 name 属性应该抛出错误', () => {
      const field = { type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('第 1 个字段必须包含 name 属性');
    });

    test('name 为数字类型应该抛出错误', () => {
      const field = { name: 123, type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('第 1 个字段必须包含 name 属性');
    });

    test('name 为空字符串应该抛出错误', () => {
      const field = { name: '', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('第 1 个字段必须包含 name 属性');
    });
  });

  describe('无效等价类 - 字段名格式验证', () => {
    test('以数字开头的字段名应该抛出错误', () => {
      const field = { name: '123abc', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含特殊字符@的字段名应该抛出错误', () => {
      const field = { name: 'user@name', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含特殊字符#的字段名应该抛出错误', () => {
      const field = { name: 'user#name', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含空格的字段名应该抛出错误', () => {
      const field = { name: 'user name', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含中文的字段名应该抛出错误', () => {
      const field = { name: '用户名', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含横杠的字段名应该抛出错误', () => {
      const field = { name: 'user-name', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });

    test('包含点号的字段名应该抛出错误', () => {
      const field = { name: 'user.name', type: 'string' };
      expect(() => parser.parseField(field, 0)).toThrow('格式不正确');
    });
  });

  describe('无效等价类 - 字段类型验证', () => {
    test('缺少 type 属性应该抛出错误', () => {
      const field = { name: 'username' };
      expect(() => parser.parseField(field, 0)).toThrow('类型必须是');
    });

    test('type 为不存在的类型应该抛出错误', () => {
      const field = { name: 'username', type: 'invalidType' };
      expect(() => parser.parseField(field, 0)).toThrow('类型必须是');
    });

    test('type 为空字符串应该抛出错误', () => {
      const field = { name: 'username', type: '' };
      expect(() => parser.parseField(field, 0)).toThrow('类型必须是');
    });

    test('type 为数字类型应该抛出错误', () => {
      const field = { name: 'username', type: 123 };
      expect(() => parser.parseField(field, 0)).toThrow('类型必须是');
    });

    test('错误信息中应该包含所有允许的类型', () => {
      const field = { name: 'username', type: 'invalid' };
      try {
        parser.parseField(field, 0);
        fail('应该抛出错误');
      } catch (e) {
        expect(e.message).toContain('string');
        expect(e.message).toContain('number');
        expect(e.message).toContain('boolean');
        expect(e.message).toContain('date');
        expect(e.message).toContain('enum');
        expect(e.message).toContain('reference');
      }
    });
  });

  describe('有效等价类 - 可选属性', () => {
    test('未提供 label 时应该使用 name 作为默认值', () => {
      const field = { name: 'username', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.label).toBe('username');
    });

    test('提供 label 时应该使用指定的 label', () => {
      const field = { name: 'username', type: 'string', label: '用户名' };
      const result = parser.parseField(field, 0);
      expect(result.label).toBe('用户名');
    });

    test('未提供 nullable 时默认值为 false', () => {
      const field = { name: 'username', type: 'string' };
      const result = parser.parseField(field, 0);
      expect(result.nullable).toBe(false);
    });

    test('提供 nullable 时应该使用指定值', () => {
      const field = { name: 'username', type: 'string', nullable: true };
      const result = parser.parseField(field, 0);
      expect(result.nullable).toBe(true);
    });
  });
});
