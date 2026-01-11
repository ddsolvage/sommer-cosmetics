

'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Check, MessageSquareHeart, QuoteIcon, ThumbsDown, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";

const FunnelBlock = ({ children, className, ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={className}
        {...props}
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

const identificationPoints = [
    "Ich liebe Beauty, aber mir fehlt eine klare, professionelle Anleitung.",
    "Ich habe Angst, mein Geld in die falsche Schulung zu investieren.",
    "Ich will nicht nur Technik lernen, sondern wirklich verstehen, warum.",
    "Ich möchte nicht nur zertifiziert sein, sondern echte Kundinnen gewinnen.",
    "Ich will mich mit Qualität und Können von der Masse abheben.",
];

export default function AcademyFunnelPage() {
    const heroImage = PlaceHolderImages.find(p => p.id === "academy_hero");
    const founderImage = PlaceHolderImages.find(p => p.id === "academy_teaser");

    return (
        <div className="bg-[#fdfbf9]">

            {/* TOFU: Aufmerksamkeit & Relevanz */}
            <Section className="min-h-[80vh] flex items-center pt-20 mt-12 !pb-12">
                 <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="space-y-6 text-left animate-fade-in-up">
                        <h1 className="font-headliner text-4xl sm:text-5xl md:text-6xl !leading-tight">
                            Mehr als schöne Wimpern. <br />
                            <span className="text-primary/80">Eine Fähigkeit, die dich unabhängig macht.</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-muted-foreground font-light !max-w-lg">
                            Professionelle Lash & Brow Schulungen für Frauen, die Qualität lernen – nicht nur Technik.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button asChild size="lg" className="animate-pulse">
                                <Link href="/academy/bewerbung">Jetzt bewerben</Link>
                            </Button>
                            <Button asChild size="lg" variant="ghost">
                                <Link href="#schulungen">Schulungen ansehen <ArrowRight className="ml-2" /></Link>
                            </Button>
                        </div>
                    </div>
                     <div className="aspect-square relative rounded-lg overflow-hidden shadow-xl hidden md:block">
                        {heroImage && (
                            <Image
                                src={heroImage.imageUrl}
                                alt="Professionelle Beauty-Schulung"
                                fill
                                className="object-cover"
                                priority
                                data-ai-hint={heroImage.imageHint}
                            />
                        )}
                    </div>
                </div>
            </Section>

            {/* Identifikation */}
            <Section className="!py-16 sm:!py-24 bg-secondary/30">
                 <FunnelBlock>
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Erkennst du dich hier wieder?</h2>
                    </div>
                    <div className="flex flex-col items-center gap-6 mt-12 max-w-5xl mx-auto">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            {identificationPoints.slice(0, 3).map((point, index) => (
                               <Card key={index} className="bg-background/70 shadow-lg rounded-lg border-white/50 backdrop-blur-sm flex flex-col">
                                   <CardContent className="p-6 flex items-start gap-4 flex-grow">
                                       <Check className="h-6 w-6 text-primary mt-1 shrink-0"/>
                                       <p className="text-base text-foreground/80 !max-w-full">{point}</p>
                                   </CardContent>
                               </Card>
                            ))}
                        </div>
                        <div className="flex justify-center w-full">
                            <div className="grid sm:grid-cols-2 gap-6 w-full lg:w-2/3">
                                {identificationPoints.slice(3, 5).map((point, index) => (
                                <Card key={index} className="bg-background/70 shadow-lg rounded-lg border-white/50 backdrop-blur-sm flex flex-col">
                                    <CardContent className="p-6 flex items-start gap-4 flex-grow">
                                        <Check className="h-6 w-6 text-primary mt-1 shrink-0"/>
                                        <p className="text-base text-foreground/80 !max-w-full">{point}</p>
                                    </CardContent>
                                </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-16">
                        <h3 className="font-headliner text-2xl sm:text-3xl text-primary/80">Dann bist du bei mir genau richtig.</h3>
                        <Button asChild size="lg" className="mt-8">
                            <Link href="/academy/bewerbung">Bewirb dich auf einen Platz</Link>
                        </Button>
                    </div>
                 </FunnelBlock>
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
                                    <QuoteIcon className="h-8 w-8 text-primary/20 mb-2"/>
                                    <CardDescription className="!text-foreground/80 text-base">"{testimonial.quote}"</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="font-bold text-foreground !max-w-full">{testimonial.name}</p>
                                    <p className="text-sm !max-w-full">{testimonial.role}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                     <div className="text-center mt-16">
                        <h3 className="font-headliner text-2xl sm:text-3xl text-primary/80">Bereit, deine eigene Erfolgsgeschichte zu schreiben?</h3>
                        <Button asChild size="lg" className="mt-8">
                            <Link href="/academy/bewerbung">Werde eine von ihnen</Link>
                        </Button>
                    </div>
                </FunnelBlock>
            </Section>

            {/* MOFU+: Qualifizierung & Einwandbehandlung */}
            <Section id="qualifizierung" className="bg-secondary/30">
                <FunnelBlock>
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Ist diese Ausbildung das Richtige für dich?</h2>
                        <p className="text-muted-foreground mt-4 text-base">
                            Unsere Academy ist nicht für jeden. Wir suchen nach Frauen, die bereit sind, für ihren Traum zu arbeiten und höchste Qualitätsansprüche haben.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
                        <Card className="border-primary/20 bg-background/50 p-8 shadow-sm">
                             <div className="flex items-center gap-4 mb-6">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <ThumbsUp className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-headliner text-2xl text-primary">Du bist hier goldrichtig, wenn...</h3>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 mt-1 text-primary shrink-0"/>
                                    <span className="text-muted-foreground">du von einer Karriere als Beauty-Expertin träumst, aber nicht weißt, wo du anfangen sollst.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 mt-1 text-primary shrink-0"/>
                                    <span className="text-muted-foreground">du bereits Stylistin bist, aber das Gefühl hast, auf der Stelle zu treten.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 mt-1 text-primary shrink-0"/>
                                    <span className="text-muted-foreground">du Qualität und Sicherheit über schnelle, billige Zertifikate stellst.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 mt-1 text-primary shrink-0"/>
                                    <span className="text-muted-foreground">du eine Mentorin suchst, die dich auch nach der Schulung unterstützt.</span>
                                </li>
                            </ul>
                        </Card>
                        <Card className="border-destructive/20 bg-background/50 p-8 shadow-sm">
                             <div className="flex items-center gap-4 mb-6">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                                    <ThumbsDown className="w-6 h-6 text-destructive" />
                                </div>
                                <h3 className="font-headliner text-2xl text-destructive">Das ist eher nichts für dich, wenn...</h3>
                            </div>
                             <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <X className="w-5 h-5 mt-1 text-destructive shrink-0"/>
                                    <span className="text-muted-foreground">du nur nach dem schnellsten und billigsten Zertifikat suchst.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <X className="w-5 h-5 mt-1 text-destructive shrink-0"/>
                                    <span className="text-muted-foreground">du nicht bereit bist, intensiv zu üben und Feedback anzunehmen.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <X className="w-5 h-5 mt-1 text-destructive shrink-0"/>
                                    <span className="text-muted-foreground">du denkst, dass man über Nacht erfolgreich wird.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <X className="w-5 h-5 mt-1 text-destructive shrink-0"/>
                                    <span className="text-muted-foreground">du nur ein Hobby suchst und keine professionellen Ambitionen hast.</span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </FunnelBlock>
            </Section>
            
            {/* BOFU: Entscheidung & Conversion */}
            <Section id="schulungen">
                <FunnelBlock>
                     <div className="text-center max-w-3xl mx-auto">
                        <h2 className="font-headliner !text-4xl">Wähle deinen Weg zum Erfolg</h2>
                        <p className="text-muted-foreground mt-4 text-base">
                            Wir bieten klare Pfade an, die auf deine Ziele zugeschnitten sind – egal, ob du am Anfang stehst oder deine Fähigkeiten auf das nächste Level bringen willst.
                        </p>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8 items-stretch mt-16 max-w-6xl mx-auto">
                         <Card className="flex flex-col border-2 border-primary shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-bl-lg">Für Anfänger</div>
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

                         <Card className="flex flex-col border-2 border-primary shadow-2xl">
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
                                <Button asChild size="lg" className="w-full">
                                    <Link href="/academy/perfektionstraining">Mehr zum Perfektionstraining <ArrowRight /></Link>
                                </Button>
                             </CardContent>
                        </Card>

                        <Card className="flex flex-col border-2 border-primary shadow-2xl">
                            <CardHeader>
                                <CardTitle as="h3" className="font-headliner !text-2xl">Lash- & Browlifting</CardTitle>
                                <CardDescription className="text-base !mt-2">Erweitere dein Service-Angebot um zwei der gefragtesten Beauty-Behandlungen an nur einem Tag.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                               <ul className="space-y-3">
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Lashlifting Theorie & Praxis</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Browlifting Theorie & Praxis</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Produktwissen & Einwirkzeiten</li>
                                    <li className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> Kombi-Starter-Set & Zertifikat</li>
                                </ul>
                            </CardContent>
                             <CardContent>
                                <Button asChild size="lg" className="w-full">
                                    <Link href="/academy/lash-browlifting">Mehr zur Kombi-Schulung <ArrowRight /></Link>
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
                            Der nächste Schritt ist eine kurze Bewerbung, damit wir dich und deine Ziele kennenlernen. Das ist für dich komplett unverbindlich.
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
