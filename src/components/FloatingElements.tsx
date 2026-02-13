import { motion } from 'motion/react';

export function FloatingElements() {
  const elements = [
    { emoji: '🌸', size: 'text-4xl', delay: 0, duration: 20, x: '10%', y: '10%' },
    { emoji: '💕', size: 'text-3xl', delay: 2, duration: 25, x: '80%', y: '15%' },
    { emoji: '🦋', size: 'text-3xl', delay: 1, duration: 22, x: '15%', y: '70%' },
    { emoji: '✨', size: 'text-2xl', delay: 3, duration: 18, x: '85%', y: '60%' },
    { emoji: '🌺', size: 'text-4xl', delay: 1.5, duration: 23, x: '90%', y: '80%' },
    { emoji: '💖', size: 'text-3xl', delay: 2.5, duration: 21, x: '5%', y: '40%' },
    { emoji: '🌷', size: 'text-3xl', delay: 0.5, duration: 24, x: '70%', y: '85%' },
    { emoji: '🎀', size: 'text-2xl', delay: 3.5, duration: 19, x: '50%', y: '5%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute ${element.size} opacity-20`}
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        >
          {element.emoji}
        </motion.div>
      ))}
      
      {/* Gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-pink-300/30 to-purple-300/30 blur-3xl"
        style={{ top: '10%', left: '5%' }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-fuchsia-300/30 to-rose-300/30 blur-3xl"
        style={{ bottom: '10%', right: '5%' }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}
