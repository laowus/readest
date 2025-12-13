/**
 * 系统类型定义文件
 * 
 * 该文件定义了整个应用程序的核心系统类型和接口，包括：
 * - 平台类型（Web、Tauri、操作系统平台等）
 * - 基础目录类型和文件操作相关类型
 * - 文件系统接口定义
 * - 应用服务接口定义，涵盖书籍管理、设置管理、文件操作等核心功能
 */

import { SystemSettings } from './settings';
import { Book, BookConfig, BookContent, ViewSettings } from './book';
import { BookMetadata } from '@/libs/document';
import { ProgressHandler } from '@/utils/transfer';
import { CustomFont, CustomFontInfo } from '@/styles/fonts';
import { CustomTextureInfo } from '@/styles/textures';

// 应用平台类型：Web 或 Tauri 桌面应用
export type AppPlatform = 'web' | 'tauri';
// 操作系统平台类型
export type OsPlatform = 'android' | 'ios' | 'macos' | 'windows' | 'linux' | 'unknown';
// prettier-ignore
// 基础目录类型：应用中使用的各种存储目录
export type BaseDir = | 'Books' | 'Settings' | 'Data' | 'Fonts' | 'Images' | 'Log' | 'Cache' | 'Temp' | 'None';
// 删除操作类型：云端删除、本地删除或两者都删除
export type DeleteAction = 'cloud' | 'local' | 'both';
// 目录选择模式：读取模式或写入模式
export type SelectDirectoryMode = 'read' | 'write';
// 分发渠道：不同的应用商店分发渠道
export type DistChannel = 'readest' | 'playstore' | 'appstore' | 'unknown';

// 解析后的路径类型：包含目录信息和路径生成函数
export type ResolvedPath = {
  baseDir: number;
  basePrefix: () => Promise<string>;
  fp: string;
  base: BaseDir;
};

// 文件项类型：表示一个文件的基本信息
export type FileItem = {
  path: string;
  size: number;
};

/**
 * 文件系统接口
 * 
 * 定义了应用程序中所有文件操作的基础接口，包括：
 * - 路径解析和URL生成
 * - 文件读写操作
 * - 目录管理操作
 * - 文件存在性检查等
 */
export interface FileSystem {
  /**
   * 解析路径 - 将相对路径解析为绝对路径信息
   * @param path 相对路径
   * @param base 基础目录类型
   * @returns 解析后的路径对象，包含目录编号、前缀生成函数、完整路径等信息
   */
  resolvePath(path: string, base: BaseDir): ResolvedPath;
  
  /**
   * 获取文件URL - 生成可直接访问的文件URL
   * @param path 文件路径
   * @returns 文件的完整URL字符串
   */
  getURL(path: string): string;
  
  /**
   * 获取Blob URL - 生成用于浏览器Blob对象的URL
   * @param path 文件路径
   * @param base 基础目录类型
   * @returns Promise，解析为Blob URL字符串
   */
  getBlobURL(path: string, base: BaseDir): Promise<string>;
  
  /**
   * 获取图片URL - 生成用于显示图片的URL
   * @param path 图片文件路径
   * @returns Promise，解析为图片URL字符串
   */
  getImageURL(path: string): Promise<string>;
  
  /**
   * 打开文件 - 将文件读取为File对象
   * @param path 文件路径
   * @param base 基础目录类型
   * @param filename 可选的文件名
   * @returns Promise，解析为File对象
   */
  openFile(path: string, base: BaseDir, filename?: string): Promise<File>;
  
  /**
   * 复制文件 - 在相同基础目录下复制文件
   * @param srcPath 源文件路径
   * @param dstPath 目标文件路径
   * @param base 基础目录类型
   * @returns Promise，表示复制操作完成
   */
  copyFile(srcPath: string, dstPath: string, base: BaseDir): Promise<void>;
  
  /**
   * 读取文件 - 以文本或二进制模式读取文件内容
   * @param path 文件路径
   * @param base 基础目录类型
   * @param mode 读取模式：'text'文本模式或'binary'二进制模式
   * @returns Promise，解析为字符串（文本模式）或ArrayBuffer（二进制模式）
   */
  readFile(path: string, base: BaseDir, mode: 'text' | 'binary'): Promise<string | ArrayBuffer>;
  
  /**
   * 写入文件 - 将内容写入文件
   * @param path 文件路径
   * @param base 基础目录类型
   * @param content 要写入的内容，可以是字符串、ArrayBuffer或File对象
   * @returns Promise，表示写入操作完成
   */
  writeFile(path: string, base: BaseDir, content: string | ArrayBuffer | File): Promise<void>;
  
  /**
   * 删除文件 - 删除指定路径的文件
   * @param path 文件路径
   * @param base 基础目录类型
   * @returns Promise，表示删除操作完成
   */
  removeFile(path: string, base: BaseDir): Promise<void>;
  
  /**
   * 读取目录 - 获取目录下的所有文件项
   * @param path 目录路径
   * @param base 基础目录类型
   * @returns Promise，解析为FileItem数组，包含文件路径和大小信息
   */
  readDir(path: string, base: BaseDir): Promise<FileItem[]>;
  
  /**
   * 创建目录 - 创建新目录
   * @param path 目录路径
   * @param base 基础目录类型
   * @param recursive 是否递归创建父目录，默认为false
   * @returns Promise，表示创建操作完成
   */
  createDir(path: string, base: BaseDir, recursive?: boolean): Promise<void>;
  
  /**
   * 删除目录 - 删除指定目录
   * @param path 目录路径
   * @param base 基础目录类型
   * @param recursive 是否递归删除目录及其内容，默认为false
   * @returns Promise，表示删除操作完成
   */
  removeDir(path: string, base: BaseDir, recursive?: boolean): Promise<void>;
  
  /**
   * 检查文件存在性 - 判断文件或目录是否存在
   * @param path 文件或目录路径
   * @param base 基础目录类型
   * @returns Promise，解析为boolean值，true表示存在
   */
  exists(path: string, base: BaseDir): Promise<boolean>;
  
  /**
   * 获取目录前缀 - 获取指定基础目录的完整路径前缀
   * @param base 基础目录类型
   * @returns Promise，解析为基础目录的完整路径字符串
   */
  getPrefix(base: BaseDir): Promise<string>;
}

/**
 * 应用服务接口
 * 
 * 定义了整个应用程序的核心服务接口，包括：
 * - 平台信息和功能检测属性
 * - 文件系统操作方法
 * - 设置管理功能
 * - 字体和图片资源管理
 * - 书籍导入、删除、上传、下载等核心功能
 * - 书籍配置和内容管理
 * - 封面图片处理
 */
export interface AppService {
  // ==================== 平台信息属性 ====================
  /** 操作系统平台类型：android, ios, macos, windows, linux, unknown */
  osPlatform: OsPlatform;
  /** 应用平台类型：web 或 tauri */
  appPlatform: AppPlatform;
  /** 是否有交通信号灯窗口控制按钮（macOS特性） */
  hasTrafficLight: boolean;
  /** 是否有窗口系统 */
  hasWindow: boolean;
  /** 是否有窗口栏 */
  hasWindowBar: boolean;
  /** 是否支持右键菜单 */
  hasContextMenu: boolean;
  /** 是否支持圆角窗口 */
  hasRoundedWindow: boolean;
  /** 是否有安全区域（移动端特性） */
  hasSafeAreaInset: boolean;
  /** 是否支持震动反馈 */
  hasHaptics: boolean;
  /** 是否支持应用更新功能 */
  hasUpdater: boolean;
  /** 是否支持屏幕方向锁定 */
  hasOrientationLock: boolean;
  /** 是否支持屏幕亮度调节 */
  hasScreenBrightness: boolean;
  /** 是否支持应用内购买 */
  hasIAP: boolean;
  /** 是否为移动设备 */
  isMobile: boolean;
  /** 是否处于应用数据沙箱环境 */
  isAppDataSandbox: boolean;
  /** 是否为移动应用 */
  isMobileApp: boolean;
  /** 是否为Android应用 */
  isAndroidApp: boolean;
  /** 是否为iOS应用 */
  isIOSApp: boolean;
  /** 是否为macOS应用 */
  isMacOSApp: boolean;
  /** 是否为Linux应用 */
  isLinuxApp: boolean;
  /** 是否为便携版应用 */
  isPortableApp: boolean;
  /** 是否为桌面应用 */
  isDesktopApp: boolean;
  /** 是否支持自定义根目录 */
  canCustomizeRootDir: boolean;
  /** 是否可以读取外部目录 */
  canReadExternalDir: boolean;
  /** 应用分发渠道：readest, playstore, appstore, unknown */
  distChannel: DistChannel;

  // ==================== 初始化方法 ====================
  /**
   * 初始化应用服务
   * @returns Promise，表示初始化完成
   */
  init(): Promise<void>;
  
  // ==================== 基础文件操作方法 ====================
  /**
   * 打开文件并读取为File对象
   * @param path 文件路径
   * @param base 基础目录类型
   * @returns Promise，解析为File对象
   */
  openFile(path: string, base: BaseDir): Promise<File>;
  
  /**
   * 复制文件
   * @param srcPath 源文件路径
   * @param dstPath 目标文件路径
   * @param base 基础目录类型
   * @returns Promise，表示复制完成
   */
  copyFile(srcPath: string, dstPath: string, base: BaseDir): Promise<void>;
  
  /**
   * 写入文件
   * @param path 文件路径
   * @param base 基础目录类型
   * @param content 要写入的内容
   * @returns Promise，表示写入完成
   */
  writeFile(path: string, base: BaseDir, content: string | ArrayBuffer | File): Promise<void>;
  
  /**
   * 创建目录
   * @param path 目录路径
   * @param base 基础目录类型
   * @param recursive 是否递归创建父目录
   * @returns Promise，表示创建完成
   */
  createDir(path: string, base: BaseDir, recursive?: boolean): Promise<void>;
  
  /**
   * 删除文件
   * @param path 文件路径
   * @param base 基础目录类型
   * @returns Promise，表示删除完成
   */
  deleteFile(path: string, base: BaseDir): Promise<void>;
  
  /**
   * 删除目录
   * @param path 目录路径
   * @param base 基础目录类型
   * @param recursive 是否递归删除
   * @returns Promise，表示删除完成
   */
  deleteDir(path: string, base: BaseDir, recursive?: boolean): Promise<void>;
  
  /**
   * 检查文件或目录是否存在
   * @param path 文件或目录路径
   * @param base 基础目录类型
   * @returns Promise，解析为boolean值
   */
  exists(path: string, base: BaseDir): Promise<boolean>;
  
  /**
   * 获取图片显示URL
   * @param path 图片文件路径
   * @returns Promise，解析为图片URL字符串
   */
  getImageURL(path: string): Promise<string>;

  // ==================== 路径和目录选择方法 ====================
  /**
   * 设置自定义根目录
   * @param customRootDir 自定义根目录路径
   * @returns Promise，表示设置完成
   */
  setCustomRootDir(customRootDir: string): Promise<void>;
  
  /**
   * 解析文件路径为完整路径
   * @param path 相对路径
   * @param base 基础目录类型
   * @returns Promise，解析为完整路径字符串
   */
  resolveFilePath(path: string, base: BaseDir): Promise<string>;
  
  /**
   * 获取缓存的图片URL
   * @param pathOrUrl 文件路径或URL
   * @returns Promise，解析为缓存图片URL
   */
  getCachedImageUrl(pathOrUrl: string): Promise<string>;
  
  /**
   * 选择目录
   * @param mode 选择模式：read 或 write
   * @returns Promise，解析为选中的目录路径
   */
  selectDirectory(mode: SelectDirectoryMode): Promise<string>;
  
  /**
   * 选择文件
   * @param name 文件选择对话框的名称
   * @param extensions 允许的文件扩展名数组
   * @returns Promise，解析为选中的文件路径数组
   */
  selectFiles(name: string, extensions: string[]): Promise<string[]>;
  
  /**
   * 读取目录内容
   * @param path 目录路径
   * @param base 基础目录类型
   * @returns Promise，解析为FileItem数组
   */
  readDirectory(path: string, base: BaseDir): Promise<FileItem[]>;

  // ==================== 设置管理方法 ====================
  /**
   * 获取默认视图设置
   * @returns ViewSettings 默认视图设置对象
   */
  getDefaultViewSettings(): ViewSettings;
  
  /**
   * 加载系统设置
   * @returns Promise，解析为SystemSettings对象
   */
  loadSettings(): Promise<SystemSettings>;
  
  /**
   * 保存系统设置
   * @param settings 要保存的系统设置
   * @returns Promise，表示保存完成
   */
  saveSettings(settings: SystemSettings): Promise<void>;
  
  // ==================== 字体管理方法 ====================
  /**
   * 导入字体文件
   * @param file 字体文件路径或File对象，可选
   * @returns Promise，解析为CustomFontInfo或null
   */
  importFont(file?: string | File): Promise<CustomFontInfo | null>;
  
  /**
   * 删除自定义字体
   * @param font 要删除的字体对象
   * @returns Promise，表示删除完成
   */
  deleteFont(font: CustomFont): Promise<void>;
  
  // ==================== 图片管理方法 ====================
  /**
   * 导入图片文件
   * @param file 图片文件路径或File对象，可选
   * @returns Promise，解析为CustomTextureInfo或null
   */
  importImage(file?: string | File): Promise<CustomTextureInfo | null>;
  
  /**
   * 删除自定义图片纹理
   * @param texture 要删除的纹理对象
   * @returns Promise，表示删除完成
   */
  deleteImage(texture: CustomTextureInfo): Promise<void>;
  
  // ==================== 书籍管理方法 ====================
  /**
   * 导入书籍文件
   * @param file 书籍文件路径或File对象
   * @param books 当前书籍库
   * @param saveBook 是否保存书籍到本地
   * @param saveCover 是否保存封面图片
   * @param overwrite 是否覆盖已存在的书籍
   * @param transient 是否为临时书籍
   * @returns Promise，解析为Book对象或null
   */
  importBook(
    file: string | File,
    books: Book[],
    saveBook?: boolean,
    saveCover?: boolean,
    overwrite?: boolean,
    transient?: boolean,
  ): Promise<Book | null>;
  
  /**
   * 删除书籍
   * @param book 要删除的书籍对象
   * @param deleteAction 删除动作：cloud, local, both
   * @returns Promise，表示删除完成
   */
  deleteBook(book: Book, deleteAction: DeleteAction): Promise<void>;
  
  /**
   * 上传书籍到云端
   * @param book 要上传的书籍对象
   * @param onProgress 进度回调函数
   * @returns Promise，表示上传完成
   */
  uploadBook(book: Book, onProgress?: ProgressHandler): Promise<void>;
  
  /**
   * 从云端下载书籍
   * @param book 要下载的书籍对象
   * @param onlyCover 是否只下载封面
   * @param redownload 是否强制重新下载
   * @param onProgress 进度回调函数
   * @returns Promise，表示下载完成
   */
  downloadBook(
    book: Book,
    onlyCover?: boolean,
    redownload?: boolean,
    onProgress?: ProgressHandler,
  ): Promise<void>;
  
  /**
   * 批量下载书籍封面
   * @param books 要下载封面的书籍数组
   * @param redownload 是否强制重新下载
   * @returns Promise，表示批量下载完成
   */
  downloadBookCovers(books: Book[], redownload?: boolean): Promise<void>;
  
  /**
   * 检查书籍是否可用（本地或云端）
   * @param book 要检查的书籍对象
   * @returns Promise，解析为boolean值
   */
  isBookAvailable(book: Book): Promise<boolean>;
  
  /**
   * 获取书籍文件大小
   * @param book 书籍对象
   * @returns Promise，解析为文件大小（字节）或null
   */
  getBookFileSize(book: Book): Promise<number | null>;
  
  // ==================== 书籍配置和内容管理方法 ====================
  /**
   * 加载书籍配置
   * @param book 书籍对象
   * @param settings 系统设置
   * @returns Promise，解析为BookConfig对象
   */
  loadBookConfig(book: Book, settings: SystemSettings): Promise<BookConfig>;
  
  /**
   * 获取书籍详细信息（元数据）
   * @param book 书籍对象
   * @returns Promise，解析为BookMetadata对象
   */
  fetchBookDetails(book: Book): Promise<BookMetadata>;
  
  /**
   * 保存书籍配置
   * @param book 书籍对象
   * @param config 书籍配置
   * @param settings 系统设置，可选
   * @returns Promise，表示保存完成
   */
  saveBookConfig(book: Book, config: BookConfig, settings?: SystemSettings): Promise<void>;
  
  /**
   * 加载书籍内容
   * @param book 书籍对象
   * @returns Promise，解析为BookContent对象
   */
  loadBookContent(book: Book): Promise<BookContent>;
  
  /**
   * 加载书库中的所有书籍
   * @returns Promise，解析为Book数组
   */
  loadLibraryBooks(): Promise<Book[]>;
  
  /**
   * 保存书库书籍列表
   * @param books 要保存的书籍数组
   * @returns Promise，表示保存完成
   */
  saveLibraryBooks(books: Book[]): Promise<void>;
  
  // ==================== 封面图片处理方法 ====================
  /**
   * 获取书籍封面图片URL
   * @param book 书籍对象
   * @returns 封面图片URL字符串
   */
  getCoverImageUrl(book: Book): string;
  
  /**
   * 获取书籍封面图片的Blob URL
   * @param book 书籍对象
   * @returns Promise，解析为Blob URL字符串
   */
  getCoverImageBlobUrl(book: Book): Promise<string>;
  
  /**
   * 生成书籍封面图片URL
   * @param book 书籍对象
   * @returns Promise，解析为封面图片URL字符串
   */
  generateCoverImageUrl(book: Book): Promise<string>;
  
  /**
   * 更新书籍封面图片
   * @param book 书籍对象
   * @param imageUrl 新封面的URL，可选
   * @param imageFile 新封面的文件路径，可选
   * @returns Promise，表示更新完成
   */
  updateCoverImage(book: Book, imageUrl?: string, imageFile?: string): Promise<void>;
}
