
import Link from 'next/link';
import { Section } from './section';

const navLinks = [
  { href: "/services", label: "Behandlungen" },
  { href: "/prices", label: "Preise" },
  { href: "/academy", label: "Academy" },
  { href: "/gallery", label: "Galerie" },
  { href: "/contact", label: "Kontakt" },
];

const legalLinks = [
    { href: "#", label: "Impressum" },
    { href: "#", label: "Datenschutz" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <Section className="py-20">
        <div className="text-center">
            <div className="mb-12">
                <span className="font-bold font-headliner text-3xl tracking-tight text-foreground">SOMMER</span>
                <span className="font-headline italic text-3xl tracking-tight text-foreground"> Cosmetics</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Studio</h3>
                        <div className='h-px w-1/2 bg-muted-foreground/50 mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                            <Link href={link.href} className="text-base text-foreground/80 hover:text-primary transition-colors">
                                {link.label}
                            </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Kontakt</h3>
                        <div className='h-px w-1/2 bg-muted-foreground/50 mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        <li><a href="mailto:info@sommer-cosmetics.de" className="text-base text-foreground/80 hover:text-primary transition-colors">info@sommer-cosmetics.de</a></li>
                        <li><a href="tel:+49123456789" className="text-base text-foreground/80 hover:text-primary transition-colors">+49 123 456789</a></li>
                        <li><span className="text-base text-foreground/80">Musterstraße 1, 12345 Musterstadt</span></li>
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Rechtliches</h3>
                        <div className='h-px w-1/2 bg-muted-foreground/50 mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        {legalLinks.map((link) => (
                            <li key={link.label}>
                            <Link href={link.href} className="text-base text-foreground/80 hover:text-primary transition-colors">
                                {link.label}
                            </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="border-t border-border pt-10">
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SOMMER Cosmetics. Alle Rechte vorbehalten.</p>
            </div>
        </div>
      </Section>
    </footer>
  );
}
