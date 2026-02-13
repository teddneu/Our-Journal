import { motion } from 'framer-motion';

interface LetterCardProps {
  emoji: string;
  title: string;
  gradient: string;
  delay?: number;
  onClick: () => void;
}

export function LetterCard({ emoji, title, gradient, delay = 0, onClick }: LetterCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -8, scale: 1.1 }}
      onClick={onClick}
      className="cursor-pointer group h-full"
    >
      {/* SỬA Ở ĐÂY: Thêm 'group-hover:pb-12' để đáy card tự động dài ra thêm khi hover */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 group-hover:pb-12 shadow-lg hover:shadow-2xl transition-all duration-300 h-full relative overflow-hidden flex flex-col justify-center">
        
        {/* Animated gradient background on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
        />
        
        <motion.div
          whileHover={{ rotate: [0, -10, 10, -10, 10, 0], scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 mx-auto relative z-10 shrink-0`}
        >
          <span className="text-3xl">{emoji}</span>
        </motion.div>
        
        <h3 className="text-center text-lg text-gray-700 font-light relative z-10">
          {title}
        </h3>
        
        {/* SỬA Ở ĐÂY: Khối chữ ẩn. Khi hover, max-height tăng lên đẩy card dài ra mượt mà */}
        <div className="max-h-0 opacity-0 group-hover:max-h-10 group-hover:opacity-100 group-hover:mt-3 transition-all duration-300 relative z-10 overflow-hidden">
          <p className="text-center text-xs text-gray-400">
            Nhấn để đọc →
          </p>
        </div>

      </div>
    </motion.div>
  );
}