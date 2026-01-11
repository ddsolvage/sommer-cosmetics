
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Eye, GraduationCap, PenSquare, X } from "lucide-react";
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
        icon: PenSquare,
        title: "Phase 1: Theorie & Demo",
        description: "Der Tag beginnt mit einer kompakten Theorie-Einheit, gefolgt von einer Live-Demonstration beider Behandlungen durch mich.",
    },
    {
        icon: Eye,
        title: "Phase 2: Praxis am Modell",
        description: "Du führst beide Behandlungen – Lash- und Browlifting – nacheinander unter meiner Anleitung an deinem eigenen Modell durch.",
    },
    {
        icon: GraduationCap,
        title: "Phase 3: Abschluss & Zertifikate",
        description: "Nach erfolgreicher Praxis erhältst du zwei Zertifikate und bist bereit, die neuen Services in deinem Studio anzubieten.",
    },
];

export default function LashBrowliftingPage() {
    return (
        <>
            <Section className="pt-20 mt-12 pb-20 text-center bg-secondary/30">
                <FunnelBlock>
                    <h1 className="text-4xl sm:text-5xl font-headliner">Lash- & Browlifting Schulung</h1>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Kompakte Intensivschulung für zwei stark nachgefragte Behandlungen – ideal als Zusatzleistung im Studio.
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
                        Diese Kombischulung ist perfekt für Kosmetikerinnen, Friseurinnen oder Wimpernstylistinnen, die ihr Service-Angebot profitabel erweitern möchten. Wenn du lernen willst, wie man natürliche Schönheit mit Lifting-Techniken unterstreicht und Kundinnen eine Alternative zur Wimpernverlängerung bietet, bist du hier richtig.
                    </p>
                </FunnelBlock>
            </Section>

            <Section className="bg-secondary/30">
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Was du lernst</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Du erlernst beide Behandlungen von Grund auf – mit einem tiefen Verständnis für Produkte, Timing und individuelle Ergebnisse.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-semibold">Theorie & Produktwissen</CardTitle>
                            </CardHeader>
                        </Card>
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-semibold">Live-Demonstration</CardTitle>
                            </CardHeader>
                        </Card>
                        <Card className="bg-background/70 border-0 shadow-none text-center">
                            <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Praxis am Modell</CardTitle>
                            </CardHeader>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>
            
            <Section>
                <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Effizienz und Praxisnähe stehen im Mittelpunkt. An nur einem Tag erlernst du zwei komplette Behandlungen und bist bereit, sie anzubieten.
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
                                    <li>...dein Service-Portfolio clever und profitabel erweitern möchtest.</li>
                                    <li>...als Friseurin oder Kosmetikerin gefragte Zusatzleistungen anbieten willst.</li>
                                    <li>...eine effiziente, praxisnahe Schulung für zwei Behandlungen suchst.</li>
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
                                    <li>...dich ausschließlich auf Wimpernverlängerungen spezialisieren willst.</li>
                                    <li>...eine rein theoretische Online-Schulung ohne Praxis am Modell bevorzugst.</li>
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
                            Alles, was du für einen erfolgreichen Start wissen musst.
                        </p>
                    </div>
                    <Card className="max-w-3xl mx-auto mt-12 bg-secondary/50 border-0 shadow-sm rounded-xl">
                        <CardContent className="p-8">
                             <div className="grid sm:grid-cols-3 gap-8 text-center">
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Dauer</h3>
                                    <p className="text-sm text-muted-foreground">1 intensiver Tag (ca. 8 Std.)</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Starter-Set</h3>
                                    <p className="text-sm text-muted-foreground">Umfangreiches Kombi-Set inklusive</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-semibold text-lg text-primary">Zertifikate</h3>
                                    <p className="text-sm text-muted-foreground">Zwei Zertifikate (Lash- & Browlifting)</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </FunnelBlock>
            </Section>
            
            <Section className="bg-secondary/30">
                <FunnelBlock className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit, dein Angebot zu erweitern?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn du bereit bist, zwei hochprofitable Behandlungen professionell zu erlernen und deine Kundinnen zu begeistern, freue ich mich auf deine Bewerbung.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Zur Bewerbung</Link>
                    </Button>
                </FunnelBlock>
            </Section>
        </>
    );
}
