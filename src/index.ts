export { BattleMetrics, createBattleMetricsClient, createIdentifierDocument, DEFAULT_BASE_URL, jsonApi } from "./client";
export { ENDPOINTS, ENDPOINTS_BY_KEY, NAMESPACE_NAMES } from "./endpoints";
export { BattleMetricsError } from "./errors";
export { buildQuery, interpolatePath, serializeQuery } from "./query";

export type {
  BattleMetricsResource,
  BattleMetricsNamespaces,
  BanAttributes,
  EndpointFunction,
  EndpointInput,
  EndpointQuery,
  EndpointRequestBody,
  EndpointResponse,
  GameAttributes,
  NamespaceClient,
  OrganizationAttributes,
  PathParamValue,
  PlayerAttributes,
  PlayerFlagAttributes,
  PlayerNoteAttributes,
  ReservedSlotAttributes,
  ServerAttributes,
  SessionAttributes
} from "./endpoint-types";

export type {
  BattleMetricsClientOptions,
  BattleMetricsErrorDocument,
  BattleMetricsErrorObject,
  BattleMetricsField,
  BattleMetricsFilterKey,
  BattleMetricsInclude,
  BattleMetricsQuery,
  BattleMetricsResourceType,
  BattleMetricsSort,
  BattleMetricsWriteResourceType,
  HeadersInput,
  HttpMethod,
  JsonApiDocument,
  JsonApiLink,
  JsonApiLinkObject,
  JsonApiLinks,
  JsonApiListDocument,
  JsonApiRelationship,
  JsonApiRelationships,
  JsonApiRequestBody,
  JsonApiRequestDocument,
  JsonApiRequestResource,
  JsonApiResource,
  JsonApiResourceIdentifier,
  JsonApiSingleDocument,
  JsonObject,
  JsonPrimitive,
  JsonValue,
  LowLevelRequestOptions,
  PerRequestOptions,
  QueryPrimitive,
  QueryValue
} from "./types";
