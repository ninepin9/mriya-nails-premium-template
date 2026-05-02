import type { ReactNode } from "react";
import "./globals.css";

export const viewport = {
  themeColor: "#f3c8d6"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
