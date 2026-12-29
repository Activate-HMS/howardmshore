import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Banner photo that keeps Howard's whole head in view at any screen width. On phones it sits above the
 * text; from tablets up it fills the right side and fades into the dark banner. (Stretching it across a
 * wide screen would crop his head.) The banner itself needs `relative` and `bg-[#101a20]`.
 */
export function BannerPhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className="relative h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[70%] lg:w-[64%]">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className={cn("object-cover object-[90%_5%]", className)}
        sizes="(max-width: 768px) 100vw, 70vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101a20] to-transparent to-40% md:bg-gradient-to-r md:to-60%" />
    </div>
  );
}
