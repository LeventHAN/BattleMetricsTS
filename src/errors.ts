import type { BattleMetricsErrorDocument, BattleMetricsErrorObject } from "./types";

export interface BattleMetricsErrorDetails {
  code?: string | undefined;
  detail?: string | undefined;
  errors?: readonly BattleMetricsErrorObject[];
  response?: unknown;
  status?: number | string | undefined;
  title?: string | undefined;
}

export class BattleMetricsError extends Error {
  readonly code: string | undefined;
  readonly detail: string | undefined;
  readonly errors: readonly BattleMetricsErrorObject[];
  readonly isBattleMetricsError = true;
  readonly response: unknown;
  readonly status: number | string | undefined;
  readonly title: string | undefined;

  constructor(message: string, details: BattleMetricsErrorDetails = {}) {
    super(message);
    this.name = "BattleMetricsError";
    this.status = details.status;
    this.code = details.code;
    this.title = details.title;
    this.detail = details.detail;
    this.errors = details.errors ?? [];
    this.response = details.response;
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isErrorDocument(value: unknown): value is BattleMetricsErrorDocument {
  return isObject(value) && Array.isArray(value.errors);
}

export function normalizeBattleMetricsError(error: unknown): BattleMetricsError {
  if (error instanceof BattleMetricsError) {
    return error;
  }

  if (error instanceof Error) {
    return new BattleMetricsError(error.message || "BattleMetrics request failed", { response: error });
  }

  return new BattleMetricsError("BattleMetrics request failed", { response: error });
}

export function battleMetricsErrorFromResponse(response: Response, data: unknown): BattleMetricsError {
  const errors = isErrorDocument(data) ? data.errors : [];
  const first = errors[0];
  const message = first?.detail ?? first?.title ?? `BattleMetrics request failed with status ${response.status}`;

  return new BattleMetricsError(message, {
    code: first?.code,
    detail: first?.detail,
    errors,
    response: data,
    status: first?.status ?? response.status,
    title: first?.title
  });
}
