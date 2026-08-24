import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="The person behind the magic" />
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <p className="text-body text-ink">
              I’m the owner of Lavish X Beauty Co., turning my passion for
              beauty into purpose. I’m building my dream with faith, hard work,
              and God at the center of it all. 🤎✨
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="relative mx-auto aspect-portrait w-full max-w-md overflow-hidden bg-cream md:ml-auto md:max-w-lg">
              <Image
                src="/images/hero/skye-portrait-light.jpg"
                alt="Skye, lash artist at Lavish x Beauty Co in Fresno, holding Lavish x Beauty Co business cards."
                fill
                sizes="(min-width: 768px) 448px, 80vw"
                className="object-cover object-[center_15%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
