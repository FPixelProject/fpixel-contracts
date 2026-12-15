import type { IsoDateTime, UUID } from "./common.js";

export type CrossPlayPlatform = "v3_pc" | "java" | "bedrock";
export type InputMode = "keyboard_mouse" | "controller" | "touch";

export interface CrossPlayPartyMember {
  fpixel_uuid: UUID;
  platform: CrossPlayPlatform;
  input_mode: InputMode;
  joined_at?: IsoDateTime;
}

/**
 * Cross-platform party state coordinating v3 PC, Java, and Bedrock players
 * across Cloud Worlds and minigames.
 */
export interface CrossPlayParty {
  party_id: UUID;
  leader_fpixel_uuid: UUID;
  members: CrossPlayPartyMember[];
  active_world_id: UUID | null;
  max_size?: number;
  created_at?: IsoDateTime;
  updated_at?: IsoDateTime;
}
