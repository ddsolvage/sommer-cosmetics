
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Eye, MessageSquare, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const FunnelBlock = ({ children, className, ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className={className}
        {...props}
    >
        {children}
    </motion.div>
);

const timelineItems = [
    {
        icon: MessageSquare,
        title: "Phase 1: Bedarfsanalyse",
        description: "Vor der Schulung besprechen wir deine aktuellen Herausforderungen und Ziele, um das Training perfekt auf dich abzustimmen.",
    },
    {
        icon: Eye,
        title: "Phase 2: Intensivtag im Studio",
        description: "An einem ganzen Tag arbeiten wir 1:1 an deiner Technik. Wir analysieren, korrigieren und perfektionieren deine Arbeitsweise direkt am Modell.",
    },
    {
        icon: Sparkles,
        title: "Phase 3: Ergebnis & Zertifikat",
        description: "Du verlässt das Studio mit verfeinerter Technik, neuem Selbstvertrauen und einem Zertifikat, das deine Expertise bestätigt.",
    },
];

export default function PerfektionstrainingPage() {
    return (
        <>
            <Section className="pt-20 mt-12 pb-20 text-center bg-secondary/30">
                <FunnelBlock>
                    <h1 className="text-4xl sm:text-5xl font-headliner">Perfektionstraining für Wimpernstylistinnen</h1>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Für Stylistinnen, die ihre Technik verfeinern, Haltbarkeit verbessern und Sets präzise auf Kundinnen abstimmen möchten.
                    </p>
                    <div className="mt-8">
                        <Button asChild size="lg">
                            <Link href="/academy/bewerbung">Platz anfragen</Link>
                        </Button>
                    </div>
                </FunnelBlock>
            </Section>

            <Section>
                <FunnelBlock className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Für wen diese Schulung gedacht ist</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Dieses Training richtet sich an Wimpernstylistinnen mit Erfahrung in der 1:1 Technik, die den nächsten Schritt gehen wollen. Es ist ideal, wenn du deine handwerkliche Präzision verbessern, die Haltbarkeit deiner Arbeit maximieren und dich als Expertin für individuelle Volumen-Looks positionieren möchtest.
                    </p>
                </FunnelBlock>
            </Section>

            <Section className="bg-secondary/30">
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Was du lernst</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Der Fokus liegt auf der Analyse und Optimierung deiner bestehenden Arbeitsweise sowie fortgeschrittenen Techniken.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner">Analyse & Fehlerkorrektur</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Wir analysieren deine Arbeitsweise und korrigieren gezielt technische Fehler.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner">Haltbarkeit & Styling</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Vertiefe dein Wissen über Kleber, Applikation und Mappings für maximale Haltbarkeit.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-headliner">Volumen- & Spezialtechniken</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Erlerne und verfeinere die Erstellung perfekter Volumenfächer und spezieller Looks.</p>
                            </CardContent>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>
            
            <Section>
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Im Perfektionstraining arbeiten wir gezielt an deinen individuellen Herausforderungen. Jeder Schritt ist darauf ausgelegt, dich auf das nächste Level zu heben.
                        </p>
                    </div>
                    <div className="relative mt-16 max-w-3xl mx-auto">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" aria-hidden="true"></div>
                        {timelineItems.map((item, index) => {
                            const Icon = item.icon;
                            const isEven = index % 2 === 0;
                            return (
                                <div key={index} className="relative flex md:items-center gap-6 md:gap-12 mb-12 last:mb-0">
                                    <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center relative z-10 md:order-2`}>
                                        <Icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div className={`w-full md:w-1/2 text-left ${isEven ? 'md:order-1 md:text-right' : 'md:order-3 md:text-left'}`}>
                                        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </FunnelBlock>
            </Section>

            <Section className="bg-secondary/30">
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Passen wir zueinander?</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                        <Card className="border-primary/10 bg-transparent shadow-none p-6 rounded-lg">
                             <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Check className="w-5 h-5 text-primary"/>
                                </div>
                                <CardTitle as="h3" className="!text-xl text-foreground font-semibold">Geeignet, wenn du...</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <ul className="space-y-3 text-muted-foreground">
                                    <li>...bereits Erfahrung als Wimpernstylistin hast und sicher in der 1:1 Technik bist.</li>
                                    <li>...deine Qualität und Ergebnisse auf ein neues, professionelles Level heben willst.</li>
                                    <li>...bereit bist, deine Arbeitsweise kritisch zu hinterfragen und zu optimieren.</li>
                                </ul>
                            </CardContent>
                        </Card>
                        <Card className="border-destructive/10 bg-transparent shadow-none p-6 rounded-lg">
                            <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                                    <X className="w-5 h-5 text-destructive"/>
                                </div>
                                <CardTitle as="h3" className="!text-xl text-foreground font-semibold">Eher nicht, wenn du...</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <ul className="space-y-3 text-muted-foreground">
                                    <li>...noch keine fundierte Praxiserfahrung in der Wimpernverlängerung hast.</li>
                                    <li>...eine schnelle Abkürzung statt detaillierter, präziser Arbeit suchst.</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>

            <Section>
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Rahmen & Organisation</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Ein Training, das sich voll und ganz auf dich konzentriert.
                        </p>
                    </div>
                     <Card className="max-w-3xl mx-auto mt-12 bg-secondary/50 border-0 shadow-sm rounded-xl">
                        <CardContent className="p-8">
                             <div className="grid sm:grid-cols-3 gap-8 text-center">
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Dauer</h3>
                                    <p className="text-sm text-muted-foreground">1 intensiver Tag (ca. 7 Std.)</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Betreuung</h3>
                                    <p className="text-sm text-muted-foreground">1:1 oder max. 2 Teilnehmerinnen</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Zertifikat</h3>
                                    <p className="text-sm text-muted-foreground">Zertifikat für Volumen- & Perfektionstechniken</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </FunnelBlock>
            </Section>
            
            <Section className="bg-secondary/30">
                <FunnelBlock className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den nächsten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn du deine Fähigkeiten auf ein neues Level heben und dich als Volumen-Expertin etablieren möchtest, freue ich mich auf deine Anfrage.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Platz anfragen</Link>
                    </Button>
                </FunnelBlock>
            </Section>
        </>
    );
}
