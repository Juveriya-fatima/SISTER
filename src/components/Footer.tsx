export function Footer() {
  return (
    <footer className="border-t border-[#e8dfd3] bg-[#fdfbf7]/70 py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#65595d]">
        <p className="font-serif text-lg font-medium text-[#2c2426]">
          The Siblings&apos; World
        </p>
        <p className="text-center text-xs sm:text-sm">
          Four Hearts · One Beautiful Bond
        </p>
        <a
          href="#our-family"
          className="text-xs sm:text-sm font-medium text-[#7e444d] hover:underline whitespace-nowrap shrink-0"
        >
          Back to Top
        </a>
      </div>
    </footer>
  );
}
