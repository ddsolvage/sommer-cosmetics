
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Mail, Phone, Award, ShieldCheck, Crosshair, UserCheck, Star, ExternalLink, GraduationCap, Gem, Heart, Shield, Quote, Instagram } from "lucide-react";
import { GalleryShowcase } from "@/components/layout/gallery-showcase";
import { TreatmentCard, TreatmentCardProps } from "@/components/layout/treatment-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48px" height="48px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
);

const testimonials = [
  {
    quote: "Ich war von Anfang an begeistert. Die Beratung war super ehrlich und das Ergebnis ist einfach perfekt. Ich komme definitiv wieder!",
    name: "Laura M.",
    stars: 5,
  },
  {
    quote: "Eine absolut professionelle Arbeit in einer wunderschönen Atmosphäre. Man fühlt sich sofort wohl und bestens aufgehoben. Absolut empfehlenswert!",
    name: "Sophie K.",
    stars: 5,
  },
  {
    quote: "Die beste Wimpernverlängerung, die ich je hatte! Super präzise Arbeit und die Haltbarkeit ist unschlagbar. Vielen Dank!",
    name: "Julia R.",
    stars: 5,
  },
   {
    quote: "Ich habe hier meine Ausbildung gemacht und bin mehr als zufrieden. Super intensive Betreuung und extrem viel Praxiswissen. Fühle mich jetzt top vorbereitet.",
    name: "Anna L.",
    stars: 5,
  }
];

export default function Home() {
  const galleryImages = [
    PlaceHolderImages.find(p => p.id === "gallery1"),
    PlaceHolderImages.find(p => p.id === "gallery2"),
    PlaceHolderImages.find(p => p.id === "gallery3"),
    PlaceHolderImages.find(p => p.id === "gallery4"),
    PlaceHolderImages.find(p => p.id === "gallery5"),
    PlaceHolderImages.find(p => p.id === "gallery6"),
  ].filter(Boolean);

   const treatments: TreatmentCardProps[] = [
    {
      title: "Wimpern",
      description: "Präzise Verlängerungen und formvollendete Liftings für einen ausdrucksstarken Blick.",
      image: PlaceHolderImages.find(p => p.id === "service1_card")!,
      href: "/services",
    },
    {
      title: "Brows",
      description: "Perfekt geformte Augenbrauen, die Ihrem Gesicht Kontur und Definition verleihen.",
      image: PlaceHolderImages.find(p => p.id === "service2_card")!,
      href: "/services",
    },
    {
      title: "Skin",
      description: "Innovative Behandlungen für eine gesunde, strahlende und verjüngte Haut.",
      image: PlaceHolderImages.find(p => p.id === "service3_card")!,
      href: "/services",
    },
  ];
  
  const qualityFeatures = [
    {
        icon: Gem,
        title: "Höchste Qualität",
        description: "Wir setzen auf zertifizierte Produkte und stetige Weiterbildung für erstklassige Ergebnisse."
    },
    {
        icon: Heart,
        title: "Ehrliche Beratung",
        description: "Transparenz und individuelle Betreuung stehen bei uns an erster Stelle – für dein Vertrauen."
    },
    {
        icon: Shield,
        title: "Sicher & Hygienisch",
        description: "Wir garantieren höchste Hygienestandards für deine Sicherheit und dein Wohlbefinden."
    }
];

  return (
    <>
      <section className="relative flex items-center h-screen !p-0 bg-black">
        <div className="absolute inset-0">
            <Image
              src="/sommer-hero.png"
              alt="Clean, elegant beauty studio interior with soft lighting"
              fill
              className="object-cover object-center"
              priority
            />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-6 text-left animate-fade-in-up">
                <h1 className="text-white">
                  <span className="font-bold font-headliner">Schönheit beginnt mit </span> 
                  <span className="font-anspruch italic">Anspruch.</span>
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-light max-w-prose">
                Studio für spezialisierte Kosmetik & professionelle Ausbildung.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-start">
                <Button asChild size="lg" className="transition-transform duration-300 hover:scale-105">
                    <Link href="/contact">Termin anfragen</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="transition-transform duration-300 hover:scale-105">
                    <Link href="/academy">Academy entdecken</Link>
                </Button>
                </div>
            </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full px-4 sm:px-6 lg:px-8">
             <div className="max-w-screen-md mx-auto p-4 rounded-full border border-white/10 bg-black/20 backdrop-blur-md shadow-lg text-white">
                <div className="flex flex-wrap sm:flex-nowrap justify-center sm:justify-between items-center gap-y-2">
                    <div className="flex items-center gap-4">
                        <GoogleIcon className="w-8 h-8" />
                        <div>
                            <p className="font-semibold text-white">Hervorragend auf Google</p>
                            <div className="flex items-center gap-2 text-sm">
                                <span>5.0</span>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <span className="text-white/70">• 100+ Bewertungen</span>
                            </div>
                        </div>
                    </div>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:underline text-white/90">
                        Alle Bewertungen ansehen
                        <ExternalLink className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </div>
      </section>

      <Section>
        <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="font-headliner">Unsere Behandlungen</h2>
            <p>Entdecken Sie unsere kuratierten Treatments für Gesicht und Augen, ausgeführt mit Präzision und Sorgfalt für ein perfektes Ergebnis.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
            {treatments.map((treatment) => (
                <TreatmentCard key={treatment.title} {...treatment} />
            ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-[#534d46] text-primary-foreground hover:bg-[#534d46]/90">
                <Link href="/services">Alle Behandlungen <ArrowRight /></Link>
            </Button>
        </div>
      </Section>

      <Section className="bg-secondary/50">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="w-full">
                <GalleryShowcase />
            </div>
            <div className="space-y-8">
                <h2 className="font-headliner">Schönheit, die bleibt.</h2>
                <p className="text-lg">
                    SOMMER Cosmetics steht für moderne Treatments ohne Schnickschnack. Wir arbeiten mit zertifizierten Produkten, klaren Abläufen und echter Herzlichkeit. Unser Anspruch: Ergebnisse, die man sieht – und eine Erfahrung, die man spürt.
                </p>
                 <div className="space-y-6">
                    {qualityFeatures.map(feature => {
                        const Icon = feature.icon
                        return (
                            <Card key={feature.title} className="bg-[#faf7f5] border-0 shadow-none">
                                <CardContent className="p-6 flex items-start gap-6">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#f3e7e2] text-primary">
                                            <Icon className="h-6 w-6" strokeWidth={1.5}/>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-headliner font-medium text-lg mb-1 text-foreground">{feature.title}</h3>
                                        <p className="text-sm">{feature.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
                <Button asChild size="lg" className="mt-8 bg-[#534d46] text-primary-foreground hover:bg-[#534d46]/90">
                    <Link href="/gallery">Mehr Ergebnisse ansehen</Link>
                </Button>
            </div>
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
                <h2>
                  <span className="font-headliner">SOMMER</span> <span className="font-anspruch italic">Academy</span>
                </h2>
                <p className="text-lg">
                    Unsere Ausbildung ist für eine neue Generation von Expertinnen, die höchste Ansprüche an ihre Arbeit stellen. Wir vermitteln technische Perfektion und unternehmerisches Denken.
                </p>
                <Button asChild size="lg">
                    <Link href="/academy">Zur Academy</Link>
                </Button>
            </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-headliner">Was meine Kundinnen sagen</h2>
            <p>Echte Bewertungen von zufriedenen Kundinnen, die uns ihr Vertrauen geschenkt haben.</p>
        </div>
        
        {/* Mobile Grid */}
        <div className="grid md:hidden gap-6">
             {testimonials.map((testimonial, index) => (
                <Card key={index} className="flex flex-col h-full justify-between bg-secondary/30 border-0">
                    <CardHeader>
                        <Quote className="h-8 w-8 text-primary/50 mb-4" />
                        <CardTitle as="p" className="text-base font-normal !leading-relaxed text-foreground/80">
                            {testimonial.quote}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <div className="flex">
                                {[...Array(testimonial.stars)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

        {/* Desktop Carousel */}
        <Carousel
            opts={{
                align: "start",
                loop: true,
            }}
            className="w-full hidden md:block"
        >
            <CarouselContent>
                {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1 h-full">
                            <Card className="flex flex-col h-full justify-between bg-secondary/30 border-0">
                                <CardHeader>
                                    <Quote className="h-8 w-8 text-primary/50 mb-4" />
                                    <CardTitle as="p" className="text-base font-normal !leading-relaxed text-foreground/80">
                                        {testimonial.quote}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                                        <div className="flex">
                                            {[...Array(testimonial.stars)].map((_, i) => (
                                                <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:inline-flex" />
            <CarouselNext className="hidden sm:inline-flex" />
        </Carousel>

        <div className="text-center mt-12">
            <Button asChild variant="secondary">
                <Link href="#" target="_blank">
                    <Instagram className="mr-2 h-4 w-4" /> Folge uns auf Instagram
                </Link>
            </Button>
        </div>
      </Section>

       <Section className="bg-secondary/50">
        <div className="text-center space-y-6 max-w-xl mx-auto">
            <h2 className="font-headliner">Kontakt</h2>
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

    