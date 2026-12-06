import type { AnyD1Database } from "drizzle-orm/d1";

interface CloudflareD1Meta {
  last_row_id?: number;
  changes?: number;
  rows_written?: number;
  duration?: number;
  served_by?: string;
}

interface CloudflareD1QueryResult {
  results?: Record<string, unknown>[];
  success: boolean;
  meta?: CloudflareD1Meta;
}

interface CloudflareD1RawResult {
  results?: {
    columns?: string[];
    rows?: unknown[][];
  };
  success: boolean;
  meta?: CloudflareD1Meta;
}

interface CloudflareApiResponse<T> {
  success: boolean;
  errors?: Array<{ code?: number; message?: string }>;
  result?: T[];
}

export function isHttpD1Configured(): boolean {
  return Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
      process.env.CLOUDFLARE_API_TOKEN?.trim() &&
      process.env.CLOUDFLARE_D1_DATABASE_ID?.trim()
  );
}

function getD1HttpConfig() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim() ?? "";
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim() ?? "";
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() ?? "";
  return { accountId, apiToken, databaseId };
}

async function callD1Endpoint<T>(
  endpoint: "query" | "raw",
  sql: string,
  params: unknown[]
): Promise<T> {
  const { accountId, apiToken, databaseId } = getD1HttpConfig();
  const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    accountId
  )}/d1/database/${encodeURIComponent(databaseId)}/${endpoint}`;

  const safeParams = params.map((value) => {
    if (typeof value === "bigint") return Number(value);
    if (value === undefined) return null;
    return value;
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sql, params: safeParams }),
  });

  const data = (await response.json()) as CloudflareApiResponse<T>;
  if (!response.ok || !data.success || !data.result?.[0]) {
    const errMsg =
      data.errors?.[0]?.message ??
      `Cloudflare D1 HTTP ${endpoint} failed with status ${response.status}`;
    throw new Error(errMsg);
  }

  return data.result[0];
}

function normalizeMeta(meta?: CloudflareD1Meta) {
  return {
    last_row_id: meta?.last_row_id ?? 0,
    changes: meta?.changes ?? 0,
    rows_written: meta?.rows_written ?? meta?.changes ?? 0,
    duration: meta?.duration ?? 0,
    served_by: meta?.served_by ?? "cloudflare-d1-http",
  };
}

class HttpD1PreparedStatement {
  private readonly sql: string;
  private readonly params: unknown[];

  constructor(sql: string, params: unknown[] = []) {
    this.sql = sql;
    this.params = params;
  }

  bind(...values: unknown[]): HttpD1PreparedStatement {
    return new HttpD1PreparedStatement(this.sql, values);
  }

  getQueryPayload() {
    return { sql: this.sql, params: this.params };
  }

  async all() {
    const res = await callD1Endpoint<CloudflareD1QueryResult>(
      "query",
      this.sql,
      this.params
    );
    return {
      results: res.results ?? [],
      success: true,
      meta: normalizeMeta(res.meta),
    };
  }

  async run() {
    const res = await callD1Endpoint<CloudflareD1QueryResult>(
      "query",
      this.sql,
      this.params
    );
    return {
      results: res.results ?? [],
      success: true,
      meta: normalizeMeta(res.meta),
    };
  }

  async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
    const { results } = await this.all();
    const row = results[0];
    if (!row) return null;
    if (colName) {
      return (row[colName] as T) ?? null;
    }
    return row as T;
  }

  async raw(options?: { columnNames?: boolean }): Promise<unknown[][]> {
    const res = await callD1Endpoint<CloudflareD1RawResult>(
      "raw",
      this.sql,
      this.params
    );
    const columns = res.results?.columns ?? [];
    const rows = res.results?.rows ?? [];
    if (options?.columnNames && columns.length > 0) {
      return [columns, ...rows];
    }
    return rows;
  }
}

export function createHttpD1Binding(): AnyD1Database {
  const client = {
    prepare(sql: string) {
      return new HttpD1PreparedStatement(sql);
    },
    async batch(statements: HttpD1PreparedStatement[]) {
      const outputs = [];
      for (const stmt of statements) {
        outputs.push(await stmt.all());
      }
      return outputs;
    },
    async exec(sql: string) {
      await callD1Endpoint<CloudflareD1QueryResult>("query", sql, []);
      return { count: 1, duration: 0 };
    },
  };

  return client as unknown as AnyD1Database;
}
