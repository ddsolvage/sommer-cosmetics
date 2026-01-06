import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AcademyPage() {
    const featureImage = PlaceHolderImages.find(p => p.id === "feature1");
    return (
        <Section>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
                <div className="space-y-6">
                    <h1>
                        Join the Academy
                    </h1>
                    <p>
                        Master the art of building robust, scalable web structures. Our academy offers hands-on courses designed to teach you the principles of predictable and clean web development, from layout fundamentals to advanced scaffolding techniques.
                    </p>
                    <p>
                        Learn how to avoid common pitfalls and build websites that are easy to maintain and scale. Our curriculum is focused on practical skills that you can apply immediately to your projects.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/academy/apply">Apply Now <ArrowRight className="ml-2" /></Link>
                    </Button>
                </div>
                 <div className="aspect-[4/3]">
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
            </div>
        </Section>
    );
}
