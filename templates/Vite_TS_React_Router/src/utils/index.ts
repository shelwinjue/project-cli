/**
 * 判断字符串是否是合法的 IP 地址（仅校验 IPv4，与 http / https 等协议无关）
 * @param host 主机名，如 127.0.0.1、192.168.1.10
 */
export function isIpAddress(host: string) {
  if (!host) {
    return false;
  }
  const segments = host.split('.');
  if (segments.length !== 4) {
    return false;
  }
  return segments.every((segment) => /^\d{1,3}$/.test(segment) && Number(segment) <= 255);
}
