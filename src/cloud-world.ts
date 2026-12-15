import type { IsoDateTime, UUID } from "./common.js";

/** Lifecycle state of a Cloud World instance. */
export type CloudWorldState = "sleeping" | "starting" | "active" | "saving";

/** Permission role of a player inside a Cloud World. */
export type CloudWorldRole = "owner" | "builder" | "visitor";

/** Common Cloud World template identifiers (extensible via string). */
export type CloudWorldTemplateId =
  | "survival_base"
  | "void_arena"
  | "creative_plot"
  | (string & {});

export interface CloudWorldMember {
  fpixel_uuid: UUID;
  role: CloudWorldRole;
  added_at?: IsoDateTime;
}

/**
 * On-demand, sleep-capable personal or shared v3 server world managed by the FPixel v3 orchestrator.
 */
export interface CloudWorld {
  world_id: UUID;
  owner_fpixel_uuid: UUID;
  name: string;
  description?: string;
  template_id: CloudWorldTemplateId;
  state: CloudWorldState;
  max_players: number;
  /** Seconds of zero connected players before automatic save & sleep (default 300). */
  idle_sleep_seconds: number;
  members: CloudWorldMember[];
  storage_size_bytes: number;
  last_active_at: IsoDateTime;
  created_at?: IsoDateTime;
}
