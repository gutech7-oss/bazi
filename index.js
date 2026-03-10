const solarlunar = require('solarlunar').default;

/**
 * 计算时柱
 * @param {string} dayGan - 日干（如：甲、乙、丙...）
 * @param {number} hour - 小时（0-23）
 * @returns {string} 时柱（如：甲子、乙丑...）
 */
function calculateHourPillar(dayGan, hour) {
  // 十天干
  const gan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

  // 十二地支
  const zhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

  // 日干对应的子时天干
  // 甲己日起甲子、乙庚日起丙子、丙辛日起戊子、丁壬日起庚子、戊癸日起壬子
  const dayGanIndex = gan.indexOf(dayGan);
  const mod = dayGanIndex % 5;
  const startGanIndex = [0, 2, 4, 6, 8][mod]; // 甲、丙、戊、庚、壬

  // 确定时支
  // 子时: 23:00-01:00, 丑时: 01:00-03:00, ...
  const hourInt = Math.floor(hour);
  let hourZhiIndex;
  
  if (hourInt === 23 || hourInt === 0) {
    hourZhiIndex = 0; // 子时
  } else if (hourInt >= 1 && hourInt < 3) {
    hourZhiIndex = 1; // 丑时
  } else if (hourInt >= 3 && hourInt < 5) {
    hourZhiIndex = 2; // 寅时
  } else if (hourInt >= 5 && hourInt < 7) {
    hourZhiIndex = 3; // 卯时
  } else if (hourInt >= 7 && hourInt < 9) {
    hourZhiIndex = 4; // 辰时
  } else if (hourInt >= 9 && hourInt < 11) {
    hourZhiIndex = 5; // 巳时
  } else if (hourInt >= 11 && hourInt < 13) {
    hourZhiIndex = 6; // 午时
  } else if (hourInt >= 13 && hourInt < 15) {
    hourZhiIndex = 7; // 未时
  } else if (hourInt >= 15 && hourInt < 17) {
    hourZhiIndex = 8; // 申时
  } else if (hourInt >= 17 && hourInt < 19) {
    hourZhiIndex = 9; // 酉时
  } else if (hourInt >= 19 && hourInt < 21) {
    hourZhiIndex = 10; // 戌时
  } else if (hourInt >= 21 && hourInt < 23) {
    hourZhiIndex = 11; // 亥时
  }

  // 计算时干
  const hourGanIndex = (startGanIndex + hourZhiIndex) % 10;

  return gan[hourGanIndex] + zhi[hourZhiIndex];
}

/**
 * 计算八字
 * @param {number} year - 年
 * @param {number} month - 月
 * @param {number} day - 日
 * @param {number} hour - 小时（可选，默认为12）
 * @param {boolean} isLunar - 是否为农历（默认为false，即公历）
 * @returns {object} 八字信息
 */
function calculateBazi(year, month, day, hour = 12, isLunar = false) {
  try {
    let result;

    if (isLunar) {
      // 农历转公历，lunar2solar 直接返回包含八字信息的对象
      result = solarlunar.lunar2solar(year, month, day, false);
    } else {
      // 公历直接计算
      result = solarlunar.solar2lunar(year, month, day);
    }

    // 检查结果是否有效
    if (!result || !result.gzYear || !result.gzMonth || !result.gzDay) {
      throw new Error('无法计算八字，请检查日期是否有效');
    }

    // 提取年柱、月柱、日柱
    const yearPillar = result.gzYear;
    const monthPillar = result.gzMonth;
    const dayPillar = result.gzDay;

    // 计算时柱
    const hourPillar = calculateHourPillar(dayPillar.charAt(0), hour);

    return {
      success: true,
      source: 'solarlunar算法库',
      calendar: isLunar ? '农历' : '公历',
      birth: {
        year: result.lYear || result.lunarYear,
        month: result.lMonth || result.lunarMonth,
        day: result.lDay || result.lunarDay
      },
      solar: {
        year: result.cYear || result.year,
        month: result.cMonth || result.month,
        day: result.cDay || result.day
      },
      pillars: {
        year: yearPillar,
        month: monthPillar,
        day: dayPillar,
        hour: hourPillar
      },
      additional: {
        zodiac: result.animal,
        lunarMonth: result.monthCn,
        lunarDay: result.dayCn,
        term: result.term,
        isLeap: result.isLeap
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || '计算八字时发生错误',
      source: 'local'
    };
  }
}

module.exports = {
  calculateBazi,
  calculateHourPillar
};
