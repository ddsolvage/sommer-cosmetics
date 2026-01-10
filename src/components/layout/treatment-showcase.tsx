
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Section } from './section';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Droplets, Sparkles, Wand2 } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

type Treatment = 'wimpern' | 'brows' | 'skin';

const treatmentData = {
  wimpern: {
    image: PlaceHolderImages.find(p => p.id === 'showcase_wimpern'),
    signature: 'Augenblick-Verlängerung',
    results: [
      'Optische Öffnung des Auges',
      'Makelloser, dichter Wimpernkranz',
      'Dauerhaft perfekter Schwung',
    ],
    ritual: [
      { name: 'Vorbereitung', icon: Droplets },
      { name: 'Applikation', icon: Wand2 },
      { name: 'Finish', icon: Sparkles },
    ],
    meta: {
      dauer: '1.5-2.5 Std.',
      haltbarkeit: '3-4 Wochen',
      preis: 'ab 120 €',
    },
  },
  brows: {
    image: PlaceHolderImages.find(p => p.id === 'showcase_brows'),
    signature: 'Kontur & Definition',
     results: [
      'Definierte, symmetrische Form',
      'Natürlich wirkende Fülle',
      'Gesichtszüge in Harmonie',
    ],
    ritual: [
       { name: 'Analyse', icon: Droplets },
      { name: 'Formgebung', icon: Wand2 },
      { name: 'Veredelung', icon: Sparkles },
    ],
     meta: {
      dauer: 'ca. 1 Std.',
      haltbarkeit: '4-6 Wochen',
      preis: 'ab 55 €',
    },
  },
  skin: {
    image: PlaceHolderImages.find(p => p.id === 'showcase_skin'),
    signature: 'Glow & Revive Facial',
    results: [
      'Verfeinertes, klares Hautbild',
      'Intensive Hydration & Nährstoffe',
      'Sichtbare Reduktion feiner Linien',
    ],
    ritual: [
      { name: 'Tiefenreinigung', icon: Droplets },
      { name: 'Wirkstoffinfusion', icon: Wand2 },
      { name: 'Schutz & Pflege', icon: Sparkles },
    ],
    meta: {
      dauer: 'ca. 1.5 Std.',
      haltbarkeit: 'Anhaltend',
      preis: 'ab 99 €',
    },
  },
};

export function TreatmentShowcase() {
  const [activeTreatment, setActiveTreatment] = useState<Treatment>('wimpern');
  const treatments = Object.keys(treatmentData) as Treatment[];
  const activeData = treatmentData[activeTreatment];
  const activeImage = activeData?.image;

  return (
    <>
    <Section>
      <div className="grid md:grid-cols-2 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
        {/* Left: Visual Panel */}
        <div className="relative">
            <div className="relative aspect-[3/4.5] rounded-lg">
                <div className="absolute inset-0 bg-secondary rounded-lg transform -translate-x-2 -translate-y-2"></div>
                <div className="absolute inset-0 rounded-lg overflow-hidden shadow-[10px_10px_30px_rgba(150,130,120,0.2),-10px_-10px_30px_rgba(255,255,255,0.7)] z-10">
                    <AnimatePresence initial={false}>
                        {activeImage && (
                        <motion.div
                            key={activeTreatment}
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                            className="absolute inset-0"
                        >
                            <Image
                            src={activeImage.imageUrl}
                            alt={activeImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={activeImage.imageHint}
                            />
                             <div className="absolute inset-0 bg-black/5"></div>
                        </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>

        {/* Right: Content Panel */}
        <div className="flex flex-col">
            <div className="mb-10">
                <h2 className="font-headliner font-medium tracking-tight !text-4xl text-foreground">Die Essenz Ihrer Schönheit.</h2>
                <p className="mt-3 text-lg max-w-prose text-muted-foreground/80 tracking-wide">Vollendete Rituale für Wimpern, Brauen und Haut.</p>
            </div>
            
            <div className="flex border-b">
                {treatments.map((key) => (
                    <button
                    key={key}
                    onClick={() => setActiveTreatment(key)}
                    className={cn(
                        'relative px-4 py-3 text-sm sm:text-base font-medium transition-colors border-b-2 -mb-px',
                        activeTreatment === key
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    )}
                    >
                    <span className="capitalize">{key}</span>
                    </button>
                ))}
            </div>

            <div className="relative min-h-[380px] sm:min-h-[350px] flex items-center py-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTreatment}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="w-full space-y-10"
                    >
                        <div>
                            <h3 className="font-anspruch text-2xl font-medium tracking-tight text-foreground/90 mb-4">{activeData.signature}</h3>
                            <ul className="space-y-2.5">
                                {activeData.results.map(item => (
                                    <li key={item} className="flex items-center gap-3">
                                        <CheckCircle className="h-4 w-4 text-primary/80 shrink-0"/>
                                        <span className="text-muted-foreground/90 text-base">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div>
                             <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Das Ritual</p>
                             <div className="grid grid-cols-3 gap-4 text-center">
                                {activeData.ritual.map(step => (
                                     <div key={step.name} className="flex flex-col items-center gap-2.5 p-3 rounded-md hover:bg-secondary transition-colors group">
                                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-secondary/0 group-hover:bg-secondary transition-colors">
                                            <step.icon className="h-5 w-5 text-primary/90" strokeWidth={1.5}/>
                                        </div>
                                        <span className="text-sm text-foreground/80 tracking-wide">{step.name}</span>
                                    </div>
                                ))}
                             </div>
                        </div>

                        <div className="flex items-center justify-between border-t pt-6 text-sm tracking-wider uppercase font-medium">
                            <div className="text-muted-foreground">Dauer: {activeData.meta.dauer}</div>
                            <div className="text-foreground">Preis: {activeData.meta.preis}</div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <Button asChild size="lg" className="w-full sm:w-auto"><Link href="/contact">Termin anfragen</Link></Button>
                            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-foreground/30 text-foreground/80 hover:bg-foreground/5 hover:text-foreground"><Link href="/prices">Preise ansehen</Link></Button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
      </div>
    </Section>
    </>
  );
}
