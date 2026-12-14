# fpixel-contracts

Single Source of Truth for all **FPixel v3** interface and data contracts across backend services and PC-only clients (`windows`, `macos`, `linux`).

FPixel v3 is built cleanly from the ground up without Mojang/Paper runtime coupling or FPixel v2 hacks. Legacy v2 identities are isolated strictly inside `LinkedClient` for one-way account migration.

## Contracts (`v0.1.0`)

| Contract | JSON Schema | TypeScript | Lua (LuaCATS) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `FPixelAccount` | `schemas/v0.1.0/fpixel-account.schema.json` | `types/ts/fpixel-account.ts` | `types/lua/fpixel_account.lua` | Canonical FPixel v3 account (`fpixel_uuid`, `username`, `email`, `created_at`). |
| `LinkedClient` | `schemas/v0.1.0/linked-client.schema.json` | `types/ts/linked-client.ts` | `types/lua/linked_client.lua` | Isolated Java/Bedrock legacy-migration link (`fpixel_v2` / `manual_link`). |
| `UserPreferences` | `schemas/v0.1.0/user-preferences.schema.json` | `types/ts/user-preferences.ts` | `types/lua/user_preferences.lua` | Strict split between `account_wide` (keybinds, mouse, controller) and `device_specific` (resolution, GPU, FPS limit), versioned via `schema_version` and `updated_at`. |
| `SessionToken` | `schemas/v0.1.0/session-token.schema.json` | `types/ts/session-token.ts` | `types/lua/session_token.lua` | Authenticated PC client session token (`Bearer`, `scopes`, `device_id`, `os`). |
| `YggdrasilProfile` | `schemas/v0.1.0/yggdrasil-profile.schema.json` | `types/ts/yggdrasil-profile.ts` | `types/lua/yggdrasil_profile.lua` | FPixel-issued Yggdrasil-compatible profile & textures boundary using hyphen-stripped `fpixel_uuid`. |

## Semantic Versioning (SemVer) Policy

All contracts follow **SemVer 2.0.0** (`MAJOR.MINOR.PATCH`):

1. **Pre-1.0 (`0.MINOR.PATCH`)**:
   - Used during Sprint 1–N stabilization before production lock-in.
   - `MINOR` (`0.x.0`) may introduce breaking schema changes until `v1.0.0` is tagged.
   - `PATCH` (`0.1.x`) is reserved for documentation, regex/constraint tightening that remains compatible with valid payloads, or non-breaking fixes.
2. **Stable (`1.0.0+`)**:
   - **MAJOR** (`X.0.0`): Removing or renaming fields, narrowing enums/types, adding new required fields, or changing wire formats. Requires a parallel schema directory (e.g. `schemas/v2.0.0/`) and an explicit migration path (e.g. `UserPreferences.schema_version`).
   - **MINOR** (`x.Y.0`): Backward-compatible additions (new optional fields, new enum values where consumers handle unknowns, or new contract files).
   - **PATCH** (`x.y.Z`): Clarifications, example updates, or metadata fixes without changing accepted/rejected payload shapes.
3. **Immutable Releases & Sync Rule**:
   - Every release is tagged as an annotated Git tag `vX.Y.Z` (e.g. `v0.1.0`) and never moved after push.
   - `VERSION`, `schemas/vX.Y.Z/`, `types/ts/common.ts` (`CONTRACT_VERSION`), and `types/lua/init.lua` (`CONTRACT_VERSION`) must always match the release tag.
   - All contract consumers pin to an explicit Git tag (`v0.1.0`) rather than tracking `main` unpinned.
