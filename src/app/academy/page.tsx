
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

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

export default function AcademyPage() {
    return (
        <>
            <Section className="pt-24 sm:pt-32 pb-20 text-center">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight">
                        <span className="font-headliner">SOMMER</span> <span className="font-anspruch italic">Academy</span>
                    </h1>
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
        </>
    );
}
