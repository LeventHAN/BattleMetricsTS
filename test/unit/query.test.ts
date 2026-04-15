import assert from "node:assert/strict";
import { test } from "node:test";
import { buildQuery, interpolatePath, serializeQuery } from "../../src/index";

test("buildQuery supports JSON:API filter, page, fields, include, and date values", () => {
  const start = new Date("2026-01-02T03:04:05.000Z");

  assert.deepEqual(
    buildQuery({
      fields: { server: "name,ip" },
      filter: { at: start, search: "abc" },
      "filter:game": "squad",
      include: "server",
      page: { size: 10 }
    }),
    {
      "fields[server]": "name,ip",
      "filter[at]": "2026-01-02T03:04:05.000Z",
      "filter[game]": "squad",
      "filter[search]": "abc",
      include: "server",
      "page[size]": 10
    }
  );
});

test("serializeQuery repeats array values and encodes bracket keys", () => {
  assert.equal(
    serializeQuery({ "filter[countries][]": ["DE", "US"], include: "server" }),
    "filter%5Bcountries%5D%5B%5D=DE&filter%5Bcountries%5D%5B%5D=US&include=server"
  );
});

test("interpolatePath encodes params and rejects missing required params", () => {
  assert.equal(interpolatePath("/servers/{serverId}", { serverId: "server 1" }), "/servers/server%201");
  assert.throws(() => interpolatePath("/servers/{serverId}", {}), /Missing required path parameter "serverId"/);
});
