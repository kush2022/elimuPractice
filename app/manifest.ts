import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ElimuPractice — CBC Revision for Every Kenyan Learner",
    short_name: "ElimuPractice",
    description:
      "CBC-aligned practice exercises for Grade 1–9. Practice at your own pace, track progress, and master every subject.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#F5F5F5",
    theme_color: "#FF5A2E",
    orientation: "portrait-primary",
    categories: ["education", "productivity"],
    lang: "en",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
