"use client";

import type { ComponentProps } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof motion.svg> & {
  speed?: number;
  onAnimationComplete?: () => void;
};

const strokes = [
  // F — starts at the lower-left, climbs, then writes the two cross strokes.
  { d: "M62 194 C55 153 57 103 73 61 C84 32 105 17 126 22 C145 27 146 48 132 59 C116 72 89 70 70 69 M70 108 C91 100 112 100 133 106", delay: 0, duration: 0.58 },
  // a
  { d: "M150 143 C150 116 169 96 190 99 C211 102 213 126 201 143 C190 159 166 160 157 146 C149 132 157 108 177 103 C199 98 208 117 205 139 C204 150 208 157 219 157", delay: 0.5, duration: 0.42 },
  // m
  { d: "M219 157 C223 137 225 111 231 105 C238 99 237 149 237 156 C243 130 253 104 266 104 C280 104 272 139 273 156 C280 130 291 107 304 107 C319 108 305 147 321 157", delay: 0.86, duration: 0.52 },
  // o
  { d: "M321 136 C324 112 343 101 361 106 C380 111 382 134 370 150 C358 166 332 164 324 148 C317 134 325 111 344 106 C361 101 373 110 383 119", delay: 1.3, duration: 0.4 },
  // u
  { d: "M390 111 C386 132 384 157 399 160 C416 162 428 135 432 110 C428 132 425 157 441 158", delay: 1.64, duration: 0.38 },
  // x — the crossing motion is part of the same handwritten stroke.
  { d: "M447 111 C461 127 474 145 489 159 C480 151 470 150 458 154 M493 109 C480 126 468 143 456 158", delay: 1.96, duration: 0.38 },
  // s
  { d: "M512 116 C523 101 549 103 548 116 C547 128 520 129 516 142 C512 155 531 166 548 153", delay: 2.28, duration: 0.32 },
  // s
  { d: "M559 116 C571 101 596 103 595 116 C594 128 568 129 564 142 C560 156 579 166 597 153", delay: 2.55, duration: 0.32 },
  // s and final Apple-style flourish.
  { d: "M608 116 C620 101 645 103 644 116 C643 128 617 129 613 142 C609 156 628 166 646 153 C665 139 681 126 696 112 C684 130 675 151 686 158 C704 169 728 149 746 126 C760 108 775 98 789 104", delay: 2.82, duration: 0.58 },
] as const;

function AppleHelloEnglishEffect({
  className,
  speed = 1,
  onAnimationComplete,
  ...props
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      className={cn("h-20 w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 840 230"
      fill="none"
      stroke="currentColor"
      strokeWidth="12"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Famouxsss"
      {...props}
    >
      <title>Famouxsss</title>
      {strokes.map((stroke, index) => (
        <motion.path
          key={stroke.d}
          d={stroke.d}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: {
              duration: reduceMotion ? 0.01 : stroke.duration * speed,
              delay: reduceMotion ? 0 : stroke.delay * speed,
              ease: [0.65, 0, 0.35, 1],
            },
            opacity: {
              duration: reduceMotion ? 0.01 : 0.08,
              delay: reduceMotion ? 0 : stroke.delay * speed,
            },
          }}
          onAnimationComplete={index === strokes.length - 1 ? onAnimationComplete : undefined}
        />
      ))}
    </motion.svg>
  );
}

// Kept as a compatibility export for the untouched original template modules.
const AppleHelloVietnameseEffect = AppleHelloEnglishEffect;

export { AppleHelloEnglishEffect, AppleHelloVietnameseEffect };
