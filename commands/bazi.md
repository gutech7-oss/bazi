---
name: bazi
description: 计算八字命盘
---

# 八字计算

根据提供的生日信息计算八字命盘。

## 参数

- `--year, -y`: 出生年份（必填）
- `--month, -m`: 出生月份（必填）
- `--day, -d`: 出生日份（必填）
- `--hour, -h`: 出生小时（可选，默认12）
- `--lunar, -l`: 是否为农历（可选，默认false为公历）

## 示例

```bash
# 公历生日
/bazi --year 1990 --month 5 --day 15 --hour 8

# 农历生日
/bazi --year 1990 --month 5 --day 15 --hour 8 --lunar

# 不指定时辰
/bazi --year 1990 --month 5 --day 15
```
