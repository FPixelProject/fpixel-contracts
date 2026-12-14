---@meta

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

---Cross-device input preferences synced with the FPixel account.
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

---Hardware- and display-bound settings scoped to a single PC installation.
---@class DeviceSpecificPreferences
---@field device_id string
---@field device_name? string
---@field os PlatformOS
---@field resolution ResolutionPreferences
---@field gpu GpuPreferences
---@field fps_limit integer Target frame rate cap (30..1000), or 0 for uncapped.

---Player preferences strictly split into cross-device account_wide settings and local device_specific settings.
---@class UserPreferences
---@field fpixel_uuid UUID
---@field schema_version SemVer
---@field updated_at IsoDateTime
---@field account_wide AccountWidePreferences
---@field device_specific DeviceSpecificPreferences
