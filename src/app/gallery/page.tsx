import { Container } from "@/components/ui/Container";
import { albums } from "@/content/gallery";
import { GalleryArchive } from "@/components/gallery/GalleryArchive";

export const metadata = {
  title: "Gallery",
  description:
    "Browse the chapter’s visual archive, including original Execom announcement artwork.",
};
export default function GalleryPage() {
  return (
    <Container className="section-space">
      <h1 className="page-title mb-9">
        Chapter <span className="text-brand-700">gallery.</span>
      </h1>
      <GalleryArchive items={albums} />
    </Container>
  );
}
