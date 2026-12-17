import type { Metadata } from "next";
import { TextPage } from "@/components/Chrome";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <TextPage title="Page not found">
      <p className="body-l">Sorry, we couldn&rsquo;t find that page.</p>
    </TextPage>
  );
}
