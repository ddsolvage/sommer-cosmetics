import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const navLinks = [
  { href: "/services", label: "Behandlungen" },
  { href: "/prices", label: "Preise" },
  { href: "/academy", label: "Academy" },
  { href: "/gallery", label: "Galerie" },
  { href: "/contact", label: "Kontakt" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4 xl:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Sparkles className="h-7 w-7 text-primary" />
              <span className="font-bold font-headline text-3xl tracking-tight">SOMMER</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Premium Behandlungen & professionelle Schulungen.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Navigation</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.slice(0, 3).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold tracking-wider uppercase">Information</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.slice(3).map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Rechtliches</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="#" className="text-base text-muted-foreground hover:text-primary">Impressum</Link>
                  </li>
                  <li>
                    <Link href="#" className="text-base text-muted-foreground hover:text-primary">Datenschutz</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-base text-muted-foreground text-center">&copy; {new Date().getFullYear()} SOMMER Cosmetics. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
