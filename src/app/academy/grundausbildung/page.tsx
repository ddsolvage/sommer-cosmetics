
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
                <h1 className="text-4xl sm:text-5xl font-headliner">Grundausbildung: 1:1 Wimperntechnik</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Der professionelle Einstieg in die Welt der Wimpernverlängerung. Legen Sie das Fundament für sauberes, sicheres und selbstbewusstes Arbeiten.
                </p>
                <div className="mt-8">
                    <Button asChild size="lg">
                        <Link href="/academy/bewerbung">Jetzt Platz anfragen</Link>
                    </Button>
                </div>
            </Section>

            {/* 2. Einordnung der Schulung */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Für wen diese Schulung gedacht ist</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Diese Ausbildung richtet sich an alle, die ohne Vorkenntnisse eine professionelle Karriere als Wimpernstylist/in anstreben. Sie ist die richtige Wahl, wenn Sie höchste Ansprüche an Qualität stellen und von Anfang an lernen möchten, wie man Kundinnen nicht nur zufriedenstellt, sondern begeistert.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was Sie fachlich erwartet</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Der Lehrplan ist darauf ausgelegt, Ihnen ein lückenloses theoretisches Wissen und intensive praktische Fähigkeiten zu vermitteln.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Target className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Die perfekte Applikation</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">Lernen Sie, wie einzelne Wimpern sauber und präzise appliziert werden – für ein ästhetisches und haltbares Ergebnis.</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <ShieldCheck className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Hygiene & Augengesundheit</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Verstehen Sie die Anatomie des Auges, erkennen Sie Kontraindikationen und arbeiten Sie nach höchsten Hygienestandards.</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Sparkles className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Material- & Produktkunde</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Erhalten Sie einen fundierten Überblick über Kleber, Wimpernarten und Werkzeuge, um fundierte Produktentscheidungen zu treffen.</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                 <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                         <h2 className="font-headliner !text-4xl">Wie wir ausbilden</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Unser Ausbildungskonzept basiert auf persönlicher Betreuung und maximalem Praxisbezug. Wir bilden in Kleingruppen aus, um sicherzustellen, dass jede Teilnehmerin die nötige Aufmerksamkeit erhält. Der Tag ist klar strukturiert in einen Theorieteil und eine intensive Praxisphase, in der Sie von Anfang an an einem echten Modell arbeiten.
                        </p>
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
                    <p className="mt-4 text-base text-muted-foreground">
                        Diese Ausbildung ist eine Investition in Ihre berufliche Zukunft. Finden Sie heraus, ob sie zu Ihren Zielen passt.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                    <Card className="border-green-500/30 bg-green-500/5 p-6">
                        <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                            <Check className="w-8 h-8 text-green-700"/>
                            <CardTitle as="h3" className="!text-xl text-green-800">Ideal für Sie, wenn...</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                <li>Sie als Quereinsteigerin alles von Grund auf richtig lernen möchten.</li>
                                <li>Sie höchste Ansprüche an Qualität, Sicherheit und Ästhetik haben.</li>
                                <li>Sie eine persönliche und intensive Betreuung in kleinen Gruppen schätzen.</li>
                            </ul>
                        </CardContent>
                    </Card>
                     <Card className="border-red-500/30 bg-red-500/5 p-6">
                        <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                            <X className="w-8 h-8 text-red-700"/>
                            <CardTitle as="h3" className="!text-xl text-red-800">Weniger geeignet, wenn...</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                <li>Sie eine schnelle Online-Zertifizierung ohne Praxisbezug suchen.</li>
                                <li>Sie bereits Erfahrung in der Volumentechnik haben und sich spezialisieren wollen.</li>
                                <li>Sie nicht bereit sind, die notwendige Zeit für intensives Üben zu investieren.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* 6. Rahmen & Organisation */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Rahmen & Organisation</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Alle wichtigen Details zur Schulung auf einen Blick.
                    </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 text-center max-w-6xl mx-auto">
                    <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Clock className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Dauer</h3>
                            <p className="text-sm">1 intensiver Tag (ca. 8 Std.)</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Group className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Gruppengröße</h3>
                            <p className="text-sm">Max. 2 Teilnehmerinnen</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <GraduationCap className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Zertifikat</h3>
                            <p className="text-sm">Offizielles Zertifikat nach Abschluss</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Info className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Inklusive</h3>
                            <p className="text-sm">Umfangreiches Starter-Set & Verpflegung</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den ersten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn Sie bereit sind, mit Professionalität und Leidenschaft in Ihre neue Karriere zu starten, dann freue ich mich auf Ihre Bewerbung.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Platz für Grundausbildung anfragen</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
