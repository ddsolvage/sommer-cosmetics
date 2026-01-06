import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Eye, Droplets, Sparkles } from "lucide-react";

const services = [
  {
    title: "Lash Artistry",
    description: "Meticulously applied lash extensions using premium materials. Each set is customized to enhance your natural eye shape, with a focus on lash health and longevity.",
    icon: <Eye className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service1"),
  },
  {
    title: "Brow Couture",
    description: "Expert brow shaping, tinting, and lamination services. We design and perfect your brows to create a polished, balanced look that frames your features.",
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service2"),
  },
  {
    title: "Skin Rituals",
    description: "Result-driven facials and skin treatments tailored to your specific needs. Our approach combines advanced techniques with calming protocols for healthy, radiant skin.",
    icon: <Droplets className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service3"),
  },
];

export default function ServicesPage() {
  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1>Studio Services</h1>
          <p>
            Our treatments are defined by precision, quality, and personalized care.
          </p>
        </div>
      </Section>
      <Section>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {service.icon}
                  <CardTitle as="h2">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {service.image && (
                  <div className="aspect-[4/3]">
                    <Image
                      src={service.image.imageUrl}
                      alt={service.image.description}
                      width={600}
                      height={450}
                      className="rounded-md object-cover w-full h-full"
                      data-ai-hint={service.image.imageHint}
                    />
                  </div>
                )}
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
