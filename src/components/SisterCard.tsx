import { motion } from 'motion/react';
import type { SisterProfile, ThemeAccent } from '../data/sisters';
import { PhotoFrame } from './PhotoFrame';

interface SisterCardProps {
  sister: SisterProfile;
  index: number;
}

const ACCENT_STYLES: Record<
  ThemeAccent,
  {
    cardBorder: string;
    tintBg: string;
    aspirationBox: string;
    aspirationLabel: string;
    aspirationValue: string;
    pillClass: string;
  }
> = {
  sage: {
    cardBorder: 'border-[#d6e0d7]',
    tintBg: 'bg-[#eaf0eb]/70',
    aspirationBox: 'bg-[#eaf0eb]/80 border-[#cddbcc]',
    aspirationLabel: 'text-[#3d5644]',
    aspirationValue: 'text-[#243629]',
    pillClass: 'bg-[#eaf0eb] text-[#324938] border-[#c8d8ca]',
  },
  rose: {
    cardBorder: 'border-[#ebd7d9]',
    tintBg: 'bg-[#f5e9ea]/70',
    aspirationBox: 'bg-[#f5e9ea]/80 border-[#e4c6ca]',
    aspirationLabel: 'text-[#7e444d]',
    aspirationValue: 'text-[#4d242b]',
    pillClass: 'bg-[#f5e9ea] text-[#6d3740] border-[#e4c6ca]',
  },
  lavender: {
    cardBorder: 'border-[#dfd9ea]',
    tintBg: 'bg-[#eeeaf5]/70',
    aspirationBox: 'bg-[#eeeaf5]/80 border-[#d4cce3]',
    aspirationLabel: 'text-[#534568]',
    aspirationValue: 'text-[#312740]',
    pillClass: 'bg-[#eeeaf5] text-[#483a5c] border-[#d3cae3]',
  },
};

export function SisterCard({ sister, index }: SisterCardProps) {
  const styles = ACCENT_STYLES[sister.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className={`h-full bg-[#fdfbf7] rounded-3xl border ${styles.cardBorder} p-4 sm:p-5 shadow-[0_10px_30px_-18px_rgba(44,36,38,0.14)] hover:shadow-[0_18px_36px_-18px_rgba(44,36,38,0.2)] transition-shadow duration-200 flex flex-col`}
    >
      {/* Dedicated Individual Sister Portrait */}
      <div className={`rounded-2xl p-2 ${styles.tintBg} mb-5`}>
        <PhotoFrame
          photo={sister.portrait}
          aspectClass="aspect-[9/16]"
          fit="cover"
          className="rounded-xl"
        />
      </div>

      {/* Name, Career Aspiration, and Animated Personality Pills */}
      <div className="flex-1 flex flex-col justify-between px-1">
        <div>
          <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#2c2426] leading-tight">
            {sister.fullName}
          </h3>

          <div
            className={`mt-3 rounded-xl border px-3.5 py-2.5 ${styles.aspirationBox}`}
          >
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.aspirationLabel}`}
            >
              {sister.aspirationLabel}
            </p>
            <p
              className={`font-serif text-lg sm:text-xl font-semibold mt-0.5 ${styles.aspirationValue}`}
            >
              {sister.aspirationValue}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#ece3d8]">
          <div className="flex flex-wrap gap-2">
            {sister.traits.map((trait, traitIndex) => (
              <motion.span
                key={trait}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: 0.1 + traitIndex * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -2 }}
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${styles.pillClass}`}
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
