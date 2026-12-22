import type { CUSTOM_WRITERS } from "@/app/constants/custom";

export type ListFormat = keyof typeof CUSTOM_WRITERS;

export interface ICustomFormat {
  id: ListFormat;
  title: string;
  icon: string;
  hint?: string;
}

export interface IService {
  name: string;
  tier: string;
  apps?: string[];
  ipv4: string[];
  ipv6: string[];
}

export interface ICategory {
  id: string;
  title: string;
  services: IService[];
}

export interface ICatalogue {
  categories: ICategory[];
}

export interface IBuilderProps extends ICatalogue {
  active: boolean;
}

export interface ISelection {
  format: ListFormat;
  names: string[];
}

export interface ISelectionProps extends ISelection {
  loading: boolean;
  services: IService[];
  onClear: () => void;
  onRemove: (name: string) => void;
  onFormat: (format: ListFormat) => void;
}
