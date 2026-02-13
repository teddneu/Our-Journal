import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TimerProps {
  startDate: string;
}

export function Timer({ startDate }: TimerProps) {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDate).getTime();
      const now = new Date().getTime();
      const diff = now - start;

      // Xử lý trường hợp ngày hiện tại chưa tới ngày startDate
      if (diff < 0) return; 

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.8 }}
      className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg relative overflow-hidden my-8"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-fuchsia-100/50"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-gray-600 mb-6 text-lg font-light relative z-10"
      >
        Gấu đã "để ý" Sóc được
      </motion.p>
      
      <div className="flex justify-center gap-4 flex-wrap relative z-10">
        <TimeBox value={time.days} label="Ngày" delay={1.1} />
        <TimeBox value={time.hours} label="Giờ" delay={1.2} />
        <TimeBox value={time.minutes} label="Phút" delay={1.3} />
        <TimeBox value={time.seconds} label="Giây" delay={1.4} />
      </div>
    </motion.div>
  );
}

function TimeBox({ value, label, delay }: { value: number; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1, y: -5 }}
      className="flex flex-col items-center min-w-[90px]"
    >
      <motion.div
        key={value}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-5xl font-light bg-gradient-to-br from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2"
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <div className="text-sm text-gray-500 font-light uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}