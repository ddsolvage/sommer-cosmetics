
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Cloud, Home, Users, X } from "lucide-react";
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
      icon: Cloud,
      title: "Phase 1: Online-Theorie",
      description: "Lerne die gesamte Theorie flexibel von zu Hause aus in deinem eigenen Tempo. Du erhältst vorab Zugang zu unserem umfassenden Online-Lernportal.",
    },
    {
      icon: Users,
      title: "Phase 2: Praxistage im Studio",
      description: "An zwei intensiven Tagen im Studio setzen wir die Theorie in die Praxis um. Du arbeitest erst an Übungsköpfen und dann an echten Modellen.",
    },
    {
      icon: Home,
      title: "Phase 3: Nachbetreuung & Zertifikat",
      description: "Auch nach der Schulung stehen wir dir zur Seite. Nach erfolgreichem Abschluss erhältst du dein Zertifikat und bist bereit, durchzustarten.",
    },
];

export default function GrundausbildungPage() {
    return (
        <>
            <Section className="py-20 mt-12 pb-20 text-center bg-secondary/30">
                <FunnelBlock>
                    <h1 className="text-4xl sm:text-5xl font-headliner">Grundausbildung Wimpernstylistin</h1>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Ein strukturierter, sicherer Einstieg in die professionelle Wimpernverlängerung – mit Fokus auf Technik, Hygiene und selbstbewusstes Arbeiten.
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
                        Diese Schulung richtet sich an Frauen, die den Beruf der Wimpernstylistin von Grund auf erlernen möchten – sei es als Nebenberuf, in der Elternzeit oder mit dem Ziel, sich langfristig selbstständig zu machen.
                    </p>
                    <p className="mt-4 text-base text-muted-foreground">
                        Es sind keine Vorkenntnisse nötig. Wichtig ist lediglich die Bereitschaft, sauber zu arbeiten und intensiv zu üben.
                    </p>
                </FunnelBlock>
            </Section>

            <Section className="bg-secondary/30">
                 <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Was du wirklich lernst</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                           Der Lehrplan ist darauf ausgelegt, dir ein lückenloses theoretisches Wissen und intensive praktische Fähigkeiten zu vermitteln.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                         <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">1:1 Technik von Grund auf</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Erlerne die Basis für saubere, präzise und haltbare Wimpern-Applikationen.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Materialkunde & Produktchemie</CardTitle>
                            </CardHeader>
                             <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Verstehe, welche Produkte wie funktionieren, um beste Ergebnisse zu erzielen.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Hygiene, Augenerkrankungen & Sicherheit</CardTitle>
                            </CardHeader>
                             <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Lerne, Risiken zu erkennen und einen sicheren Arbeitsplatz zu garantieren.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Praxis an Übungskopf & Modellen</CardTitle>
                            </CardHeader>
                             <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Setze die Theorie unter professioneller Anleitung direkt in die Praxis um.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Grundlagen zu Marketing & Kundengewinnung</CardTitle>
                            </CardHeader>
                             <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Erfahre, wie du deine ersten Kundinnen gewinnst und Preise kalkulierst.</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle as="h3" className="!text-xl font-headliner font-semibold">Social Media & Bild-/Videogrundlagen</CardTitle>
                            </CardHeader>
                             <CardContent>
                                <p className="text-sm max-w-xs mx-auto">Lerne, deine Arbeit ansprechend zu präsentieren und online sichtbar zu werden.</p>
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
                            Unsere Ausbildung kombiniert flexible Online-Theorie mit intensiver Praxis vor Ort, um dir einen fundierten und effizienten Lernprozess zu ermöglichen.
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
                                    <li>...neu in der Branche startest und eine solide, professionelle Basis suchst.</li>
                                    <li>...Wert auf Qualität, Sicherheit und eine saubere Arbeitstechnik legst.</li>
                                    <li>...eine persönliche Betreuung in kleinen Gruppen schätzt.</li>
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
                                    <li>...nur ein schnelles Online-Zertifikat ohne intensive Praxis möchtest.</li>
                                    <li>...nicht bereit bist, sorgfältig und geduldig zu üben.</li>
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
                             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Starter-Set</h3>
                                    <p className="text-sm text-muted-foreground">Inklusive hochwertigem Set (Wert ca. 250€)</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Zertifikat</h3>
                                    <p className="text-sm text-muted-foreground">Nach erfolgreicher praktischer Arbeit</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Betreuung</h3>
                                    <p className="text-sm text-muted-foreground">Persönliche Begleitung auch nach der Schulung</p>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <h3 className="font-headliner text-lg text-primary">Ratenzahlung</h3>
                                    <p className="text-sm text-muted-foreground">Bequem via PayPal oder Klarna möglich</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </FunnelBlock>
            </Section>
            
            <Section className="bg-secondary/30">
                <FunnelBlock className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den ersten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                       Wenn du dir einen fundierten Einstieg wünschst und Wert auf Qualität legst, kannst du hier unverbindlich einen Platz anfragen.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Zur Bewerbung</Link>
                    </Button>
                </FunnelBlock>
            </Section>
        </>
    );
}
