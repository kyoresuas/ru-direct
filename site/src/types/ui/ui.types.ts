export interface ISearchProps {
  id: string;
  controls: string;
  placeholder: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

export interface IIconProps {
  name: string;
}

export type IAppIconProps =
  { client: string; service?: never } | { service: string; client?: never };

export interface ICopyButtonProps {
  label: string;
  text: string | (() => string);
  className?: string;
  icon?: string;
  disabled?: boolean;
  mobileShare?: boolean;
}

export interface IHeaderProps {
  custom: boolean;
  onChange: (custom: boolean) => void;
}

export interface ISkeletonProps {
  field:
    | "stars"
    | "hint"
    | "count"
    | "file"
    | "date"
    | "client"
    | "status"
    | "chosen";
}
