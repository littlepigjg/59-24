const ModelParser = require('../server/models/ModelParser');

describe('ModelParser - 模型整体验证 (parse方法)', () => {
  let parser;

  beforeEach(() => {
    parser = new ModelParser();
  });

  describe('有效等价类', () => {
    test('正常的模型对象应该解析成功', () => {
      const model = {
        name: '用户模型',
        fields: [
          { name: 'id', type: 'number' },
          { name: 'name', type: 'string' }
        ]
      };
      const result = parser.parse(model);
      expect(result.name).toBe('用户模型');
      expect(result.fields.length).toBe(2);
    });

    test('只有一个字段的模型应该解析成功', () => {
      const model = {
        name: '单字段模型',
        fields: [
          { name: 'singleField', type: 'string' }
        ]
      };
      const result = parser.parse(model);
      expect(result.fields.length).toBe(1);
    });
  });

  describe('无效等价类 - 模型本身验证', () => {
    test('model 为 null 应该抛出错误', () => {
      expect(() => parser.parse(null)).toThrow('模型必须是一个对象');
    });

    test('model 为 undefined 应该抛出错误', () => {
      expect(() => parser.parse(undefined)).toThrow('模型必须是一个对象');
    });

    test('model 为字符串类型应该抛出错误', () => {
      expect(() => parser.parse('不是对象')).toThrow('模型必须是一个对象');
    });

    test('model 为数字类型应该抛出错误', () => {
      expect(() => parser.parse(123)).toThrow('模型必须是一个对象');
    });

    test('model 为数组类型应该抛出错误', () => {
      expect(() => parser.parse([])).toThrow('模型必须包含 name 字段');
    });
  });

  describe('无效等价类 - name字段验证', () => {
    test('缺少 name 字段应该抛出错误', () => {
      const model = {
        fields: [{ name: 'id', type: 'string' }]
      };
      expect(() => parser.parse(model)).toThrow('模型必须包含 name 字段');
    });

    test('name 为数字类型应该抛出错误', () => {
      const model = {
        name: 123,
        fields: [{ name: 'id', type: 'string' }]
      };
      expect(() => parser.parse(model)).toThrow('模型必须包含 name 字段');
    });

    test('name 为空字符串应该抛出错误', () => {
      const model = {
        name: '',
        fields: [{ name: 'id', type: 'string' }]
      };
      expect(() => parser.parse(model)).toThrow('模型必须包含 name 字段');
    });
  });

  describe('无效等价类 - fields字段验证', () => {
    test('缺少 fields 字段应该抛出错误', () => {
      const model = { name: '测试模型' };
      expect(() => parser.parse(model)).toThrow('模型必须包含 fields 数组');
    });

    test('fields 为对象类型应该抛出错误', () => {
      const model = {
        name: '测试模型',
        fields: { field1: 'value1' }
      };
      expect(() => parser.parse(model)).toThrow('模型必须包含 fields 数组');
    });

    test('fields 为字符串应该抛出错误', () => {
      const model = {
        name: '测试模型',
        fields: '不是数组'
      };
      expect(() => parser.parse(model)).toThrow('模型必须包含 fields 数组');
    });

    test('fields 为空数组应该抛出错误', () => {
      const model = {
        name: '测试模型',
        fields: []
      };
      expect(() => parser.parse(model)).toThrow('模型至少需要一个字段');
    });
  });

  describe('无效等价类 - 字段名重复验证', () => {
    test('存在重复字段名应该抛出错误', () => {
      const model = {
        name: '测试模型',
        fields: [
          { name: 'username', type: 'string' },
          { name: 'username', type: 'number' }
        ]
      };
      expect(() => parser.parse(model)).toThrow('存在重复的字段名');
    });

    test('多个重复字段名应该抛出错误并列出所有重复项', () => {
      const model = {
        name: '测试模型',
        fields: [
          { name: 'id', type: 'number' },
          { name: 'name', type: 'string' },
          { name: 'id', type: 'string' },
          { name: 'name', type: 'number' }
        ]
      };
      expect(() => parser.parse(model)).toThrow('存在重复的字段名: id, name');
    });
  });
});
