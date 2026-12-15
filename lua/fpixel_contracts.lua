---@meta fpixel_contracts
---Single Source of Truth EmmyLua / LuaLS definitions for FPixel v3 contracts (v0.2.0).
---Drop into LuaLS workspace.library for full autocomplete and type safety in minigame scripts.

---@class FPixelContractsModule
---@field CONTRACT_VERSION string
local FPixelContracts = {
  CONTRACT_VERSION = "0.2.0",
}

-- ============================================================================
-- Common Primitives
-- ============================================================================

---@alias UUID string Canonical lowercase hyphenated UUID v4/v7 identifier.
---@alias CompactUUID string 32-character lowercase hexadecimal UUID without hyphens.
---@alias IsoDateTime string RFC 3339 / ISO-8601 UTC timestamp string.
---@alias SemVer string Semantic Versioning 2.0.0 string.
---@alias PlatformOS '"windows"' | '"macos"' | '"linux"'

-- ============================================================================
-- Account, Legacy Link, Session, Preferences & Yggdrasil (v0.1.0+)
-- ============================================================================

---@class FPixelAccount
---@field fpixel_uuid UUID
---@field username string
---@field email string
---@field created_at IsoDateTime
---@field updated_at? IsoDateTime

---@alias LegacyClientType '"java"' | '"bedrock"'
---@alias LegacySource '"fpixel_v2"' | '"manual_link"'

---@class LinkedClient
---@field link_id UUID
---@field fpixel_uuid UUID
---@field client_type LegacyClientType
---@field external_id string Mojang UUID (java) or decimal Xbox XUID (bedrock).
---@field external_username string
---@field legacy_source LegacySource
---@field created_at IsoDateTime
---@field verified_at? IsoDateTime | nil

---@alias KeybindsMap table<string, string>
---@alias ControllerMappingsMap table<string, string>
---@alias DisplayMode '"windowed"' | '"borderless"' | '"fullscreen"'
---@alias GpuRenderer '"auto"' | '"vulkan"' | '"metal"' | '"dx12"' | '"opengl"'

---@class MousePreferences
---@field sensitivity number
---@field invert_y boolean
---@field raw_input boolean
---@field dpi_scale? number

---@class ControllerPreferences
---@field enabled boolean
---@field sensitivity number
---@field deadzone number
---@field invert_y boolean
---@field mappings ControllerMappingsMap

---@class AccountWidePreferences
---@field keybinds KeybindsMap
---@field mouse MousePreferences
---@field controller ControllerPreferences

---@class ResolutionPreferences
---@field width integer
---@field height integer
---@field refresh_rate integer
---@field display_mode DisplayMode

---@class GpuPreferences
---@field preferred_adapter string | nil
---@field renderer GpuRenderer
---@field vsync boolean

---@class DeviceSpecificPreferences
---@field device_id string
---@field device_name? string
---@field os PlatformOS
---@field resolution ResolutionPreferences
---@field gpu GpuPreferences
---@field fps_limit integer 0 for uncapped, or 30..1000.

---@class UserPreferences
---@field fpixel_uuid UUID
---@field schema_version SemVer
---@field updated_at IsoDateTime
---@field account_wide AccountWidePreferences
---@field device_specific DeviceSpecificPreferences

---@class SessionToken
---@field token_id UUID
---@field fpixel_uuid UUID
---@field token_type '"Bearer"'
---@field access_token string
---@field scopes string[]
---@field device_id string
---@field os PlatformOS
---@field issued_at IsoDateTime
---@field expires_at IsoDateTime
---@field refresh_token_id? UUID | nil
---@field revoked_at? IsoDateTime | nil

---@class YggdrasilProperty
---@field name string
---@field value string
---@field signature? string

---@class YggdrasilProfile
---@field id CompactUUID
---@field name string
---@field properties YggdrasilProperty[]
---@field profileActions? string[]

-- ============================================================================
-- Sprint 3 Contracts: CloudWorld, CrossPlayParty & ControllerBinding (v0.2.0)
-- ============================================================================

---@alias CloudWorldState '"sleeping"' | '"starting"' | '"active"' | '"saving"'
---@alias CloudWorldRole '"owner"' | '"builder"' | '"visitor"'
---@alias CloudWorldTemplateId '"survival_base"' | '"void_arena"' | '"creative_plot"' | string

---@class CloudWorldMember
---@field fpixel_uuid UUID
---@field role CloudWorldRole
---@field added_at? IsoDateTime

---On-demand, sleep-capable personal or shared v3 server world.
---@class CloudWorld
---@field world_id UUID
---@field owner_fpixel_uuid UUID
---@field name string
---@field description? string
---@field template_id CloudWorldTemplateId
---@field state CloudWorldState
---@field max_players integer
---@field idle_sleep_seconds integer Seconds of zero players before sleep (default 300).
---@field members CloudWorldMember[]
---@field storage_size_bytes integer
---@field last_active_at IsoDateTime
---@field created_at? IsoDateTime

---@alias CrossPlayPlatform '"v3_pc"' | '"java"' | '"bedrock"'
---@alias InputMode '"keyboard_mouse"' | '"controller"' | '"touch"'

---@class CrossPlayPartyMember
---@field fpixel_uuid UUID
---@field platform CrossPlayPlatform
---@field input_mode InputMode
---@field joined_at? IsoDateTime

---Cross-platform party state across v3 PC, Java, and Bedrock clients.
---@class CrossPlayParty
---@field party_id UUID
---@field leader_fpixel_uuid UUID
---@field members CrossPlayPartyMember[]
---@field active_world_id UUID | nil
---@field max_size? integer
---@field created_at? IsoDateTime
---@field updated_at? IsoDateTime

---@alias ControllerLayout '"xbox"' | '"playstation"' | '"nintendo"' | '"generic"'
---@alias AimCurve '"linear"' | '"exponential"' | '"dynamic"'
---@alias StandardControllerAction '"jump"' | '"attack"' | '"use_item"' | '"sprint"' | '"sneak"' | '"hotbar_next"' | '"hotbar_prev"' | '"radial_menu"'

---@class ControllerBindingsMap
---@field jump? string
---@field attack? string
---@field use_item? string
---@field sprint? string
---@field sneak? string
---@field hotbar_next? string
---@field hotbar_prev? string
---@field radial_menu? string
---@field [string] string

---Controller input profile with stick deadzones, aim curve, haptics, and button mappings.
---@class ControllerBinding
---@field profile_name string
---@field layout ControllerLayout
---@field deadzone_left number Left stick deadzone in [0.0, 1.0].
---@field deadzone_right number Right stick deadzone in [0.0, 1.0].
---@field sensitivity_x number
---@field sensitivity_y number
---@field aim_curve AimCurve
---@field vibration_enabled boolean
---@field invert_y? boolean
---@field trigger_threshold? number
---@field bindings ControllerBindingsMap
---@field updated_at? IsoDateTime

return FPixelContracts
