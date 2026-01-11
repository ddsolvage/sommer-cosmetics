
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Clock, Cloud, GraduationCap, Group, Home, Info, ShieldCheck, Sparkles, Target, UserCheck, Users, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const timelineItems = [
    {
      icon: Cloud,
      title: "Phase 1: Online-Theorie",
      description: "Lerne die gesamte Theorie flexibel von zu Hause aus in deinem eigenen Tempo. Du erhältst vorab Zugang zu unserem umfassenden Online-Lernportal.",
    },
    {
      icon: Users,
      title: "Phase 2: Praxistage im Studio",
      description: "An zwei intensiven Tagen im Studio setzen wir die Theorie in die Praxis um. Du arbeitest erst am Übungskopf und dann an echten Modellen.",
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
            {/* 1. Editorial Hero */}
            <Section className="pt-20 mt-12 pb-20 text-center bg-secondary/30">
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
                    <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">1:1 Technik von Grund auf</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Materialkunde & Produktchemie</CardTitle>
                        </CardHeader>
                    </Card>
                     <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Hygiene, Augenerkrankungen & Sicherheit</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Praxis an Übungskopf & Modellen</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Grundlagen zu Marketing & Kundengewinnung</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card className="bg-background/70 border-0 shadow-none">
                        <CardHeader>
                            <CardTitle as="h3" className="!text-xl font-semibold">Social Media & Bild-/Videogrundlagen</CardTitle>
                        </CardHeader>
                    </Card>
                </div>
            </Section>
            
            {/* 4. Wie gearbeitet wird */}
            <Section>
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-headliner !text-4xl">Ablauf & Arbeitsweise</h2>
                    <p className="mt-4 text-base text-muted-foreground">
                        Unsere Ausbildung kombiniert flexible Online-Theorie mit intensiver Praxis vor Ort, um dir einen fundierten und effizienten Lernprozess zu ermöglichen.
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
                                <li>du neu startest und eine solide Basis suchst.</li>
                                <li>du Wert auf Qualität, Sicherheit und sauberes Arbeiten legst.</li>
                                <li>du eine persönliche Betreuung in kleinen Gruppen schätzt.</li>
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
                    <div className="flex flex-col items-center gap-3">
                        <Info className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Starter-Set</h3>
                        <p className="text-sm">Inkl. hochwertigem Starterset (ca. 250 € Wert)</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <GraduationCap className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Zertifikat</h3>
                        <p className="text-sm">Zertifikat nach erfolgreicher Teilnahme</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <Group className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Betreuung</h3>
                        <p className="text-sm">Persönliche Betreuung auch nach der Schulung</p>
                    </div>
                     <div className="flex flex-col items-center gap-3">
                        <Clock className="w-10 h-10 text-primary"/>
                        <h3 className="font-semibold text-lg">Ratenzahlung</h3>
                        <p className="text-sm">Zahlung via PayPal / Klarna möglich</p>
                    </div>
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
