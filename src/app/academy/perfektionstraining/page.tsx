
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
                <h1 className="text-4xl sm:text-5xl font-headliner">Perfektionstraining für Wimpernstylistinnen</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Für Stylistinnen, die ihre Technik verfeinern, Haltbarkeit verbessern und Sets präzise auf Kundinnen abstimmen möchten.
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
                        Dieses Training richtet sich an Wimpernstylistinnen mit Erfahrung in der 1:1 Technik, die den nächsten Schritt gehen wollen. Es ist ideal, wenn Sie Ihre handwerkliche Präzision verbessern, die Haltbarkeit Ihrer Arbeit maximieren und sich als Expertin für individuelle Volumen-Looks positionieren möchten.
                    </p>
                </div>
            </Section>

            {/* 3. Was dich fachlich erwartet */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Was du lernst</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Der Fokus liegt auf der Analyse und Optimierung deiner bestehenden Arbeitsweise sowie fortgeschrittenen Techniken.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Analyse & Fehlerkorrektur</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">Wir analysieren deine Arbeitsweise und korrigieren gezielt technische Fehler.</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/70">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Haltbarkeit & Styling</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Vertiefe dein Wissen über Kleber, Applikation und Mappings für maximale Haltbarkeit.</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-background/70">
                        <CardHeader>
                           <CardTitle as="h3" className="!text-xl font-semibold">Volumen- & Spezialtechniken</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm">Erlerne und verfeinere die Erstellung perfekter Volumenfächer und spezieller Looks.</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                 <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                         <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                        <p className="mt-4 text-base text-muted-foreground">
                            Im Perfektionstraining arbeiten wir gezielt an deinen individuellen Herausforderungen. In einer 1:1-Betreuung oder einer Kleinstgruppe analysieren wir deine Technik und setzen genau dort an, wo du dich verbessern möchtest.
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
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                    <Card className="border-primary/20 bg-background/50 p-6">
                        <CardHeader className="flex-row items-center gap-4 p-0 mb-4">
                            <Check className="w-8 h-8 text-primary/80"/>
                            <CardTitle as="h3" className="!text-xl text-foreground">Geeignet, wenn...</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                <li>du bereits Erfahrung als Wimpernstylistin hast.</li>
                                <li>du deine Qualität und Ergebnisse auf ein neues Level heben willst.</li>
                                <li>du bereit bist, deine Arbeitsweise kritisch zu hinterfragen.</li>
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
                                <li>du noch keine Praxiserfahrung in der Wimpernverlängerung hast.</li>
                                <li>du eine schnelle Abkürzung statt detaillierter Arbeit suchst.</li>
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
                </div>
            </Section>
            
            {/* 7. CTA-Bereich */}
            <Section className="bg-secondary/30">
                <div className="text-center max-w-xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Bereit für den nächsten Schritt?</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Wenn du deine Fähigkeiten auf ein neues Level heben und dich als Volumen-Expertin etablieren möchtest, freue ich mich auf deine Anfrage.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/academy/bewerbung">Platz anfragen</Link>
                    </Button>
                </div>
            </Section>
        </>
    );
}
