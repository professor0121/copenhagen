import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
import { isD1BindingReady } from "@/lib/payload/client";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{
    segments: string[];
  }>;
  searchParams: Promise<{
    [key: string]: string | string[];
  }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: Args): Promise<Metadata> {
  if (!(await isD1BindingReady())) {
    return {
      title: "Admin Database Configuration Required",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const base = await generatePageMetadata({ config, params, searchParams });
  return {
    ...base,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdminPage({ params, searchParams }: Args) {
  if (!(await isD1BindingReady())) {
    const missing = [
      !process.env.CLOUDFLARE_ACCOUNT_ID?.trim() && "CLOUDFLARE_ACCOUNT_ID",
      !process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() && "CLOUDFLARE_D1_DATABASE_ID",
      !process.env.CLOUDFLARE_API_TOKEN?.trim() && "CLOUDFLARE_API_TOKEN",
    ].filter(Boolean);

    return (
      <main
        style={{
          maxWidth: "40rem",
          margin: "4rem auto",
          padding: "2rem",
          fontFamily: "system-ui, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <h1 style={{ fontSize: "1.5rem", fontWeight: 600 }}>
          Payload Admin cannot connect to Cloudflare D1
        </h1>
        <p style={{ marginTop: "0.75rem" }}>
          Add the missing environment variable(s) in Vercel Project Settings
          (Production &amp; Preview) and redeploy:
        </p>
        <ul style={{ marginTop: "0.75rem", paddingLeft: "1.25rem" }}>
          {(missing.length > 0
            ? missing
            : ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_D1_DATABASE_ID"]
          ).map((key) => (
            <li key={String(key)}>
              <code>{String(key)}</code>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  return RootPage({ config, params, searchParams, importMap });
}
