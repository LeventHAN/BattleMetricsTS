import assert from "node:assert/strict";
import http from "node:http";
import { test } from "node:test";
import { BattleMetrics, BattleMetricsError, createIdentifierDocument, jsonApi } from "../../src/index";
import { createMockFetch } from "../helpers/mock-fetch";

test("raw request returns response data and sends auth headers", async () => {
  const { calls, fetch } = createMockFetch({ body: { data: { type: "game", id: "squad" } } });
  const bm = new BattleMetrics({ fetch, token: "test-token" });

  const result = await bm.get("/games/squad", { include: "server" });

  assert.deepEqual(result, { data: { type: "game", id: "squad" } });
  assert.equal(calls[0]?.method, "GET");
  assert.equal(calls[0]?.headers.get("authorization"), "Bearer test-token");
  assert.equal(new URL(calls[0]?.url ?? "").searchParams.get("include"), "server");
});

test("request normalizes BattleMetrics JSON:API errors", async () => {
  const { fetch } = createMockFetch({
    body: {
      errors: [{ code: "forbidden", detail: "Missing scope", status: "403", title: "Forbidden" }]
    },
    status: 403
  });
  const bm = new BattleMetrics({ fetch });

  await assert.rejects(
    () => bm.bans.list(),
    (error: unknown) => {
      assert.ok(error instanceof BattleMetricsError);
      assert.equal(error.status, "403");
      assert.equal(error.detail, "Missing scope");
      assert.equal(error.code, "forbidden");
      return true;
    }
  );
});

test("debug mode logs response payloads", async () => {
  const logs: unknown[][] = [];
  const { fetch } = createMockFetch({ body: { data: { type: "game", id: "squad" } } });
  const bm = new BattleMetrics({
    debug: true,
    debugLogger: (...args) => logs.push(args),
    fetch
  });

  await bm.games.info({ gameId: "squad" });

  assert.equal(logs.length, 1);
  assert.equal(logs[0]?.[0], "[BattleMetrics debug]");
  assert.equal((logs[0]?.[1] as Record<string, unknown>).method, "GET");
  assert.equal((logs[0]?.[1] as Record<string, unknown>).status, 200);
});

test("jsonApi and createIdentifierDocument build typed JSON:API request bodies", () => {
  assert.deepEqual(jsonApi("server", { name: "Example" }, undefined, 123), {
    data: { attributes: { name: "Example" }, id: "123", type: "server" }
  });
  assert.deepEqual(createIdentifierDocument("steamID", ["1", "2"]), {
    data: [
      { attributes: { identifier: "1", type: "steamID" }, type: "identifier" },
      { attributes: { identifier: "2", type: "steamID" }, type: "identifier" }
    ]
  });
});

test("fetch transport works against a local HTTP server", async () => {
  const server = http.createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on("data", (chunk: Buffer) => chunks.push(chunk));
    request.on("end", () => {
      response.setHeader("content-type", "application/json");
      response.end(JSON.stringify({
        data: {
          attributes: {
            authorization: request.headers.authorization,
            body: Buffer.concat(chunks).toString("utf8"),
            method: request.method,
            url: request.url
          },
          id: "1",
          type: "echo"
        }
      }));
    });
  });

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const address = server.address();
    assert.ok(address && typeof address === "object");
    const bm = new BattleMetrics({ baseUrl: `http://127.0.0.1:${address.port}`, token: "native-token" });
    const result = await bm.post<{ data: { attributes: { authorization: string; body: string; method: string; url: string } } }>(
      "/native",
      { hello: "world" },
      { page: { size: 1 } }
    );

    assert.equal(result.data.attributes.method, "POST");
    assert.equal(result.data.attributes.url, "/native?page%5Bsize%5D=1");
    assert.equal(result.data.attributes.authorization, "Bearer native-token");
    assert.equal(result.data.attributes.body, JSON.stringify({ hello: "world" }));
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
