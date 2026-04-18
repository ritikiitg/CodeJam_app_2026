import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChamatkarApp — Book Anything. Track Everything. Trust Always.",
  description: "India's trust-first super app unifying rides, healthcare, and home services under a single identity, wallet, and intelligence layer.",
  keywords: "super app, rides, healthcare, home services, India, UPI, booking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
