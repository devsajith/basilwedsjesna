import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lato, Noto_Sans_Malayalam } from "next/font/google";
import { invitationConfig } from "@/config/invitation";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  variable: "--font-noto-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5DDE0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(invitationConfig.siteUrl),
  title: invitationConfig.seo.title,
  description: invitationConfig.seo.description,
  keywords: invitationConfig.seo.keywords,
  applicationName: `${invitationConfig.groom.firstName} & ${invitationConfig.bride.firstName}`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: invitationConfig.seo.title,
    title: invitationConfig.seo.title,
    description: invitationConfig.seo.description,
    images: [
      {
        url: "/images/og-share.jpg",
        width: 630,
        height: 630,
        type: "image/jpeg",
        alt: invitationConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: invitationConfig.seo.title,
    description: invitationConfig.seo.description,
    images: ["/images/og-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} ${notoMalayalam.variable} antialiased`}
    >
      <body className="min-h-svh flex flex-col bg-ivory text-warm-brown-deep selection:bg-blush">
        {children}
      </body>
    </html>
  );
}
