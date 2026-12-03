import type { LiveSourceConfig } from './types';

/**
 * 内置预置直播源（M3U 频道直链）。
 * 这些频道在构建时写入产物，不依赖 DEFAULT_LIVE_SOURCES 环境变量。
 * 第三方公网直播源稳定性有限，个别频道可能失效，可在 App 内切换其他线路。
 */
export const BUILTIN_LIVE_SOURCES: Omit<LiveSourceConfig, 'key'>[] = [
  { name: 'CCTV1 综合', url: 'http://222.169.85.8:9901/tsfile/live/0001_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV3 综艺', url: 'http://222.169.85.8:9901/tsfile/live/0003_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV4 中文国际', url: 'http://124.165.251.82:85/tsfile/live/0004_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV6 电影', url: 'http://124.165.251.82:85/tsfile/live/0006_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV8 电视剧', url: 'http://124.165.251.82:85/tsfile/live/0008_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV9 纪录', url: 'https://xykt-fix.github.io/Y77.m3u8' },
  { name: 'CCTV10 科教', url: 'http://124.165.251.82:85/tsfile/live/0010_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV11 戏曲', url: 'http://124.165.251.82:85/tsfile/live/0011_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV12 社会与法', url: 'http://124.165.251.82:85/tsfile/live/0012_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CCTV13 新闻', url: 'http://ali-m-l.cztv.com/channels/lantian/channel21/1080p.m3u8' },
  { name: 'CCTV14 少儿', url: 'http://124.165.251.82:85/tsfile/live/0014_1.m3u8?key=txiptv&playlive=1&authid=0' },
  { name: 'CGTN 国际', url: 'https://0472.org/hls/cgtn.m3u8' },
];
