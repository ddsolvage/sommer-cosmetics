
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, GraduationCap, Group, Info, ShieldCheck, Sparkles, Target, UserCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function GrundausbildungPage() {
    return (
        <>
            {/* 1. Editorial Hero */}
            <Section className="pt-32 pb-20 text-center bg-secondary/30">
                <h1 className="text-4xl sm:text-5xl font-headliner">Grundausbildung Wimpernstylistin</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Ein strukturierter, sicherer Einstieg in die professionelle Wimpernverlängerung – mit Fokus auf Technik, Hygiene und selbstbewusstes Arbeiten.
                </p>
                <div className="mt-8">
                    <Button asChild size="lg">
                        <Link href="/academy/bewerbung">Platz anfragen</Link>
                    </Button>
                </div>
            </Section>

            {/* 2. Einordnung der Schulung */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Für wen diese Schulung gedacht ist</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Diese Schulung richtet sich an Frauen, die den Beruf der Wimpernstylistin von Grund auf erlernen möchten – sei es als Nebenberuf, in der Elternzeit oder mit dem Ziel, sich langfristig selbstständig zu machen.
                    </p>
                    <p className="mt-4 text-base text-muted-foreground">
                        Es sind keine Vorkenntnisse nötig. Wichtig ist lediglich die Bereitschaft, sauber zu arbeiten und intensiv zu üben.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was du lernst</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Der Lehrplan ist darauf ausgelegt, Ihnen ein lückenloses theoretisches Wissen und intensive praktische Fähigkeiten zu vermitteln.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">1:1 Technik von Grund auf</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Materialkunde & Produktchemie</CardTitle>
                        </CardHeader>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Hygiene, Augenerkrankungen & Sicherheit</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Praxis an Übungskopf & Modellen</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Grundlagen zu Marketing & Kundengewinnung</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Social Media & Bild-/Videogrundlagen</CardTitle>
                        </CardHeader>
                    </Card>
                </div>
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                 <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                         <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Unsere Ausbildung kombiniert flexible Online-Theorie mit intensiver Praxis vor Ort, um Ihnen einen fundierten und effizienten Lernprozess zu ermöglichen. Wir legen Wert auf persönliche Anleitung und ehrliches Feedback in einer professionellen Atmosphäre ohne Massenabfertigung.
                        </p>
                        <ul className="mt-6 space-y-3 list-disc list-inside text-muted-foreground">
                            <li>Online-Theorie vorab (flexibel von Zuhause)</li>
                            <li>2 intensive Praxistage vor Ort</li>
                            <li>Arbeiten an echten Modellen</li>
                            <li>Persönliche Anleitung & Feedback</li>
                        </ul>
                    </div>
                     <div className="aspect-[4/3] rounded-lg overflow-hidden">
                        <Image src="https://picsum.photos/seed/academy-work/800/600" alt="Arbeitsweise in der Academy" width={800} height={600} className="object-cover w-full h-full" data-ai-hint="beauty training session" />
                    </div>
                </div>
            </Section>

            {/* 5. Geeignet / Nicht geeignet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Passen wir zueinander?</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                    <Card className="border-primary/20 bg-background/50 p-6">
                        <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                            <Check className="w-8 h-8 text-primary/80"/>
                            <CardTitle as="h3" className="!text-xl text-foreground">Geeignet, wenn...</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                <li>du neu startest und eine solide Basis suchst.</li>
                                <li>du Wert auf Qualität, Sicherheit und sauberes Arbeiten legst.</li>
                                <li>du eine persönliche Betreuung in kleinen Gruppen schätzt.</li>
                            </ul>
                        </CardContent>
                    </Card>
                     <Card className="border-destructive/20 bg-background/50 p-6">
                        <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                            <X className="w-8 h-8 text-destructive/80"/>
                            <CardTitle as="h3" className="!text-xl text-foreground">Nicht geeignet, wenn...</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                <li>du nur ein schnelles Online-Zertifikat möchtest.</li>
                                <li>du nicht bereit bist, intensiv und sorgfältig zu üben.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* 6. Rahmen & Organisation */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Rahmen & Organisation</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 text-center max-w-6xl mx-auto">
                    <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Info className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Starter-Set</h3>
                            <p className="text-sm">Inkl. hochwertigem Starterset (ca. 250 € Wert)</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <GraduationCap className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Zertifikat</h3>
                            <p className="text-sm">Zertifikat nach erfolgreicher Teilnahme</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Group className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Betreuung</h3>
                            <p className="text-sm">Persönliche Betreuung auch nach der Schulung</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Clock className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Ratenzahlung</h3>
                            <p className="text-sm">Zahlung via PayPal / Klarna möglich</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den ersten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                       Wenn du dir einen fundierten Einstieg wünschst und Wert auf Qualität legst, kannst du hier unverbindlich einen Platz anfragen.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Zur Bewerbung</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
