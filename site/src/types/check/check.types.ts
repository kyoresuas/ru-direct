export interface IParsedIp {
  bits: 32 | 128;
  value: bigint;
}

export interface IRange {
  start: bigint;
  end: bigint;
  cidr: string;
}

export interface IDohResponse {
  Status: number;
  Answer?: { type: number; data: string }[];
}

export interface ICheckResult {
  total: number;
  addresses: {
    ip: string;
    tiers: Record<string, string | null>;
  }[];
}
