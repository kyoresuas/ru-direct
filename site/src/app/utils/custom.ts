import { unique } from "@/utils/primitive";
import { FormatsContract } from "@/contracts/formats";
import { IpFamily, type TierId } from "@/types/shared";
import { CUSTOM_WRITERS } from "@/app/constants/custom";
import { FORMAT_WRITERS } from "@/services/formats/writers";
import type { IService, ListFormat } from "@/types/services";
import { FormatId, type IFormatInput } from "@/types/formats";
import {
  parseCidr,
  bigIntToIp,
  BOGON_CIDRS,
  countIntersecting,
} from "@/helpers/cidr";

/**
 * Выбрать поддерживаемые клиентом семейства адресов
 */
const selectNetworks = (services: IService[], format: ListFormat) => {
  const id = CUSTOM_WRITERS[format];
  const target = FormatsContract.find((item) => item.id === id);

  if (!target) throw new Error("Неизвестный формат списка");

  const use4 = id !== FormatId.IPV6;
  const use6 = target.ipv6 || id === FormatId.MIKROTIK;
  const missing = services.filter(
    ({ ipv4, ipv6 }) => !(use4 && ipv4.length) && !(use6 && ipv6.length),
  );
  const ipv4 = use4 ? unique(services.flatMap((item) => item.ipv4)) : [];
  const ipv6 = use6 ? unique(services.flatMap((item) => item.ipv6)) : [];

  return { target, ipv4, ipv6, missing };
};

/**
 * Подсети и пропущенные сервисы для счётчика
 */
export const getNetworks = (services: IService[], format: ListFormat) => {
  const { ipv4, ipv6, missing } = selectNetworks(services, format);

  return { cidrs: [...ipv4, ...ipv6], missing };
};

/**
 * Проверить семейство и каноническую запись подсетей
 */
const validateNetworks = (networks: string[], family: IpFamily) => {
  for (const raw of networks) {
    const cidr = parseCidr(raw);

    if (
      !cidr ||
      cidr.family !== family ||
      raw !== `${bigIntToIp(cidr.start, family)}/${cidr.prefix}`
    ) {
      throw new Error("В каталоге есть некорректная подсеть");
    }
  }

  if (countIntersecting(networks, BOGON_CIDRS)) {
    throw new Error("В каталоге есть зарезервированные адреса");
  }
};

/**
 * Закодировать длину или префикс protobuf
 */
const varint = (value: number) => {
  const bytes: number[] = [];

  while (value >= 128) {
    bytes.push((value & 0x7f) | 0x80);
    value >>>= 7;
  }

  return [...bytes, value];
};

/**
 * Собрать geoip.dat с одним тегом без Node.js Buffer
 */
const buildGeoip = ({ tier, ipv4, ipv6 }: IFormatInput) => {
  const tag = new TextEncoder().encode(tier.toUpperCase());
  const entry = [0x0a, tag.length, ...tag];

  for (const raw of [...ipv4, ...ipv6]) {
    const { family, start, prefix } = parseCidr(raw)!;
    const ip = new Uint8Array(family === IpFamily.V4 ? 4 : 16);
    let value = start;

    for (let i = ip.length - 1; i >= 0; i--) {
      ip[i] = Number(value & 0xffn);
      value >>= 8n;
    }

    const cidr = [0x0a, ip.length, ...ip, 0x10, ...varint(prefix)];

    entry.push(0x12, cidr.length, ...cidr);
  }

  return new Uint8Array([0x0a, ...varint(entry.length), ...entry]);
};

/**
 * Сформировать файл из подсетей выбранных сервисов
 */
export const buildList = (services: IService[], format: ListFormat) => {
  const { target, ipv4, ipv6 } = selectNetworks(services, format);

  if (!ipv4.length && !ipv6.length)
    throw new Error("Нет подсетей для выгрузки");

  validateNetworks(ipv4, IpFamily.V4);
  validateNetworks(ipv6, IpFamily.V6);

  const input: IFormatInput = {
    tier: "ru-custom" as TierId,
    title: "ru-custom",
    ipv4,
    ipv6,
    domains: [],
    domainIps: new Map(),
    generatedAt: new Date().toISOString(),
  };
  const name = target.file(input.tier);
  const type = target.contentType;

  if (target.id === FormatId.GEOIP) {
    return new File([buildGeoip(input)], name, { type });
  }

  const writer = FORMAT_WRITERS[target.id];

  if (!writer) throw new Error("Формат недоступен для выгрузки");

  const { content } = writer(input, name);

  if (typeof content !== "string") throw new Error("Не удалось собрать список");

  if (target.id === FormatId.MIKROTIK) {
    const extra = FORMAT_WRITERS[FormatId.MIKROTIK_IPV6]!(input, name);

    return new File([content, "\n", String(extra.content)], name, { type });
  }

  return new File([content], name, { type });
};
