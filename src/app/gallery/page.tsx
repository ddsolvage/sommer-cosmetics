import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function GalleryPage() {
  const galleryImages = [
    PlaceHolderImages.find(p => p.id === "gallery1"),
    PlaceHolderImages.find(p => p.id === "gallery2"),
    PlaceHolderImages.find(p => p.id === "gallery3"),
    PlaceHolderImages.find(p => p.id === "gallery4"),
    PlaceHolderImages.find(p => p.id === "gallery5"),
    PlaceHolderImages.find(p => p.id === "gallery6"),
  ].filter(Boolean);

  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Gallery</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A showcase of projects built with our structural principles. Notice the consistency and clean presentation.
          </p>
        </div>
      </Section>
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {galleryImages.map((image, index) => (
            image && (
              <Card key={index} className="overflow-hidden">
                <div className="aspect-w-3 aspect-h-2">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              </Card>
            )
          ))}
        </div>
      </Section>
    </>
  );
}
