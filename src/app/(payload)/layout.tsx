import config from "@payload-config";
import "@payloadcms/next/css";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import type { Metadata } from "next";
import type { ServerFunctionClient } from "payload";
import type { ReactNode } from "react";
import { getSeoConfig } from "@/config/seo";
import { importMap } from "./admin/importMap.js";
import "./custom.scss";

export const metadata: Metadata = {
  metadataBase: new URL(getSeoConfig().siteUrl),
  title: "Copenhagen Admin",
  description: "Payload CMS Editorial Admin backed by Cloudflare D1",
  robots: {
    index: false,
    follow: false,
  },
};

const serverFunction: ServerFunctionClient = async function (args) {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};

export default function PayloadRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  );
}
