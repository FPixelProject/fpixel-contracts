import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020Module, { type ValidateFunction } from "ajv/dist/2020.js";
import addFormatsModule from "ajv-formats";
import type {
  FPixelAccount,
  LinkedClient,
  SessionToken,
  UserPreferences,
  YggdrasilProfile,
} from "./account.js";
import type { CloudWorld } from "./cloud-world.js";
import type { ControllerBinding } from "./controller-binding.js";
import type { CrossPlayParty } from "./cross-play-party.js";

const Ajv2020 = Ajv2020Module as unknown as typeof Ajv2020Module.default;
const addFormats = addFormatsModule as unknown as (ajv: InstanceType<typeof Ajv2020>) => void;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultSchemasV020Dir = path.resolve(__dirname, "../schemas/v0.2.0");

export interface ContractValidators {
  schemaDir: string;
  validateFPixelAccount: ValidateFunction<FPixelAccount>;
  validateLinkedClient: ValidateFunction<LinkedClient>;
  validateUserPreferences: ValidateFunction<UserPreferences>;
  validateSessionToken: ValidateFunction<SessionToken>;
  validateYggdrasilProfile: ValidateFunction<YggdrasilProfile>;
  validateCloudWorld: ValidateFunction<CloudWorld>;
  validateCrossPlayParty: ValidateFunction<CrossPlayParty>;
  validateControllerBinding: ValidateFunction<ControllerBinding>;
}

function readSchema(dir: string, filename: string): Record<string, unknown> {
  return JSON.parse(fs.readFileSync(path.join(dir, filename), "utf8")) as Record<string, unknown>;
}

export function createValidators(schemaDir = defaultSchemasV020Dir): ContractValidators {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);

  const files = [
    "common.schema.json",
    "fpixel-account.schema.json",
    "linked-client.schema.json",
    "user-preferences.schema.json",
    "session-token.schema.json",
    "yggdrasil-profile.schema.json",
    "cloud-world.schema.json",
    "cross-play-party.schema.json",
    "controller-binding.schema.json",
  ];

  for (const file of files) {
    const schema = readSchema(schemaDir, file);
    ajv.addSchema(schema, `https://contracts.fpixel.net/v0.2.0/${file}`);
    ajv.addSchema(schema, `./${file}`);
  }

  const get = <T>(file: string): ValidateFunction<T> => {
    const fn = ajv.getSchema<T>(`https://contracts.fpixel.net/v0.2.0/${file}`);
    if (!fn) {
      throw new Error(`Missing compiled validator for ${file}`);
    }
    return fn;
  };

  return {
    schemaDir,
    validateFPixelAccount: get<FPixelAccount>("fpixel-account.schema.json"),
    validateLinkedClient: get<LinkedClient>("linked-client.schema.json"),
    validateUserPreferences: get<UserPreferences>("user-preferences.schema.json"),
    validateSessionToken: get<SessionToken>("session-token.schema.json"),
    validateYggdrasilProfile: get<YggdrasilProfile>("yggdrasil-profile.schema.json"),
    validateCloudWorld: get<CloudWorld>("cloud-world.schema.json"),
    validateCrossPlayParty: get<CrossPlayParty>("cross-play-party.schema.json"),
    validateControllerBinding: get<ControllerBinding>("controller-binding.schema.json"),
  };
}
