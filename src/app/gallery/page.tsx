import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function GalleryPage() {
  const behandlungenImages = [
    PlaceHolderImages.find(p => p.id === "gallery1"),
    PlaceHolderImages.find(p => p.id === "gallery2"),
    PlaceHolderImages.find(p => p.id === "gallery3"),
    PlaceHolderImages.find(p => p.id === "gallery4"),
    PlaceHolderImages.find(p => p.id === "gallery5"),
    PlaceHolderImages.find(p => p.id === "gallery6"),
  ].filter(Boolean);

  const academyImages = [
    PlaceHolderImages.find(p => p.id === "academy1"),
    PlaceHolderImages.find(p => p.id === "academy2"),
    PlaceHolderImages.find(p => p.id === "academy3"),
    PlaceHolderImages.find(p => p.id === "academy4"),
  ].filter(Boolean);

  return (
    <>
      <Section className="pt-24 pb-16">
        <div className="space-y-4 text-center">
          <h1>Galerie</h1>
          <p className="max-w-2xl mx-auto">
            Ein Einblick in die Ergebnisse unserer Behandlungen und Eindrücke aus den Schulungen unserer Academy.
          </p>
        </div>
      </Section>
      <Section>
         <Tabs defaultValue="behandlungen" className="w-full">
            <div className="flex justify-center mb-12">
                <TabsList>
                    <TabsTrigger value="behandlungen">Behandlungen</TabsTrigger>
                    <TabsTrigger value="academy">Academy</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="behandlungen">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
                {behandlungenImages.map((image, index) => (
                    image && (
                    <Card key={index} className="overflow-hidden border-0 rounded-none shadow-none bg-transparent">
                        <div className="aspect-[1/1]">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={500}
                            height={500}
                            className="object-cover w-full h-full"
                            data-ai-hint={image.imageHint}
                        />
                        </div>
                    </Card>
                    )
                ))}
                </div>
            </TabsContent>
            <TabsContent value="academy">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
                {academyImages.map((image, index) => (
                    image && (
                    <Card key={index} className="overflow-hidden border-0 rounded-none shadow-none bg-transparent">
                        <div className="aspect-[4/3]">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={600}
                            height={450}
                            className="object-cover w-full h-full"
                            data-ai-hint={image.imageHint}
                        />
                        </div>
                    </Card>
                    )
                ))}
                </div>
            </TabsContent>
        </Tabs>
      </Section>
    </>
  );
}
