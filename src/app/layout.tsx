import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "محمد نعمتی‌زاده | توسعه‌دهنده وب و نرم‌افزار",
  description:
    "پورتفولیوی محمد نعمتی‌زاده؛ توسعه‌دهنده وب با تمرکز بر React، TypeScript، Next.js، Python و راهکارهای هوشمند.",
  metadataBase: new URL("https://mohamadnematizadeh.github.io"),
  openGraph: {
    title: "محمد نعمتی‌زاده | توسعه‌دهنده وب",
    description: "طراحی و توسعه تجربه‌های دیجیتال مدرن",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
