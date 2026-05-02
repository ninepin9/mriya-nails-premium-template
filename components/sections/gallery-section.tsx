"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useMemo, useState } from "react";
import { GalleryItem } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GallerySection({ filters, gallery }: { filters: string[]; gallery: GalleryItem[] }) {
  const [active, setActive] = useState("Усі");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const categories = useMemo(() => ["Усі", ...filters], [filters]);
  const items = active === "Усі" ? gallery : gallery.filter((item) => item.category === active);

  return (
    <section id="gallery" className="bg-[#f7edf1]/72 py-20">
      <div className="section-shell overflow-hidden">
        <SectionReveal>
          <SectionHeading
            eyebrow="Галерея робіт"
            title="Нігті, які хочеться роздивлятись ближче"
            description="Фільтруйте роботи за настроєм, формою та технікою. Фото легко змінюються в адмін-панелі."
            align="center"
          />
        </SectionReveal>

        <div className="mt-8 flex max-w-full flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                active === category
                  ? "border-primary bg-primary text-white shadow-soft"
                  : "border-white/80 bg-white/70 text-foreground hover:bg-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="masonry mt-10">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.button
                type="button"
                key={item.id}
                layout
                className="group relative block w-full overflow-hidden rounded-[8px] bg-white text-left shadow-soft"
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2e2027]/82 to-transparent p-5 text-white opacity-0 transition group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">{item.category}</p>
                      <p className="mt-1 font-semibold">{item.title}</p>
                    </div>
                    <span className="rounded-full bg-white/20 p-2">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2e2027]/82 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative w-full max-w-3xl overflow-hidden rounded-[8px] bg-white p-2"
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Button
                size="icon"
                variant="secondary"
                className="absolute right-4 top-4 z-10"
                onClick={() => setSelected(null)}
                aria-label="Закрити перегляд"
              >
                <X className="h-4 w-4" />
              </Button>
              <div className="relative aspect-[4/5] max-h-[82vh]">
                <Image src={selected.image} alt={selected.alt} fill sizes="90vw" className="object-cover" />
              </div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{selected.category}</p>
                <p className="mt-1 text-lg font-semibold">{selected.title}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
