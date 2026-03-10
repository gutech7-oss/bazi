# 八字计算插件 v1.0.0

## 功能特性

✅ 支持公历和农历生日计算八字
✅ 准确计算年柱、月柱、日柱、时柱
✅ 基于 solarlunar 算法库
✅ 提供生肖、农历等附加信息
✅ 结构化输出，便于程序调用

## 安装方式

### 方式 1: 通过 npm 安装
```bash
npm install openclaw-bazi
```

### 方式 2: 通过 GitHub 安装
```bash
git clone https://github.com/你的用户名/openclaw-bazi.git
```

### 方式 3: 手动安装
下载 `openclaw-bazi.tar.gz` 并解压到 CodeBuddy 插件目录。

## 使用方法

```javascript
const { calculateBazi } = require('openclaw-bazi');

// 公历生日
const result = calculateBazi(1979, 9, 12, 19.67, false);
console.log(result.pillars);

// 农历生日
const lunarResult = calculateBazi(1986, 6, 16, 9.5, true);
console.log(lunarResult.pillars);
```

## 更新日志

### v1.0.0 (2026-03-10)
- ✨ 初始版本发布
- ✅ 支持公历/农历八字计算
- ✅ 准确的时柱计算
- ✅ 完整的四柱八字输出

## 许可证

ISC
