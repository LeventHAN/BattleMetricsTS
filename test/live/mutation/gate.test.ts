import assert from "node:assert/strict";
import { test } from "node:test";

const enabled = process.env.BM_ENABLE_MUTATION_TESTS === "true";
const confirmed = process.env.BM_CONFIRM_MUTATION_TESTS === "I_UNDERSTAND_THIS_MUTATES_BATTLEMETRICS";

test("live mutation tests require an explicit double gate", { skip: !enabled }, () => {
  assert.equal(confirmed, true, "Set BM_CONFIRM_MUTATION_TESTS=I_UNDERSTAND_THIS_MUTATES_BATTLEMETRICS to run live mutation tests.");
});
