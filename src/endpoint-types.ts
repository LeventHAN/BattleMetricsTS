import type { Endpoint, EndpointKey, EndpointNamespace, NamespaceName } from "./endpoints";
import type {
  BattleMetricsQuery,
  BattleMetricsResourceType,
  JsonApiListDocument,
  JsonApiRequestBody,
  JsonApiRequestDocument,
  JsonApiRequestResource,
  JsonApiResource,
  JsonApiSingleDocument,
  JsonObject,
  LowLevelRequestOptions,
  PerRequestOptions
} from "./types";

export type PathParamValue = string | number;

export type Simplify<T> = { [K in keyof T]: T[K] } & {};

export interface BanAttributes extends JsonObject {
  autoAddEnabled?: boolean;
  expires?: string | null;
  nativeEnabled?: boolean;
  note?: string;
  reason?: string;
  timestamp?: string;
}

export interface GameAttributes extends JsonObject {
  name?: string;
  slug?: string;
}

export interface OrganizationAttributes extends JsonObject {
  name?: string;
  plan?: string;
}

export interface PlayerAttributes extends JsonObject {
  createdAt?: string;
  name?: string;
  updatedAt?: string;
}

export interface PlayerFlagAttributes extends JsonObject {
  color?: string;
  description?: string;
  name?: string;
}

export interface PlayerNoteAttributes extends JsonObject {
  note?: string;
  timestamp?: string;
}

export interface ReservedSlotAttributes extends JsonObject {
  identifier?: string;
  identifierType?: string;
}

export interface ServerAttributes extends JsonObject {
  address?: string | null;
  country?: string | null;
  details?: JsonObject;
  game?: string;
  ip?: string;
  maxPlayers?: number;
  name?: string;
  players?: number;
  port?: number;
  private?: boolean;
  rank?: number;
  status?: string;
}

export interface SessionAttributes extends JsonObject {
  firstTime?: boolean;
  start?: string;
  stop?: string | null;
}

export type ResourceAttributes<TType extends BattleMetricsResourceType> =
  TType extends "ban" ? BanAttributes :
  TType extends "game" ? GameAttributes :
  TType extends "organization" ? OrganizationAttributes :
  TType extends "player" ? PlayerAttributes :
  TType extends "player-flag" | "playerFlag" ? PlayerFlagAttributes :
  TType extends "player-note" | "playerNote" ? PlayerNoteAttributes :
  TType extends "reserved-slot" | "reservedSlot" ? ReservedSlotAttributes :
  TType extends "server" ? ServerAttributes :
  TType extends "session" ? SessionAttributes :
  JsonObject;

export type BattleMetricsResource<TType extends BattleMetricsResourceType = BattleMetricsResourceType> =
  JsonApiResource<TType, ResourceAttributes<TType>>;

export type EndpointByKey<K extends EndpointKey> = Extract<Endpoint, { key: K }>;
export type EndpointMethodName<K extends EndpointKey> = EndpointByKey<K>["methodName"];
export type EndpointHttpMethod<K extends EndpointKey> = EndpointByKey<K>["httpMethod"];
export type EndpointPathParams<K extends EndpointKey> = {
  [P in EndpointByKey<K>["params"][number]]: PathParamValue;
};

export type EndpointBodyInput<K extends EndpointKey> =
  EndpointByKey<K>["body"] extends true ? { body: EndpointRequestBody<K> } : { body?: never };

export type EndpointQuery<K extends EndpointKey> = K extends "bans.export"
  ? BattleMetricsQuery & { format?: "csv" | "json" }
  : BattleMetricsQuery;

export type EndpointRequestBody<K extends EndpointKey> =
  K extends
    | "players.matchIdentifiers"
    | "players.quickMatchIdentifiers"
    | "playerIdentifiers.match"
    | "playerIdentifiers.quickMatch"
    ? JsonApiRequestDocument<JsonApiRequestResource<"identifier"> | readonly JsonApiRequestResource<"identifier">[]>
    : JsonApiRequestBody;

export type EndpointInput<K extends EndpointKey> = Simplify<
  EndpointPathParams<K> &
    EndpointBodyInput<K> & {
      query?: EndpointQuery<K>;
    } & PerRequestOptions
>;

type RequiredEndpointKeys<K extends EndpointKey> =
  | EndpointByKey<K>["params"][number]
  | (EndpointByKey<K>["body"] extends true ? "body" : never);

export type EndpointResourceType<K extends EndpointKey> =
  K extends "gameFeatures.options" ? "gameFeatureOption" :
  K extends "commandsActivity.list" | "stats.commandActivity" ? "commandStat" :
  K extends "dataPoints.list" ? "metric" :
  K extends "organizations.playerStats" | "stats.organizationPlayers" ? "stat" :
  K extends "playerIdentifiers.match" | "playerIdentifiers.quickMatch" | "players.matchIdentifiers" | "players.quickMatchIdentifiers" ? "player" :
  K extends "playerIdentifiers.related" | "players.relatedIdentifiers" ? "identifier" :
  K extends "playerQueryResults.runRelatedPlayerQuery" | "playerQueryResults.runSavedRelatedPlayerQuery" ? "playerQueryResult" :
  K extends "serverGroups.rankHistory" ? "serverGroup" :
  ResourceTypeForNamespace<EndpointByKey<K>["namespace"]>;

type ResourceTypeForNamespace<N extends EndpointNamespace> =
  N extends "bans" ? "ban" :
  N extends "banListExemptions" ? "banListExemption" :
  N extends "banListInvites" ? "banListInvite" :
  N extends "banLists" ? "banList" :
  N extends "coplay" ? "session" :
  N extends "gameFeatures" ? "gameFeature" :
  N extends "games" ? "game" :
  N extends "nativeBans" ? "nativeBan" :
  N extends "organizationFriends" ? "organizationFriend" :
  N extends "organizations" ? "organization" :
  N extends "playerFlags" ? "playerFlag" :
  N extends "playerNotes" ? "playerNote" :
  N extends "playerQueryResults" ? "playerQueryResult" :
  N extends "players" ? "player" :
  N extends "relatedPlayerQueries" ? "playerQuery" :
  N extends "reservedSlots" ? "reservedSlot" :
  N extends "serverGroups" ? "serverGroup" :
  N extends "servers" ? "server" :
  N extends "sessions" ? "session" :
  N extends "stats" ? "stat" :
  "server";

type ListResponseMethod =
  | "commandActivity"
  | "coplay"
  | "details"
  | "downtimeHistory"
  | "firstTimeHistory"
  | "groupRankHistory"
  | "leaderboard"
  | "list"
  | "listForPlayer"
  | "listOrganizations"
  | "outageHistory"
  | "organizationPlayers"
  | "playerCountHistory"
  | "playerStats"
  | "rankHistory"
  | "related"
  | "relatedIdentifiers"
  | "runRelatedPlayerQuery"
  | "runSavedRelatedPlayerQuery"
  | "sessionHistory"
  | "timePlayedHistory"
  | "uniquePlayerHistory";

export type EndpointResponse<K extends EndpointKey> =
  K extends "bans.export" ? string :
  K extends "playerFlags.removeFromPlayer" ? JsonApiSingleDocument<BattleMetricsResource<EndpointResourceType<K>>> :
  EndpointHttpMethod<K> extends "DELETE" ? void :
  EndpointMethodName<K> extends ListResponseMethod
    ? JsonApiListDocument<BattleMetricsResource<EndpointResourceType<K>>>
    : JsonApiSingleDocument<BattleMetricsResource<EndpointResourceType<K>>>;

export type EndpointFunction<K extends EndpointKey> =
  [RequiredEndpointKeys<K>] extends [never]
    ? (input?: EndpointInput<K>) => Promise<EndpointResponse<K>>
    : (input: EndpointInput<K>) => Promise<EndpointResponse<K>>;

export type EndpointKeyByNamespace<N extends NamespaceName> =
  Extract<Endpoint, { namespace: N }> extends never ? never : Extract<Endpoint, { namespace: N }>["key"];

export type NamespaceClient<N extends NamespaceName> = {
  request: <TResponse = unknown>(method: string, path: string, options?: LowLevelRequestOptions) => Promise<TResponse>;
} & {
  [E in Extract<Endpoint, { namespace: N }> as E["methodName"]]: EndpointFunction<E["key"]>;
};

export type BattleMetricsNamespaces = {
  [N in NamespaceName]: NamespaceClient<N>;
};
