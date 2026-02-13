import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles } from 'lucide-react';

interface GiftSectionProps {
  onOpenModal: (title: string, content: string) => void;
}

export function GiftSection({ onOpenModal }: GiftSectionProps) {
  const [isShaking, setIsShaking] = useState(false);

  const handleGiftClick = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      onOpenModal(
        '🎁 Quà Bất Ngờ!',
        `Chúc mừng Sóc Iu của chú đã tìm ra món quà! 🎉

Món quà này là một chút thời gian và tâm ý của mình giành cho em! ❤️

Em vừa nhặt được một anh IT, nên mình sẽ thử nói tiếng yêu của mình theo một cách khác chuyên ngành hơn (mặc dù mình vẫn muốn viết thật nhiều thật nhiều thư tay cho em) =)))

P.S: Món quà này không có hạn sử dụng đâu nè! Vì năm nay 14/2 mình không thể ở cạnh em nên mình sẽ dùng cách này để ôm lấy Sóc Iu của mình nhá! 😘`
      );
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="backdrop-blur-md bg-gradient-to-br from-yellow-100/60 to-orange-100/60 rounded-3xl p-8 border border-white/50 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="w-6 h-6 text-orange-500" />
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
          Góc Bất Ngờ
        </h3>
      </div>
      
      <p className="text-purple-600 mb-6 text-center">
        Valentine này có gì nhỉ? 🤔
      </p>

      <div className="flex justify-center">
        <motion.button
          onClick={handleGiftClick}
          animate={isShaking ? {
            rotate: [0, -10, 10, -10, 10, 0],
            scale: [1, 1.1, 1.1, 1.1, 1.1, 1],
          } : {
            y: [0, -10, 0],
          }}
          transition={isShaking ? {
            duration: 0.5,
          } : {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="text-8xl cursor-pointer hover:drop-shadow-2xl transition-all relative"
        >
          🎁
          <AnimatePresence>
            {!isShaking && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute -top-2 -right-2"
              >
                <span className="text-2xl">✨</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-purple-500 mt-4 italic"
      >
        Nhấn vào hộp quà để mở nhé! 💝
      </motion.p>
    </motion.div>
  );
}
