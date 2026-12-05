import path from "node:path";
import { fileURLToPath } from "node:url";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import type { AnyD1Database } from "drizzle-orm/d1";
import { buildConfig } from "payload";
import { Categories } from "./collections/Categories";
import { Contact } from "./collections/Contact";
import { Media } from "./collections/Media";
import { Newsletter } from "./collections/Newsletter";
import { Posts } from "./collections/Posts";
import { PublicWorks } from "./collections/PublicWorks";
import { Users } from "./collections/Users";
import { createHttpD1Binding, isHttpD1Configured } from "./lib/payload/d1-http";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

function resolveSyncD1Binding(): AnyD1Database | undefined {
  try {
    const cloudflare = getCloudflareContext({ async: false });
    const db = cloudflare?.env?.blog_cloud_db ?? cloudflare?.env?.DB;
    if (db) {
      return db as unknown as AnyD1Database;
    }
  } catch {
    // Worker / Wrangler context unavailable (e.g. build, CLI, or Vercel)
  }

  if (isHttpD1Configured()) {
    return createHttpD1Binding();
  }

  return undefined;
}

function createLazyD1Binding(): AnyD1Database {
  const target = {} as Record<PropertyKey, unknown>;

  return new Proxy(target, {
    get(_target, prop) {
      const db = resolveSyncD1Binding() as
        | Record<PropertyKey, unknown>
        | undefined;
      if (!db) return undefined;
      const value = Reflect.get(db, prop, db);
      return typeof value === "function" ? value.bind(db) : value;
    },
  }) as unknown as AnyD1Database;
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Categories, Posts, PublicWorks, Contact, Newsletter],
  editor: lexicalEditor(),
  secret:
    process.env.PAYLOAD_SECRET?.trim() ||
    "copenhagen-local-dev-payload-secret-change-in-prod",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteD1Adapter({
    binding: createLazyD1Binding(),
  }),
});
