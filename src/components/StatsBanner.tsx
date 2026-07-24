import React from 'react';
import { motion } from 'motion/react';
import { EditableText } from './EditableText';
import { STATS_DATA } from '../data/portfolioData';

interface StatsBannerProps {
  isOwnerMode?: boolean;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ isOwnerMode = false }) => {
  return (
    <section className="bg-[#ad3538] text-white py-12 md:py-16 px-4 relative overflow-hidden shadow-inner">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Pixel Header STATS */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="font-pixel text-sm md:text-base tracking-[0.3em] text-red-200 bg-[#872124] px-4 py-1.5 rounded-md border border-red-400/30 inline-block uppercase shadow-sm">
            STATS
          </span>
        </motion.div>

        {/* 3 Stats Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {STATS_DATA.map((stat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center space-y-1 p-3 rounded-2xl transition-all"
            >
              <span className="font-fredoka text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white drop-shadow-md">
                <EditableText
                  id={`stat_number_${idx}`}
                  defaultText={stat.number}
                  isOwnerMode={isOwnerMode}
                />
              </span>
              <span className="font-fredoka text-lg md:text-xl text-red-100 font-medium">
                <EditableText
                  id={`stat_label_${idx}`}
                  defaultText={stat.label}
                  isOwnerMode={isOwnerMode}
                />
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

