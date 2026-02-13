import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const quotes = [
  { 
    // Dùng dấu Backtick (`) để thoải mái Enter xuống dòng làm thơ
    text: `Khi mặt trời chẳng lên phía lưng đồi
          Khi mặt trăng hòa mình vào nửa tối
          Khi ngày mai mọi thứ đã hết rồi
          Hãy để tôi yêu em, yêu em, yêu em,...`, 
    author: 'Teddy Da Poet' 
  },
  { 
    text: 'Khi em nhận ra rằng em có thể nói cho ai đó những cất giấu sâu thẳm trong tâm hồn, em cho họ thấy tận cùng em là ai, và cả khi em bên họ với tất thảy vết xước cùng mong manh, họ sẽ xoa dịu em bằng ánh mắt dịu dàng như biển hồ: "Ổn rồi, có anh ở đây!" - Em à, đó khoảnh khắc hai tâm hồn chạm khẽ vào nhau, thân mật.', 
    author: 'Taylor Jenkins Reids' 
  },
  { 
    text: `tìm thấy em 
          trong cả trăm triệu người,
          nắm tay em
          qua vạn lần đôi mươi...`, 
    author: 'Teddy Da Poet' 
  },
];

export function QuotesSection() {
  return (
    <section className="mt-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-light text-center text-gray-700 mb-8"
      >
        Your Poet - My Muse
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {quotes.map((quote, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -5 }}
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            <motion.div
              className="text-gray-600 italic font-light leading-relaxed whitespace-pre-line flex-grow text-sm md:text-base"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5,
              }}
            />
            
            <Quote className="w-8 h-8 text-pink-400/40 mb-4" />
            
            {/* GIẢI PHÁP ĐÂY: Dùng React để tách các dòng bằng thẻ <br /> và xóa khoảng trắng thừa */}
            <p className="text-gray-700 font-light italic mb-4 relative z-10">
              "
              {quote.text.split('\n').map((line, i, arr) => (
                <span key={i}>
                  {line.trim()}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
              "
            </p>
            
            <p className="text-sm text-gray-400 text-right relative z-10">
              — {quote.author}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}