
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

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28.56 32.55" fill="currentColor" {...props}>
        <path d="M28.56,15.26a6.8,6.8,0,0,1-1.1,3.82,6.6,6.6,0,0,1-3.13,2.6,6.4,6.4,0,0,1-3.69.7H19.29V16.09h4.15a1.8,1.8,0,0,0,1.2-.4,1.43,1.43,0,0,0,.5-1,1.52,1.52,0,0,0-.5-1.1,1.8,1.8,0,0,0-1.2-.4h-2.5V0h5.65c.4,0,.79,0,1.18.06a12.8,12.8,0,0,1,5.4,1.84,6.5,6.5,0,0,1,3.13,4.4,14.6,14.6,0,0,1,0,5.65,11.2,11.2,0,0,1-1,3.29Z"/>
        <path d="M19.29,22.38V32.55h-5.6V6.11H11.6a4.8,4.8,0,0,1-1.46.22,10.6,10.6,0,0,1-2.94.3,6.5,6.5,0,0,1-5-2.22A6.8,6.8,0,0,1,.8,1,6.6,6.6,0,0,1,2.2,0H7.85V16.15A11.3,11.3,0,0,0,11,19.29a9.8,9.8,0,0,0,4.86,2.27,5.5,5.5,0,0,0,3.43.82Z"/>
    </svg>
)

export function Footer() {
  return (
    <footer className="bg-[#f3e7e2] text-foreground">
      <Section className="py-20">
        <div className="text-center">
            <div className="mb-12">
                <span className="font-bold font-headliner text-3xl tracking-tight text-foreground">SOMMER</span>
                <span className="font-anspruch italic text-3xl tracking-tight text-foreground"> Cosmetics</span>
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
                        <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors"><TikTokIcon className="h-6 w-6" /></Link>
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
