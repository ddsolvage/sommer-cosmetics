
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, GraduationCap, Group, Info, ShieldCheck, Sparkles, Target, UserCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LashBrowliftingPage() {
    return (
        <>
            {/* 1. Editorial Hero */}
            <Section className="pt-32 pb-20 text-center bg-secondary/30">
                <h1 className="text-4xl sm:text-5xl font-headliner">Lash- & Browlifting Schulung</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Kompakte Intensivschulung für zwei stark nachgefragte Behandlungen – ideal als Zusatzleistung im Studio.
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
                        Diese Kombischulung ist perfekt für Kosmetikerinnen, Friseurinnen oder Wimpernstylistinnen, die ihr Service-Angebot profitabel erweitern möchten. Wenn Sie lernen wollen, wie man natürliche Schönheit mit Lifting-Techniken unterstreicht und Kundinnen eine Alternative zur Wimpernverlängerung bietet, sind Sie hier richtig.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was du lernst</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Sie erlernen beide Behandlungen von Grund auf – mit einem tiefen Verständnis für Produkte, Timing und individuelle Ergebnisse.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Theorie & Produktwissen</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Live-Demonstration</CardTitle>
                        </CardHeader>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                           <CardTitle as="h3" className="!text-xl font-semibold">Praxis am Modell</CardTitle>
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
                            Effizienz und Praxisnähe stehen im Mittelpunkt. Nach einer kompakten, aber fundierten Theoriephase und einer Live-Demonstration arbeiten Sie den Großteil des Tages selbstständig an einem echten Modell – für beide Behandlungen.
                        </p>
                    </div>
                     <div className="aspect-[4/3] rounded-lg overflow-hidden">
                        <Image src="https://picsum.photos/seed/academy-lifting/800/600" alt="Arbeitsweise in der Lifting-Schulung" width={800} height={600} className="object-cover w-full h-full" data-ai-hint="brow lamination process" />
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
                                <li>du dein Service-Portfolio clever erweitern möchtest.</li>
                                <li>du als Friseurin oder Kosmetikerin gefragte Zusatzleistungen anbieten willst.</li>
                                <li>du eine effiziente Schulung für zwei Behandlungen suchst.</li>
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
                                <li>du dich ausschließlich auf Wimpernverlängerungen spezialisieren willst.</li>
                                <li>du eine rein theoretische oder Online-Schulung bevorzugst.</li>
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
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-center max-w-5xl mx-auto">
                    <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Clock className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Dauer</h3>
                            <p className="text-sm">1 intensiver Tag (ca. 8 Std.)</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Info className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Starter-Set</h3>
                            <p className="text-sm">Umfangreiches Kombi-Starter-Set inklusive</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <GraduationCap className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Zertifikat</h3>
                            <p className="text-sm">Zwei Zertifikate (Lash- & Browlifting)</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit, Ihr Angebot zu erweitern?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn du bereit bist, zwei hochprofitable Behandlungen professionell zu erlernen und deine Kundinnen zu begeistern, freue ich mich auf deine Bewerbung.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Zur Bewerbung</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
