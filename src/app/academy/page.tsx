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
                        Professional Training
                    </h1>
                    <p>
                        Our academy is dedicated to elevating the standards of the beauty industry. We offer rigorous, hands-on training for aspiring and established professionals who seek to master advanced techniques in lash, brow, and skin care.
                    </p>
                    <p>
                        Our curriculum emphasizes technical precision, client safety, and the business acumen required to build a successful career. Graduates receive a recognized certification, demonstrating their commitment to excellence.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/academy/apply">Submit Your Application <ArrowRight className="ml-2" /></Link>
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
