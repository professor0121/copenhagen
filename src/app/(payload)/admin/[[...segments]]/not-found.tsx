import config from "@payload-config";
import { generatePageMetadata, NotFoundPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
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
  const base = await generatePageMetadata({ config, params, searchParams });
  return {
    ...base,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function AdminNotFound({ params, searchParams }: Args) {
  return NotFoundPage({ config, params, searchParams, importMap });
}
