import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedWord({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const paragraphs = text
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  const allWordsCount = paragraphs.reduce(
    (sum, paragraph) => sum + paragraph.split(/\s+/).filter(Boolean).length,
    0,
  );

  let runningIndex = 0;

  return (
    <div ref={containerRef} className={`flex flex-col gap-5 ${className}`} style={style}>
      {paragraphs.map((paragraph, pIdx) => {
        const words = paragraph.split(/\s+/).filter(Boolean);
        return (
          <p key={pIdx} className="leading-relaxed">
            {words.map((word, wIdx) => {
              const currentIndex = runningIndex++;
              const start = currentIndex / Math.max(allWordsCount, 1);
              const end = Math.min(start + 1 / Math.max(allWordsCount, 1), 1);

              return (
                <AnimatedWord
                  key={`${pIdx}-${wIdx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
