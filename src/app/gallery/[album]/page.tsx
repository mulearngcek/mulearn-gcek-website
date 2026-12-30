import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { albums } from "@/content/gallery";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";

type Props = { params: Promise<{ album: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return albums.map((item) => ({ album: item.slug }));
}
async function getAlbum({ params }: Props) {
  const { album } = await params;
  return albums.find((item) => item.slug === album) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await getAlbum(props);
  return {
    title: item.title,
    description:
      item.title + " · " + item.category + " album from μLearn GCE Kannur.",
  };
}
export default async function AlbumPage(props: Props) {
  const item = await getAlbum(props);
  return (
    <Container className="pt-7 pb-16">
      <Link href="/gallery" className="text-link">
        <ArrowLeft aria-hidden /> All albums
      </Link>
      <div className="my-9 flex flex-wrap items-end gap-5 justify-between">
        <div>
          <p className="eyebrow text-brand-700 mb-3">
            {item.category} · {item.year}
          </p>
          <h1 className="section-title">{item.title}</h1>
        </div>
        {item.teamYear && (
          <Link href={"/team/" + item.teamYear} className="text-link">
            View directory <ArrowRight aria-hidden />
          </Link>
        )}
      </div>
      <PhotoGrid items={item.photos} />
    </Container>
  );
}
