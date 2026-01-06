import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero");
  const featureImage = PlaceHolderImages.find(p => p.id === "feature1");

  return (
    <>
      <Section>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight">
              Build Stable, Responsive Websites
            </h1>
            <p className="text-lg text-muted-foreground">
              Leverage a powerful, mobile-first scaffold designed for clean scaling and predictability. Focus on your content, not on fighting layout quirks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/services">Our Services <ArrowRight className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
          <div className="aspect-w-16 aspect-h-9">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1280}
                height={720}
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </Section>

      <Section className="bg-secondary">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 md:order-1">
             {featureImage && (
              <Image
                src={featureImage.imageUrl}
                alt={featureImage.description}
                width={800}
                height={600}
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint={featureImage.imageHint}
              />
            )}
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Predictable by Design</h2>
            <p className="text-muted-foreground">
              With a foundation of CSS Grid for sections and strict layout rules, every component fits perfectly into place. Say goodbye to unpredictable rendering and hello to a stable, maintainable codebase.
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Mobile-first responsive design.</li>
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Consistent sections across all pages.</li>
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Strict breakpoints for controlled scaling.</li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
