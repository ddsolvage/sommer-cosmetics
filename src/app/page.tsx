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
            <h1>
              Precision Beauty, Masterfully Delivered
            </h1>
            <p>
              Our studio is a destination for refined beauty treatments. We specialize in meticulous lash, brow, and skin services where quality and client care are paramount.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/services">Explore Our Services <ArrowRight className="ml-2" /></Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Book an Appointment</Link>
              </Button>
            </div>
          </div>
          <div className="aspect-[16/9]">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1280}
                height={720}
                className="rounded-lg object-cover shadow-lg w-full h-full"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </Section>

      <Section className="bg-secondary">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 md:order-1 aspect-[4/3]">
             {featureImage && (
              <Image
                src={featureImage.imageUrl}
                alt={featureImage.description}
                width={800}
                height={600}
                className="rounded-lg object-cover shadow-lg w-full h-full"
                data-ai-hint={featureImage.imageHint}
              />
            )}
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <h2>The Professional Academy</h2>
            <p>
             Beyond our studio services, we host a professional training academy dedicated to elevating the next generation of beauty artisans. Our courses are for serious professionals committed to mastering their craft.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Advanced, hands-on curriculum.</li>
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Certification for graduates.</li>
              <li className="flex items-start"><ArrowRight className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />Focus on technique and business skills.</li>
            </ul>
             <Button asChild variant="link" className="px-0">
                <Link href="/academy">Learn More About the Academy</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
