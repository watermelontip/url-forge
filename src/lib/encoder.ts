export type ConversionDirection = 'encode' | 'decode';
export type EncodeType = 'component' | 'uri';

export function encodeUrl(input: string, type: EncodeType = 'component'): string {
  try {
    if (type === 'component') {
      return encodeURIComponent(input);
    } else {
      return encodeURI(input);
    }
  } catch (e) {
    throw new Error(`编码错误: ${e instanceof Error ? e.message : '未知错误'}`);
  }
}

export function decodeUrl(input: string, type: EncodeType = 'component'): string {
  try {
    if (type === 'component') {
      return decodeURIComponent(input.trim());
    } else {
      return decodeURI(input.trim());
    }
  } catch (e) {
    throw new Error(`解码错误: ${e instanceof Error ? e.message : '无效的 URL 编码字符串'}`);
  }
}

export function convert(input: string, direction: ConversionDirection, type: EncodeType = 'component'): string {
  if (!input.trim()) {
    return '';
  }

  if (direction === 'encode') {
    return encodeUrl(input, type);
  } else {
    return decodeUrl(input, type);
  }
}

export interface ParsedUrl {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  params: { key: string; value: string }[];
}

export function parseUrl(input: string): ParsedUrl | null {
  try {
    const url = new URL(input);
    const params: { key: string; value: string }[] = [];

    url.searchParams.forEach((value, key) => {
      params.push({ key, value });
    });

    return {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      params,
    };
  } catch {
    return null;
  }
}