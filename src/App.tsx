import { useState } from 'react';
import { motion } from 'framer-motion'; 
import { Header } from './components/Header';
import { Timer } from './components/Timer';
import { LetterSection } from './components/LetterSection';
import { MemoryGallery } from './components/MemoryGallery';
import { MilestonesSection } from './components/MilestonesSection';
import { PlaylistSection } from './components/PlaylistSection';
import { QuotesSection } from './components/QuotesSection';
import { Modal } from './components/Modal';
import { FloatingElements } from './components/FloatingElements';

export default function App() {
  const [modalContent, setModalContent] = useState<{
    title: string;
    content: string;
  } | null>(null);

  const openModal = (title: string, content: string) => {
    setModalContent({ title, content });
  };

  const closeModal = () => {
    setModalContent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50 relative overflow-hidden">
      <FloatingElements />
      
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-12 max-w-6xl">
          <Header />
          
          {/* Cập nhật ngày kỷ niệm vào đây */}
          <Timer startDate="2025-10-21T07:30:00" />
          
          <LetterSection onOpenModal={openModal} />
          <MilestonesSection />
          <PlaylistSection />
          <MemoryGallery />
          {/* Bọc Quotes vào hộp an toàn và đẩy margin-bottom cực lớn để cách ly */}
          <div className="mb-40 relative z-10">
            <QuotesSection />
          </div>

          {/* --- KHU VỰC FOOTER (Đã được gom nhóm và bảo vệ) --- */}
          <div className="relative z-20 flex flex-col items-center pb-12 mt-10">
            
            {/* Đường phân cách mờ ảo */}
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-50 mb-8"></div>

            {/* Chữ ký Footer */}
            <motion.footer 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="text-center text-gray-400 text-sm font-light tracking-widest w-full"
            >
              <p className="text-xs opacity-80 italic mb-3 text-pink-400/80">
                ✨ Trang nhật ký này sẽ lớn lên cùng tình yêu của hai đứa mình ✨
              </p>
              <p>
                © 2026 Developed by <span className="text-pink-400 font-medium">Ted</span>. All Rights Reserved.
              </p>
              <p className="text-[10px] mt-2 opacity-50 uppercase tracking-[0.2em]">
                Made with ❤️ for Sóc
              </p>
            </motion.footer>

          </div>
        </div>
      </div>

      {modalContent && (
        <Modal
          title={modalContent.title}
          content={modalContent.content}
          onClose={closeModal}
        />
      )}
    </div>
  );
}