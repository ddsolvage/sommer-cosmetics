
"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Behandlungen" },
  { href: "/prices", label: "Preise" },
  { href: "/academy", label: "Academy" },
  { href: "/gallery", label: "Galerie" },
];

const contactLink = { href: "/contact", label: "Termin buchen" };

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isHomePage = pathname === '/';
  const isTransparentHeader = !hasScrolled && isHomePage;

  return (
    <header className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        hasScrolled ? "border-b border-border/50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60" : "bg-transparent",
        isTransparentHeader ? 'text-white' : 'text-foreground'
    )}>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex-1 flex justify-start">
            <Link href="/" className="flex items-center space-x-2 italic">
                <span className={cn("font-bold font-headliner text-2xl tracking-tight")}>SOMMER</span>
                <span className={cn("font-anspruch font-bold text-2xl tracking-tight")}>Cosmetics</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex flex-1 justify-center items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary relative",
                    pathname === link.href
                      ? (isTransparentHeader ? "text-white" : "text-primary")
                      : (isTransparentHeader ? "text-white/80" : "text-foreground/70"),
                    isTransparentHeader && "hover:text-white"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                     <span className={cn(
                        "absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-4/5 rounded-full",
                        isTransparentHeader ? "bg-white" : "bg-primary"
                    )}></span>
                  )}
                </Link>
              ))}
          </nav>
          
          <div className="hidden md:flex flex-1 justify-end">
            <Button asChild size="sm" variant={isTransparentHeader ? 'secondary' : 'default'} className="ml-4">
                <Link href={contactLink.href}>{contactLink.label}</Link>
            </Button>
          </div>
          
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(isTransparentHeader && "text-white/80 hover:text-white hover:bg-white/10")}>
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menü öffnen</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col space-y-6 pt-6">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-2 text-foreground italic">
                    <span className="font-bold font-headliner text-2xl tracking-tight">SOMMER</span>
                     <span className="font-anspruch font-bold text-2xl tracking-tight">Cosmetics</span>
                  </Link>
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "px-3 py-2 rounded-md text-base font-medium transition-colors hover:text-primary",
                          pathname === link.href
                            ? "text-primary bg-accent/50"
                            : "text-foreground/70"
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                   <Button asChild size="lg" className="w-full">
                        <Link href={contactLink.href} onClick={() => setIsMobileMenuOpen(false)}>{contactLink.label}</Link>
                    </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
