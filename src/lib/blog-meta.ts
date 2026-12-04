import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import type { BlogPost } from "@/lib/blog-posts";
import { withOgCacheBust } from "@/lib/og-brand";

export function blogIndexMetadata(): Metadata {
  const url = `${SITE.url}/blog`;
  const description =
    "Updates, design notes, and release news from the kprompt team — the safety gate between AI agents and Kubernetes.";
  return {
    title: "Blog",
    description,
    alternates: { canonical: url },
    openGraph: {
      title: "Blog · kprompt.ai",
      description,
      url,
    },
  };
}

export function blogPostMetadata(post: BlogPost): Metadata {
  const url = `${SITE.url}/blog/${post.slug}`;
  const image = withOgCacheBust(`${url}/opengraph-image`);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    keywords: post.keywords ?? post.tags,
    authors: [{ name: post.author.name, url: post.author.github ?? post.author.linkedin }],
    openGraph: {
      title: `${post.title} · kprompt.ai`,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      tags: post.tags,
      authors: [post.author.name],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}
