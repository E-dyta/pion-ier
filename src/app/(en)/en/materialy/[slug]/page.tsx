import type { Metadata } from "next";
import EbookRequest from "@/components/EbookRequest";
import { getDictionary } from "@/i18n";

const t = getDictionary("en");

export function generateStaticParams() {
  return t.materials.coverSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = t.materials.coverSlugs.indexOf(slug);
  const title = i === -1 ? t.ebook.notFoundTitle : `${t.ebook.titlePrefix} ${t.ebook.names[i]} | PION.ier`;
  return { title, description: t.ebook.lead };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EbookRequest t={t} slug={slug} />;
}
