
'use client';

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

const prices = {
  wimpern: [
    { service: "Wimpernverlängerung Neuanlage (1:1)", price: "ab 120 €" },
    { service: "Wimpernverlängerung Neuanlage (Volumen)", price: "ab 150 €" },
    { service: "Auffüllen nach 2 Wochen", price: "ab 50 €" },
    { service: "Auffüllen nach 3 Wochen", price: "ab 65 €" },
    { service: "Wimpernlifting (Lashlifting)", price: "ab 60 €" },
  ],
  brows: [
    { service: "Browlifting / Lamination", price: "ab 55 €" },
    { service: "Augenbrauen formen & färben", price: "ab 30 €" },
    { service: "Henna Brows", price: "ab 45 €" },
  ],
  skin: [
    { service: "Microneedling", price: "ab 130 €" },
    { service: "Aquafacial / Hydrofacial", price: "ab 99 €" },
    { service: "Klassische Gesichtsbehandlung", price: "ab 80 €" },
  ],
  academy: [
    { service: "Wimpern Grundausbildung", price: "ab 1.500 €" },
    { service: "Volumen- / Perfektionstraining", price: "ab 800 €" },
    { service: "Lash- & Browlifting Kombi-Schulung", price: "ab 950 €" },
  ],
};


export default function PricesPage() {
  return (
    <>
      <Section className="py-12 pt-20 mt-12 pb-16">
        <div className="space-y-4 text-center">
          <h1 className="font-headliner">Preise</h1>
          <p className="max-w-2xl mx-auto">
            Eine transparente Übersicht für unsere Behandlungen und Academy-Schulungen.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="border-b pb-4 font-headliner">Behandlungen</h2>
                        <div>
                            <h3 className="mb-4 text-2xl">Wimpern</h3>
                            <PriceTable data={prices.wimpern} />
                        </div>
                        <div>
                            <h3 className="mb-4 text-2xl">Brows</h3>
                            <PriceTable data={prices.brows} />
                        </div>
                        <div>
                            <h3 className="mb-4 text-2xl">Skin</h3>
                            <PriceTable data={prices.skin} />
                        </div>
                    </div>
                </div>
                 <p className="text-muted-foreground text-sm">
                    Alle Preise sind Richtwerte und können je nach individuellem Aufwand variieren. Der Endpreis wird vor der Behandlung festgelegt. Alle Preise sind inkl. gesetzlicher MwSt.
                </p>
                 <Button asChild size="lg">
                    <Link href="/contact">Termin anfragen</Link>
                </Button>
            </div>
            <div className="space-y-8 sticky top-24">
                <Card className="bg-secondary border-0">
                    <CardHeader>
                        <CardTitle as="h2" className="font-headliner">Academy</CardTitle>
                        <CardDescription>Investition in Ihre berufliche Zukunft.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PriceTable data={prices.academy} />
                         <p className="text-muted-foreground text-sm mt-6">
                            Die Schulungsgebühren beinhalten ein professionelles Starter-Kit, Schulungsunterlagen und ein Zertifikat.
                        </p>
                    </CardContent>
                </Card>
                 <Button asChild size="lg" variant="secondary" className="w-full">
                    <Link href="/academy/bewerbung">Zur Academy-Bewerbung</Link>
                </Button>
            </div>
        </div>
      </Section>
    </>
  );
}

function PriceTable({ data }: { data: { service: string; price: string }[] }) {
    return (
        <div className="border rounded-lg overflow-hidden">
        <Table>
            <TableBody>
                {data.map(item => (
                    <TableRow key={item.service}>
                        <TableCell className="text-base">{item.service}</TableCell>
                        <TableCell className="text-right font-medium text-base">{item.price}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        </div>
    )
}

    

