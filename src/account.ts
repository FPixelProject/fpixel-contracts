import type { CompactUUID, IsoDateTime, PlatformOS, SemVer, UUID } from "./common.js";

export interface FPixelAccount {
  fpixel_uuid: UUID;
  username: string;
  email: string;
  created_at: IsoDateTime;
  updated_at?: IsoDateTime;
}

export type LegacyClientType = "java" | "bedrock";
export type LegacySource = "fpixel_v2" | "manual_link";

export interface LinkedClient {
  link_id: UUID;
  fpixel_uuid: UUID;
  client_type: LegacyClientType;
  external_id: string;
  external_username: string;
  legacy_source: LegacySource;
  created_at: IsoDateTime;
  verified_at?: IsoDateTime | null;
}

export type KeybindsMap = Record<string, string>;

export interface MousePreferences {
  sensitivity: number;
  invert_y: boolean;
  raw_input: boolean;
  dpi_scale?: number;
}

export type ControllerMappingsMap = Record<string, string>;

export interface ControllerPreferences {
  enabled: boolean;
  sensitivity: number;
  deadzone: number;
  invert_y: boolean;
  mappings: ControllerMappingsMap;
}

export interface AccountWidePreferences {
  keybinds: KeybindsMap;
  mouse: MousePreferences;
  controller: ControllerPreferences;
}

export type DisplayMode = "windowed" | "borderless" | "fullscreen";

export interface ResolutionPreferences {
  width: number;
  height: number;
  refresh_rate: number;
  display_mode: DisplayMode;
}

export type GpuRenderer = "auto" | "vulkan" | "metal" | "dx12" | "opengl";

export interface GpuPreferences {
  preferred_adapter: string | null;
  renderer: GpuRenderer;
  vsync: boolean;
}

export interface DeviceSpecificPreferences {
  device_id: string;
  device_name?: string;
  os: PlatformOS;
  resolution: ResolutionPreferences;
  gpu: GpuPreferences;
  fps_limit: number;
}

export interface UserPreferences {
  fpixel_uuid: UUID;
  schema_version: SemVer;
  updated_at: IsoDateTime;
  account_wide: AccountWidePreferences;
  device_specific: DeviceSpecificPreferences;
}

export type TokenType = "Bearer";

export interface SessionToken {
  token_id: UUID;
  fpixel_uuid: UUID;
  token_type: TokenType;
  access_token: string;
  scopes: string[];
  device_id: string;
  os: PlatformOS;
  issued_at: IsoDateTime;
  expires_at: IsoDateTime;
  refresh_token_id?: UUID | null;
  revoked_at?: IsoDateTime | null;
}

export interface YggdrasilProperty {
  name: string;
  value: string;
  signature?: string;
}

export type YggdrasilSkinModel = "default" | "slim";

export interface YggdrasilTextureAsset {
  url: string;
}

export interface YggdrasilSkinAsset extends YggdrasilTextureAsset {
  metadata?: {
    model: YggdrasilSkinModel;
  };
}

export interface YggdrasilTexturesPayload {
  timestamp: number;
  profileId: CompactUUID;
  profileName: string;
  textures: {
    SKIN?: YggdrasilSkinAsset;
    CAPE?: YggdrasilTextureAsset;
  };
}

export interface YggdrasilProfile {
  id: CompactUUID;
  name: string;
  properties: YggdrasilProperty[];
  profileActions?: string[];
}
