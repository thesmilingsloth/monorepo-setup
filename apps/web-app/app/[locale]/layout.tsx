import "./styles.css";
import { LOCALE } from "@bloombudget/definitions/constants/locales";
import { fonts } from "@bloombudget/design-system/lib/fonts";
import { cn } from "@bloombudget/design-system/lib/utils";
import type { Metadata } from "next";
import { RootProviders } from "@/core/providers/root";

export const metadata: Metadata = {
  title: "BloomBudget",
};

function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html
      className={cn(fonts, "scroll-smooth")}
      lang={LOCALE.ENGLISH}
      suppressHydrationWarning
    >
      <body>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}

export default RootLayout;
