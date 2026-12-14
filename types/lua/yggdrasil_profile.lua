---@meta

---@alias YggdrasilSkinModel '"default"' | '"slim"'

---@class YggdrasilProperty
---@field name string
---@field value string
---@field signature? string

---@class YggdrasilTextureAsset
---@field url string

---@class YggdrasilSkinMetadata
---@field model YggdrasilSkinModel

---@class YggdrasilSkinAsset : YggdrasilTextureAsset
---@field metadata? YggdrasilSkinMetadata

---@class YggdrasilTexturesMap
---@field SKIN? YggdrasilSkinAsset
---@field CAPE? YggdrasilTextureAsset

---Decoded JSON payload of the base64-encoded 'textures' property.
---@class YggdrasilTexturesPayload
---@field timestamp integer
---@field profileId CompactUUID
---@field profileName string
---@field textures YggdrasilTexturesMap

---FPixel-issued Yggdrasil-compatible profile payload for game session/skin resolution without Mojang coupling.
---@class YggdrasilProfile
---@field id CompactUUID Hyphen-stripped fpixel_uuid in 32-char lowercase hex.
---@field name string
---@field properties YggdrasilProperty[]
---@field profileActions? string[]
