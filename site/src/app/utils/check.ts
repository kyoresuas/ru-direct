import { loadText } from "@/app/utils/release";
import { TIERS } from "@/app/constants/clients";
import type {
  IRange,
  IParsedIp,
  ICheckResult,
  IDohResponse,
} from "@/types/check";

const DOH = [
  "https://cloudflare-dns.com/dns-query",
  "https://dns.google/resolve",
];
const CHECK_LIMIT = 6;
const ranges = new Map<string, Promise<IRange[]>>();

/**
 * Разобрать IPv4 в число или вернуть null
 */
const parseIpv4 = (ip: string): IParsedIp | null => {
  const parts = ip.split(".");

  if (parts.length !== 4) return null;

  let value = 0;

  for (const part of parts) {
    if (!/^(?:0|[1-9]\d{0,2})$/.test(part) || Number(part) > 255) return null;

    value = value * 256 + Number(part);
  }

  return { value: BigInt(value), bits: 32 };
};

/**
 * Разобрать IP в число и определить длину адреса
 */
const parseIp = (ip: string): IParsedIp | null => {
  if (!ip.includes(":")) return parseIpv4(ip);
  if (!/^[\da-f:.]+$/i.test(ip)) return null;

  try {
    const canonical = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
    const [head, tail] = canonical.split("::");
    const left = head ? head.split(":") : [];
    const right = tail ? tail.split(":") : [];
    const groups = [
      ...left,
      ...Array<string>(8 - left.length - right.length).fill("0"),
      ...right,
    ];

    let value = 0n;

    for (const group of groups) {
      value = (value << 16n) | BigInt(`0x${group}`);
    }

    return { value, bits: 128 };
  } catch {
    return null;
  }
};

/**
 * Разобрать и отсортировать подсети уровня
 */
const parseRanges = (text: string, bits: number): IRange[] => {
  const list: IRange[] = [];

  for (const line of text.split("\n")) {
    const cidr = line.trim();

    if (!cidr) continue;

    const [ip = "", prefix = ""] = cidr.split("/");
    const parsed = parseIp(ip);

    if (
      !parsed ||
      parsed.bits !== bits ||
      !/^\d+$/.test(prefix) ||
      Number(prefix) > bits
    ) {
      throw new Error("Некорректный список подсетей");
    }

    const size = 1n << BigInt(bits - Number(prefix));
    const start = (parsed.value / size) * size;

    list.push({ start, end: start + size - 1n, cidr });
  }

  return list.sort((a, b) =>
    a.start < b.start ? -1 : a.start > b.start ? 1 : 0,
  );
};

/**
 * Загрузить список один раз для всех адресов одного семейства
 */
const loadRanges = (tier: string, bits: number): Promise<IRange[]> => {
  const file = `${tier}.ipv${bits === 32 ? 4 : 6}.txt`;
  const cached = ranges.get(file);

  if (cached) return cached;

  const request = loadText(file)
    .then((text) => parseRanges(text, bits))
    .catch((error) => {
      ranges.delete(file);
      throw error;
    });

  ranges.set(file, request);

  return request;
};

/**
 * Найти подсеть бинарным поиском
 */
const findRange = (list: IRange[], value: bigint): string | null => {
  let low = 0;
  let high = list.length - 1;

  while (low <= high) {
    const mid = (low + high) >> 1;
    const range = list[mid]!;

    if (value < range.start) high = mid - 1;
    else if (value > range.end) low = mid + 1;
    else return range.cidr;
  }

  return null;
};

/**
 * Получить адреса домена через основной или резервный DNS
 */
const resolveDomain = async (domain: string): Promise<string[]> => {
  for (const base of DOH) {
    try {
      const answers = await Promise.all(
        ["A", "AAAA"].map(async (type) => {
          const url = `${base}?name=${encodeURIComponent(domain)}&type=${type}`;
          const response = await fetch(url, {
            headers: { accept: "application/dns-json" },
            signal: AbortSignal.timeout(6000),
          });

          if (!response.ok) throw new Error("DNS недоступен");

          const json: IDohResponse = await response.json();

          if (![0, 3].includes(json.Status)) throw new Error("Ошибка DNS");

          const record = type === "A" ? 1 : 28;

          return (json.Answer ?? [])
            .filter((answer) => answer.type === record && parseIp(answer.data))
            .map((answer) => answer.data);
        }),
      );

      return [...new Set(answers.flat())];
    } catch {
      // Пробуем резервный DNS
    }
  }

  throw new Error("DNS недоступен. Попробуйте ввести IP-адрес");
};

/**
 * Извлечь IP или домен из введённого адреса
 */
const parseTarget = (input: string): string => {
  const address = input.replace(/^\[([^\]]+)\]$/, "$1");

  if (parseIp(address)) return address;

  if (/^[\d.]+$/.test(address)) {
    throw new Error("Введите IPv4 без ведущих нулей, например 10.0.0.1");
  }

  const url = new URL(input.includes("://") ? input : `https://${input}`);

  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password
  ) {
    throw new Error("Введите домен, IP-адрес или ссылку без логина и пароля");
  }

  const host = url.hostname.replace(/^\[|\]$/g, "");

  if (!parseIp(host) && (!host.includes(".") || !/^[a-z0-9.-]+$/i.test(host))) {
    throw new Error("Введите корректный домен или IP-адрес");
  }

  return host;
};

/**
 * Проверить адреса по IP-спискам всех уровней
 */
export const checkAddress = async (input: string): Promise<ICheckResult> => {
  const target = parseTarget(input.trim());
  const ips = parseIp(target) ? [target] : await resolveDomain(target);

  if (!ips.length) throw new Error("У домена нет адресов A или AAAA");

  const addresses = await Promise.all(
    ips.slice(0, CHECK_LIMIT).map(async (ip) => {
      const { bits, value } = parseIp(ip)!;
      const tiers = await Promise.all(
        TIERS.map(async ({ id }) => {
          const list = await loadRanges(id, bits);

          return [id, findRange(list, value)] as const;
        }),
      );

      return { ip, tiers: Object.fromEntries(tiers) };
    }),
  );

  return { total: ips.length, addresses };
};
