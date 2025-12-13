/**
 * 设置相关的类型定义文件
 * 
 * 该文件定义了应用程序的各种设置类型，包括：
 * - 主题和界面相关类型
 * - 阅读设置类型
 * - KO阅读同步设置类型
 * - 系统设置类型
 */

import { CustomTheme } from '@/styles/themes';
import { CustomFont } from '@/styles/fonts';
import { CustomTexture } from '@/styles/textures';
import { HighlightColor, HighlightStyle, ViewSettings } from './book';
import { OPDSCatalog } from './opds';

// ==================== 基础类型定义 ====================

/** 主题类型：亮色主题、暗色主题或自动跟随系统 */
export type ThemeType = 'light' | 'dark' | 'auto';

/** 书库视图模式：网格视图或列表视图 */
export type LibraryViewModeType = 'grid' | 'list';

/** 书库排序方式：按标题、作者、更新时间、创建时间、大小或格式 */
export type LibrarySortByType = 'title' | 'author' | 'updated' | 'created' | 'size' | 'format';

/** 书库封面适配方式：裁剪或适应 */
export type LibraryCoverFitType = 'crop' | 'fit';

/** KO阅读同步校验和方法：二进制校验或文件名校验 */
export type KOSyncChecksumMethod = 'binary' | 'filename';

/** KO阅读同步策略：提示、静默、发送或接收 */
export type KOSyncStrategy = 'prompt' | 'silent' | 'send' | 'receive';

// ==================== 阅读设置接口 ====================

/**
 * 阅读设置接口
 * 定义了阅读界面的各种配置选项
 */
export interface ReadSettings {
  /** 侧边栏宽度，CSS字符串 */
  sideBarWidth: string;
  /** 侧边栏是否固定显示 */
  isSideBarPinned: boolean;
  /** 笔记面板宽度，CSS字符串 */
  notebookWidth: string;
  /** 笔记面板是否固定显示 */
  isNotebookPinned: boolean;
  /** 阅读时是否自动隐藏光标 */
  autohideCursor: boolean;
  /** 翻译服务提供商 */
  translationProvider: string;
  /** 翻译目标语言 */
  translateTargetLang: string;

  /** 默认高亮样式 */
  highlightStyle: HighlightStyle;
  /** 所有高亮样式的颜色配置 */
  highlightStyles: Record<HighlightStyle, HighlightColor>;
  /** 自定义高亮颜色配置 */
  customHighlightColors: Record<HighlightColor, string>;
  /** TTS（文本转语音）自定义高亮颜色数组 */
  customTtsHighlightColors: string[];
  /** 自定义主题数组 */
  customThemes: CustomTheme[];
}

// ==================== KO阅读同步设置接口 ====================

/**
 * KO阅读同步设置接口
 * 定义了KO阅读器云端同步的相关配置
 */
export interface KOSyncSettings {
  /** 是否启用同步功能 */
  enabled: boolean;
  /** 同步服务器地址 */
  serverUrl: string;
  /** 用户名 */
  username: string;
  /** 用户密钥 */
  userkey: string;
  /** 设备唯一标识 */
  deviceId: string;
  /** 设备显示名称 */
  deviceName: string;
  /** 文件校验和方法 */
  checksumMethod: KOSyncChecksumMethod;
  /** 同步策略 */
  strategy: KOSyncStrategy;
}

// ==================== 系统设置接口 ====================

/**
 * 系统设置接口
 * 定义了整个应用程序的全局配置
 */
export interface SystemSettings {
  /** 设置版本号，用于设置迁移和兼容性 */
  version: number;
  /** 本地书籍存储目录 */
  localBooksDir: string;
  /** 自定义根目录，可选 */
  customRootDir?: string;

  // ==================== 应用程序行为设置 ====================
  /** 是否保持登录状态 */
  keepLogin: boolean;
  /** 是否自动上传到云端 */
  autoUpload: boolean;
  /** 窗口是否总是置顶 */
  alwaysOnTop: boolean;
  /** 是否在新窗口中打开书籍 */
  openBookInNewWindow: boolean;
  /** 是否自动检查更新 */
  autoCheckUpdates: boolean;
  /** 是否保持屏幕唤醒 */
  screenWakeLock: boolean;
  /** 屏幕亮度（0-100） */
  screenBrightness: number;
  /** 是否自动调节屏幕亮度 */
  autoScreenBrightness: boolean;
  /** 是否总是显示状态栏 */
  alwaysShowStatusBar: boolean;
  /** 是否总是保持在前台运行 */
  alwaysInForeground: boolean;
  /** 是否打开上次阅读的书籍 */
  openLastBooks: boolean;
  /** 上次打开的书籍ID列表 */
  lastOpenBooks: string[];
  /** 是否在打开时自动导入书籍 */
  autoImportBooksOnOpen: boolean;
  /** 锁屏书籍封面的书籍ID */
  savedBookCoverForLockScreen: string;
  /** 锁屏书籍封面的文件路径 */
  savedBookCoverForLockScreenPath: string;
  /** 是否启用遥测数据收集 */
  telemetryEnabled: boolean;

  // ==================== 书库界面设置 ====================
  /** 书库视图模式 */
  libraryViewMode: LibraryViewModeType;
  /** 书库排序方式 */
  librarySortBy: LibrarySortByType;
  /** 书库是否升序排列 */
  librarySortAscending: boolean;
  /** 书库封面适配方式 */
  libraryCoverFit: LibraryCoverFitType;
  /** 书库是否自动计算列数 */
  libraryAutoColumns: boolean;
  /** 书库列数（当自动计算关闭时使用） */
  libraryColumns: number;
  
  // ==================== 自定义资源设置 ====================
  /** 自定义字体列表 */
  customFonts: CustomFont[];
  /** 自定义纹理/背景列表 */
  customTextures: CustomTexture[];
  /** OPDS目录列表（在线书籍目录） */
  opdsCatalogs: OPDSCatalog[];

  // ==================== 同步设置 ====================
  /** KO阅读同步设置 */
  kosync: KOSyncSettings;

  // ==================== 同步时间戳 ====================
  /** 书籍最后同步时间戳 */
  lastSyncedAtBooks: number;
  /** 配置最后同步时间戳 */
  lastSyncedAtConfigs: number;
  /** 笔记最后同步时间戳 */
  lastSyncedAtNotes: number;

  // ==================== 数据迁移设置 ====================
  /** 数据迁移版本号 */
  migrationVersion: number;

  // ==================== 全局设置 ====================
  /** 全局阅读设置 */
  globalReadSettings: ReadSettings;
  /** 全局视图设置 */
  globalViewSettings: ViewSettings;
}
