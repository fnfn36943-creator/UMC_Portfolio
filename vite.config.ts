import { existsSync, readFileSync } from "node:fs";
import { defineConfig, loadEnv, type HtmlTagDescriptor } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
function sharingTags(siteUrl?: string): HtmlTagDescriptor[] {
  const imagePath = "public/og-image.png";
  const hasImage = existsSync(imagePath);
  if (hasImage) {
    const png = readFileSync(imagePath);
    if (
      png.length < 33 ||
      png.toString("hex", 0, 16) !== "89504e470d0a1a0a0000000d49484452" ||
      png.readUInt32BE(16) !== 1200 ||
      png.readUInt32BE(20) !== 630
    ) {
      throw new Error("Expected a 1200×630 PNG at public/og-image.png");
    }
  }
  if (!siteUrl) return [];
  const url = new URL(siteUrl);
  if (url.protocol !== "https:" || url.href !== url.origin + "/") {
    throw new Error(
      "VITE_SITE_URL must be an HTTPS origin without a path, credentials, query or hash",
    );
  }
  const tags: HtmlTagDescriptor[] = [
    { tag: "link", attrs: { rel: "canonical", href: url.href } },
    { tag: "meta", attrs: { property: "og:url", content: url.href } },
    {
      tag: "meta",
      attrs: {
        name: "twitter:card",
        content: hasImage ? "summary_large_image" : "summary",
      },
    },
  ];
  if (hasImage) {
    const content = new URL("/og-image.png", url).href;
    tags.push(
      { tag: "meta", attrs: { property: "og:image", content } },
      { tag: "meta", attrs: { name: "twitter:image", content } },
    );
  }
  return tags;
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-sharing",
      apply: "build",
      transformIndexHtml() {
        return sharingTags(
          loadEnv(mode, process.cwd(), "VITE_SITE_URL").VITE_SITE_URL,
        );
      },
    },
  ],
  build: { manifest: true },
}));
