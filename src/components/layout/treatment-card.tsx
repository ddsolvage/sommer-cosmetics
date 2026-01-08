import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

export interface TreatmentCardProps {
  title: string;
  description: string;
  image: ImagePlaceholder;
  href: string;
}

export function TreatmentCard({ title, description, image, href }: TreatmentCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden group border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <div className="aspect-[4/3] overflow-hidden relative">
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          data-ai-hint={image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
            <h3 className="text-white text-3xl font-headline">{title}</h3>
        </div>
      </div>
      <CardContent className="p-6 flex-grow flex flex-col">
        <p className="text-muted-foreground flex-grow">{description}</p>
        <Button asChild variant="link" className="p-0 h-auto justify-start mt-4 text-foreground">
          <Link href={href}>Mehr erfahren <ArrowRight className="ml-2"/></Link>
        </Button>
      </CardContent>
    </Card>
  );
}
