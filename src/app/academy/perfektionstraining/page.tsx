
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, GraduationCap, Group, Info, ShieldCheck, Sparkles, Target, UserCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function PerfektionstrainingPage() {
    return (
        <>
            {/* 1. Editorial Hero */}
            <Section className="pt-32 pb-20 text-center bg-secondary/30">
                <h1 className="text-4xl sm:text-5xl font-headliner">Perfektionstraining: Volumen & Fächertechnik</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Heben Sie Ihre Fähigkeiten auf das nächste Level. Perfektionieren Sie Ihre Technik, maximieren Sie die Haltbarkeit und kreieren Sie makellose Volumen-Looks.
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
                        Dieses Training richtet sich an Wimpernstylistinnen mit solider Erfahrung in der 1:1 Technik, die bereit für den nächsten Schritt sind. Es ist ideal, wenn Sie Ihre handwerkliche Präzision verfeinern, Ihre Preise selbstbewusst anheben und sich als Expertin für Volumentechnik am Markt positionieren möchten.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was Sie fachlich erwartet</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Der Fokus liegt auf fortgeschrittenen Techniken und dem tiefen Verständnis für ein perfektes, langanhaltendes Ergebnis.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Target className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Perfekte Fächertechnik</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">Lernen Sie verschiedene Techniken zur Erstellung symmetrischer, leichter Volumenfächer (2D-XD), die den Naturwimpern nicht schaden.</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <ShieldCheck className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Kleber & Haltbarkeit</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Vertiefen Sie Ihr Wissen über Kleber, Luftfeuchtigkeit und Applikation, um die Wimpernhaltbarkeit signifikant zu verlängern.</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <Sparkles className="w-6 h-6 text-primary"/>
                            </div>
                            <CardTitle as="h3" className="!text-xl font-semibold">Augen-Styling & Mappings</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Erfahren Sie, wie Sie durch gezieltes Mapping und verschiedene Layering-Techniken individuelle Looks für jede Augenform kreieren.</p>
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
                            Im Perfektionstraining arbeiten wir gezielt an Ihren individuellen Herausforderungen. Wir analysieren Ihre bisherige Technik und setzen genau dort an, wo Sie sich verbessern möchten. In einer 1:1-Betreuung oder in einer Kleinstgruppe feilen wir gemeinsam an Details, korrigieren Fehler und heben Ihre Arbeit auf ein neues handwerkliches Niveau.
                        </p>
                    </div>
                     <div className="aspect-[4/3] rounded-lg overflow-hidden">
                        <Image src="https://picsum.photos/seed/academy-perfect/800/600" alt="Arbeitsweise im Perfektionstraining" width={800} height={600} className="object-cover w-full h-full" data-ai-hint="advanced beauty training" />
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
                                <li>Sie die 1:1 Technik sicher beherrschen und den nächsten Schritt gehen wollen.</li>
                                <li>Sie Ihre Technik auf Experten-Niveau heben und höhere Preise rechtfertigen möchten.</li>
                                <li>Sie bereit sind, Ihre bisherige Arbeitsweise kritisch zu hinterfragen und zu verbessern.</li>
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
                                <li>Sie noch keine oder nur sehr wenig Erfahrung mit Wimpernverlängerung haben.</li>
                                <li>Sie nach einer schnellen Abkürzung zur Volumentechnik suchen.</li>
                                <li>Sie nicht offen für konstruktives, ehrliches Feedback sind.</li>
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
                            <p className="text-sm">1 intensiver Tag (ca. 7 Std.)</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Group className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Betreuung</h3>
                            <p className="text-sm">1:1 oder max. 2 Teilnehmerinnen</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <GraduationCap className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Zertifikat</h3>
                            <p className="text-sm">Zertifikat für Volumentechnik</p>
                        </CardContent>
                    </Card>
                     <Card className="border-0 bg-transparent shadow-none">
                        <CardContent className="p-0 flex flex-col items-center">
                            <Info className="w-10 h-10 text-primary mb-3"/>
                            <h3 className="font-semibold text-lg">Inklusive</h3>
                            <p className="text-sm">Verpflegung & Analyse Ihrer Arbeit</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den nächsten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn Sie Ihre Fähigkeiten auf ein neues Level heben und sich als Volumen-Expertin etablieren möchten, freue ich mich auf Ihre Anfrage.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Platz für Perfektionstraining anfragen</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
