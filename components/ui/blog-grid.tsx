"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export type BlogGridItem = {
  href: string;
  title: string;
  date?: string;
  coverImage?: string;
};

type BlogGridProps = {
  badge?: string;
  title: string;
  description?: string;
  posts: BlogGridItem[];
  /** Equal-width cards (blog archive). Default featured layout for homepage teasers. */
  variant?: "featured" | "uniform";
  showHeader?: boolean;
};

export function BlogGrid({
  badge = "Blog",
  title,
  description,
  posts,
  variant = "featured",
  showHeader = true,
}: BlogGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });

  const gridClass =
    variant === "uniform"
      ? "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
      : "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section ref={sectionRef} className={showHeader ? "py-16 md:py-24" : "py-10 md:py-14"}>
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="flex flex-col gap-10">
          {showHeader && (
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-4"
              >
                <Badge variant="outline">{badge}</Badge>
                <h2 className="text-3xl font-serif sm:text-4xl">{title}</h2>
              </motion.div>
              {description && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="max-w-xl text-base text-muted-foreground"
                >
                  {description}
                </motion.p>
              )}
            </div>
          )}

          <ul className={gridClass}>
            {posts.map((post, index) => (
              <motion.li
                key={post.href}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
                className="min-w-0 list-none"
              >
                <Link href={post.href} className="group flex h-full flex-col gap-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                        Howard M. Shore
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    {post.date && (
                      <p className="text-sm text-muted-foreground">{post.date}</p>
                    )}
                    <p className="text-lg font-serif leading-snug group-hover:text-accent md:text-xl">
                      {post.title}
                    </p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}