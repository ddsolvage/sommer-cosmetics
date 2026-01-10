
'use client';

import { Section } from "@/components/layout/section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Heart, Leaf, ShieldCheck } from "lucide-react";
import { TreatmentShowcase } from "@/components/layout/treatment-showcase";

const treatments = {
  wimpern: {
    title: "Wimpern",
    description: "Unsere Wimpernbehandlungen werden mit höchster Präzision und den besten Materialien durchgeführt, um einen langanhaltenden und natürlichen Look zu gewährleisten.",
    image: PlaceHolderImages.find(p => p.id === "service1"),
    services: [
      { name: "Klassische Wimpernverlängerung", desc: "Für einen dezenten, natürlichen Look." },
      { name: "Volumen- & Hybrid-Technik", desc: "Für mehr Dichte und einen dramatischen Augenaufschlag." },
      { name: "Wimpernlifting (Lashlifting)", desc: "Verleiht den Naturwimpern einen starken Schwung nach oben." },
    ]
  },
  brows: {
    title: "Brows",
    description: "Perfekt geformte Augenbrauen, die Ihr Gesicht optimal zur Geltung bringen. Wir bieten verschiedene Techniken für ein individuelles Ergebnis.",
    image: PlaceHolderImages.find(p => p.id === "service2"),
     services: [
      { name: "Browlifting / Lamination", desc: "Bringt die Augenbrauen in eine perfekte Form und fixiert sie." },
      { name: "Augenbrauen formen & färben", desc: "Klassisches Zupfen und Färben für eine klare Kontur." },
      { name: "Henna Brows", desc: "Färbt sowohl die Härchen als auch die Haut für ein volleres Ergebnis." },
    ]
  },
  skin: {
    title: "Skin",
    description: "Unsere Gesichtsbehandlungen sind darauf ausgerichtet, Ihre Hautgesundheit gezielt zu verbessern und für einen strahlenden Teint zu sorgen.",
    image: PlaceHolderImages.find(p => p.id === "service3"),
    services: [
      { name: "Microneedling", desc: "Zur Anregung der Kollagenproduktion und Hautverjüngung." },
      { name: "Aquafacial / Hydrofacial", desc: "Tiefenreinigung und Hydratation für einen sofortigen Glow." },
      { name: "Klassische Gesichtsbehandlung", desc: "Reinigung, Peeling, Maske – auf Ihren Hauttyp abgestimmt." },
    ]
  },
};

const qualityFeatures = [
    {
        icon: Leaf,
        title: "Vegane Produkte",
        description: "Wir setzen auf Wunsch ausschließlich auf vegane, tierversuchsfreie Kosmetik."
    },
    {
        icon: ShieldCheck,
        title: "Zertifizierte Kosmetik",
        description: "Unsere Produkte sind dermatologisch getestet und zertifiziert."
    },
    {
        icon: Heart,
        title: "Hautschonend",
        description: "Sanfte Formulierungen, die auch für empfindliche Haut geeignet sind."
    }
];

export default function ServicesPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <>
      <Section className="pt-24 sm:pt-32 pb-16 relative !py-40 flex items-center justify-center text-center">
        {heroImage && (
            <>
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
                <div className="absolute inset-0 bg-black/40"></div>
            </>
        )}
        <div className="space-y-4 text-center relative z-10">
          <h1 className="font-anspruch text-white">Behandlungen</h1>
        </div>
      </Section>

      <TreatmentShowcase />
      
      <Section>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            {Object.values(treatments).map(treatment => (
              <Card key={treatment.title} className="flex flex-col h-full overflow-hidden bg-secondary/30 border-0">
                  {treatment.image && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <Image 
                        src={treatment.image.imageUrl} 
                        alt={treatment.image.description} 
                        width={600} 
                        height={450} 
                        className="object-cover w-full h-full"
                        data-ai-hint={treatment.image.imageHint}
                      />
                    </div>
                  )}
                <CardHeader>
                  <CardTitle as="h2">{treatment.title}</CardTitle>
                  <CardDescription>{treatment.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <Separator className="mb-6"/>
                  <ul className="space-y-5">
                    {treatment.services.map(s => (
                        <li key={s.name}>
                            <h3 className="text-base font-semibold leading-snug">{s.name}</h3>
                            <p className="text-sm">{s.desc}</p>
                        </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex-col items-start gap-4">
                  <Button asChild size="lg" variant="secondary" className="w-full">
                    <Link href="/prices">Preise ansehen <ArrowRight /></Link>
                  </Button>
                  <Button asChild size="lg" className="w-full">
                    <Link href="/contact">Termin anfragen</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </Section>

      <Section className="bg-secondary/30">
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12">
            <h2>Unser Qualitätsversprechen</h2>
            <p>Für deine Haut nur das Beste. Darauf kannst du dich bei uns verlassen.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {qualityFeatures.map(feature => {
                const Icon = feature.icon
                return (
                     <Card key={feature.title} className="text-center bg-background/50 border-0">
                        <CardContent className="p-8">
                            <div className="flex justify-center mb-4">
                                <div className="flex items-center justify-center h-14 w-14 rounded-full bg-secondary">
                                    <Icon className="h-7 w-7 text-primary" strokeWidth={1.5}/>
                                </div>
                            </div>
                            <h3 className="font-semibold text-lg mb-2 text-foreground">{feature.title}</h3>
                            <p className="text-sm">{feature.description}</p>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
      </Section>
    </>
  );
}
