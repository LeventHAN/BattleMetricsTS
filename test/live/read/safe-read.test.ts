import assert from "node:assert/strict";
import { test } from "node:test";
import { BattleMetrics, createIdentifierDocument } from "../../../src/index";

function hasSecrets(...names: string[]): boolean {
  return names.every((name) => Boolean(process.env[name]));
}

function client(): BattleMetrics {
  return new BattleMetrics({ token: process.env.BM_TOKEN });
}

function assertJsonApiDocument(document: unknown): void {
  assert.ok(document && typeof document === "object");
  assert.ok(Object.prototype.hasOwnProperty.call(document, "data"));
}

test("games.info returns a JSON:API document", { skip: !hasSecrets("BM_TOKEN") }, async () => {
  assertJsonApiDocument(await client().games.info({ gameId: process.env.BM_TEST_GAME ?? "squad" }));
});

test("servers.info returns a JSON:API document", { skip: !hasSecrets("BM_TOKEN", "BM_TEST_SERVER_ID") }, async () => {
  assertJsonApiDocument(await client().servers.info({ serverId: process.env.BM_TEST_SERVER_ID ?? "" }));
});

test("players.info returns a JSON:API document", { skip: !hasSecrets("BM_TOKEN", "BM_TEST_PLAYER_ID") }, async () => {
  assertJsonApiDocument(await client().players.info({ playerId: process.env.BM_TEST_PLAYER_ID ?? "" }));
});

test("players.matchIdentifiers returns a JSON:API document", { skip: !hasSecrets("BM_TOKEN", "BM_TEST_IDENTIFIER_TYPE", "BM_TEST_IDENTIFIER") }, async () => {
  assertJsonApiDocument(await client().players.matchIdentifiers({
    body: createIdentifierDocument(process.env.BM_TEST_IDENTIFIER_TYPE ?? "steamID", process.env.BM_TEST_IDENTIFIER ?? "")
  }));
});
