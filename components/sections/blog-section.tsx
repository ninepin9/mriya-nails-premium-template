import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BlogPost } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";
import { formatDateUa } from "@/lib/utils";

export function BlogSection({ posts, compact = false }: { posts: BlogPost[]; compact?: boolean }) {
  const visible = compact ? posts.slice(0, 3) : posts;

  return (
    <section id="blog" className="bg-[#f7edf1]/62 py-20">
      <div className="section-shell">
        <SectionReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Блог"
              title="Поради для красивих і здорових нігтів"
              description="SEO-дружні статті для органічного трафіку, довіри й експертного образу майстра."
            />
            {compact ? (
              <Button variant="secondary" asChild>
                <Link href="/blog">
                  Усі статті
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null}
          </div>
        </SectionReveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visible.map((post) => (
            <SectionReveal key={post.id}>
              <article className="h-full overflow-hidden rounded-[8px] border bg-white/82 shadow-soft">
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={post.cover} alt={post.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      <span>{formatDateUa(post.date)}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="premium-title mt-4 text-3xl font-semibold leading-tight">{post.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                    <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Читати статтю
                      <ArrowRight className="h-4 w-4" />
                    </p>
                  </div>
                </Link>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
