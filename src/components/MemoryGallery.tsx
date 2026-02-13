import { motion, AnimatePresence } from 'motion/react';
import { Camera, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

// TO ADD YOUR OWN PHOTOS:
// Option 1: Use image URLs (if hosted online)
// Add the `image` property with your photo URL:
//   { id: 1, title: 'Lần đầu nói chuyện', date: 'Tháng 10, 2024', image: 'https://your-image-url.com/photo.jpg' }
//
// Option 2: Use Figma imports (if importing from Figma)
// Import at the top: import photo1 from "figma:asset/your-image-id.png";
// Then add to memories: { id: 1, title: '...', date: '...', image: photo1 }

const memories = [
  { 
    id: 1, 
    title: 'Tin nhắn đầu tiên', 
    date: 'Tháng 11, 2025',
    image: './images/fm2.jpg' // Add your photo URL or imported image here
  },
  { 
    id: 2, 
    title: 'How I bắt chuyện', 
    date: 'Tháng 12, 2025',
    image: './images/fm1.jpg' // Add your photo URL or imported image here
  },
  { 
    id: 3, 
    title: 'Buổi đi chơi đầu tiên', 
    date: 'Tháng 1, 2026',
    image: './images/ptb3.jpg' // Add your photo URL or imported image here
  },
  { 
    id: 4, 
    title: 'My very first', 
    date: 'Tháng 1, 2026',
    image: './images/gift3.jpg' // Add your photo URL or imported image here
  },
];

export function MemoryGallery() {
  const [selectedMemory, setSelectedMemory] = useState<typeof memories[0] | null>(null);

  return (
    <section className="mt-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-light text-center text-gray-700 mb-8"
      >
        Khoảnh Khắc Đáng Nhớ
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
            className="group cursor-pointer"
            onClick={() => memory.image && setSelectedMemory(memory)}
          >
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl mb-3 overflow-hidden relative"
              >
                {memory.image ? (
                  // Display the image if provided
                  <ImageWithFallback
                    src={memory.image}
                    alt={memory.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  // Show placeholder if no image
                  <div className="w-full h-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-white/60" />
                  </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
              <p className="text-center text-sm font-light text-gray-700 mb-1">
                {memory.title}
              </p>
              <p className="text-center text-xs text-gray-400">
                {memory.date}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-pointer overflow-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-8 cursor-default"
            >
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedMemory(null)}
                className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </motion.button>

              {/* Image container */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative">
                  <ImageWithFallback
                    src={selectedMemory.image}
                    alt={selectedMemory.title}
                    className="w-auto h-auto max-w-none"
                  />
                </div>
                
                {/* Info section */}
                <div className="p-6 bg-gradient-to-br from-pink-50 to-purple-50">
                  <h3 className="text-2xl font-light text-gray-800 mb-2">
                    {selectedMemory.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {selectedMemory.date}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}