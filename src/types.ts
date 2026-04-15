export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = { [key: string]: JsonValue };

export type BattleMetricsResourceType =
  | "ban"
  | "banExemption"
  | "banNative"
  | "ban-list"
  | "banList"
  | "ban-list-exemption"
  | "banListExemption"
  | "ban-list-invite"
  | "banListInvite"
  | "command-stat"
  | "commandStat"
  | "coplay"
  | "coplayRelation"
  | "file"
  | "flagPlayer"
  | "game"
  | "game-feature"
  | "gameFeature"
  | "game-feature-option"
  | "gameFeatureOption"
  | "identifier"
  | "metric"
  | "native-ban"
  | "nativeBan"
  | "orgDescription"
  | "orgGroupDescription"
  | "organization"
  | "organization-friend"
  | "organizationFriend"
  | "owner"
  | "player"
  | "player-flag"
  | "playerFlag"
  | "player-note"
  | "playerNote"
  | "player-query"
  | "playerQuery"
  | "player-query-result"
  | "playerQueryResult"
  | "reserved-slot"
  | "reservedSlot"
  | "server"
  | "serverDescription"
  | "serverEvent"
  | "server-group"
  | "serverGroup"
  | "serverUptime"
  | "session"
  | "stat"
  | "user";

export type BattleMetricsWriteResourceType =
  | "ban"
  | "ban-list"
  | "banList"
  | "ban-list-exemption"
  | "banListExemption"
  | "ban-list-invite"
  | "banListInvite"
  | "identifier"
  | "native-ban"
  | "nativeBan"
  | "organization-friend"
  | "organizationFriend"
  | "player-flag"
  | "playerFlag"
  | "player-note"
  | "playerNote"
  | "player-query"
  | "playerQuery"
  | "reserved-slot"
  | "reservedSlot"
  | "server";

export interface JsonApiLinkObject {
  href: string;
  meta?: JsonObject;
}

export type JsonApiLink = string | JsonApiLinkObject | null;

export interface JsonApiLinks {
  self?: JsonApiLink;
  related?: JsonApiLink;
  first?: JsonApiLink;
  last?: JsonApiLink;
  prev?: JsonApiLink;
  next?: JsonApiLink;
  [key: string]: JsonApiLink | undefined;
}

export interface JsonApiResourceIdentifier<TType extends string = string> {
  type: TType;
  id: string;
  meta?: JsonObject;
}

export interface JsonApiRelationship<
  TData extends JsonApiResourceIdentifier | readonly JsonApiResourceIdentifier[] | null =
    | JsonApiResourceIdentifier
    | readonly JsonApiResourceIdentifier[]
    | null
> {
  data?: TData;
  links?: JsonApiLinks;
  meta?: JsonObject;
}

export type JsonApiRelationships = Record<string, JsonApiRelationship>;

export interface JsonApiResource<
  TType extends string = BattleMetricsResourceType,
  TAttributes extends JsonObject = JsonObject,
  TRelationships extends JsonApiRelationships = JsonApiRelationships
> {
  type: TType;
  id: string;
  attributes?: TAttributes;
  relationships?: TRelationships;
  links?: JsonApiLinks;
  meta?: JsonObject;
}

export interface JsonApiRequestResource<
  TType extends string = BattleMetricsWriteResourceType,
  TAttributes extends JsonObject = JsonObject,
  TRelationships extends JsonApiRelationships = JsonApiRelationships
> {
  type: TType;
  id?: string;
  attributes?: TAttributes;
  relationships?: TRelationships;
  meta?: JsonObject;
}

export interface JsonApiDocument<
  TData extends JsonApiResource | readonly JsonApiResource[] | null,
  TIncluded extends JsonApiResource = JsonApiResource
> {
  data: TData;
  included?: readonly TIncluded[];
  links?: JsonApiLinks;
  meta?: JsonObject;
  jsonapi?: JsonObject;
}

export type JsonApiListDocument<TResource extends JsonApiResource = JsonApiResource> = JsonApiDocument<readonly TResource[]>;
export type JsonApiSingleDocument<TResource extends JsonApiResource = JsonApiResource> = JsonApiDocument<TResource>;

export interface JsonApiRequestDocument<
  TResource extends JsonApiRequestResource | readonly JsonApiRequestResource[]
> {
  data: TResource;
  meta?: JsonObject;
}

export type JsonApiRequestBody =
  | JsonApiRequestDocument<JsonApiRequestResource<BattleMetricsWriteResourceType>>
  | JsonApiRequestDocument<readonly JsonApiRequestResource<BattleMetricsWriteResourceType>[]>;

export interface BattleMetricsErrorObject {
  id?: string;
  status?: string;
  code?: string;
  title?: string;
  detail?: string;
  source?: JsonObject;
  meta?: JsonObject;
}

export interface BattleMetricsErrorDocument {
  errors: readonly BattleMetricsErrorObject[];
  meta?: JsonObject;
  links?: JsonApiLinks;
}

export type QueryPrimitive = string | number | boolean | Date;
export type QueryValue = QueryPrimitive | readonly QueryPrimitive[];

export type BattleMetricsInclude =
  | "flagPlayer"
  | "ban"
  | "banList"
  | "exemptions"
  | "flags"
  | "game"
  | "identifier"
  | "identifiers"
  | "invites"
  | "notes"
  | "organization"
  | "organizations"
  | "player"
  | "players"
  | "relationships"
  | "server"
  | "servers"
  | "session"
  | "sessions"
  | "user";

export type BattleMetricsField =
  | "address"
  | "accepted"
  | "action"
  | "active"
  | "addedAt"
  | "autoAddEnabled"
  | "clearanceLevel"
  | "color"
  | "country"
  | "createdAt"
  | "dataSharingEnabled"
  | "defaultAutoAddEnabled"
  | "defaultIdentifiers"
  | "defaultNativeEnabled"
  | "defaultReasons"
  | "description"
  | "details"
  | "discoverable"
  | "discoverableRank"
  | "display"
  | "duration"
  | "expires"
  | "expiresAt"
  | "featureType"
  | "fileName"
  | "firstTime"
  | "firstTimeSessionDuration"
  | "group"
  | "icon"
  | "game"
  | "id"
  | "identifier"
  | "identifiers"
  | "ip"
  | "lastSeen"
  | "limit"
  | "locale"
  | "location"
  | "max"
  | "maxPlayers"
  | "metadata"
  | "min"
  | "minPlayers"
  | "mfaRequired"
  | "name"
  | "nativeEnabled"
  | "nickname"
  | "note"
  | "notes"
  | "online"
  | "permCreate"
  | "permDelete"
  | "permManage"
  | "permUpdate"
  | "plan"
  | "players"
  | "port"
  | "portQuery"
  | "positiveMatch"
  | "private"
  | "queryName"
  | "queryStatus"
  | "rank"
  | "rconActive"
  | "rconDisconnected"
  | "rconLastConnected"
  | "rconStatus"
  | "reason"
  | "reciprocated"
  | "removedAt"
  | "score"
  | "servers"
  | "shared"
  | "start"
  | "state"
  | "status"
  | "stop"
  | "timestamp"
  | "type"
  | "updateAt"
  | "updatedAt"
  | "uses"
  | "value";

export type BattleMetricsFilterKey =
  | "accepted"
  | "address"
  | "after"
  | "at"
  | "before"
  | "ban"
  | "banList"
  | "commands"
  | "count"
  | "countries[]"
  | "country"
  | "createdAt"
  | "exempt"
  | "expired"
  | "expires"
  | "favorites"
  | "firstSeen"
  | "game"
  | "games"
  | "group"
  | "groupLeader"
  | "groups"
  | "id"
  | "ids"
  | "ids:blacklist"
  | "ids:whitelist"
  | "identifier"
  | "identifiers"
  | "key"
  | "lastSeen"
  | "matchIdentifiers"
  | "maxDistance"
  | "name"
  | "native"
  | "online"
  | "organization"
  | "organizations"
  | "origin"
  | "period"
  | "personal"
  | "player"
  | "playerFlags"
  | "players"
  | "players:max"
  | "players:min"
  | "port"
  | "private"
  | "public"
  | "query"
  | "range"
  | "reason"
  | "rcon"
  | "reciprocated"
  | "search"
  | "server"
  | "server:countries"
  | "server:game"
  | "server:maxDistance"
  | "server:players:max"
  | "server:players:min"
  | "server:search"
  | "server:status"
  | "servers"
  | "session"
  | "sessions"
  | "sessions:at"
  | "since"
  | "status"
  | "stop"
  | "summary"
  | "timestamp"
  | "time"
  | "type"
  | "until"
  | "users"
  | "updatedAt"
  | "value";

export type BattleMetricsSort =
  | "createdAt"
  | "-createdAt"
  | "id"
  | "-id"
  | "name"
  | "-name"
  | "players"
  | "-players"
  | "rank"
  | "-rank"
  | "updatedAt"
  | "-updatedAt";

export type BattleMetricsQuery = {
  fields?: Partial<Record<BattleMetricsResourceType, BattleMetricsField | readonly BattleMetricsField[] | string>>;
  filter?: Partial<Record<BattleMetricsFilterKey, QueryValue>>;
  format?: "csv" | "json";
  include?: BattleMetricsInclude | readonly BattleMetricsInclude[];
  location?: string;
  "metrics/name"?: QueryValue;
  "metrics/range"?: QueryValue;
  "metrics/resolution"?: QueryValue;
  page?: {
    key?: string;
    offset?: number;
    rel?: "first" | "last" | "next" | "prev";
    size?: number;
  };
  relations?: Partial<Record<BattleMetricsResourceType, string | readonly string[]>>;
  resolution?: QueryValue;
  sort?: BattleMetricsSort | readonly BattleMetricsSort[];
  start?: Date | string;
  stop?: Date | string;
} & {
  [K in `fields:${BattleMetricsResourceType}`]?: BattleMetricsField | readonly BattleMetricsField[] | string;
} & {
  [K in `filter:${BattleMetricsFilterKey}`]?: QueryValue;
} & {
  [K in `page:${"key" | "offset" | "rel" | "size"}`]?: QueryValue;
} & {
  [K in `relations:${BattleMetricsResourceType}`]?: string | readonly string[];
};

export type HeadersInput = HeadersInit | Record<string, string | undefined>;

export interface PerRequestOptions {
  headers?: HeadersInput | undefined;
  responseType?: "json" | "text" | "arrayBuffer" | undefined;
  signal?: AbortSignal | undefined;
  timeoutMs?: number | undefined;
}

export interface LowLevelRequestOptions extends PerRequestOptions {
  body?: unknown;
  data?: unknown;
  query?: BattleMetricsQuery | Record<string, unknown> | undefined;
  params?: BattleMetricsQuery | Record<string, unknown> | undefined;
}

export interface BattleMetricsClientOptions {
  baseUrl?: string | undefined;
  baseURL?: string | undefined;
  debug?: boolean | undefined;
  debugLogger?: ((label: string, payload: Record<string, unknown>) => void) | undefined;
  fetch?: typeof fetch | undefined;
  token?: string | undefined;
  timeoutMs?: number | undefined;
}
