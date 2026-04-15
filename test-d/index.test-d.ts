import { expectError, expectType } from "tsd";
import {
  BattleMetrics,
  type BattleMetricsResource,
  type JsonApiListDocument,
  type JsonApiSingleDocument,
  jsonApi
} from "../dist/index.js";

const bm = new BattleMetrics({ token: "token" });

expectType<Promise<JsonApiSingleDocument<BattleMetricsResource<"server">>>>(bm.servers.info({ serverId: "10281405" }));
expectType<Promise<JsonApiListDocument<BattleMetricsResource<"server">>>>(bm.servers.list({ query: { page: { size: 10 } } }));
expectType<Promise<string>>(bm.bans.export({ query: { format: "csv" } }));
expectType<Promise<void>>(bm.bans.delete({ banId: "1" }));
expectType<Promise<JsonApiSingleDocument<BattleMetricsResource<"playerFlag">>>>(bm.playerFlags.removeFromPlayer({ playerId: "1", playerFlagId: "2" }));

expectError(bm.servers.info({ serverID: "10281405" }));
expectError(bm.nativeBans.forceUpdate({ nativeBanId: "1", body: jsonApi("nativeBan", {}) }));
expectError(bm.organizationFriends.bulkUpdateSettings({ organizationId: "1", body: jsonApi("organizationFriend", {}) }));
expectError(bm.servers.info({ serverId: "10281405", query: { include: ["definitelyBad"] } }));
expectError(bm.servers.info({ serverId: "10281405", query: { fields: { definitelyBad: ["id"] } } }));
expectError(bm.servers.info({ serverId: "10281405", query: { filter: { definitelyBad: "x" } } }));
expectError(jsonApi("not-a-real-resource", {}));
expectError(bm.bans.create({ body: { data: { type: "not-a-real-resource" } } }));
expectError(bm.bans.create({ query: { page: { size: 10 } } }));
