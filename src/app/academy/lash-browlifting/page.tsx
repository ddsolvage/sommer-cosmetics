
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
            <Section className="py-20 mt-12 pb-20 text-center bg-secondary/30">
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
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Theorie & Produktwissen</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Verstehe die Grundlagen und die Chemie hinter den Produkten für sichere Ergebnisse.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Live-Demonstration</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Beobachte die komplette Behandlung, um jeden Schritt im Detail zu sehen.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Praxis am Modell</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Setze das Gelernte unter professioneller Anleitung direkt in die Praxis um.</p>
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
                            Effizienz und Praxisnähe stehen im Mittelpunkt. An nur einem Tag erlernst du zwei komplette Behandlungen und bist bereit, sie anzubieten.
                        </p>
                    </div>
                    <div className="mt-16 max-w-3xl mx-auto space-y-12">
                        {timelineItems.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="flex items-start gap-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                                        <Icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-headliner text-lg mb-2">{item.title}</h3>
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
                                <CardTitle as="h3" className="font-headliner !text-xl text-foreground">Geeignet, wenn du...</CardTitle>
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
                                <CardTitle as="h3" className="font-headliner !text-xl text-foreground">Eher nicht, wenn du...</CardTitle>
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
                                    <h3 className="font-headliner text-lg text-primary">Dauer</h3>
                                    <p className="text-sm text-muted-foreground">1 intensiver Tag (ca. 8 Std.)</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Starter-Set</h3>
                                    <p className="text-sm text-muted-foreground">Umfangreiches Kombi-Set inklusive</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Zertifikate</h3>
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
