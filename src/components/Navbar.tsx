interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/90 backdrop-blur-md border-b border-[#e8dfd3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#our-family"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#2c2426] hover:text-[#7e444d] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7e444d]"
        >
          The Siblings&apos; World
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#65595d]"
        >
          <button
            type="button"
            onClick={() => onNavigateSection('our-family')}
            className="hover:text-[#2c2426] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#c98f96]"
          >
            Our Family
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('meet-the-siblings')}
            className="hover:text-[#2c2426] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#c98f96]"
          >
            Meet the Siblings
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('gallery')}
            className="hover:text-[#2c2426] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#c98f96]"
          >
            Siblings Gallery
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection('gallery')}
            className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-[#fdfbf7] bg-[#7e444d] rounded-lg hover:bg-[#6a363f] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e444d]"
          >
            Our Memories
          </button>
        </div>
      </div>
    </header>
  );
}
