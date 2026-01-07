
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Section } from './section';

type Treatment = 'wimpern' | 'brows' | 'skin';

const treatmentData = {
  wimpern: {
    title: 'Wimpern',
    description: 'Präzise Wimpernverlängerungen für einen offenen, ausdrucksstarken Blick.',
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

  return (
    <Section className="relative overflow-hidden">
      {/* Background Gradient */}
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

      <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Smartphone Mockup */}
        <div className={cn(
            "relative mx-auto w-[300px] h-[600px] bg-neutral-800 rounded-[40px] border-[14px] border-neutral-800 shadow-2xl"
        )}>
          <div className="relative w-full h-full rounded-[26px] bg-black">
            {/* Image container */}
            <div className="absolute inset-0 rounded-[26px] overflow-hidden">
              {treatments.map(key => {
                const treatment = treatmentData[key as Treatment];
                return (
                  treatment?.image && (
                    <Image
                      key={key}
                      src={treatment.image.imageUrl}
                      alt={treatment.image.description}
                      fill
                      className={cn(
                        'object-cover transition-opacity duration-700',
                        activeTreatment === key ? 'opacity-100' : 'opacity-0'
                      )}
                      data-ai-hint={treatment.image.imageHint}
                    />
                  )
                );
              })}
            </div>

            {/* Mobile Text Overlay */}
            <div className="md:hidden absolute bottom-0 left-0 right-0 p-3 [padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))]">
                <div className="p-4 rounded-xl border border-white/10 bg-black/30 backdrop-blur-md text-white">
                  {treatments.map(key => (
                    <div
                      key={key}
                      className={cn(
                        'absolute inset-0 p-4 transition-opacity duration-500 flex flex-col justify-end space-y-1',
                        activeTreatment === key ? 'opacity-100' : 'opacity-0'
                      )}
                    >
                      <h3 className="text-lg font-bold">{treatmentData[key].title}</h3>
                      <p className="text-sm text-white/80 overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:3] [-webkit-box-orient:vertical]">
                          {treatmentData[key].description}
                      </p>
                    </div>
                  ))}
                  {/* Sizer for auto-height */}
                  <div className="flex flex-col justify-end space-y-1 invisible">
                      <h3 className="text-lg font-bold">Placeholder</h3>
                      <p className="text-sm text-white/80">Placeholder text to ensure correct height calculation based on three lines of content.</p>
                  </div>
                </div>
            </div>
          </div>

          <div className="absolute -left-1 top-24 h-24 w-1 bg-neutral-700 rounded-l-lg"></div>
          <div className="absolute -left-1 top-52 h-12 w-1 bg-neutral-700 rounded-l-lg"></div>
          <div className="absolute -right-1 top-36 h-24 w-1 bg-neutral-700 rounded-r-lg"></div>
        </div>

        {/* Controls and Text */}
        <div className="space-y-12 text-center md:text-left">
          <div className="flex justify-center md:justify-start gap-4 border-b">
            {treatments.map((key, index) => (
              <button
                key={key}
                onClick={() => setActiveTreatment(key)}
                className={cn(
                  'relative px-2 pb-4 text-lg font-medium transition-colors border-b-2',
                  activeTreatment === key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground/80">0{index + 1}</span>
                  {treatmentData[key].title}
                </span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[14rem] sm:min-h-[10rem] hidden md:block">
            {treatments.map(key => (
              <div
                key={key}
                className={cn(
                  'absolute inset-0 transition-opacity duration-500 space-y-4',
                  activeTreatment === key ? 'opacity-100 transition-delay-200' : 'opacity-0'
                )}
              >
                <h3 className="text-2xl">{treatmentData[key].title}</h3>
                <p className="text-lg max-w-prose mx-auto md:mx-0">{treatmentData[key].description}</p>
                <p className="text-muted-foreground max-w-prose mx-auto md:mx-0 pt-2">{treatmentData[key].story}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
