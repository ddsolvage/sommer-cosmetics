'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Section } from './section';
import { Button } from '../ui/button';

type GalleryImage = ImagePlaceholder & {
  category: 'Wimpern' | 'Brows' | 'Skin';
};

const galleryItems: GalleryImage[] = [
  { ...PlaceHolderImages.find(p => p.id === 'gallery1')!, category: 'Wimpern' },
  { ...PlaceHolderImages.find(p => p.id === 'gallery2')!, category: 'Brows' },
  { ...PlaceHolderImages.find(p => p.id === 'gallery3')!, category: 'Skin' },
  { ...PlaceHolderImages.find(p => p.id === 'gallery4')!, category: 'Wimpern' },
  { ...PlaceHolderImages.find(p => p.id === 'gallery5')!, category: 'Wimpern' },
  { ...PlaceHolderImages.find(p => p.id === 'gallery6')!, category: 'Brows' },
  { ...PlaceHolderImages.find(p => p.id === 'academy1')!, category: 'Skin' },
  { ...PlaceHolderImages.find(p => p.id === 'academy2')!, category: 'Wimpern' },
].filter(Boolean);

export function GalleryShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
  });

  const activeImage = galleryItems[selectedIndex];

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const navigate = (direction: 'next' | 'prev') => {
    const newIndex = direction === 'next'
      ? (selectedIndex + 1) % galleryItems.length
      : (selectedIndex - 1 + galleryItems.length) % galleryItems.length;
    setSelectedIndex(newIndex);
    emblaApi?.scrollTo(newIndex);
  };
  
  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    return () => { emblaApi.off('select', onSelect) };
  }, [emblaApi]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false);
        if (e.key === 'ArrowRight') navigate('next');
        if (e.key === 'ArrowLeft') navigate('prev');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, selectedIndex]);

  return (
    <>
      <Section className="bg-secondary">
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <h2>Galerie</h2>
          <p>Ein Einblick in die Qualität und Präzision unserer Arbeit.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Hero Image */}
          <div className="relative">
            <motion.div
              className="relative aspect-[16/10] w-full overflow-hidden rounded-lg shadow-xl cursor-pointer"
              onClick={() => openLightbox(selectedIndex)}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2 }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeImage.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeImage.imageUrl}
                    alt={activeImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={activeImage.imageHint}
                    priority={true}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            
            {/* Navigation Buttons */}
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-4">
                <Button variant="ghost" size="icon" onClick={() => navigate('prev')} className="bg-background/50 hover:bg-background/80 rounded-full h-10 w-10 text-foreground"><ArrowLeft /></Button>
                <Button variant="ghost" size="icon" onClick={() => navigate('next')} className="bg-background/50 hover:bg-background/80 rounded-full h-10 w-10 text-foreground"><ArrowRight /></Button>
            </div>


            {/* Caption */}
            <div className="flex justify-between items-center mt-4 text-sm">
              <span className="font-medium text-foreground py-1 px-3 bg-background rounded-full">{activeImage.category}</span>
              <span className="font-mono text-muted-foreground">{String(selectedIndex + 1).padStart(2, '0')}/{String(galleryItems.length).padStart(2, '0')}</span>
            </div>
          </div>
          
          {/* Filmstrip */}
          <div className="relative mt-8">
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-secondary to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-secondary to-transparent z-10 pointer-events-none"></div>

            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-4">
                {galleryItems.map((image, index) => (
                  <div
                    key={image.id}
                    className="pl-4 min-w-0 flex-[0_0_33.33%] sm:flex-[0_0_25%] lg:flex-[0_0_20%]"
                    onClick={() => { setSelectedIndex(index); emblaApi?.scrollTo(index); }}
                  >
                    <motion.div
                      className={cn(
                        "relative aspect-square w-full rounded-md overflow-hidden cursor-pointer transition-all duration-200",
                        index === selectedIndex ? 'ring-2 ring-primary ring-offset-2 ring-offset-secondary' : 'ring-0'
                      )}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 flex items-center justify-center gap-4">
            <Button size="lg" variant="outline" onClick={() => openLightbox(selectedIndex)}>Galerie öffnen</Button>
            <Button asChild variant="link" size="lg" className="text-foreground">
                <Link href="/gallery">Mehr Ergebnisse <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
        </div>
      </Section>
      
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-[90vw] h-[85vh] max-w-7xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeImage.imageUrl}
                alt={activeImage.description}
                fill
                className="object-contain"
                data-ai-hint={activeImage.imageHint}
              />
            </motion.div>
            
            {/* Lightbox UI */}
            <div className="absolute top-4 right-4 flex items-center gap-4">
              <span className="font-mono text-sm text-white/70">{String(selectedIndex + 1).padStart(2, '0')}/{String(galleryItems.length).padStart(2, '0')}</span>
              <Button variant="ghost" size="icon" onClick={() => setLightboxOpen(false)} className="text-white/70 hover:text-white hover:bg-white/10 rounded-full h-10 w-10"><X /></Button>
            </div>
            
            <div className="absolute top-1/2 left-4 -translate-y-1/2">
                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); navigate('prev'); }} className="text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12"><ArrowLeft size={24} /></Button>
            </div>
             <div className="absolute top-1/2 right-4 -translate-y-1/2">
                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); navigate('next'); }} className="text-white/70 hover:text-white hover:bg-white/10 rounded-full h-12 w-12"><ArrowRight size={24} /></Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}