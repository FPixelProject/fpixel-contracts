import type { IsoDateTime } from "./common.js";

export type ControllerLayout = "xbox" | "playstation" | "nintendo" | "generic";
export type AimCurve = "linear" | "exponential" | "dynamic";

/** Core gameplay actions bound across FPixel v3 controller profiles. */
export type StandardControllerAction =
  | "jump"
  | "attack"
  | "use_item"
  | "sprint"
  | "sneak"
  | "hotbar_next"
  | "hotbar_prev"
  | "radial_menu";

export type ControllerBindingsMap = Partial<Record<StandardControllerAction, string>> &
  Record<string, string>;

/**
 * Controller input profile with stick deadzones, aim curve, haptics,
 * and action-to-button mappings for FPixel v3.
 */
export interface ControllerBinding {
  profile_name: string;
  layout: ControllerLayout;
  /** Left stick deadzone in [0.0, 1.0]. */
  deadzone_left: number;
  /** Right stick deadzone in [0.0, 1.0]. */
  deadzone_right: number;
  sensitivity_x: number;
  sensitivity_y: number;
  aim_curve: AimCurve;
  vibration_enabled: boolean;
  invert_y?: boolean;
  trigger_threshold?: number;
  bindings: ControllerBindingsMap;
  updated_at?: IsoDateTime;
}
