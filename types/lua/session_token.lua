---@meta

---@alias TokenType '"Bearer"'

---Authenticated FPixel v3 session token issued to a PC client device.
---@class SessionToken
---@field token_id UUID
---@field fpixel_uuid UUID
---@field token_type TokenType
---@field access_token string
---@field scopes string[]
---@field device_id string
---@field os PlatformOS
---@field issued_at IsoDateTime
---@field expires_at IsoDateTime
---@field refresh_token_id? UUID | nil
---@field revoked_at? IsoDateTime | nil
