import { getCloudflareContext } from "@opennextjs/cloudflare";
import configPromise from "@payload-config";
import { getPayload, type Payload } from "payload";
import { isHttpD1Configured } from "@/lib/payload/d1-http";

export async function isD1BindingReady(): Promise<boolean> {
  if (isHttpD1Configured()) {
    return true;
  }

  if (process.env.VERCEL) {
    return false;
  }

  try {
    const cloudflare = await getCloudflareContext({ async: true });
    const db = cloudflare?.env?.blog_cloud_db ?? cloudflare?.env?.DB;
    return Boolean(
      db && typeof (db as unknown as { prepare?: unknown }).prepare === "function"
    );
  } catch {
    return false;
  }
}

export async function getPayloadClient(): Promise<Payload | null> {
  const ready = await isD1BindingReady();
  if (!ready) {
    return null;
  }

  try {
    return await getPayload({ config: configPromise });
  } catch {
    return null;
  }
}
