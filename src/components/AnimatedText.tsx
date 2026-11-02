import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

// Each word fades over this fraction of the scroll range; overlapping windows give a soft sweep
const FADE_SPAN = 0.2;

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'center 0.6'],
  });
  // Spring-smooth the raw scroll value so wheel/trackpad steps don't make words jump
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {/* Screen readers get the sentence once instead of one span per word */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const start = (i / words.length) * (1 - FADE_SPAN);
          return (
            <span key={i}>
              <AnimatedWord word={word} range={[start, start + FADE_SPAN]} progress={progress} />
              {i < words.length - 1 && ' '}
            </span>
          );
        })}
      </span>
    </p>
  );
}

function AnimatedWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.17, 1]);

  return <motion.span style={{ opacity }}>{word}</motion.span>;
}
