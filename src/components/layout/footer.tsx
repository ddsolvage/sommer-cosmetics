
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

const socialLinks = [
    { href: "#", label: "Instagram", icon: Instagram },
    { href: "#", label: "Facebook", icon: Facebook },
    { href: "#", label: "TikTok", icon: null },
];

const legalLinks = [
    { href: "#", label: "Impressum" },
    { href: "#", label: "Datenschutz" },
];

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12.52.02C13.84 0 15.14.01 16.44 0a5 5 0 0 1 4.33 4.51c.02 1.3.01 2.6.01 3.91h-3.81v-4.01c0-1.42-.01-2.83.01-4.24H12.52v16.5h-3.83v-2.11c-.7.98-1.53 1.83-2.51 2.4-1.84 1.06-4.14.89-5.78-.49-1.39-1.16-2.09-2.88-2.1-4.73-.01-4.11.01-8.22.01-12.33h3.81v11.41c0 1.94.93 3.46 2.65 3.46 1.1 0 1.99-.54 2.45-1.3.2-.32.31-.69.31-1.06 0-3.32.01-6.64.01-9.96z"/>
    </svg>
)

export function Footer() {
  return (
    <footer className="bg-[#9a8487] text-white">
      <Section className="py-20">
        <div className="text-center">
            <div className="mb-12">
                <span className="font-bold font-headliner text-3xl tracking-tight text-white">SOMMER</span>
                <span className="font-headline italic text-3xl tracking-tight text-white"> Cosmetics</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-white/70">Studio</h3>
                        <div className='h-px w-1/2 bg-white/50 mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                            <Link href={link.href} className="text-base text-white/80 hover:text-white transition-colors">
                                {link.label}
                            </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-white/70">Kontakt</h3>
                        <div className='h-px w-1/2 bg-white/50 mx-auto mt-2'></div>
                    </div>
                     <ul className="space-y-3 pt-2">
                        <li><a href="mailto:info@sommer-cosmetics.de" className="text-base text-white/80 hover:text-white transition-colors">info@sommer-cosmetics.de</a></li>
                        <li><a href="tel:+49123456789" className="text-base text-white/80 hover:text-white transition-colors">+49 123 456789</a></li>
                        <li><span className="text-base text-white/80">Musterstraße 1, 12345 Musterstadt</span></li>
                    </ul>
                </div>
                 <div className="space-y-4">
                    <div className='inline-block'>
                        <h3 className="text-sm font-semibold tracking-wider uppercase text-white/70">Folge uns</h3>
                        <div className='h-px w-1/2 bg-white/50 mx-auto mt-2'></div>
                    </div>
                     <div className="flex justify-center gap-6 pt-4">
                        <Link href="#" className="text-white/80 hover:text-white transition-colors"><Instagram className="h-6 w-6" /></Link>
                        <Link href="#" className="text-white/80 hover:text-white transition-colors"><Facebook className="h-6 w-6" /></Link>
                        <Link href="#" className="text-white/80 hover:text-white transition-colors"><TikTokIcon className="h-6 w-6" /></Link>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/20 pt-10">
                <div className="flex justify-center items-center flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
                    <span>&copy; {new Date().getFullYear()} SOMMER Cosmetics.</span>
                    <span className="hidden sm:inline">·</span>
                    {legalLinks.map((link, index) => (
                        <React.Fragment key={link.label}>
                            <Link href={link.href} className="hover:text-white transition-colors">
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
