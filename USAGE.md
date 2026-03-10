# OpenClaw 八字计算插件 - 使用指南

## 🎉 插件已创建完成

恭喜！你的 OpenClaw 八字计算插件已成功创建。

## 📋 插件位置

```
e:/workbuddy/.codebuddy/plugins/openclaw-bazi/
```

## 🔍 已创建的文件

| 文件 | 说明 |
|------|------|
| `package.json` | npm 配置文件，包含插件元信息 |
| `index.js` | 八字计算核心逻辑（Node.js） |
| `index.html` | 演示网页界面 |
| `README.md` | 插件说明文档 |
| `SKILL.md` | 技能详细说明（AI 使用） |
| `.codebuddy.local.md` | CodeBuddy 插件配置 |
| `agents/openai.yaml` | Agent 对话配置 |
| `commands/bazi.md` | 命令使用文档 |
| `.gitignore` | Git 忽略配置 |
| `node_modules/` | 依赖包（solarlunar v3.1.0） |

## 🚀 如何使用

### 方式一：在 CodeBuddy 对话中使用

直接询问八字问题，AI 会自动调用插件计算：

```
用户: 帮我算一下 1990 年 5 月 15 日早上 8 点的八字

AI: 八字计算结果
- 历法: 公历
- 出生: 1990-05-15 08:00
- 年柱: 庚午
- 月柱: 辛巳
- 日柱: 庚辰
- 时柱: 庚辰

附加信息
- 生肖: 马
- 农历: 四月二十
- 计算来源: solarlunar算法库
```

### 方式二：在代码中调用

```javascript
const { calculateBazi } = require('./index.js');

// 公历生日
const solarBazi = calculateBazi(1990, 5, 15, 8, false);
console.log(solarBazi);

// 农历生日
const lunarBazi = calculateBazi(1990, 4, 20, 8, true);
console.log(lunarBazi);
```

### 方式三：使用演示界面

在浏览器中打开 `index.html` 查看演示界面。

## 🧪 测试插件

运行以下命令测试八字计算功能：

```bash
cd e:/workbuddy/.codebuddy/plugins/openclaw-bazi
node -e "const { calculateBazi } = require('./index.js'); console.log(JSON.stringify(calculateBazi(1990, 5, 15, 8, false), null, 2));"
```

## 📊 功能特性

### ✅ 已实现

1. **公历八字计算** - 输入公历生日，直接计算八字
2. **农历八字计算** - 输入农历生日，自动转换为公历后计算
3. **四柱八字** - 年柱、月柱、日柱、时柱完整计算
4. **时柱推导** - 基于"日干起时"传统规则
5. **生肖信息** - 自动识别生肖
6. **农历信息** - 提供农历月日信息
7. **结构化输出** - JSON 格式返回，便于程序处理

### 🎯 计算精度

- 使用 `solarlunar` v3.1.0 算法库
- 与 https://t.bugutell.com/ 同款算法
- 支持公历 1900-2100 年的计算
- 准确处理闰月

## 🔧 自定义配置

### 修改 Agent 提示

编辑 `agents/openai.yaml` 文件修改 AI 的对话风格和提示词。

### 修改命令参数

编辑 `commands/bazi.md` 文件修改命令的参数和说明。

## 📝 下一步

1. **在 CodeBuddy 中启用插件** - 确保插件已在 CodeBuddy 中加载
2. **测试对话功能** - 尝试与 AI 对话询问八字问题
3. **查看演示界面** - 打开 `index.html` 体验界面
4. **集成到你的项目** - 使用 `index.js` 中的计算函数

## 💡 使用示例

### 示例 1：公历八字

输入：
> "帮我算一下 1990 年 5 月 15 日早上 8 点的八字"

输出：
```
八字计算结果
- 历法: 公历
- 出生: 1990-05-15 08:00
- 年柱: 庚午
- 月柱: 辛巳
- 日柱: 庚辰
- 时柱: 庚辰

附加信息
- 生肖: 马
- 农历: 四月二十
- 计算来源: solarlunar算法库
```

### 示例 2：农历八字

输入：
> "1985年农历三月二十出生，求八字"

输出：
```
八字计算结果
- 历法: 农历
- 出生: 1985-03-20
- 年柱: 乙丑
- 月柱: 己卯
- 日柱: 丁亥
- 时柱: 庚子

附加信息
- 生肖: 牛
- 农历: 三月二十
- 计算来源: solarlunar算法库
```

## 🤝 技术支持

如有问题，请检查：
1. Node.js 版本是否 >= 12
2. `solarlunar` 依赖是否正确安装
3. 输入的日期格式是否正确

## 📄 许可证

ISC
