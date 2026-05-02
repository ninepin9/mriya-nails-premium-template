import { Badge } from "@/components/ui/badge";

export function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-premium-radial py-16 sm:py-20">
      <div className="section-shell max-w-4xl text-center">
        <Badge>{eyebrow}</Badge>
        <h1 className="premium-title mt-5 text-5xl font-semibold leading-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{description}</p>
      </div>
    </section>
  );
}
