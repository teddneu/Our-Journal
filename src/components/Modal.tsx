import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ModalProps {
  title: string;
  content: string;
  onClose: () => void;
}

export function Modal({ title, content, onClose }: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl relative max-h-[80vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>

          <h2 className="text-3xl font-light bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-8 pr-12">
            {title}
          </h2>

          <div className="space-y-4">
            {content.split('\n').map((line, index) => (
              <p
                key={index}
                className="text-gray-700 leading-relaxed font-light"
              >
                {line}
              </p>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-3">
            <span className="text-2xl">💕</span>
            <span className="text-2xl">✨</span>
            <span className="text-2xl">💖</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
