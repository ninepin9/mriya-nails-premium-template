import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { formatDateUa } from "@/lib/utils";

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const content = await getSiteContent();
  const post = content.blogPosts.find((item) => item.slug === params.slug);

  if (!post) {
    return buildMetadata(content, { title: "Стаття не знайдена", path: `/blog/${params.slug}` });
  }

  return buildMetadata(content, {
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const content = await getSiteContent();
  const post = content.blogPosts.find((item) => item.slug === params.slug);

  if (!post) notFound();

  return (
    <main>
      <article>
        <section className="bg-premium-radial py-16 sm:py-20">
          <div className="section-shell max-w-4xl text-center">
            <Badge>{formatDateUa(post.date)} · {post.readTime}</Badge>
            <h1 className="premium-title mt-5 text-5xl font-semibold leading-tight sm:text-6xl">{post.title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{post.excerpt}</p>
          </div>
        </section>
        <div className="section-shell py-12">
          <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-[8px] shadow-glow">
            <Image src={post.cover} alt={post.title} fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-6 text-lg leading-8 text-muted-foreground">
            {post.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
