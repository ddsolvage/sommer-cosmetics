
import React from 'react';
import Link from 'next/link';
import { Section } from './section';
import { Instagram, Facebook } from 'lucide-react';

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
    <footer className="bg-[#f3e7e2] text-foreground">
      <Section className="py-20">
        <div className="text-center">
            <div className="mb-12 flex items-center justify-center space-x-2">
                <span className="font-bold font-headliner text-3xl tracking-tight text-foreground">SOMMER</span>
                <span className="font-anspruch font-bold text-3xl tracking-tight text-foreground">Cosmetics</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="font-headliner text-sm font-bold tracking-wider uppercase text-muted-foreground">Studio</h3>
                        <div className='h-[2px] w-1/2 bg-[#534d46] mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                            <Link href={link.href} className="text-base text-muted-foreground hover:text-foreground transition-colors">
                                {link.label}
                            </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="font-headliner text-sm font-bold tracking-wider uppercase text-muted-foreground">Kontakt</h3>
                        <div className='h-[2px] w-1/2 bg-[#534d46] mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        <li><a href="mailto:info@sommer-cosmetics.de" className="text-base text-muted-foreground hover:text-foreground transition-colors">info@sommer-cosmetics.de</a></li>
                        <li><a href="tel:+49123456789" className="text-base text-muted-foreground hover:text-foreground transition-colors">+49 123 456789</a></li>
                        <li><span className="text-base text-muted-foreground">Musterstraße 1, 12345 Musterstadt</span></li>
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="font-headliner text-sm font-bold tracking-wider uppercase text-muted-foreground">Folge uns</h3>
                        <div className='h-[2px] w-1/2 bg-[#534d46] mx-auto mt-2'></div>
                    </div>
                     <div className="flex justify-center gap-6 pt-4">
                        <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Instagram className="h-6 w-6" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Facebook className="h-6 w-6" /></Link>
                    </div>
                </div>
            </div>

            <div className="border-t border-border pt-10">
                <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <span>&copy; {new Date().getFullYear()} SOMMER Cosmetics.</span>
                    <span className="hidden sm:inline">·</span>
                    {legalLinks.map((link, index) => (
                        <React.Fragment key={link.label}>
                            <Link href={link.href} className="hover:text-foreground transition-colors">
                                {link.label}
                            </Link>
                            {index < legalLinks.length - 1 && <span className="hidden sm:inline">·</span>}
                        </React.Fragment>
                    ))}
                 </div>
            </div>
        </div>
      </Section>
    </footer>
  );
}
