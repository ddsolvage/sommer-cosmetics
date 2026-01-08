
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Award, Briefcase, CreditCard, Package } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const programs = [
    {
        title: "Wimpern Grundausbildung",
        subtitle: "Der sichere Einstieg in die Beauty-Branche",
        href: "/academy/grundausbildung",
    },
    {
        title: "Volumen & Perfektionstraining",
        subtitle: "Technik, Präzision & Haltbarkeit auf neuem Level",
        href: "/academy/perfektionstraining",
    },
    {
        title: "Lash- & Browlifting Kombi",
        subtitle: "Gefragte Behandlungen professionell erlernen",
        href: "/academy/lash-browlifting",
    }
];

const benefits = [
    {
        icon: CreditCard,
        title: "Ratenzahlung",
        description: "via PayPal & Klarna"
    },
    {
        icon: Award,
        title: "Zertifikat",
        description: "Offizielle Urkunde"
    },
    {
        icon: Briefcase,
        title: "Business Coaching",
        description: "Marketing-Grundlagen inklusive"
    },
    {
        icon: Package,
        title: "Starter-Set",
        description: "Hochwertige Produkte"
    }
];

export default function AcademyPage() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'academy_hero');
    return (
        <>
            <Section className="pt-32 pb-20 text-center">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-headliner tracking-tight">Werde zertifizierte Wimpern-Stylistin</h1>
                    <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                        Professionelle Schulungen mit höchsten Standards – persönlich betreut, praxisnah und zertifiziert.
                    </p>
                </div>
            </Section>

            <Section className="!pt-0">
                <div className="grid lg:grid-cols-3 gap-8 items-stretch">
                    {programs.map(p => (
                        <Card key={p.title} className="flex flex-col bg-secondary/30 hover:bg-secondary/50 transition-colors duration-300 border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle as="h3" className="font-headliner !text-2xl">{p.title}</CardTitle>
                                <CardDescription className="text-base !mt-2">{p.subtitle}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end">
                                <Button asChild variant="link" className="p-0 text-foreground">
                                    <Link href={p.href}>
                                        Mehr erfahren <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>
            
            <Section className="!p-0">
                <div className="relative flex flex-col items-center justify-center text-center text-white py-24 sm:py-32">
                    {heroImage && (
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={heroImage.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center px-4 w-full">
                        <h2 className="text-4xl md:text-5xl font-anspruch italic">Bereit, durchzustarten?</h2>
                        <p className="mt-4 text-lg text-white/80 max-w-xl">
                            Investieren Sie in Ihre Zukunft und werden Sie zur gefragten Beauty-Expertin.
                        </p>
                        <Button asChild size="lg" className="mt-8">
                            <Link href="/academy/bewerbung">Jetzt bewerben</Link>
                        </Button>

                        <div className="mt-20 w-full p-6 sm:p-8 rounded-xl border border-white/10 bg-black/20 backdrop-blur-md">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {benefits.map((benefit) => {
                                    const Icon = benefit.icon;
                                    return (
                                        <div key={benefit.title} className="flex flex-col items-center gap-3">
                                            <Icon className="h-7 w-7 text-white/80" strokeWidth={1.5}/>
                                            <div>
                                                <h3 className="font-semibold text-white">{benefit.title}</h3>
                                                <p className="text-sm text-white/60">{benefit.description}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </>
    );
}
