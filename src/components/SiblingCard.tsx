import { motion } from 'motion/react';
import type { SiblingProfile, ThemeAccent } from '../data/siblings';
import { PhotoFrame } from './PhotoFrame';

interface SiblingCardProps {
  sibling: SiblingProfile;
  index: number;
}

const ACCENT_STYLES: Record<
  ThemeAccent,
  {
    cardBorder: string;
    tintBg: string;
    aspirationBox: string;
    aspirationText: string;
    pillClass: string;
  }
> = {
  sage: {
    cardBorder: 'border-[#d6e0d7]',
    tintBg: 'bg-[#eaf0eb]/75',
    aspirationBox: 'bg-[#eaf0eb]/80 border-[#cddbcc]',
    aspirationText: 'text-[#324938]',
    pillClass: 'bg-[#eaf0eb] text-[#324938] border-[#c8d8ca]',
  },
  rose: {
    cardBorder: 'border-[#ebd7d9]',
    tintBg: 'bg-[#f5e9ea]/75',
    aspirationBox: 'bg-[#f5e9ea]/80 border-[#e4c6ca]',
    aspirationText: 'text-[#6d3740]',
    pillClass: 'bg-[#f5e9ea] text-[#6d3740] border-[#e4c6ca]',
  },
  beige: {
    cardBorder: 'border-[#e3d7c7]',
    tintBg: 'bg-[#f2eae0]/85',
    aspirationBox: 'bg-[#f2eae0]/90 border-[#dfd1bf]',
    aspirationText: 'text-[#554437]',
    pillClass: 'bg-[#f2eae0] text-[#554437] border-[#dcd0bf]',
  },
  lavender: {
    cardBorder: 'border-[#dfd9ea]',
    tintBg: 'bg-[#eeeaf5]/75',
    aspirationBox: 'bg-[#eeeaf5]/80 border-[#d4cce3]',
    aspirationText: 'text-[#483a5c]',
    pillClass: 'bg-[#eeeaf5] text-[#483a5c] border-[#d3cae3]',
  },
};

export function SiblingCard({ sibling, index }: SiblingCardProps) {
  const styles = ACCENT_STYLES[sibling.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5 }}
      className={`h-full bg-[#fdfbf7] rounded-3xl border ${styles.cardBorder} p-4 shadow-[0_10px_30px_-18px_rgba(44,36,38,0.14)] hover:shadow-[0_18px_38px_-18px_rgba(44,36,38,0.22)] transition-shadow duration-200 flex flex-col`}
    >
      {/* Individual Sibling Portrait */}
      <div className={`rounded-2xl p-2 ${styles.tintBg} mb-4`}>
        <PhotoFrame
          photo={sibling.portrait}
          aspectClass="aspect-[9/16]"
          fit="cover"
          className="rounded-xl"
        />
      </div>

      {/* Name, Career Aspiration, and Provided Personality Traits */}
      <div className="flex-1 flex flex-col justify-between px-1">
        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#2c2426] leading-tight">
            {sibling.fullName}
          </h3>

          <div
            className={`mt-3 rounded-xl border px-3.5 py-2.5 ${styles.aspirationBox}`}
          >
            <p
              className={`font-serif text-[1.08rem] font-semibold ${styles.aspirationText}`}
            >
              {sibling.aspiration}
            </p>
          </div>
        </div>

        {sibling.traits && sibling.traits.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-[#ece3d8]">
            <div className="flex flex-wrap gap-1.5">
              {sibling.traits.map((trait, traitIndex) => (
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
        )}
      </div>
    </motion.article>
  );
}
