import type { Metadata } from "next";
import { TextPage } from "@/components/Chrome";

// Placeholder until the real policy exists: kept out of search results.
export const metadata: Metadata = { title: "Privacy policy", robots: { index: false }, alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <TextPage title="Privacy policy">
      <p className="body-l">Our full privacy policy is being prepared and will be published here before Aarma is available to download.</p>
    </TextPage>
  );
}
