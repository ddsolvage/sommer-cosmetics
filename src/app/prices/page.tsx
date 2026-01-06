import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    pricePeriod: "/project",
    description: "For small-scale projects and prototypes.",
    features: [
      "Single Page Application",
      "Responsive Layout",
      "Basic Form Integration",
      "Standard Support",
    ],
    cta: "Get Started",
    ctaLink: "/contact",
    isFeatured: false,
  },
  {
    name: "Professional",
    price: "$199",
    pricePeriod: "/project",
    description: "For multi-page websites and growing businesses.",
    features: [
      "Up to 10 Pages",
      "Custom CMS Integration",
      "Advanced Form Logic",
      "Priority Support",
      "SEO Optimization",
    ],
    cta: "Choose Professional",
    ctaLink: "/contact",
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    pricePeriod: "",
    description: "For large-scale applications and custom requirements.",
    features: [
      "Unlimited Pages",
      "Dedicated Academy Course",
      "API Integrations",
      "24/7 Dedicated Support",
      "Full Code Ownership",
    ],
    cta: "Contact Us",
    ctaLink: "/contact",
    isFeatured: false,
  },
];

export default function PricesPage() {
  return (
    <>
      <Section>
        <div className="text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Pricing Plans</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choose a plan that fits your project's needs. All plans are built on our stable, mobile-first scaffold.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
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
                      <span className="text-muted-foreground">{feature}</span>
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
