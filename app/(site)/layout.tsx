import type { ReactNode } from "react";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/site/site-shell";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content);
}

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const content = await getSiteContent();

  return <SiteShell content={content}>{children}</SiteShell>;
}
