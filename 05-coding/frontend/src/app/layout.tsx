import type { ReactNode } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { IntlProvider, getLocale } from "@/shared/i18n/server";
import { isMockMode } from "@/shared/api";
import { DemoBanner } from "@/shared/ui/feedback/demo-banner";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: isMockMode() ? "[DEMO] AlgoPrep" : "AlgoPrep",
  description: "Nền tảng luyện thuật toán và ôn phỏng vấn kỹ thuật tích hợp AI",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang={locale} data-ui-lang={locale} suppressHydrationWarning>
      <body>
        <IntlProvider>
          <Providers nonce={nonce}>{children}</Providers>
          <DemoBanner />
        </IntlProvider>
      </body>
    </html>
  );
}
