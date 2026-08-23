"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled ? "border-b border-line bg-cream" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-inner flex items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="inline-flex min-h-tap min-w-tap items-center no-underline">
          <Image
            src="/brand/lavish-logo.png"
            alt="Lavish x Beauty Co"
            width={823}
            height={248}
            priority
            className="h-9 w-auto md:h-10"
          />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-2">
          <Link
            href="/products"
            className="inline-flex min-h-tap min-w-tap items-center px-4 text-small font-medium text-ink no-underline"
          >
            Products
          </Link>
          <Link href="/#booking" className="btn">
            Book
          </Link>
        </nav>
      </div>
    </header>
  );
}
