import type { QueryValue } from "./types";

export type BuiltQuery = Record<string, QueryValue>;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) && !(value instanceof Date);
}

function normalizeQueryKey(key: string): string {
  const colonIndex = key.indexOf(":");
  if (colonIndex === -1) {
    return key;
  }

  const prefix = key.slice(0, colonIndex);
  const suffix = key.slice(colonIndex + 1);
  if (prefix === "fields" || prefix === "filter" || prefix === "page") {
    return `${prefix}[${suffix}]`;
  }

  return key;
}

function normalizeQueryValue(value: unknown): QueryValue | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined && item !== null)
      .map((item) => item instanceof Date ? item.toISOString() : item as string | number | boolean);
  }
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  return String(value);
}

function flattenQuery(input: Record<string, unknown> | undefined, prefix: string, output: BuiltQuery): BuiltQuery {
  if (!input) {
    return output;
  }

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined || value === null) {
      continue;
    }

    const normalizedKey = normalizeQueryKey(key);
    const fullKey = prefix ? `${prefix}[${normalizedKey}]` : normalizedKey;

    if (isPlainObject(value)) {
      flattenQuery(value, fullKey, output);
      continue;
    }

    const normalizedValue = normalizeQueryValue(value);
    if (normalizedValue !== undefined) {
      output[fullKey] = normalizedValue;
    }
  }

  return output;
}

export function buildQuery(query?: Record<string, unknown>): BuiltQuery {
  return flattenQuery(query, "", {});
}

export function serializeQuery(params?: BuiltQuery): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params ?? {})) {
    const values = Array.isArray(value) ? value : [value];
    for (const item of values) {
      if (item === undefined || item === null) {
        continue;
      }
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(item))}`);
    }
  }
  return parts.join("&");
}

export function interpolatePath(path: string, params: Record<string, unknown>): string {
  return path.replace(/\{([^}]+)\}/g, (match, name: string) => {
    const value = params[name];
    if (value === undefined || value === null || value === "") {
      throw new TypeError(`Missing required path parameter "${name}" for ${path}`);
    }
    return encodeURIComponent(String(value));
  });
}
