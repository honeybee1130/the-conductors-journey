import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HONEY B. | The Conductor's Journey",
  description: "From concert halls to esports arenas to the metaverse. The story of Honey B.",
  openGraph: {
    title: "HONEY B. | The Conductor's Journey",
    description: "From concert halls to esports arenas to the metaverse.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
