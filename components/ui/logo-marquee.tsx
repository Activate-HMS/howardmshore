"use client";

/** Adapted from [Logo Marquee](https://21st.dev/@grootstudio/components/logo-marquee) by grootstudio (21st.dev). */

import React, { memo, useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { animate, motion, useMotionValue } from "framer-motion";
import useMeasure from "react-use-measure";

export type LogoMarqueeItem = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  duration?: number;
  durationOnHover?: number;
  direction?: "horizontal" | "vertical";
  reverse?: boolean;
  className?: string;
};

const InfiniteSlider = memo(function InfiniteSlider({
  children,
  gap = 16,
  duration = 25,
  durationOnHover,
  direction = "horizontal",
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const [currentDuration, setCurrentDuration] = useState(duration);
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const size = direction === "horizontal" ? width : height;
    if (size <= 0) return;
    const contentSize = size + gap;
    const from = reverse ? -contentSize / 2 : 0;
    const to = reverse ? 0 : -contentSize / 2;

    let controls: { stop: () => void } | undefined;

    if (isTransitioning) {
      controls = animate(translation, [translation.get(), to], {
        ease: "linear",
        duration: currentDuration * Math.abs((translation.get() - to) / contentSize),
        onComplete: () => {
          setIsTransitioning(false);
          setKey((prev) => prev + 1);
        },
      });
    } else {
      controls = animate(translation, [from, to], {
        ease: "linear",
        duration: currentDuration,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
        onRepeat: () => translation.set(from),
      });
    }

    return () => controls?.stop();
  }, [key, translation, currentDuration, width, height, gap, isTransitioning, direction, reverse]);

  const hoverProps = durationOnHover
    ? {
        onHoverStart: () => {
          setIsTransitioning(true);
          setCurrentDuration(durationOnHover);
        },
        onHoverEnd: () => {
          setIsTransitioning(true);
          setCurrentDuration(duration);
        },
      }
    : {};

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        ref={ref}
        className="flex w-max items-center"
        style={{
          ...(direction === "horizontal" ? { x: translation } : { y: translation }),
          gap: `${gap}px`,
          flexDirection: direction === "horizontal" ? "row" : "column",
        }}
        {...hoverProps}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
});

const LogoImage = memo(function LogoImage({ logo }: { logo: LogoMarqueeItem }) {
  const w = logo.width ?? 140;
  const h = logo.height ?? 48;
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={w}
      height={h}
      className="pointer-events-none h-9 w-auto max-w-[140px] shrink-0 select-none object-contain opacity-85 md:h-11 md:max-w-[160px]"
    />
  );
});

export const LogoMarquee = memo(function LogoMarquee({
  logos,
  className,
  duration = 70,
  durationOnHover = 22,
}: {
  logos: LogoMarqueeItem[];
  className?: string;
  duration?: number;
  durationOnHover?: number;
}) {
  if (!logos.length) return null;

  return (
    <div
      className={cn(
        "mx-auto max-w-7xl overflow-hidden py-2 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      <InfiniteSlider gap={48} reverse duration={duration} durationOnHover={durationOnHover}>
        {logos.map((logo, i) => (
          <LogoImage key={`${logo.src}-${i}`} logo={logo} />
        ))}
      </InfiniteSlider>
    </div>
  );
});

LogoMarquee.displayName = "LogoMarquee";