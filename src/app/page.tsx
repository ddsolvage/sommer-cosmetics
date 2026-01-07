'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Mail, Phone, Award, ShieldCheck, Crosshair, UserCheck } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero");
  const galleryImages = [
    PlaceHolderImages.find(p => p.id === "gallery1"),
    PlaceHolderImages.find(p => p.id === "gallery2"),
    PlaceHolderImages.find(p => p.id === "gallery3"),
    PlaceHolderImages.find(p => p.id === "gallery4"),
    PlaceHolderImages.find(p => p.id === "gallery5"),
    PlaceHolderImages.find(p => p.id === "gallery6"),
  ].filter(Boolean);

  const treatmentImages = {
    wimpern: PlaceHolderImages.find(p => p.id === "service1"),
    brows: PlaceHolderImages.find(p => p.id === "service2"),
    skin: PlaceHolderImages.find(p => p.id === "service3"),
  };


  return (
    <>
      <section className="relative flex items-center h-screen !p-0">
        <div className="absolute inset-0">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-background/60"></div>
        </div>
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-6 text-left">
                <h1 className="text-foreground/90">
                Schönheit ist eine Haltung.
                </h1>
                <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-prose">
                Studio für spezialisierte Kosmetik & professionelle Ausbildung.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-start">
                <Button asChild size="lg">
                    <Link href="/contact">Termin anfragen</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                    <Link href="/academy">Academy entdecken</Link>
                </Button>
                </div>
            </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full px-4 sm:px-6 lg:px-8">
            <div className="max-w-screen-md mx-auto p-4 rounded-lg border border-white/10 bg-white/10 backdrop-blur-md shadow-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 text-center">
                    <div className="flex flex-col items-center gap-3 text-white">
                        <Award className="h-8 w-8" />
                        <span className="font-medium text-sm">Zertifizierte Techniken</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-white">
                        <Crosshair className="h-8 w-8" />
                        <span className="font-medium text-sm">Präzise Arbeit</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-white">
                        <ShieldCheck className="h-8 w-8" />
                        <span className="font-medium text-sm">Höchste Hygienestandards</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-white">
                        <UserCheck className="h-8 w-8" />
                        <span className="font-medium text-sm">Persönliche Beratung</span>
                    </div>
                </div>
            </div>
        </div>
      </section>


      <Section>
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-16">
            <h2>Behandlungen</h2>
            <p>Spezialisierte Behandlungen, die auf Präzision, Qualität und eine ruhige Ästhetik ausgerichtet sind.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <Link href="/services" className="group">
                <Card className="overflow-hidden bg-transparent border-none shadow-none rounded-none">
                    {treatmentImages.wimpern && (
                        <div className="aspect-[4/3] overflow-hidden">
                        <Image src={treatmentImages.wimpern.imageUrl} alt={treatmentImages.wimpern.description} width={600} height={450} className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" data-ai-hint={treatmentImages.wimpern.imageHint} />
                        </div>
                    )}
                    <div className="p-6 text-center">
                        <h3 className="mb-2 text-2xl">Wimpern</h3>
                        <p>Wimpernverlängerungen und -liftings für einen ausdrucksstarken, definierten Blick.</p>
                    </div>
                </Card>
            </Link>
            <Link href="/services" className="group">
                <Card className="overflow-hidden bg-transparent border-none shadow-none rounded-none">
                     {treatmentImages.brows && (
                        <div className="aspect-[4/3] overflow-hidden">
                        <Image src={treatmentImages.brows.imageUrl} alt={treatmentImages.brows.description} width={600} height={450} className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" data-ai-hint={treatmentImages.brows.imageHint} />
                        </div>
                    )}
                    <div className="p-6 text-center">
                        <h3 className="mb-2 text-2xl">Brows</h3>
                        <p>Professionelles Brow-Styling für eine Form, die Ihre Gesichtszüge unterstreicht.</p>
                    </div>
                </Card>
            </Link>
            <Link href="/services" className="group">
                <Card className="overflow-hidden bg-transparent border-none shadow-none rounded-none">
                     {treatmentImages.skin && (
                        <div className="aspect-[4/3] overflow-hidden">
                        <Image src={treatmentImages.skin.imageUrl} alt={treatmentImages.skin.description} width={600} height={450} className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" data-ai-hint={treatmentImages.skin.imageHint} />
                        </div>
                    )}
                    <div className="p-6 text-center">
                        <h3 className="mb-2 text-2xl">Skin</h3>
                        <p>Individuelle Hautbehandlungen, die auf die spezifischen Bedürfnisse Ihrer Haut abgestimmt sind.</p>
                    </div>
                </Card>
            </Link>
        </div>
      </Section>

      <Section className="bg-secondary">
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12">
            <h2>Galerie</h2>
            <p>Ein Einblick in die Qualität und Präzision unserer Arbeit.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
            {galleryImages.map((image) => (
                image && <div key={image.id} className="aspect-square overflow-hidden">
                    <Image src={image.imageUrl} alt={image.description} width={300} height={300} className="object-cover w-full h-full" data-ai-hint={image.imageHint} />
                </div>
            ))}
        </div>
         <div className="text-center mt-12">
            <Button asChild variant="link" size="lg" className="text-foreground">
                <Link href="/gallery">Alle Arbeiten ansehen <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
            <div className="order-2 md:order-1">
                {PlaceHolderImages.find(p => p.id === "academy_teaser") && (
                    <div className="aspect-[4/3] overflow-hidden">
                        <Image src={PlaceHolderImages.find(p => p.id === "academy_teaser")!.imageUrl} alt={PlaceHolderImages.find(p => p.id === "academy_teaser")!.description} width={800} height={600} className="object-cover w-full h-full" data-ai-hint={PlaceHolderImages.find(p => p.id === "academy_teaser")!.imageHint} />
                    </div>
                )}
            </div>
            <div className="order-1 md:order-2 space-y-6">
                <h2>SOMMER Academy</h2>
                <p className="text-lg">
                    Unsere Ausbildung ist für eine neue Generation von Expertinnen, die höchste Ansprüche an ihre Arbeit stellen. Wir vermitteln technische Perfektion und unternehmerisches Denken.
                </p>
                <Button asChild size="lg">
                    <Link href="/academy">Zur Academy</Link>
                </Button>
            </div>
        </div>
      </Section>

       <Section className="bg-secondary/50">
        <div className="text-center space-y-6 max-w-xl mx-auto">
            <h2>Kontakt</h2>
            <p className="max-w-2xl mx-auto">Haben Sie Fragen oder möchten Sie einen Termin vereinbaren?</p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                <a href="mailto:info@sommer-cosmetics.de" className="flex items-center gap-2 text-lg hover:text-primary">
                    <Mail className="h-5 w-5" /> info@sommer-cosmetics.de
                </a>
                <a href="tel:+49123456789" className="flex items-center gap-2 text-lg hover:text-primary">
                    <Phone className="h-5 w-5" /> +49 123 456789
                </a>
            </div>
            <Button asChild size="lg">
                <Link href="/contact">Termin anfragen</Link>
            </Button>
        </div>
      </Section>
    </>
  );
}

    