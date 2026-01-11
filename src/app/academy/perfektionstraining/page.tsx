
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import Link from "next/link";

export default function PerfektionstrainingPage() {
    return (
        <Section className="py-24 sm:py-32">
            <div className="max-w-3xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-headliner">Volumen & Perfektionstraining</h1>
                    <p className="text-lg text-muted-foreground">
                       Du beherrschst die 1:1 Technik, aber möchtest mehr? Perfektioniere deine Fächer, maximiere die Haltbarkeit und hebe deine Arbeiten auf ein neues Level.
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Was du lernen wirst</h2>
                    <ul className="grid sm:grid-cols-2 gap-4 text-base">
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Perfekte Fächertechnik (2D-5D)</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Kleberwissen für maximale Haltbarkeit</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Augen-Styling & Mappings</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Praxis an echten Modellen</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Tipps für ausdrucksstarke Fotos</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Inklusive Zertifikat</li>
                    </ul>
                </div>
                
                 <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Warum bei uns?</h2>
                     <p className="text-center max-w-2xl mx-auto mb-8 text-muted-foreground">Wir begleiten dich persönlich auf deinem Weg zum Erfolg.</p>
                    <div className="grid sm:grid-cols-2 gap-8 text-center">
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-headliner font-semibold mb-2">Fokus auf Perfektion</h3>
                                <p>Wir feilen gemeinsam an Details, die den Unterschied machen.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-headliner font-semibold mb-2">Individuelle Analyse</h3>
                                <p>Wir analysieren deine bisherige Arbeit und setzen gezielt an deinen Schwächen an.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Für wen ist die Schulung?</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card className="border-green-500/50 bg-green-500/5 p-6">
                            <h3 className="flex items-center gap-2 font-headliner font-semibold mb-3"><Check className="text-green-600"/> Geeignet für dich, wenn...</h3>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                <li>du die 1:1 Technik sicher beherrschst.</li>
                                <li>du deine Technik auf Experten-Niveau heben willst.</li>
                                <li>du höhere Preise für deine Arbeit verlangen möchtest.</li>
                            </ul>
                        </Card>
                         <Card className="border-red-500/50 bg-red-500/5 p-6">
                            <h3 className="flex items-center gap-2 font-headliner font-semibold mb-3"><X className="text-red-600"/> Nicht geeignet, wenn...</h3>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                <li>du noch keine Erfahrung mit Wimpernverlängerung hast.</li>
                                <li>du nicht bereit bist, deine bisherige Technik zu hinterfragen.</li>
                                <li>du nach einer schnellen Abkürzung suchst.</li>
                            </ul>
                        </Card>
                    </div>
                </div>

                <div className="text-center bg-secondary/50 rounded-lg p-8">
                     <h2 className="text-3xl font-headliner mb-4">Dein Ergebnis</h2>
                    <p className="max-w-xl mx-auto text-muted-foreground mb-6">
                       Nach der Schulung kreierst du makellose Volumenfächer, erzielst eine deutlich bessere Haltbarkeit und kannst komplexe Looks sicher umsetzen. Du arbeitest schneller, präziser und mit einer neuen kreativen Sicherheit.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/academy/bewerbung">Jetzt bewerben & Platz anfragen</Link>
                    </Button>
                </div>
            </div>
        </Section>
    );
}
