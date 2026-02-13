import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Heart } from 'lucide-react';

const playlist = [
  { id: '1', title: 'Ordinary - Alex Warren', videoId: 'A8dH4cKGa6s' },
  { id: '2', title: 'Falling in Love - Cigarettes After Sex', videoId: 'AXupa6hEDYk' },
  { id: '3', title: 'Yêu ơi - Vstra', videoId: 'YdNZ8Yv-dJs' },
  { id: '4', title: 'PHÓNG ZÌN ZÌN - LowG ft. Tlinh', videoId: 'dfeGNIfSyGk' },
  { id: '5', title: "Can't Help Falling in Love - Elvis Presley", videoId: 'vGJTaP6anOU' },
  { id: '6', title: "It just is - eaJ x Seori (ft. Keshi's Strat')", videoId: 'oBpaB2YzX8s' },
];

export function PlaylistSection() {
  const [currentSong, setCurrentSong] = useState(playlist[0]);
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-16 w-full max-w-4xl mx-auto px-4"
    >
      <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 md:p-10 shadow-2xl relative border border-white/80">
        
        {/* Decorative background glows */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-pink-300/20 blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-purple-300/20 blur-3xl -z-10 pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 via-pink-500 to-purple-500 text-white mb-4 shadow-lg shadow-pink-300/50"
            >
              <Music className="w-8 h-8" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 tracking-wide mb-2">Our beloved songs</h2>
            <p className="text-gray-500 text-sm md:text-base font-light italic">Vài giai điệu làm mình nhớ đến em :3</p>
          </div>

          {/* Playlist */}
          <div className="flex flex-col gap-3">
            {playlist.map((song) => {
              const isPlaying = currentSong.id === song.id;

              return (
                <motion.button
                  key={song.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setCurrentSong(song);
                    setShowPlayer(true); // Mở khung video
                  }}
                  className={`group relative flex items-center p-4 md:p-5 rounded-2xl text-left transition-all duration-300 outline-none border overflow-hidden ${
                    isPlaying
                      ? 'bg-gradient-to-r from-pink-400 via-pink-500 to-purple-500 border-transparent shadow-lg shadow-pink-300/50 text-white'
                      : 'bg-white/60 hover:bg-white/90 border-white/80 text-gray-700 hover:shadow-md'
                  }`}
                >
                  {/* Animated background effect for non-playing songs */}
                  {!isPlaying && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                      initial={false}
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        backgroundSize: '200% 200%'
                      }}
                    />
                  )}

                  {/* Icon circle */}
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full shrink-0 mr-4 transition-all duration-300 ${
                    isPlaying 
                      ? 'bg-white/30 text-white shadow-inner backdrop-blur-sm' 
                      : 'bg-gradient-to-br from-pink-100 to-purple-100 text-pink-500 shadow-sm group-hover:shadow-md group-hover:scale-110'
                  }`}>
                    <AnimatePresence mode="wait">
                      {isPlaying ? (
                        <motion.div
                          key="heart"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                          <Heart className="w-6 h-6 fill-white" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="play"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                          <Play className="w-5 h-5 ml-0.5" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {/* Song title and status */}
                  <div className="flex-1 min-w-0">
                    <motion.span 
                      layout
                      className={`block font-medium text-base md:text-lg leading-snug truncate ${isPlaying ? 'font-semibold' : ''}`}
                    >
                      {song.title}
                    </motion.span>
                    
                    <AnimatePresence>
                      {isPlaying && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: 'auto', opacity: 1, marginTop: 6 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <span className="text-sm text-white/90 flex items-center gap-1.5 font-light">
                            Đang phát...
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Ripple effect on active song */}
                  {isPlaying && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-white/30"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 1.05, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* YouTube Player - FIXED ASPECT RATIO AND PADDING */}
          <AnimatePresence>
            {showPlayer && (
              <motion.div
                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                animate={{ height: 'auto', opacity: 1, marginTop: 32 }}
                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="overflow-hidden w-full max-w-2xl mx-auto flex flex-col items-center pb-4" 
              >
                {/* TUYỆT CHIÊU: Hack padding-top 56.25% để ép tỷ lệ 16:9 chuẩn không cần chỉnh */}
                <div className="relative w-full pt-[56.25%] rounded-2xl overflow-hidden shadow-2xl bg-black border-2 border-white/50">
                  <iframe
                    className="absolute top-0 left-0 w-full h-full border-0"
                    src={`https://www.youtube.com/embed/${currentSong.videoId}?autoplay=1&rel=0&modestbranding=1`}
                    title={currentSong.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPlayer(false)}
                  className="mt-6 mb-2 px-6 py-2.5 rounded-full bg-white/50 backdrop-blur-md text-sm font-medium text-gray-700 hover:text-pink-600 hover:bg-white/80 transition-all shadow-sm border border-white/60"
                >
                  Turn off
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
    </motion.section>
  );
}