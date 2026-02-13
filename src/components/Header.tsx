import { motion } from 'motion/react';

export function Header() {
  return (
    <header className="text-center mb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center items-center gap-4 mb-6"
      >
        <motion.span
          className="text-5xl"
          animate={{ 
            rotate: [0, -15, 15, -15, 0],
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          🐻
        </motion.span>
        
        <motion.span
          className="text-4xl"
          animate={{ 
            scale: [1, 1.3, 1],
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ❤️
        </motion.span>
        
        <motion.span
          className="text-5xl"
          animate={{ 
            rotate: [0, 15, -15, 15, 0],
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
            delay: 0.5,
          }}
        >
          🐿️
        </motion.span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-5xl md:text-6xl font-light bg-gradient-to-r from-pink-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent mb-3"
      >
        Love Journal
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg text-gray-500 font-light"
      >
        Vì có người đã từng nói rất muốn làm Love Journal :333
      </motion.p>
    </header>
  );
}
