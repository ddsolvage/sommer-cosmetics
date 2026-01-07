
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Section } from './section';
import { AnimatePresence, motion } from 'framer-motion';

type Treatment = 'wimpern' | 'brows' | 'skin';

const treatmentData = {
  wimpern: {
    title: 'Wimpern',
    description: 'Präzise Wimpernverlängerungen für einen ausdrucksstarken Blick.',
    story: 'Die Kunst der Betonung, die den Blick öffnet und Seele zeigt.',
    image: PlaceHolderImages.find(p => p.id === 'showcase_wimpern'),
  },
  brows: {
    title: 'Brows',
    description: 'Professionelles Brow-Styling, das Ihre Gesichtszüge harmonisch betont.',
    story: 'Der perfekte Rahmen, der die natürliche Symmetrie des Gesichts ehrt.',
    image: PlaceHolderImages.find(p => p.id === 'showcase_brows'),
  },
  skin: {
    title: 'Skin',
    description: 'Individuelle Hautbehandlungen für ein ebenmäßiges, frisches Hautbild.',
    story: 'Eine Hommage an die natürliche Leuchtkraft gesunder Haut.',
    image: PlaceHolderImages.find(p => p.id === 'showcase_skin'),
  },
};

export function TreatmentShowcase() {
  const [activeTreatment, setActiveTreatment] = useState<Treatment>('wimpern');
  const treatments = Object.keys(treatmentData) as Treatment[];
  const activeImage = treatmentData[activeTreatment]?.image;

  return (
    <Section className="relative overflow-hidden">
      <div 
        className="absolute inset-0 -z-10 bg-secondary" 
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, hsl(var(--background)), hsl(var(--secondary)))'
        }}
      ></div>

      <div className="space-y-4 text-center max-w-2xl mx-auto mb-16">
        <h2>Behandlungen</h2>
        <p>Spezialisierte Behandlungen, die auf Präzision, Qualität und eine ruhige Ästhetik ausgerichtet sind.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image Display */}
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
          <AnimatePresence initial={false}>
            {activeImage && (
              <motion.div
                key={activeTreatment}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <Image
                  src={activeImage.imageUrl}
                  alt={activeImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={activeImage.imageHint}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls and Text */}
        <div className="flex flex-col justify-center space-y-12">
          <div className="flex justify-start gap-2 sm:gap-4 border-b">
            {treatments.map((key, index) => (
              <button
                key={key}
                onClick={() => setActiveTreatment(key)}
                className={cn(
                  'relative px-1 sm:px-2 pb-4 text-base sm:text-lg font-medium transition-colors border-b-2',
                  activeTreatment === key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                <span className="flex items-center gap-2 sm:gap-3">
                  <span className="hidden sm:inline text-xs font-mono text-muted-foreground/80">0{index + 1}</span>
                  {treatmentData[key].title}
                </span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[14rem] sm:min-h-[12rem] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTreatment}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'circOut' }}
                className="space-y-4"
              >
                <h3 className="text-2xl">{treatmentData[activeTreatment].title}</h3>
                <p className="text-lg max-w-prose">{treatmentData[activeTreatment].description}</p>
                <p className="text-muted-foreground max-w-prose pt-2 italic">"{treatmentData[activeTreatment].story}"</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
