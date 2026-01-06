import { Section } from "@/components/layout/section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const treatments = {
  wimpern: {
    title: "Wimpern",
    description: "Unsere Wimpernbehandlungen werden mit höchster Präzision und den besten Materialien durchgeführt, um einen langanhaltenden und natürlichen Look zu gewährleisten.",
    image: PlaceHolderImages.find(p => p.id === "service1"),
    services: [
      { name: "Klassische Wimpernverlängerung - Neuanlage", desc: "Für einen dezenten, natürlichen Look." },
      { name: "Volumentechnik - Neuanlage", desc: "Für mehr Dichte und einen dramatischen Augenaufschlag." },
      { name: "Hybrid-Technik - Neuanlage", desc: "Eine Mischung aus klassischer und Volumentechnik." },
      { name: "Wimpernlifting (Lashlifting)", desc: "Verleiht den Naturwimpern einen starken Schwung nach oben." },
      { name: "Auffülltermine", desc: "Regelmäßiges Auffüllen zur Erhaltung der Dichte." },
    ]
  },
  brows: {
    title: "Brows",
    description: "Perfekt geformte Augenbrauen, die Ihr Gesicht optimal zur Geltung bringen. Wir bieten verschiedene Techniken für ein individuelles Ergebnis.",
    image: PlaceHolderImages.find(p => p.id === "service2"),
     services: [
      { name: "Browlifting / Lamination", desc: "Bringt die Augenbrauen in eine perfekte Form und fixiert sie." },
      { name: "Augenbrauen formen & färben", desc: "Klassisches Zupfen und Färben für eine klare Kontur." },
      { name: "Henna Brows", desc: "Färbt sowohl die Härchen als auch die Haut für ein volleres Ergebnis." },
      { name: "Brow Styling", desc: "Professionelle Formgebung und Beratung für Ihre Augenbrauen." },
    ]
  },
  skin: {
    title: "Skin",
    description: "Unsere Gesichtsbehandlungen sind darauf ausgerichtet, Ihre Hautgesundheit gezielt zu verbessern und für einen strahlenden Teint zu sorgen.",
    image: PlaceHolderImages.find(p => p.id === "service3,"),
    services: [
      { name: "Microneedling", desc: "Zur Anregung der Kollagenproduktion und Hautverjüngung." },
      { name: "Aquafacial / Hydrofacial", desc: "Tiefenreinigung und Hydratation für einen sofortigen Glow." },
      { name: "Klassische Gesichtsbehandlung", desc: "Reinigung, Peeling, Maske – auf Ihren Hauttyp abgestimmt." },
      { name: "Chemische Peelings", desc: "Zur Behandlung von Akne, Pigmentflecken und feinen Linien." },
    ]
  },
};

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-24 pb-16">
        <div className="space-y-4 text-center">
          <h1>Behandlungen</h1>
          <p className="max-w-2xl mx-auto">
            Unsere Behandlungen sind geprägt von Präzision, Qualität und einer individuellen Beratung, um für Sie das bestmögliche Ergebnis zu erzielen.
          </p>
        </div>
      </Section>
      
      <Section id="wimpern">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
            <div className="space-y-8">
                <h2>{treatments.wimpern.title}</h2>
                <p className="text-lg">{treatments.wimpern.description}</p>
                <Separator />
                <ul className="space-y-6">
                    {treatments.wimpern.services.map(s => (
                        <li key={s.name}>
                            <h3 className="text-xl font-medium">{s.name}</h3>
                            <p>{s.desc}</p>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button asChild size="lg"><Link href="/prices">Preise ansehen</Link></Button>
                    <Button asChild size="lg" variant="secondary"><Link href="/contact">Termin anfragen</Link></Button>
                </div>
            </div>
            <div className="aspect-[4/3] order-first md:order-last">
                {treatments.wimpern.image && <Image src={treatments.wimpern.image.imageUrl} alt={treatments.wimpern.image.description} width={800} height={600} className="object-cover w-full h-full" data-ai-hint={treatments.wimpern.image.imageHint} />}
            </div>
        </div>
      </Section>
      
      <Section id="brows" className="bg-secondary">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
            <div className="aspect-[4/3]">
                {treatments.brows.image && <Image src={treatments.brows.image.imageUrl} alt={treatments.brows.image.description} width={800} height={600} className="object-cover w-full h-full" data-ai-hint={treatments.brows.image.imageHint} />}
            </div>
            <div className="space-y-8">
                <h2>{treatments.brows.title}</h2>
                <p className="text-lg">{treatments.brows.description}</p>
                 <Separator />
                <ul className="space-y-6">
                    {treatments.brows.services.map(s => (
                        <li key={s.name}>
                            <h3 className="text-xl font-medium">{s.name}</h3>
                            <p>{s.desc}</p>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button asChild size="lg"><Link href="/prices">Preise ansehen</Link></Button>
                    <Button asChild size="lg" variant="secondary"><Link href="/contact">Termin anfragen</Link></Button>
                </div>
            </div>
        </div>
      </Section>

      <Section id="skin">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center">
             <div className="space-y-8">
                <h2>{treatments.skin.title}</h2>
                <p className="text-lg">{treatments.skin.description}</p>
                 <Separator />
                <ul className="space-y-6">
                    {treatments.skin.services.map(s => (
                        <li key={s.name}>
                            <h3 className="text-xl font-medium">{s.name}</h3>
                            <p>{s.desc}</p>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button asChild size="lg"><Link href="/prices">Preise ansehen</Link></Button>
                    <Button asChild size="lg" variant="secondary"><Link href="/contact">Termin anfragen</Link></Button>
                </div>
            </div>
            <div className="aspect-[4/3] order-first md:order-last">
                {treatments.skin.image && <Image src={treatments.skin.image.imageUrl} alt={treatments.skin.image.description} width={800} height={600} className="object-cover w-full h-full" data-ai-hint={treatments.skin.image.imageHint} />}
            </div>
        </div>
      </Section>
    </>
  );
}
