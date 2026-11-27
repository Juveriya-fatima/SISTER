/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { SISTERS } from './data/sisters';
import { Navbar } from './components/Navbar';
import { HeroWelcome } from './components/HeroWelcome';
import { SisterCard } from './components/SisterCard';
import { FamilyGallery } from './components/FamilyGallery';
import { Footer } from './components/Footer';

export default function App() {
  const handleNavigateSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col text-[#2c2426]">
        <Navbar onNavigateSection={handleNavigateSection} />

        <main className="flex-1">
          <HeroWelcome
            onExploreSisters={() => handleNavigateSection('sisters')}
            onExploreGallery={() => handleNavigateSection('gallery')}
          />

          {/* Subtle Editorial Hairline Divider */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[#dfd3c5] to-transparent" />
          </div>

          {/* Three Sisters Section */}
          <section id="sisters" className="py-16 sm:py-24 px-5 sm:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#e8dfd3]">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#7e444d] mb-2">
                    The Trio
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#2c2426]">
                    Meet the Three Sisters
                  </h2>
                </div>
                <p className="font-serif italic text-base sm:text-lg text-[#65595d]">
                  Three Souls. Three Personalities. One Beautiful Bond.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {SISTERS.map((sister, index) => (
                  <SisterCard key={sister.id} sister={sister} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* Subtle Editorial Hairline Divider */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[#dfd3c5] to-transparent" />
          </div>

          {/* Sisters Gallery */}
          <FamilyGallery />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
