import type { IsoDateTime, UUID } from "./common";

/**
 * Canonical FPixel v3 player account identity, independent of Mojang/Paper or legacy v2 state.
 */
export interface FPixelAccount {
  fpixel_uuid: UUID;
  username: string;
  email: string;
  created_at: IsoDateTime;
  updated_at?: IsoDateTime;
}
