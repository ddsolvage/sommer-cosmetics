import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
  {
    name: "Studio Services",
    price: "Varies",
    pricePeriod: "",
    description: "Pricing for our lash, brow, and skin treatments is based on the specific service.",
    features: [
      "Lash Artistry (Classic, Volume, Hybrid)",
      "Brow Couture (Shaping, Tinting, Lamination)",
      "Signature Skin Rituals",
      "Consultation Included",
    ],
    cta: "View Service Details",
    ctaLink: "/services",
    isFeatured: false,
  },
  {
    name: "Academy Certification",
    price: "$2,500",
    pricePeriod: "/course",
    description: "For professionals seeking to master their craft and earn a certification.",
    features: [
      "Complete Lash & Brow Curriculum",
      "Live Model Practice",
      "Professional Kit Included",
      "Business & Marketing Module",
      "Ongoing Mentorship",
    ],
    cta: "Apply to the Academy",
    ctaLink: "/academy/apply",
    isFeatured: true,
  },
  {
    name: "Advanced Workshops",
    price: "Custom",
    pricePeriod: "",
    description: "For certified professionals looking to specialize in advanced techniques.",
    features: [
      "Mega Volume Lashing",
      "Advanced Brow Correction",
      "Skin Treatment Protocols",
      "Small Group Setting",
      "Personalized Attention",
    ],
    cta: "Inquire for Details",
    ctaLink: "/contact",
    isFeatured: false,
  },
];

export default function PricesPage() {
  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1>Services & Tuition</h1>
          <p className="max-w-2xl">
            A transparent overview of our pricing for studio services and professional training programs.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <CardTitle as="h2">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.pricePeriod}</span>
                </div>
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={tier.isFeatured ? 'default' : 'secondary'}>
                  <Link href={tier.ctaLink}>{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
