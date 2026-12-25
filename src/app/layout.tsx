import type { Metadata } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";
import "@/components/LineSidebar.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostHogProvider } from "@/components/PostHogProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://haidangtrih.me"),
  title: "Hai Dang Trinh | CS@PolyU",
  description:
    "Computer Science student at PolyU focused on applied AI, backend engineering and data-intensive systems, with interests in financial technology and quantitative systems.",
  alternates: {
    canonical: "https://haidangtrih.me/",
    types: {
      "text/markdown": "/index.md",
    },
  },
  openGraph: {
    title: "Hai Dang Trinh | CS@PolyU",
    description:
      "Applied AI, backend engineering and data-intensive systems.",
    url: "https://haidangtrih.me/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Hai Dang Trinh — CS@PolyU Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hai Dang Trinh | CS@PolyU",
    description:
      "Applied AI, backend engineering and data-intensive systems.",
    images: ["/opengraph-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Hai Dang Trinh",
      jobTitle: "Computer Science Student",
      url: "https://haidangtrih.me/",
      email: "haidangtrih@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kowloon",
        addressRegion: "Hong Kong",
        addressCountry: "HK",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "inquiries",
        email: "haidangtrih@gmail.com",
        url: "https://haidangtrih.me/contact/",
      },
      description:
        "Computer Science student at The Hong Kong Polytechnic University focused on applied AI, backend engineering, and data-intensive systems.",
      knowsAbout: [
        "Applied AI",
        "Backend Engineering",
        "Data Pipelines",
        "Machine Learning",
        "Financial Technology",
        "Quantitative Systems",
      ],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "The Hong Kong Polytechnic University",
        url: "https://www.polyu.edu.hk/",
        telephone: "+852 2766 5111",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hung Hom, Kowloon",
          addressRegion: "Hong Kong",
          addressCountry: "HK",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "general enquiries",
          telephone: "+852 2766 5111",
          url: "https://www.polyu.edu.hk/",
        },
      },
      sameAs: [
        "https://github.com/lighthouse16",
        "https://www.linkedin.com/in/lighthouse16/",
      ],
    },
    {
      "@type": "WebSite",
      name: "Hai Dang Trinh | CS@PolyU",
      url: "https://haidangtrih.me/",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,slnt,wdth,wght,ROND@8..144,-10..0,25..150,100..1000,0..100&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Code:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Symbols:opsz,wght,FILL,GRAD,ROND@40..48,300,0..1,0,50&display=swap" rel="stylesheet" />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLMs summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <PostHogProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  );
}
