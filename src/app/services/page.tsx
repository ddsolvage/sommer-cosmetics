import { Section } from "@/components/layout/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Code, Smartphone, Database } from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "We build responsive, high-performance websites using modern technologies. Our mobile-first approach ensures a seamless experience on any device.",
    icon: <Code className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service1"),
  },
  {
    title: "Mobile App Design",
    description: "From concept to launch, we design and prototype intuitive mobile applications that engage users and drive business goals.",
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service2"),
  },
  {
    title: "Backend Scaffolding",
    description: "Our robust backend solutions provide a stable and scalable foundation for your applications, focusing on clean architecture and performance.",
    icon: <Database className="h-8 w-8 text-primary" />,
    image: PlaceHolderImages.find(p => p.id === "service3"),
  },
];

export default function ServicesPage() {
  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            Providing the structural integrity for your digital projects.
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
                  <CardTitle>{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {service.image && (
                  <div className="aspect-w-4 aspect-h-3">
                    <Image
                      src={service.image.imageUrl}
                      alt={service.image.description}
                      width={600}
                      height={450}
                      className="rounded-md object-cover"
                      data-ai-hint={service.image.imageHint}
                    />
                  </div>
                )}
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
