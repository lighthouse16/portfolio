import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DeepFlood | Hai Dang Trinh",
  description:
    "Time-series machine learning for same-day river flow estimation in the Long Đại basin, with a focus on extreme events.",
  alternates: {
    canonical: "https://haidangtrih.me/projects/deepflood/",
    types: {
      "text/markdown": "/projects/deepflood.md",
    },
  },
  openGraph: {
    title: "DeepFlood · Time-Series ML & Extreme Events",
    description:
      "Same-day streamflow estimation with chronological validation, training-only scaling, and peak-sensitive sequence modeling.",
    url: "https://haidangtrih.me/projects/deepflood/",
    type: "article",
  },
};

export default function DeepFloodLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
