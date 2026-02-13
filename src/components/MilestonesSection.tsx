import { motion } from 'motion/react';
import { Calendar, Heart, Star, Sparkles } from 'lucide-react';

const milestones = [
  { icon: Calendar, label: 'Pioneers', date: '21/10/2025', color: 'from-pink-400 to-rose-400' },
  { icon: Heart, label: 'First Message', date: '29/11/2025', color: 'from-red-400 to-pink-400' },
  { icon: Sparkles, label: 'Hun hun', date: '18/01/2026', color: 'from-purple-400 to-fuchsia-400' },
  { icon: Star, label: 'First Date', date: '30/01/2026', color: 'from-fuchsia-400 to-purple-400' },
];

export function MilestonesSection() {
  return (
    <section className="mt-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-light text-center text-gray-700 mb-8"
      >
        Những Cột Mốc
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, -2, 0] }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${milestone.color} flex items-center justify-center mb-3 mx-auto`}
              >
                <Icon className="w-6 h-6 text-white" />
              </motion.div>
              <p className="text-center text-sm font-light text-gray-600 mb-1">
                {milestone.label}
              </p>
              <p className="text-center text-xs text-gray-400">
                {milestone.date}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
