/**
 * 主题系统文件
 * 
 * 该文件定义了应用程序的主题系统，包括：
 * - 主题相关的类型定义
 * - 调色板生成函数
 * - 内置主题配置
 * - 自定义主题应用功能
 */

import tinycolor from 'tinycolor2';
import { stubTranslation as _ } from '../utils/misc';
import { getContrastHex, getContrastOklch, hexToOklch } from '../utils/color';

// ==================== 主题类型定义 ====================

/**
 * 基础颜色类型
 * 定义了生成完整调色板所需的三种基础颜色
 */
export type BaseColor = {
  /** 背景颜色 */
  bg: string;
  /** 前景文字颜色 */
  fg: string;
  /** 主要强调色 */
  primary: string;
};

/** 主题模式：自动、亮色或暗色 */
export type ThemeMode = 'auto' | 'light' | 'dark';

/**
 * 调色板类型
 * 定义了完整的UI颜色体系
 */
export type Palette = {
  /** 主背景色 */
  'base-100': string;
  /** 次级背景色（稍深） */
  'base-200': string;
  /** 三级背景色（更深） */
  'base-300': string;
  /** 主要文字颜色 */
  'base-content': string;
  /** 中性背景色 */
  neutral: string;
  /** 中性文字颜色 */
  'neutral-content': string;
  /** 主要强调色 */
  primary: string;
  /** 次要强调色 */
  secondary: string;
  /** 强调色 */
  accent: string;
};

/**
 * 主题类型
 * 定义了完整的主题配置
 */
export type Theme = {
  /** 主题唯一标识 */
  name: string;
  /** 主题显示名称 */
  label: string;
  /** 颜色配置，包含亮色和暗色模式 */
  colors: {
    light: Palette;
    dark: Palette;
  };
  /** 是否可自定义，可选 */
  isCustomizale?: boolean;
};

/**
 * 自定义主题类型
 * 用户创建的主题只包含基础颜色，系统会自动生成完整调色板
 */
export type CustomTheme = {
  /** 主题唯一标识 */
  name: string;
  /** 主题显示名称 */
  label: string;
  /** 基础颜色配置 */
  colors: {
    light: BaseColor;
    dark: BaseColor;
  };
};

// ==================== 调色板生成函数 ====================

/**
 * 生成亮色主题调色板
 * @param baseColor 基础颜色配置
 * @returns 完整的亮色调色板
 */
export const generateLightPalette = ({ bg, fg, primary }: BaseColor) => {
  return {
    'base-100': bg, // 主背景色
    'base-200': tinycolor(bg).darken(5).toHexString(), // 稍深的背景色
    'base-300': tinycolor(bg).darken(12).toHexString(), // 更深的背景色
    'base-content': fg, // 主要文字颜色
    neutral: tinycolor(bg).darken(15).desaturate(20).toHexString(), // 柔和的中性背景色
    'neutral-content': tinycolor(fg).lighten(20).desaturate(20).toHexString(), // 稍亮的文字颜色
    primary: primary, // 主要强调色
    secondary: tinycolor(primary).lighten(20).toHexString(), // 较亮的次要强调色
    accent: tinycolor(primary).analogous()[1]!.toHexString(), // 类似色强调色
  } as Palette;
};

/**
 * 生成暗色主题调色板
 * @param baseColor 基础颜色配置
 * @returns 完整的暗色调色板
 */
export const generateDarkPalette = ({ bg, fg, primary }: BaseColor) => {
  return {
    'base-100': bg, // 主背景色
    'base-200': tinycolor(bg).lighten(5).toHexString(), // 稍浅的背景色
    'base-300': tinycolor(bg).lighten(12).toHexString(), // 更浅的背景色
    'base-content': fg, // 主要文字颜色
    neutral: tinycolor(bg).lighten(15).desaturate(20).toHexString(), // 柔和的中性背景色
    'neutral-content': tinycolor(fg).darken(20).desaturate(20).toHexString(), // 较暗的文字颜色
    primary: primary, // 主要强调色
    secondary: tinycolor(primary).darken(20).toHexString(), // 较暗的次要强调色
    accent: tinycolor(primary).triad()[1]!.toHexString(), // 三角色强调色
  } as Palette;
};

// ==================== 内置主题配置 ====================

/** 应用内置主题数组 */
export const themes = [
  {
    name: 'default',
    label: _('Default'),
    colors: {
      light: generateLightPalette({ fg: '#171717', bg: '#ffffff', primary: '#0066cc' }),
      dark: generateDarkPalette({ fg: '#e0e0e0', bg: '#222222', primary: '#77bbee' }),
    },
  },
  {
    name: 'gray',
    label: _('Gray'),
    colors: {
      light: generateLightPalette({ fg: '#222222', bg: '#e0e0e0', primary: '#4488cc' }),
      dark: generateDarkPalette({ fg: '#c6c6c6', bg: '#444444', primary: '#88ccee' }),
    },
  },
  {
    name: 'sepia',
    label: _('Sepia'),
    colors: {
      light: generateLightPalette({ fg: '#5b4636', bg: '#f1e8d0', primary: '#008b8b' }),
      dark: generateDarkPalette({ fg: '#ffd595', bg: '#342e25', primary: '#48d1cc' }),
    },
  },
  {
    name: 'grass',
    label: _('Grass'),
    colors: {
      light: generateLightPalette({ fg: '#232c16', bg: '#d7dbbd', primary: '#177b4d' }),
      dark: generateDarkPalette({ fg: '#d8deba', bg: '#333627', primary: '#a6d608' }),
    },
  },
  {
    name: 'cherry',
    label: _('Cherry'),
    colors: {
      light: generateLightPalette({ fg: '#4e1609', bg: '#f0d1d5', primary: '#de3838' }),
      dark: generateDarkPalette({ fg: '#e5c4c8', bg: '#462f32', primary: '#ff646e' }),
    },
  },
  {
    name: 'sky',
    label: _('Sky'),
    colors: {
      light: generateLightPalette({ fg: '#262d48', bg: '#cedef5', primary: '#2d53e5' }),
      dark: generateDarkPalette({ fg: '#babee1', bg: '#282e47', primary: '#ff646e' }),
    },
  },
  {
    name: 'solarized',
    label: _('Solarized'),
    colors: {
      light: generateLightPalette({ fg: '#586e75', bg: '#fdf6e3', primary: '#268bd2' }),
      dark: generateDarkPalette({ fg: '#93a1a1', bg: '#002b36', primary: '#268bd2' }),
    },
  },
  {
    name: 'gruvbox',
    label: _('Gruvbox'),
    colors: {
      light: generateLightPalette({ fg: '#3c3836', bg: '#fbf1c7', primary: '#076678' }),
      dark: generateDarkPalette({ fg: '#ebdbb2', bg: '#282828', primary: '#83a598' }),
    },
  },
  {
    name: 'nord',
    label: _('Nord'),
    colors: {
      light: generateLightPalette({ fg: '#2e3440', bg: '#eceff4', primary: '#5e81ac' }),
      dark: generateDarkPalette({ fg: '#d8dee9', bg: '#2e3440', primary: '#88c0d0' }),
    },
  },
  {
    name: 'contrast',
    label: _('Contrast'),
    colors: {
      light: generateLightPalette({ fg: '#000000', bg: '#ffffff', primary: '#4488cc' }),
      dark: generateDarkPalette({ fg: '#ffffff', bg: '#000000', primary: '#88ccee' }),
    },
  },
  {
    name: 'sunset',
    label: _('Sunset'),
    colors: {
      light: generateLightPalette({ fg: '#423126', bg: '#fff7f0', primary: '#fe6b64' }),
      dark: generateDarkPalette({ fg: '#f6e1d7', bg: '#3c2b25', primary: '#ff9c94' }),
    },
  },
] as Theme[];

// ==================== 自定义主题相关函数 ====================

/**
 * 生成自定义主题的CSS变量
 * @param palette 调色板配置
 * @param fallbackIncluded 是否包含后备颜色变量
 * @returns CSS变量字符串
 */
const generateCustomThemeVariables = (palette: Palette, fallbackIncluded = false): string => {
  // 主要颜色变量（使用OKLCH颜色空间）
  const colors = `
    --b1: ${hexToOklch(palette['base-100'])};
    --b2: ${hexToOklch(palette['base-200'])};
    --b3: ${hexToOklch(palette['base-300'])};
    --bc: ${hexToOklch(palette['base-content'])};
    
    --p: ${hexToOklch(palette.primary)};
    --pc: ${getContrastOklch(palette.primary)};
    
    --s: ${hexToOklch(palette.secondary)};
    --sc: ${getContrastOklch(palette.secondary)};
    
    --a: ${hexToOklch(palette.accent)};
    --ac: ${getContrastOklch(palette.accent)};
    
    --n: ${hexToOklch(palette.neutral)};
    --nc: ${hexToOklch(palette['neutral-content'])};
    
    /* 状态颜色：信息、成功、警告、错误 */
    --in: 69.37% 0.047 231deg;
    --inc: 100% 0 0deg;
    --su: 78.15% 0.12 160deg;
    --suc: 100% 0 0deg;
    --wa: 90.69% 0.123 84deg;
    --wac: 0% 0 0deg;
    --er: 70.9% 0.184 22deg;
    --erc: 100% 0 0deg;
  `;

  // 后备颜色变量（使用HEX格式）
  const fallbackColors = `
    --fallback-b1: ${palette['base-100']};
    --fallback-b2: ${palette['base-200']};
    --fallback-b3: ${palette['base-300']};
    --fallback-bc: ${palette['base-content']};

    --fallback-p: ${palette.primary};
    --fallback-pc: ${getContrastHex(palette.primary)};

    --fallback-s: ${palette.secondary};
    --fallback-sc: ${getContrastHex(palette.secondary)};

    --fallback-a: ${palette.accent};
    --fallback-ac: ${getContrastHex(palette.accent)};

    --fallback-n: ${palette.neutral};
    --fallback-nc: ${palette['neutral-content']};

    /* 状态颜色后备值 */
    --fallback-in: #ff0000;
    --fallback-inc: #ffffff;
    --fallback-su: #00ff00;
    --fallback-suc: #000000;
    --fallback-wa: #ffff00;
    --fallback-wac: #000000;
    --fallback-er: #ff8000;
    --fallback-erc: #000000;
  `;

  return colors + (fallbackIncluded ? fallbackColors : '');
};

/**
 * 应用自定义主题到页面
 * @param customTheme 自定义主题对象，可选
 * @param themeName 内置主题名称，可选
 * @param fallbackIncluded 是否包含后备颜色变量，默认false
 * @returns 主题名称对象，包含亮色和暗色主题名称
 */
export const applyCustomTheme = (
  customTheme?: CustomTheme,
  themeName?: string,
  fallbackIncluded = false,
) => {
  // 如果既没有自定义主题也没有主题名称，直接返回
  if (!customTheme && !themeName) return;

  // 生成主题名称
  const lightThemeName = customTheme ? `${customTheme.name}-light` : `${themeName}-light`;
  const darkThemeName = customTheme ? `${customTheme.name}-dark` : `${themeName}-dark`;

  // 获取亮色调色板
  const lightPalette = customTheme
    ? generateLightPalette(customTheme.colors.light)
    : (themes.find((t) => t.name === themeName) || themes[0]!).colors.light;

  // 获取暗色调色板
  const darkPalette = customTheme
    ? generateDarkPalette(customTheme.colors.dark)
    : (themes.find((t) => t.name === themeName) || themes[0]!).colors.dark;

  // 生成CSS样式
  const css = `
    [data-theme="${lightThemeName}"] {
      ${generateCustomThemeVariables(lightPalette, fallbackIncluded)}
    }
    
    [data-theme="${darkThemeName}"] {
      ${generateCustomThemeVariables(darkPalette, fallbackIncluded)}
    }
    
    :root {
      --${lightThemeName}: 1;
      --${darkThemeName}: 1;
    }
  `;

  // 创建样式元素
  const styleElement = document.createElement('style');
  styleElement.id = `theme-${customTheme ? customTheme.name : themeName}-styles`;
  styleElement.textContent = css;

  // 移除已存在的同名样式
  const existingStyle = document.getElementById(styleElement.id);
  if (existingStyle) {
    existingStyle.remove();
  }

  // 添加新样式到页面头部
  document.head.appendChild(styleElement);

  return {
    light: lightThemeName,
    dark: darkThemeName,
  };
};
