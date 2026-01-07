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
    image: PlaceHolderImages.find(p => p.id === 'showcase_wimpern'),
  },
  brows: {
    title: 'Brows',
    description: 'Professionelles Brow-Styling, das Ihre Gesichtszüge harmonisch betont.',
    image: PlaceHolderImages.find(p => p.id === 'showcase_brows'),
  },
  skin: {
    title: 'Skin',
    description: 'Individuelle Hautbehandlungen für ein ebenmäßiges, frisches Hautbild.',
    image: PlaceHolderImages.find(p => p.id === 'showcase_skin'),
  },
};

export function TreatmentShowcase() {
  const [activeTreatment, setActiveTreatment] = useState<Treatment>('wimpern');

  return (
    <Section>
      <div className="space-y-4 text-center max-w-2xl mx-auto mb-16">
        <h2>Behandlungen</h2>
        <p>Spezialisierte Behandlungen, die auf Präzision, Qualität und eine ruhige Ästhetik ausgerichtet sind.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Smartphone Mockup */}
        <div className="relative mx-auto w-[300px] h-[600px] bg-neutral-800 rounded-[40px] border-[14px] border-neutral-800 shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-[26px]">
            {Object.keys(treatmentData).map(key => {
              const treatment = treatmentData[key as Treatment];
              return (
                treatment?.image && (
                  <Image
                    key={key}
                    src={treatment.image.imageUrl}
                    alt={treatment.image.description}
                    fill
                    className={cn(
                      'object-cover transition-opacity duration-500',
                      activeTreatment === key ? 'opacity-100' : 'opacity-0'
                    )}
                    data-ai-hint={treatment.image.imageHint}
                  />
                )
              );
            })}
          </div>
          <div className="absolute -left-1 top-24 h-24 w-1 bg-neutral-700 rounded-l-lg"></div>
          <div className="absolute -left-1 top-52 h-12 w-1 bg-neutral-700 rounded-l-lg"></div>
          <div className="absolute -right-1 top-36 h-24 w-1 bg-neutral-700 rounded-r-lg"></div>
        </div>

        {/* Controls and Text */}
        <div className="space-y-8 text-center md:text-left">
          <div className="flex justify-center md:justify-start gap-2 border-b">
            {(Object.keys(treatmentData) as Treatment[]).map(key => (
              <button
                key={key}
                onClick={() => setActiveTreatment(key)}
                className={cn(
                  'px-4 py-3 text-lg font-medium transition-colors border-b-2',
                  activeTreatment === key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {treatmentData[key].title}
              </button>
            ))}
          </div>

          <div className="relative h-24">
            {(Object.keys(treatmentData) as Treatment[]).map(key => (
              <div
                key={key}
                className={cn(
                  'absolute inset-0 transition-opacity duration-500 space-y-4',
                  activeTreatment === key ? 'opacity-100' : 'opacity-0'
                )}
              >
                <h3 className="text-2xl">{treatmentData[key].title}</h3>
                <p className="text-lg max-w-prose mx-auto md:mx-0">{treatmentData[key].description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
