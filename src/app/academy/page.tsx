
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowRight, Check, Heart, MessageSquareHeart, ShieldCheck, Sparkles, Star, ThumbsDown, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";

const FunnelBlock = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={className}
    >
        {children}
    </motion.div>
);

const testimonials = [
  {
    quote: "Ich hätte nie gedacht, dass ich nach so kurzer Zeit so selbstsicher arbeiten kann. Die persönliche Betreuung hat den Unterschied gemacht. Jeder Cent war es wert!",
    name: "Anna S.",
    role: "Absolventin Grundausbildung",
  },
  {
    quote: "Das Perfektionstraining hat meine Technik auf ein neues Level gehoben. Meine Kundinnen lieben die Ergebnisse und ich kann endlich die Preise verlangen, die meine Arbeit wert ist.",
    name: "Elena K.",
    role: "Absolventin Perfektionstraining",
  },
];

export default function AcademyFunnelPage() {
    const heroImage = PlaceHolderImages.find(p => p.id === "academy_hero");
    const founderImage = PlaceHolderImages.find(p => p.id === "academy_teaser");

    return (
        <div className="bg-[#fdfbf9]">

            {/* TOFU: Aufmerksamkeit & Relevanz */}
            <Section className="min-h-screen flex items-center justify-center text-center bg-cover bg-center !py-0 relative" style={{ backgroundImage: `url(${heroImage?.imageUrl || ''})` }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 text-white max-w-3xl mx-auto space-y-6 px-4 animate-fade-in-up">
                    <h1 className="font-headliner text-4xl sm:text-5xl md:text-6xl text-shadow-md">
                        Verwandle deine Leidenschaft für Beauty in eine Karriere.
                    </h1>
                    <p className="text-lg sm:text-xl text-white/90 font-light">
                        Du träumst von einem eigenen Studio, perfekten Ergebnissen und finanzieller Freiheit – aber Unsicherheit und die Angst vor dem ersten Schritt halten dich zurück? Du bist hier genau richtig.
                    </p>
                    <Button asChild size="lg" variant="secondary" className="!rounded-full animate-bounce">
                        <Link href="#mofu">
                            Entdecke deinen Weg <ArrowDown className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </Section>

            {/* MOFU: Vertrauen & Autorität */}
            <Section id="mofu" className="!pt-24">
                <FunnelBlock>
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                        <div className="space-y-6">
                            <h2 className="font-headliner !text-4xl">Ich bin nicht nur deine Lehrerin – ich bin deine Mentorin.</h2>
                            <p className="text-muted-foreground text-base">
                                Hallo, ich bin die Gründerin von SOMMER Cosmetics. Ich kenne die Zweifel und Hürden auf dem Weg zum Erfolg nur zu gut. Aus meiner Erfahrung weiß ich: Eine Zertifizierung allein reicht nicht aus. Was du brauchst, ist eine persönliche Begleitung, die an dich glaubt und dir praxiserprobtes Wissen vermittelt – vom ersten Fächer bis zur ersten zahlenden Kundin.
                            </p>
                            <p className="text-muted-foreground text-base">
                                Mein Versprechen: Bei uns bist du keine Nummer. Du bist eine zukünftige Expertin, und ich begleite dich auf jedem Schritt deines Weges.
                            </p>
                            <div className="flex items-center gap-3 pt-4">
                                <Sparkles className="h-6 w-6 text-primary" />
                                <span className="font-semibold text-foreground">Deine Abkürzung zum Profi-Level</span>
                            </div>
                        </div>
                        <div className="aspect-square relative rounded-lg overflow-hidden shadow-xl">
                            {founderImage && (
                                <Image
                                    src={founderImage.imageUrl}
                                    alt="Gründerin von SOMMER Cosmetics"
                                    fill
                                    className="object-cover"
                                    data-ai-hint={founderImage.imageHint}
                                />
                            )}
                        </div>
                    </div>
                </FunnelBlock>

                <FunnelBlock className="mt-24">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headliner !text-4xl mb-6">Das sagen ehemalige Schülerinnen</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                        {testimonials.map((testimonial) => (
                            <Card key={testimonial.name} className="border-0 bg-background/50 shadow-lg">
                                <CardHeader>
                                    <div className="flex items-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-primary fill-primary" />)}
                                    </div>
                                    <CardDescription className="!text-foreground/80 text-base">"{testimonial.quote}"</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="font-bold text-foreground !max-w-full">{testimonial.name}</p>
                                    <p className="text-sm !max-w-full">{testimonial.role}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </FunnelBlock>
            </Section>

            {/* MOFU+: Qualifizierung & Einwandbehandlung */}
            <Section className="bg-secondary/30">
                <FunnelBlock>
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Ist diese Ausbildung das Richtige für dich?</h2>
                        <p className="text-muted-foreground mt-4 text-base">
                            Unsere Academy ist nicht für jeden. Wir suchen nach Frauen, die bereit sind, für ihren Traum zu arbeiten und höchste Qualitätsansprüche haben.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
                        <Card className="border-green-500/50 bg-green-500/5 p-8">
                            <h3 className="flex items-center gap-3 font-headliner text-2xl mb-4 text-green-700"><ThumbsUp /> Du bist hier goldrichtig, wenn...</h3>
                            <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                                <li>du von einer Karriere als Beauty-Expertin träumst, aber nicht weißt, wo du anfangen sollst.</li>
                                <li>du bereits Stylistin bist, aber das Gefühl hast, auf der Stelle zu treten.</li>
                                <li>du Qualität und Sicherheit über schnelle, billige Zertifikate stellst.</li>
                                <li>du eine Mentorin suchst, die dich auch nach der Schulung unterstützt.</li>
                            </ul>
                        </Card>
                        <Card className="border-red-500/50 bg-red-500/5 p-8">
                            <h3 className="flex items-center gap-3 font-headliner text-2xl mb-4 text-red-700"><ThumbsDown /> Das ist eher nichts für dich, wenn...</h3>
                            <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                                <li>du nur nach dem schnellsten und billigsten Zertifikat suchst.</li>
                                <li>du nicht bereit bist, intensiv zu üben und Feedback anzunehmen.</li>
                                <li>du denkst, dass man über Nacht erfolgreich wird.</li>
                                <li>du nur ein Hobby suchst und keine professionellen Ambitionen hast.</li>
                            </ul>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>
            
            {/* BOFU: Entscheidung & Conversion */}
            <Section id="bofu">
                <FunnelBlock>
                     <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Wähle deinen Weg zum Erfolg</h2>
                        <p className="text-muted-foreground mt-4 text-base">
                            Wir bieten zwei klare Pfade an – egal, ob du am Anfang stehst oder deine Fähigkeiten auf das nächste Level bringen willst.
                        </p>
                    </div>
                    
                    <div className="grid lg:grid-cols-2 gap-8 items-stretch mt-16 max-w-5xl mx-auto">
                         <Card className="flex flex-col border-2 border-primary shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-bl-lg">Beliebteste Wahl</div>
                            <CardHeader className="pt-10">
                                <CardTitle as="h3" className="font-headliner !text-2xl">Grundausbildung: 1:1 Technik</CardTitle>
                                <CardDescription className="text-base !mt-2">Der perfekte Start in deine Karriere. Lerne alles, was du für einen sicheren und professionellen Start brauchst.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                               <ul className="space-y-3">
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Fundament der 1:1 Technik</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Materialkunde & Hygienestandards</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Praxis an echten Modellen</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Starter-Kit & Zertifikat</li>
                                </ul>
                            </CardContent>
                             <CardContent>
                                <Button asChild size="lg" className="w-full">
                                    <Link href="/academy/grundausbildung">Mehr zur Grundausbildung <ArrowRight /></Link>
                                </Button>
                             </CardContent>
                        </Card>

                         <Card className="flex flex-col bg-secondary/50 border-0">
                            <CardHeader>
                                <CardTitle as="h3" className="font-headliner !text-2xl">Volumen & Perfektion</CardTitle>
                                <CardDescription className="text-base !mt-2">Für Stylistinnen, die ihre Technik verfeinern, mehr verlangen und sich von der Masse abheben wollen.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                               <ul className="space-y-3">
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Fortgeschrittene Fächertechniken</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Maximierung der Haltbarkeit</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Augen-Styling für Perfektion</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Analyse & Fehlerkorrektur</li>
                                </ul>
                            </CardContent>
                             <CardContent>
                                <Button asChild size="lg" className="w-full" variant="secondary">
                                    <Link href="/academy/perfektionstraining">Mehr zum Perfektionstraining <ArrowRight /></Link>
                                </Button>
                             </CardContent>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>

            <Section className="bg-secondary/30">
                 <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <MessageSquareHeart className="h-16 w-16 text-primary mx-auto mb-6"/>
                        <h2 className="font-headliner !text-4xl">Deine Investition in dich selbst.</h2>
                        <p className="text-muted-foreground mt-4 text-lg">
                           Eine Schulung bei uns ist mehr als nur ein Kurs – es ist der Startpunkt für deine neue Zukunft. Wir nehmen uns die Zeit, dich kennenzulernen, um sicherzustellen, dass unsere Academy der richtige Schritt für dich ist.
                        </p>
                        <p className="mt-6 text-sm text-muted-foreground">
                            Der nächste Schritt ist ein kurzes, unverbindliches Gespräch. Lass uns gemeinsam herausfinden, wie wir deine Ziele erreichen können.
                        </p>
                         <Button asChild size="lg" className="mt-8 animate-pulse">
                            <Link href="/academy/bewerbung">
                               Bewirb dich jetzt auf einen Platz
                            </Link>
                        </Button>
                    </div>
                 </FunnelBlock>
            </Section>
        </div>
    );
}
