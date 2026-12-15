# fpixel-contracts

Single Source of Truth for all **FPixel v3** interface and data contracts across backend services and PC-only clients (`windows`, `macos`, `linux`).

FPixel v3 is built cleanly from the ground up without Mojang/Paper runtime coupling or FPixel v2 hacks. Legacy v2 identities are isolated strictly inside `LinkedClient` for one-way account migration.

## Contracts (`v0.2.0`)

| Contract | JSON Schema (`schemas/v0.2.0/`) | TypeScript (`src/`) | Lua (LuaLS) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `FPixelAccount` | `fpixel-account.schema.json` | `src/account.ts` | `lua/fpixel_contracts.lua` | Canonical FPixel v3 account (`fpixel_uuid`, `username`, `email`, `created_at`). |
| `LinkedClient` | `linked-client.schema.json` | `src/account.ts` | `lua/fpixel_contracts.lua` | Isolated Java/Bedrock legacy-migration link (`fpixel_v2` / `manual_link`). |
| `UserPreferences` | `user-preferences.schema.json` | `src/account.ts` | `lua/fpixel_contracts.lua` | Strict split between `account_wide` and `device_specific`, versioned via `schema_version` and `updated_at`. |
| `SessionToken` | `session-token.schema.json` | `src/account.ts` | `lua/fpixel_contracts.lua` | Authenticated PC client session token (`Bearer`, `scopes`, `device_id`, `os`). |
| `YggdrasilProfile` | `yggdrasil-profile.schema.json` | `src/account.ts` | `lua/fpixel_contracts.lua` | FPixel-issued Yggdrasil-compatible profile & textures boundary. |
| `CloudWorld` | `cloud-world.schema.json` | `src/cloud-world.ts` | `lua/fpixel_contracts.lua` | On-demand sleep-capable personal/shared v3 server world (`sleeping` / `starting` / `active` / `saving`, roles, idle sleep). |
| `CrossPlayParty` | `cross-play-party.schema.json` | `src/cross-play-party.ts` | `lua/fpixel_contracts.lua` | Cross-play party coordinating `v3_pc`, `java`, and `bedrock` members with `input_mode` and `active_world_id`. |
| `ControllerBinding` | `controller-binding.schema.json` | `src/controller-binding.ts` | `lua/fpixel_contracts.lua` | Controller profile (`xbox` / `playstation` / `nintendo` / `generic`, deadzones, `aim_curve`, action bindings). |

*(The `v0.1.0` schemas remain preserved under `schemas/v0.1.0/` and `types/` for existing consumers.)*

## Build & Test

```bash
npm install
npm run build
npm test
```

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
