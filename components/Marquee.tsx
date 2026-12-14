import { Sparkle } from "./Icons";

const words = ["Specialty Coffee", "Roasted Twice a Week", "Baked Every Morning", "Seongsu, Seoul", "Less, but Better"];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="mt-16 overflow-hidden py-8 md:mt-24" aria-hidden>
    <div className="-mx-[3%] -rotate-[1.5deg] overflow-hidden bg-ink py-5 text-paper md:py-7">
      <div className="marquee flex w-max">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center font-serif text-[30px] font-light whitespace-nowrap italic md:text-[44px]">
            <span className="px-8 md:px-12">{w}</span>
            <Sparkle size={14} className="text-paper/40" />
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
