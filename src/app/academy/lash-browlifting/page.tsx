
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import Link from "next/link";

export default function LashBrowliftingPage() {
    return (
        <Section className="py-24 sm:py-32">
            <div className="max-w-3xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl sm:text-5xl font-headliner">Lash- & Browlifting Kombi</h1>
                    <p className="text-lg text-muted-foreground">
                        Du möchtest dein Service-Angebot um zwei der gefragtesten Beauty-Behandlungen erweitern? Lerne beide Techniken an einem Tag – professionell und sicher.
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Was du lernen wirst</h2>
                    <ul className="grid sm:grid-cols-2 gap-4 text-base">
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Lashlifting Theorie & Praxis</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Browlifting Theorie & Praxis</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Produktwissen & Einwirkzeiten</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Praxis an echten Modellen</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Perfektes Färben & Finishing</li>
                        <li className="flex items-center gap-3 p-3 bg-secondary/30 rounded-md"><Check className="h-5 w-5 text-primary" /> Inklusive Starter-Set & Zertifikat</li>
                    </ul>
                </div>
                
                <div>
                    <h2 className="text-3xl font-headliner mb-6 text-center">Warum bei uns?</h2>
                     <p className="text-center max-w-2xl mx-auto mb-8 text-muted-foreground">Wir begleiten dich persönlich auf deinem Weg zum Erfolg.</p>
                    <div className="grid sm:grid-cols-2 gap-8 text-center">
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-semibold mb-2">Effizientes Kombi-Konzept</h3>
                                <p>Lerne zwei gefragte Techniken in einer intensiven Tagesschulung.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-transparent border-0 shadow-none">
                            <CardContent className="p-0">
                                <h3 className="text-xl font-semibold mb-2">Fokus auf Natürlichkeit</h3>
                                <p>Wir zeigen dir, wie du Ergebnisse erzielst, die beeindrucken, aber nie künstlich wirken.</p>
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
                                <li>du dein Service-Portfolio clever erweitern willst.</li>
                                <li>du als Friseurin oder Kosmetikerin Zusatzleistungen anbieten möchtest.</li>
                                <li>du auch ohne Vorkenntnisse starten willst.</li>
                            </ul>
                        </Card>
                         <Card className="border-red-500/50 bg-red-500/5 p-6">
                            <h3 className="flex items-center gap-2 font-headliner font-semibold mb-3"><X className="text-red-600"/> Nicht geeignet, wenn...</h3>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                <li>du bereits Profi in beiden Bereichen bist.</li>
                                <li>du nur eine der beiden Techniken lernen möchtest.</li>
                                <li>du nicht präzise und sorgfältig arbeiten willst.</li>
                            </ul>
                        </Card>
                    </div>
                </div>

                <div className="text-center bg-secondary/50 rounded-lg p-8">
                     <h2 className="text-3xl font-headliner mb-4">Dein Ergebnis</h2>
                    <p className="max-w-xl mx-auto text-muted-foreground mb-6">
                       Nach der Schulung bietest du selbstbewusst und professionell Lash- und Browliftings an. Du kannst deine Kundinnen umfassend beraten und erzielst durchgehend ästhetische, haltbare Ergebnisse.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/academy/bewerbung">Jetzt bewerben & Platz anfragen</Link>
                    </Button>
                </div>
            </div>
        </Section>
    );
}

    