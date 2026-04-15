import { ENDPOINTS, ENDPOINTS_BY_KEY, NAMESPACE_NAMES, type Endpoint, type EndpointKey } from "./endpoints";
import type {
  BattleMetricsNamespaces,
  EndpointFunction,
  EndpointInput,
  EndpointResponse,
  NamespaceClient,
  PathParamValue
} from "./endpoint-types";
import { battleMetricsErrorFromResponse, normalizeBattleMetricsError } from "./errors";
import { buildQuery, interpolatePath, serializeQuery } from "./query";
import type {
  BattleMetricsClientOptions,
  BattleMetricsQuery,
  BattleMetricsWriteResourceType,
  HeadersInput,
  HttpMethod,
  JsonApiRelationships,
  JsonApiRequestDocument,
  JsonApiRequestResource,
  JsonObject,
  LowLevelRequestOptions
} from "./types";

export const DEFAULT_BASE_URL = "https://api.battlemetrics.com";

type MutableRecord = Record<string, unknown>;

function isObject(value: unknown): value is MutableRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function appendHeaders(target: Headers, input?: HeadersInput): Headers {
  if (!input) {
    return target;
  }

  if (input instanceof Headers) {
    input.forEach((value, key) => target.set(key, value));
    return target;
  }

  if (Array.isArray(input)) {
    for (const [key, value] of input) {
      target.set(key, value);
    }
    return target;
  }

  for (const [key, value] of Object.entries(input)) {
    if (value !== undefined) {
      target.set(key, value);
    }
  }
  return target;
}

function buildBody(body: unknown, headers: Headers): BodyInit | undefined {
  if (body === undefined || body === null) {
    return undefined;
  }
  if (
    typeof body === "string" ||
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof ReadableStream
  ) {
    return body;
  }
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return JSON.stringify(body);
}

async function parseResponse(response: Response, responseType: LowLevelRequestOptions["responseType"]): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  if (responseType === "arrayBuffer") {
    return response.arrayBuffer();
  }

  const text = await response.text();
  if (!text) {
    return undefined;
  }

  if (responseType === "text") {
    return text;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.toLowerCase().includes("application/json")) {
    return JSON.parse(text) as unknown;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function mergeAbortSignals(signal: AbortSignal | undefined, timeoutMs: number | undefined): AbortSignal | undefined {
  if (timeoutMs === undefined) {
    return signal;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(new Error(`BattleMetrics request timed out after ${timeoutMs}ms`)), timeoutMs);

  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeout);
      controller.abort(signal.reason);
    } else {
      signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timeout);
          controller.abort(signal.reason);
        },
        { once: true }
      );
    }
  }

  controller.signal.addEventListener("abort", () => clearTimeout(timeout), { once: true });
  return controller.signal;
}

function endpointHasBody(endpoint: Endpoint): boolean {
  return endpoint.body;
}

export class BattleMetrics implements BattleMetricsNamespaces {
  declare readonly banListExemptions: NamespaceClient<"banListExemptions">;
  declare readonly banListInvites: NamespaceClient<"banListInvites">;
  declare readonly banLists: NamespaceClient<"banLists">;
  declare readonly bans: NamespaceClient<"bans">;
  declare readonly commandsActivity: NamespaceClient<"commandsActivity">;
  declare readonly coplay: NamespaceClient<"coplay">;
  declare readonly dataPoints: NamespaceClient<"dataPoints">;
  declare readonly files: NamespaceClient<"files">;
  declare readonly gameFeatures: NamespaceClient<"gameFeatures">;
  declare readonly games: NamespaceClient<"games">;
  declare readonly nativeBans: NamespaceClient<"nativeBans">;
  declare readonly organizationFriends: NamespaceClient<"organizationFriends">;
  declare readonly organizations: NamespaceClient<"organizations">;
  declare readonly playerFlags: NamespaceClient<"playerFlags">;
  declare readonly playerIdentifiers: NamespaceClient<"playerIdentifiers">;
  declare readonly playerNotes: NamespaceClient<"playerNotes">;
  declare readonly playerQueryResults: NamespaceClient<"playerQueryResults">;
  declare readonly players: NamespaceClient<"players">;
  declare readonly relatedPlayerQueries: NamespaceClient<"relatedPlayerQueries">;
  declare readonly reservedSlots: NamespaceClient<"reservedSlots">;
  declare readonly serverGroups: NamespaceClient<"serverGroups">;
  declare readonly servers: NamespaceClient<"servers">;
  declare readonly sessions: NamespaceClient<"sessions">;
  declare readonly stats: NamespaceClient<"stats">;
  declare readonly users: NamespaceClient<"users">;

  readonly baseUrl: string;
  readonly debug: boolean;
  readonly debugLogger: (label: string, payload: Record<string, unknown>) => void;
  readonly fetch: typeof fetch;
  readonly timeoutMs: number | undefined;
  readonly token: string | undefined;

  constructor(options: BattleMetricsClientOptions = {}) {
    const fetchImpl = options.fetch ?? globalThis.fetch;
    if (!fetchImpl) {
      throw new TypeError("A fetch implementation is required. Use Node >=18 or pass { fetch }.");
    }

    this.baseUrl = options.baseURL ?? options.baseUrl ?? DEFAULT_BASE_URL;
    this.debug = options.debug === true;
    this.debugLogger = options.debugLogger ?? console.log;
    this.fetch = fetchImpl;
    this.timeoutMs = options.timeoutMs;
    this.token = options.token;

    this.installNamespaces();
  }

  static get ENDPOINTS(): readonly Endpoint[] {
    return ENDPOINTS;
  }

  static get ENDPOINTS_BY_KEY(): typeof ENDPOINTS_BY_KEY {
    return ENDPOINTS_BY_KEY;
  }

  static jsonApi<TType extends BattleMetricsWriteResourceType, TAttributes extends JsonObject = JsonObject>(
    type: TType,
    attributes?: TAttributes,
    relationships?: JsonApiRelationships,
    id?: string | number
  ): JsonApiRequestDocument<JsonApiRequestResource<TType, TAttributes>> {
    const data: JsonApiRequestResource<TType, TAttributes> = { type };
    if (id !== undefined && id !== null) {
      data.id = String(id);
    }
    if (attributes) {
      data.attributes = attributes;
    }
    if (relationships) {
      data.relationships = relationships;
    }
    return { data };
  }

  static createIdentifierDocument(
    typeIdentifier: string,
    identifiers: string | number | readonly (string | number)[]
  ): JsonApiRequestDocument<JsonApiRequestResource<"identifier"> | readonly JsonApiRequestResource<"identifier">[]> {
    const values = Array.isArray(identifiers) ? identifiers : [identifiers];
    return {
      data: values.map((identifier) => ({
        type: "identifier" as const,
        attributes: {
          identifier: String(identifier),
          type: typeIdentifier
        }
      }))
    };
  }

  endpoint<K extends EndpointKey>(key: K): EndpointFunction<K> {
    const endpoint = ENDPOINTS_BY_KEY[key];
    return ((input?: EndpointInput<K>) => this.callEndpoint(endpoint, input) as Promise<EndpointResponse<K>>) as EndpointFunction<K>;
  }

  async request<TResponse = unknown>(method: string, path: string, options: LowLevelRequestOptions = {}): Promise<TResponse> {
    const responseType = options.responseType ?? "json";
    const query = buildQuery((options.query ?? options.params) as Record<string, unknown> | undefined);
    const queryString = serializeQuery(query);
    const url = new URL(path, this.baseUrl);
    if (queryString) {
      url.search = url.search ? `${url.search}&${queryString}` : `?${queryString}`;
    }

    const headers = new Headers();
    headers.set("Accept", "application/json");
    if (this.token) {
      headers.set("Authorization", `Bearer ${this.token}`);
    }
    appendHeaders(headers, options.headers);

    const body = buildBody(options.body ?? options.data, headers);
    const signal = mergeAbortSignals(options.signal, options.timeoutMs ?? this.timeoutMs);

    const init: RequestInit = {
      headers,
      method: method.toUpperCase()
    };
    if (body !== undefined) {
      init.body = body;
    }
    if (signal) {
      init.signal = signal;
    }

    try {
      const response = await this.fetch(url, init);
      const data = await parseResponse(response, responseType);
      this.logDebug({ data, failed: !response.ok, method: init.method, params: query, status: response.status, url: path });

      if (!response.ok) {
        throw battleMetricsErrorFromResponse(response, data);
      }

      return data as TResponse;
    } catch (error) {
      throw normalizeBattleMetricsError(error);
    }
  }

  get<TResponse = unknown>(path: string, query?: BattleMetricsQuery, options: LowLevelRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>("GET", path, { ...options, query });
  }

  post<TResponse = unknown>(path: string, body?: unknown, query?: BattleMetricsQuery, options: LowLevelRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>("POST", path, { ...options, body, query });
  }

  patch<TResponse = unknown>(path: string, body?: unknown, query?: BattleMetricsQuery, options: LowLevelRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>("PATCH", path, { ...options, body, query });
  }

  delete<TResponse = unknown>(path: string, query?: BattleMetricsQuery, options: LowLevelRequestOptions = {}): Promise<TResponse> {
    return this.request<TResponse>("DELETE", path, { ...options, query });
  }

  private installNamespaces(): void {
    const self = this as unknown as Record<string, unknown>;

    for (const namespaceName of NAMESPACE_NAMES) {
      const namespace: Record<string, unknown> = {
        request: <TResponse = unknown>(method: string, path: string, options?: LowLevelRequestOptions) =>
          this.request<TResponse>(method, path, options)
      };

      Object.defineProperty(namespace, "_endpoints", {
        enumerable: false,
        value: ENDPOINTS.filter((endpoint) => endpoint.namespace === namespaceName)
      });

      for (const endpoint of ENDPOINTS.filter((item) => item.namespace === namespaceName)) {
        namespace[endpoint.methodName] = (input?: unknown) => this.callEndpoint(endpoint, input);
      }

      self[namespaceName] = namespace;
    }
  }

  private callEndpoint(endpoint: Endpoint, input: unknown): Promise<unknown> {
    const requestInput = isObject(input) ? input : {};
    const pathParams: Record<string, PathParamValue | undefined> = {};

    for (const name of endpoint.params) {
      const value = requestInput[name];
      if (typeof value === "string" || typeof value === "number") {
        pathParams[name] = value;
      }
    }

    const body = endpointHasBody(endpoint) ? requestInput.body : undefined;
    const query = isObject(requestInput.query) ? requestInput.query : undefined;
    const path = interpolatePath(endpoint.path, pathParams);
    const responseType = endpoint.key === "bans.export" ? requestInput.responseType ?? "text" : requestInput.responseType;

    return this.request(endpoint.httpMethod, path, {
      body,
      headers: requestInput.headers as HeadersInput | undefined,
      query,
      responseType: responseType as LowLevelRequestOptions["responseType"],
      signal: requestInput.signal as AbortSignal | undefined,
      timeoutMs: typeof requestInput.timeoutMs === "number" ? requestInput.timeoutMs : undefined
    });
  }

  private logDebug(payload: Record<string, unknown>): void {
    if (this.debug) {
      this.debugLogger("[BattleMetrics debug]", payload);
    }
  }
}

export function createBattleMetricsClient(options: BattleMetricsClientOptions = {}): BattleMetrics {
  return new BattleMetrics(options);
}

export const jsonApi = BattleMetrics.jsonApi;
export const createIdentifierDocument = BattleMetrics.createIdentifierDocument;
