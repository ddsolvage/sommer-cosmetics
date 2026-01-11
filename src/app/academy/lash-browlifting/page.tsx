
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
                <h1 className="text-4xl sm:text-5xl font-headliner">Kombischulung: Lash- & Browlifting</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Erweitern Sie Ihr Portfolio um zwei der gefragtesten Beauty-Behandlungen. Lernen Sie beide Techniken an einem Tag – effizient, sicher und praxisorientiert.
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
                        Diese Kombischulung ist perfekt für Kosmetikerinnen, Friseurinnen oder Quereinsteigerinnen, die ihr Service-Angebot clever und profitabel erweitern möchten. Wenn Sie lernen wollen, wie man natürliche Schönheit mit Lifting-Techniken unterstreicht und Kundinnen eine Alternative zur Wimpernverlängerung bietet, sind Sie hier genau richtig.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was Sie fachlich erwartet</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Sie erlernen beide Behandlungen von Grund auf – mit einem tiefen Verständnis für Produkte, Timing und individuelle Ergebnisse.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Target className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Theorie & Praxis Lashlifting</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">Von der Auswahl der richtigen Silikonpads bis zum perfekten Schwung – Sie meistern die Technik für einen atemberaubenden Wimpernaufschlag.</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <ShieldCheck className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Theorie & Praxis Browlifting</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Lernen Sie, wie Sie Augenbrauen in die gewünschte Form bringen, fixieren und ein symmetrisches, gepflegtes Ergebnis erzielen.</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Sparkles className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Produktwissen & Finishing</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Verstehen Sie die Chemie hinter den Lotions, meistern Sie Einwirkzeiten und perfektionieren Sie das Ergebnis durch Färben und Pflege.</p>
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
                            Effizienz und Praxisnähe stehen im Mittelpunkt. Nach einer kompakten, aber fundierten Theoriephase arbeiten Sie den Großteil des Tages an echten Modellen – für beide Behandlungen. Die kleine Gruppengröße stellt sicher, dass Sie jederzeit Fragen stellen können und individuelles Feedback zu Ihrer Arbeit erhalten.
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
                                <li>Sie Ihr Service-Portfolio clever und gewinnbringend erweitern möchten.</li>
                                <li>Sie als Friseurin oder Kosmetikerin gefragte Zusatzleistungen anbieten wollen.</li>
                                <li>Sie auch ohne Vorkenntnisse im Bereich Wimpern/Brauen starten möchten.</li>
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
                                <li>Sie sich ausschließlich auf Wimpernverlängerungen spezialisieren wollen.</li>
                                <li>Sie bereits Profi in beiden Lifting-Bereichen sind und nur ein Update suchen.</li>
                                <li>Sie eine rein theoretische oder Online-Schulung bevorzugen.</li>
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
                            <p className="text-sm">Zwei Zertifikate (Lash- & Browlifting)</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Info className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Inklusive</h3>
                            <p className="text-sm">Umfangreiches Kombi-Starter-Set & Verpflegung</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit, Ihr Angebot zu erweitern?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn Sie bereit sind, zwei hochprofitable Behandlungen professionell zu erlernen und Ihre Kundinnen zu begeistern, freue ich mich auf Ihre Bewerbung.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Platz für Kombischulung anfragen</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
