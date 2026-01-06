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
      <Section>
        <div className="space-y-4">
          <h1>Preise</h1>
          <p className="max-w-2xl">
            Eine transparente Übersicht über die Preise für unsere Behandlungen und Academy-Schulungen.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle as="h2">Behandlungen</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="mb-4">Wimpern</h3>
                            <PriceTable data={prices.wimpern} />
                        </div>
                        <div>
                            <h3 className="mb-4">Brows</h3>
                            <PriceTable data={prices.brows} />
                        </div>
                        <div>
                            <h3 className="mb-4">Skin</h3>
                            <PriceTable data={prices.skin} />
                        </div>
                    </CardContent>
                </Card>
                 <p className="text-muted-foreground text-sm">
                    Alle Preise sind Richtwerte und können je nach individuellem Aufwand variieren. Der Endpreis wird vor der Behandlung in einer persönlichen Beratung festgelegt. Alle Preise sind inkl. gesetzlicher MwSt.
                </p>
                 <Button asChild size="lg">
                    <Link href="/contact">Termin anfragen</Link>
                </Button>
            </div>
            <div className="space-y-8">
                <Card className="border-primary ring-2 ring-primary">
                    <CardHeader>
                        <CardTitle as="h2">Academy</CardTitle>
                        <CardDescription>Investieren Sie in Ihre berufliche Zukunft mit unseren professionellen Schulungen.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PriceTable data={prices.academy} />
                    </CardContent>
                </Card>
                 <p className="text-muted-foreground text-sm">
                    Die Schulungsgebühren beinhalten ein professionelles Starter-Kit, Schulungsunterlagen und ein Zertifikat.
                </p>
                 <Button asChild size="lg" variant="secondary">
                    <Link href="/academy/apply">Zur Academy-Bewerbung</Link>
                </Button>
            </div>
        </div>
      </Section>
    </>
  );
}

function PriceTable({ data }: { data: { service: string; price: string }[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Leistung</TableHead>
                    <TableHead className="text-right">Preis</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map(item => (
                    <TableRow key={item.service}>
                        <TableCell>{item.service}</TableCell>
                        <TableCell className="text-right font-medium">{item.price}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
