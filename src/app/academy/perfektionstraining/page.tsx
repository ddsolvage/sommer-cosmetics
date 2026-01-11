
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, Eye, GraduationCap, Group, Info, MessageSquare, ShieldCheck, Sparkles, Target, UserCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
            {/* 1. Editorial Hero */}
            <Section className="pt-20 mt-12 pb-20 text-center bg-secondary/30">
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
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Im Perfektionstraining arbeiten wir gezielt an deinen individuellen Herausforderungen. Jeder Schritt ist darauf ausgelegt, dich auf das nächste Level zu heben.
                    </p>
                </div>
                 <div className="relative mt-16 max-w-3xl mx-auto">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block"></div>
                    {timelineItems.map((item, index) => {
                        const Icon = item.icon;
                        const isEven = index % 2 === 0;
                        return (
                            <div key={index} className="relative flex md:items-center gap-6 md:gap-12 mb-12">
                                <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center relative z-10 md:order-2`}>
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className={`w-full md:w-1/2 md:order-1 text-left ${isEven ? 'md:order-1 md:text-right' : 'md:order-3 md:text-left'}`}>
                                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Section>

            {/* 5. Geeignet / Nicht geeignet */}
            <Section className="bg-secondary/30">
                 <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Passen wir zueinander?</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                    <Card className="border-primary/10 bg-transparent shadow-none p-6">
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
                     <Card className="border-destructive/10 bg-transparent shadow-none p-6">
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
                <div className="grid sm:grid-cols-3 gap-8 mt-12 text-center max-w-5xl mx-auto">
                    <div className="flex flex-col items-center gap-3">
                        <Clock className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Dauer</h3>
                        <p className="text-sm">1 intensiver Tag (ca. 7 Std.)</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <Group className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Betreuung</h3>
                        <p className="text-sm">1:1 oder max. 2 Teilnehmerinnen</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <GraduationCap className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Zertifikat</h3>
                        <p className="text-sm">Zertifikat für Volumentechnik</p>
                    </div>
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
