
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, Eye, GraduationCap, Group, Info, PenSquare, ShieldCheck, Sparkles, Target, UserCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
            {/* 1. Editorial Hero */}
            <Section className="pt-20 mt-12 pb-20 text-center bg-secondary/30">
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
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Effizienz und Praxisnähe stehen im Mittelpunkt. An nur einem Tag erlernst du zwei komplette Behandlungen und bist bereit, sie anzubieten.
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
                                <li>du dein Service-Portfolio clever erweitern möchtest.</li>
                                <li>du als Friseurin oder Kosmetikerin gefragte Zusatzleistungen anbieten willst.</li>
                                <li>du eine effiziente Schulung für zwei Behandlungen suchst.</li>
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
                <div className="grid sm:grid-cols-3 gap-8 mt-12 text-center max-w-5xl mx-auto">
                    <div className="flex flex-col items-center gap-3">
                        <Clock className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Dauer</h3>
                        <p className="text-sm">1 intensiver Tag (ca. 8 Std.)</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <Info className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Starter-Set</h3>
                        <p className="text-sm">Umfangreiches Kombi-Starter-Set inklusive</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <GraduationCap className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Zertifikat</h3>
                        <p className="text-sm">Zwei Zertifikate (Lash- & Browlifting)</p>
                    </div>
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
