import HomeClient from "@/components/site/HomeClient";
import { buildJsonLd, jsonLdString } from "@/lib/seo";
import { getBuildContent } from "@/lib/server-content";

export default async function Home() {
  const content = await getBuildContent();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildJsonLd(content)) }} />
      <HomeClient initial={content} />
    </>
  );
}
