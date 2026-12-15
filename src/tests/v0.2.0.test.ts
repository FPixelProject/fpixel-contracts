import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  CONTRACT_VERSION,
  createValidators,
  type CloudWorld,
  type ControllerBinding,
  type CrossPlayParty,
} from "../index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const examplesDir = path.join(repoRoot, "examples", "v0.2.0");

function readExample<T>(filename: string): T {
  return JSON.parse(fs.readFileSync(path.join(examplesDir, filename), "utf8")) as T;
}

test("CONTRACT_VERSION is 0.2.0 and all example payloads validate", () => {
  assert.equal(CONTRACT_VERSION, "0.2.0");
  const validators = createValidators();

  const cw = readExample<CloudWorld>("cloud-world.example.json");
  const party = readExample<CrossPlayParty>("cross-play-party.example.json");
  const ctrl = readExample<ControllerBinding>("controller-binding.example.json");

  assert.equal(validators.validateCloudWorld(cw), true);
  assert.equal(validators.validateCrossPlayParty(party), true);
  assert.equal(validators.validateControllerBinding(ctrl), true);
});

test("CloudWorld schema enforces valid states, roles, storage bounds, and no extra fields", () => {
  const { validateCloudWorld } = createValidators();
  const base = readExample<CloudWorld>("cloud-world.example.json");

  // All 4 valid states
  for (const state of ["sleeping", "starting", "active", "saving"] as const) {
    assert.equal(validateCloudWorld({ ...base, state }), true);
  }

  // Invalid state
  assert.equal(validateCloudWorld({ ...base, state: "archived" }), false);

  // Invalid member role
  assert.equal(
    validateCloudWorld({
      ...base,
      members: [{ fpixel_uuid: base.owner_fpixel_uuid, role: "admin" }],
    }),
    false,
  );

  // Negative storage_size_bytes
  assert.equal(validateCloudWorld({ ...base, storage_size_bytes: -1 }), false);

  // idle_sleep_seconds below minimum (30)
  assert.equal(validateCloudWorld({ ...base, idle_sleep_seconds: 5 }), false);

  // Extra undeclared property
  assert.equal(validateCloudWorld({ ...base, unknown_prop: true }), false);
});

test("CrossPlayParty schema validates mixed platforms/input modes and rejects invalid entries", () => {
  const { validateCrossPlayParty } = createValidators();
  const base = readExample<CrossPlayParty>("cross-play-party.example.json");

  // Valid with null active_world_id and all 3 platforms & input modes
  assert.equal(
    validateCrossPlayParty({
      ...base,
      active_world_id: null,
      members: [
        {
          fpixel_uuid: base.leader_fpixel_uuid,
          platform: "v3_pc",
          input_mode: "keyboard_mouse",
        },
        {
          fpixel_uuid: "01941234-9999-7abc-8def-0123456789cd",
          platform: "java",
          input_mode: "keyboard_mouse",
        },
        {
          fpixel_uuid: "01941234-8888-7abc-8def-0123456789ef",
          platform: "bedrock",
          input_mode: "touch",
        },
      ],
    }),
    true,
  );

  // Unknown platform
  assert.equal(
    validateCrossPlayParty({
      ...base,
      members: [
        {
          fpixel_uuid: base.leader_fpixel_uuid,
          platform: "switch_homebrew",
          input_mode: "controller",
        },
      ],
    }),
    false,
  );

  // Unknown input_mode
  assert.equal(
    validateCrossPlayParty({
      ...base,
      members: [
        {
          fpixel_uuid: base.leader_fpixel_uuid,
          platform: "v3_pc",
          input_mode: "vr_wand",
        },
      ],
    }),
    false,
  );

  // Empty members array
  assert.equal(validateCrossPlayParty({ ...base, members: [] }), false);
});

test("ControllerBinding schema enforces deadzones [0.0..1.0], layout, aim_curve, and non-empty bindings", () => {
  const { validateControllerBinding } = createValidators();
  const base = readExample<ControllerBinding>("controller-binding.example.json");

  // All valid layouts and aim curves
  for (const layout of ["xbox", "playstation", "nintendo", "generic"] as const) {
    for (const aim_curve of ["linear", "exponential", "dynamic"] as const) {
      assert.equal(validateControllerBinding({ ...base, layout, aim_curve }), true);
    }
  }

  // Deadzone > 1.0 or < 0.0 rejected
  assert.equal(validateControllerBinding({ ...base, deadzone_left: 1.05 }), false);
  assert.equal(validateControllerBinding({ ...base, deadzone_right: -0.01 }), false);

  // Invalid layout & invalid aim_curve
  assert.equal(validateControllerBinding({ ...base, layout: "atari" }), false);
  assert.equal(validateControllerBinding({ ...base, aim_curve: "cubic" }), false);

  // Empty bindings map rejected
  assert.equal(validateControllerBinding({ ...base, bindings: {} }), false);

  // Extra property rejected
  assert.equal(validateControllerBinding({ ...base, extra: 123 }), false);
});
