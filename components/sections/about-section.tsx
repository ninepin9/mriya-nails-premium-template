import Image from "next/image";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import { AboutContent } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";

export function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section id="about" className="py-20">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <SectionReveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] shadow-glow">
            <Image src={about.photo} alt={about.name} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          </div>
          <div className="glass absolute -bottom-6 left-6 right-6 rounded-[8px] p-5">
            <p className="premium-title text-3xl font-semibold">{about.name}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{about.role}</p>
          </div>
        </SectionReveal>

        <SectionReveal>
          <SectionHeading
            eyebrow="Про майстра"
            title="Тонка естетика, стерильність і сервіс без поспіху"
            description={about.bio}
          />
          <p className="mt-6 leading-8 text-muted-foreground">{about.story}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.experience.map((item) => (
              <div key={`${item.value}-${item.label}`} className="rounded-[8px] border bg-white/70 p-5">
                <p className="premium-title text-3xl font-semibold text-primary">{item.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-[8px] p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Sparkles className="h-5 w-5 text-primary" />
                {about.trustTitle}
              </h3>
              <div className="mt-5 grid gap-3">
                {about.trustPoints.map((point) => (
                  <p key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    {point}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-[8px] border bg-white/70 p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Award className="h-5 w-5 text-primary" />
                Сертифікати
              </h3>
              <div className="mt-5 grid gap-3">
                {about.certificates.map((certificate) => (
                  <p key={certificate} className="text-sm leading-6 text-muted-foreground">
                    {certificate}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
