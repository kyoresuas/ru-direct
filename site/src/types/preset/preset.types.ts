export interface IPresetTier {
  id: string;
  title: string;
  limit: number | null;
  hint: string;
}

export interface IPresetFormat {
  title: string;
  file: (tier: string) => string;
}

export interface IPresetClient extends IPresetFormat {
  id: string;
  apps: string;
  steps: string[];
  extra?: IPresetFormat[];
  snippet?: ((tier: string, url: string) => string) | null;
}

export interface IPresetVariant extends Partial<IPresetClient> {
  id: string;
  base: string;
  title: string;
  apps: string;
}

export interface IPresetSelection {
  client: string;
  tier: string;
}

export interface IPresetFile {
  name: string;
  sha256: string;
}

export interface IPresetManifest {
  generatedAt: string;
  tiers: Record<
    string,
    {
      services: number;
      ipv4: number;
      files: IPresetFile[];
    }
  >;
  shared: IPresetFile[];
}

export interface IPresetRelease {
  manifest: IPresetManifest;
  date: string;
  stale: boolean;
}

export interface IClientPickerProps {
  client: IPresetClient;
  onSelect: (client: IPresetClient) => void;
}

export interface IInstructionsProps {
  client: IPresetClient;
  tier: IPresetTier;
  link: string;
}
