import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Report from "./Report";

export const metadata: Metadata = pageMeta({
  title: "Market Research & Audit | Tagged Skin Clinic",
  description:
    "Website audit, Fresha rankings and a two-level rebuild proposal for Tagged Skin Clinic, Marylebone. Prepared by Hizmedia, December 2026.",
  path: "/market-research",
});

export default function MarketResearchPage() {
  return <Report />;
}
