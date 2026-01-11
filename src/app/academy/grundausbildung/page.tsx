
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import Link from "next/link";

export default function GrundausbildungPage() {
    return (
        <Section className="py-24 sm:py-32">
            <div className="max-w-3xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-headliner">Grundausbildung: 1:1 Technik</h1>
                    <p className="text-lg text-muted-foreground">
                        Du möchtest professionell starten und von Anfang an sauber, sicher und selbstbewusst arbeiten? Diese Schulung legt das Fundament für deine erfolgreiche Karriere.
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Was du lernen wirst</h2>
                    <ul className="grid sm:grid-cols-2 gap-4 text-base">
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Die perfekte 1:1 Applikation</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Materialkunde & Produktchemie</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Augenkrankheiten & Hygiene</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Praxis an echten Modellen</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Marketing & Preisgestaltung</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Inklusive Starter-Set & Zertifikat</li>
                    </ul>
                </div>
                
                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Warum bei uns?</h2>
                     <p className="text-center max-w-2xl mx-auto mb-8 text-muted-foreground">Wir begleiten dich persönlich auf deinem Weg zum Erfolg.</p>
                    <div className="grid sm:grid-cols-2 gap-8 text-center">
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-semibold mb-2">Kleine Gruppen</h3>
                                <p>Intensive Betreuung und individuelles Feedback sind bei uns garantiert.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-semibold mb-2">Online-Theorie</h3>
                                <p>Lerne die Grundlagen flexibel von zu Hause aus, bevor wir in die Praxis starten.</p>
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
                                <li>du Quereinsteigerin bist und alles von Grund auf lernen möchtest.</li>
                                <li>du höchste Ansprüche an Qualität und Sicherheit stellst.</li>
                                <li>du eine persönliche und intensive Betreuung suchst.</li>
                            </ul>
                        </Card>
                         <Card className="border-red-500/50 bg-red-500/5 p-6">
                            <h3 className="flex items-center gap-2 font-headliner font-semibold mb-3"><X className="text-red-600"/> Nicht geeignet, wenn...</h3>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                <li>du eine schnelle Online-Zertifizierung suchst.</li>
                                <li>du bereits Erfahrung in der Volumentechnik hast.</li>
                                <li>du nicht bereit bist, intensiv zu üben.</li>
                            </ul>
                        </Card>
                    </div>
                </div>

                <div className="text-center bg-secondary/50 rounded-lg p-8">
                     <h2 className="text-3xl font-headliner mb-4">Dein Ergebnis</h2>
                    <p className="max-w-xl mx-auto text-muted-foreground mb-6">
                        Nach der Schulung beherrschst du die 1:1 Technik sicher, arbeitest hygienisch einwandfrei und kannst selbstbewusst deine ersten Kundinnen bedienen. Du hältst ein offizielles Zertifikat in den Händen und hast das Wissen, um dein eigenes Business zu starten.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/academy/bewerbung">Jetzt bewerben & Platz anfragen</Link>
                    </Button>
                </div>
            </div>
        </Section>
    );
}

    