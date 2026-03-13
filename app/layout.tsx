import type { Metadata } from "next";

// Root layout stays intentionally minimal. Locale-specific providers and
// metadata belong in app/[locale]/layout.tsx.

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://acme.example";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
