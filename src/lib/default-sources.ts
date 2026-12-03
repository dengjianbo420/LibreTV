import type { SourceConfig } from './types';

/**
 * 内置预置采集站（Apple CMS 资源站）。
 * 这些源在构建时写入产物，不依赖 DEFAULT_SOURCES 环境变量，
 * 避免长 JSON 在平台变量存储 / 注入环节被截断或转义。
 * 环境变量 DEFAULT_SOURCES 配置的源会在此基础上追加。
 */
export const BUILTIN_SOURCES: Omit<SourceConfig, 'key'>[] = [
  { name: '茅台资源', url: 'https://caiji.maotaizy.cc/api.php/provide/vod', detail: 'https://mtzy.me', isAdult: false },
  { name: '猫眼资源', url: 'https://api.maoyanapi.top/api.php/provide/vod', detail: 'https://www.maoyanzy.com', isAdult: false },
  { name: '360 资源', url: 'https://360zyzz.com/api.php/provide/vod', detail: 'https://360zy.com', isAdult: false },
  { name: '极速资源', url: 'https://jszyapi.com/api.php/provide/vod', detail: 'https://jszyapi.com', isAdult: false },
  { name: '魔都资源', url: 'https://www.mdzyapi.com/api.php/provide/vod', detail: 'https://www.moduzy.net', isAdult: false },
  { name: '非凡资源', url: 'https://api.ffzyapi.com/api.php/provide/vod', detail: 'https://cj.ffzyapi.com', isAdult: false },
  { name: '暴风资源', url: 'https://bfzy2.tv/api.php/provide/vod', detail: undefined, isAdult: false },
  { name: '最大资源', url: 'https://api.zuidapi.com/api.php/provide/vod', detail: 'https://zuida.xyz', isAdult: false },
  { name: '无尽资源', url: 'https://api.wujinapi.me/api.php/provide/vod', detail: 'https://wujinzy.com', isAdult: false },
  { name: 'U酷影视', url: 'https://api.ukuapi88.com/api.php/provide/vod', detail: 'https://www.ukuzy.com', isAdult: false },
  { name: '光速资源', url: 'https://api.guangsuapi.com/api.php/provide/vod', detail: 'https://api.guangsuapi.com', isAdult: false },
  { name: '豪华资源', url: 'https://hhzyapi.com/api.php/provide/vod', detail: 'https://www.haohuazy.com', isAdult: false },
  { name: '非凡资源（备用）', url: 'https://ffzy5.tv/api.php/provide/vod', detail: undefined, isAdult: false },
  { name: '虎牙', url: 'https://www.huyaapi.com/api.php/provide/vod', detail: undefined, isAdult: false },
  { name: '麒麟资源', url: 'https://www.qlys.cc/api.php/provide/vod', detail: undefined, isAdult: false },
];
