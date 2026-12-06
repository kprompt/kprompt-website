import { DocsArticle } from "@/components/docs/docs-article";
import { DOCS_PAGES } from "@/lib/docs-content";
import { docsMetadata } from "@/lib/docs-meta";

export const metadata = docsMetadata("crypto", "/docs/crypto");

export default function DocsCryptoPage() {
  return <DocsArticle page={DOCS_PAGES.crypto} path="/docs/crypto" />;
}
