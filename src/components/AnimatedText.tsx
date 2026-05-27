import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'center 0.5'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={ref} className={className}>
      {words.map((word, wordI) => (
        <span key={wordI}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, charI) => (
              <AnimatedChar
                key={charI}
                char={char}
                index={charIndex++}
                total={totalChars}
                progress={scrollYProgress}
              />
            ))}
          </span>
          {wordI < words.length - 1 && (
            <AnimatedChar
              char=" "
              index={charIndex++}
              total={totalChars}
              progress={scrollYProgress}
            />
          )}
        </span>
      ))}
    </p>
  );
}

function AnimatedChar({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.17, 1]);

  return (
    <motion.span style={{ opacity }}>
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
}
