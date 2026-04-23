export default function MarqueeTicker() {
  return (
    <div className="reveal border-y border-fore-dark/5 py-5 overflow-hidden bg-white/40">
      <div className="flex animate-marquee whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex items-center gap-8 mr-8">
            {[
              "Aren Latte",
              "Pandan Latte",
              "Americano",
              "Butterscotch Latte",
              "Matcha Latte",
              "Es Kopi Susu",
              "Caramel Macchiato",
              "Cold Brew",
            ].map((drink) => (
              <span
                key={`${i}-${drink}`}
                className="flex items-center gap-3 text-fore-dark/30 font-display text-lg font-semibold tracking-wide"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-fore-green/30" />
                {drink}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
