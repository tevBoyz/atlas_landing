import type { Metadata } from "next";
import { TextPage } from "@/components/Chrome";

// Placeholder until the real terms exist: kept out of search results.
export const metadata: Metadata = { title: "Terms of use", robots: { index: false }, alternates: { canonical: "/terms/" } };

export default function Terms() {
  return (
    <TextPage title="Terms of use">
      <p className="body-l">Our terms of use are being prepared and will be published here before Aarma is available to download.</p>
    </TextPage>
  );
}
