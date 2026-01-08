
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, Award, Briefcase, Package } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const programs = [
    {
        title: "Wimpern Grundausbildung",
        duration: "3 Tage Intensiv",
        includes: ["1:1 Technik", "Materialkunde", "Hygiene", "Starter-Kit", "Zertifikat"],
        target: "Für Anfängerinnen ohne Vorkenntnisse, die höchste Standards von Anfang an lernen möchten."
    },
    {
        title: "Volumen & Perfektionstraining",
        duration: "2 Tage",
        includes: ["Volumentechniken (2D-5D)", "Fächertechnik", "Kleben & Haltbarkeit", "Zertifikat"],
        target: "Für Stylistinnen mit Grundkenntnissen, die ihre Technik auf ein neues Level heben wollen."
    },
    {
        title: "Lash- & Browlifting Kombi",
        duration: "1 Tag",
        includes: ["Lashlifting Theorie & Praxis", "Browlifting Theorie & Praxis", "Starter-Kit", "Zertifikat"],
        target: "Für alle, die ihr Service-Angebot mit gefragten Behandlungen erweitern wollen."
    }
];

const trustItems = [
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
]

export default function AcademyPage() {
    const featureImage = PlaceHolderImages.find(p => p.id === "academy_hero");
    const ctaImage = PlaceHolderImages.find(p => p.id === "hero");
    return (
        <>
            <Section className="bg-secondary pt-24 sm:pt-32">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
                    <div className="space-y-6">
                        <h1 className="text-foreground/90">
                            Exzellenz ist eine Haltung.
                        </h1>
                        <p className="text-xl font-light max-w-prose">
                           Wir bilden die nächste Generation von Beauty-Expertinnen aus. Professionell, präzise und praxisnah.
                        </p>
                        
                        <Button asChild size="lg">
                            <Link href="/academy/apply">Bewerbung starten</Link>
                        </Button>
                    </div>
                     <div className="aspect-[4/3]">
                        {featureImage && (
                        <Image
                            src={featureImage.imageUrl}
                            alt={featureImage.description}
                            width={800}
                            height={600}
                            className="object-cover w-full h-full"
                            data-ai-hint={featureImage.imageHint}
                        />
                        )}
                    </div>
                </div>
            </Section>

            <Section>
                <div className="space-y-4 text-center max-w-2xl mx-auto mb-16">
                    <h2>Unsere Schulungsprogramme</h2>
                    <p>Wählen Sie das Programm, das zu Ihren Karrierezielen passt. Jede Schulung ist darauf ausgelegt, technische Perfektion und unternehmerisches Denken zu vermitteln.</p>
                </div>
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    {programs.map(p => (
                        <Card key={p.title} className="flex flex-col h-full bg-transparent shadow-none border">
                            <CardHeader>
                                <CardTitle as="h3" className="font-headliner !text-2xl">{p.title}</CardTitle>
                                <p className="font-semibold text-primary">{p.duration}</p>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="mb-6">{p.target}</p>
                                <ul className="space-y-3">
                                    {p.includes.map(item => (
                                        <li key={item} className="flex items-start">
                                            <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                             <div className="p-6 pt-0">
                                <Button asChild className="w-full mt-4" variant="secondary">
                                    <Link href="/academy/apply">Jetzt bewerben</Link>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section className="bg-secondary">
                <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
                    <div className="space-y-10">
                        <h2>Für wen sind unsere Schulungen?</h2>
                        <ul className="space-y-8 text-left">
                            <li>
                                <p className="font-semibold text-foreground mb-1">Anfängerinnen</p>
                                <p>Die den Grundstein für eine erfolgreiche Karriere legen und höchste Standards anstreben.</p>
                            </li>
                            <li>
                                <p className="font-semibold text-foreground mb-1">Selbstständige Stylistinnen</p>
                                <p>Die ihr Service-Portfolio erweitern oder ihre Techniken auf ein neues Qualitätslevel heben möchten.</p>
                            </li>
                            <li>
                                <p className="font-semibold text-foreground mb-1">Studio-Inhaberinnen</p>
                                <p>Die ihr Team auf den höchsten Qualitätsstandard bringen und die neuesten Techniken anbieten wollen.</p>
                            </li>
                        </ul>
                    </div>
                     <div className="space-y-10">
                        <h2 className="text-foreground">So läuft die Bewerbung ab</h2>
                        <div className="space-y-8 text-left">
                            <div className="flex items-start gap-6">
                                <div className="text-xl font-semibold text-primary w-8 text-center shrink-0">1.</div>
                                <div>
                                    <p className="font-semibold text-foreground mb-1">Online-Bewerbung</p>
                                    <p>Füllen Sie das Bewerbungsformular sorgfältig aus. Wir möchten mehr über Sie und Ihre Ziele erfahren.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="text-xl font-semibold text-primary w-8 text-center shrink-0">2.</div>
                                <div>
                                    <p className="font-semibold text-foreground mb-1">Prüfung & Rückmeldung</p>
                                    <p>Wir prüfen Ihre Bewerbung und melden uns innerhalb von 3-5 Werktagen persönlich bei Ihnen.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="text-xl font-semibold text-primary w-8 text-center shrink-0">3.</div>
                                <div>
                                    <p className="font-semibold text-foreground mb-1">Beratungsgespräch</p>
                                    <p>In einem kurzen Gespräch klären wir offene Fragen und stellen sicher, dass die Schulung zu Ihnen passt.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <section className="relative !p-0">
                {ctaImage && (
                    <Image 
                        src={ctaImage.imageUrl}
                        alt={ctaImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={ctaImage.imageHint}
                    />
                )}
                <div className="relative z-10 bg-black/40">
                    <Section className="text-center text-white">
                        <div className="max-w-screen-xl mx-auto flex flex-col items-center space-y-12">
                             <div className="space-y-6 max-w-2xl">
                                <h2 className="text-white">Bereit, durchzustarten?</h2>
                                <p className="text-white/80 max-w-prose mx-auto">
                                    Investieren Sie in Ihre Zukunft und werden Sie zur gefragten Beauty-Expertin.
                                </p>
                                 <Button asChild size="lg" variant="secondary">
                                    <Link href="/academy/apply">Jetzt bewerben</Link>
                                </Button>
                            </div>

                            <div className="w-full p-6 sm:p-8 rounded-xl border border-white/10 bg-black/20 backdrop-blur-md">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                    {trustItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div key={item.title} className="flex flex-col items-center gap-3 text-center">
                                                <Icon className="h-7 w-7 text-white/80 mb-2"/>
                                                <div>
                                                    <p className="font-medium text-sm text-white">{item.title}</p>
                                                    <p className="text-xs text-white/60">{item.description}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </Section>
                </div>
            </section>
        </>
    );
}
