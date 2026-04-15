export interface FetchCall {
  body: string | undefined;
  headers: Headers;
  method: string;
  url: string;
}

export interface MockFetchOptions {
  body?: unknown;
  contentType?: string;
  status?: number;
}

export function createMockFetch(options: MockFetchOptions = {}): { calls: FetchCall[]; fetch: typeof fetch } {
  const calls: FetchCall[] = [];
  const status = options.status ?? 200;
  const contentType = options.contentType ?? "application/json";
  const body = options.body ?? { data: { type: "ok", id: "1" } };

  const fetchImpl: typeof fetch = async (input, init) => {
    const request = input instanceof Request ? input : undefined;
    const headers = new Headers(init?.headers ?? request?.headers);
    const method = init?.method ?? request?.method ?? "GET";
    const rawBody = init?.body;

    calls.push({
      body: typeof rawBody === "string" ? rawBody : undefined,
      headers,
      method,
      url: input instanceof Request ? input.url : String(input)
    });

    const responseBody = status === 204 ? undefined : contentType === "application/json" ? JSON.stringify(body) : String(body);
    const responseInit: ResponseInit = { status };
    if (responseBody !== undefined) {
      responseInit.headers = { "content-type": contentType };
    }
    return new Response(responseBody, responseInit);
  };

  return { calls, fetch: fetchImpl };
}
