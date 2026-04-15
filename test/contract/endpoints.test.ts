import assert from "node:assert/strict";
import { test } from "node:test";
import { BattleMetrics, ENDPOINTS, NAMESPACE_NAMES, jsonApi } from "../../src/index";
import type { Endpoint } from "../../src/endpoints";
import { createMockFetch } from "../helpers/mock-fetch";

function inputFor(endpoint: Endpoint): Record<string, unknown> {
  const input: Record<string, unknown> = {
    query: {
      fields: { server: ["id"] },
      filter: { search: "contract-search" },
      include: ["server"],
      page: { size: 1 }
    }
  };

  for (const param of endpoint.params) {
    input[param] = `${param}-value`;
  }

  if (endpoint.body) {
    input.body = jsonApi("server", { contract: endpoint.key });
  }

  return input;
}

function expectedPath(endpoint: Endpoint): string {
  return endpoint.path.replace(/\{([^}]+)\}/g, (_match, name: string) => encodeURIComponent(`${name}-value`));
}

test("all planned namespaces are installed", () => {
  const { fetch } = createMockFetch();
  const bm = new BattleMetrics({ fetch });
  const client = bm as unknown as Record<string, { request?: unknown }>;

  for (const name of NAMESPACE_NAMES) {
    assert.equal(typeof client[name], "object", `${name} namespace should exist`);
    assert.equal(typeof client[name]?.request, "function", `${name}.request should exist`);
  }
});

for (const endpoint of ENDPOINTS) {
  test(`${endpoint.key} maps to ${endpoint.httpMethod} ${endpoint.path}`, async () => {
    const response =
      endpoint.key === "playerFlags.removeFromPlayer"
        ? { body: { data: { id: endpoint.key, type: "playerFlag" } } }
        : endpoint.httpMethod === "DELETE"
        ? { status: 204 }
        : endpoint.key === "bans.export"
          ? { body: "id,reason\n1,test", contentType: "text/csv" }
          : { body: { data: { id: endpoint.key, type: "ok" } } };
    const { calls, fetch } = createMockFetch(response);
    const bm = new BattleMetrics({ fetch, token: "test-token" });
    const namespace = (bm as unknown as Record<string, Record<string, unknown>>)[endpoint.namespace];
    const method = namespace?.[endpoint.methodName] as ((input?: Record<string, unknown>) => Promise<unknown>) | undefined;
    assert.equal(typeof method, "function");
    if (!method) {
      throw new Error(`Missing method ${endpoint.key}`);
    }

    const result = await method(inputFor(endpoint));

    if (endpoint.httpMethod === "DELETE" && endpoint.key !== "playerFlags.removeFromPlayer") {
      assert.equal(result, undefined);
    }

    assert.equal(calls.length, 1);
    const call = calls[0];
    assert.ok(call);
    const url = new URL(call.url);
    assert.equal(call.method, endpoint.httpMethod);
    assert.equal(url.pathname, expectedPath(endpoint));
    assert.equal(url.searchParams.get("include"), "server");
    assert.equal(url.searchParams.get("filter[search]"), "contract-search");
    assert.equal(url.searchParams.get("page[size]"), "1");
    assert.equal(url.searchParams.get("fields[server]"), "id");

    if (endpoint.body) {
      assert.deepEqual(call.body ? JSON.parse(call.body) : undefined, jsonApi("server", { contract: endpoint.key }));
    } else {
      assert.equal(call.body, undefined);
    }
  });
}
