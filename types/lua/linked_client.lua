---@meta

---@alias LegacyClientType '"java"' | '"bedrock"'
---@alias LegacySource '"fpixel_v2"' | '"manual_link"'

---Isolated legacy-migration bridge linking a Java or Bedrock identity (e.g. from FPixel v2) to an FPixelAccount.
---@class LinkedClient
---@field link_id UUID
---@field fpixel_uuid UUID
---@field client_type LegacyClientType
---@field external_id string Mojang UUID (for java) or Xbox XUID (for bedrock).
---@field external_username string
---@field legacy_source LegacySource
---@field created_at IsoDateTime
---@field verified_at? IsoDateTime | nil
