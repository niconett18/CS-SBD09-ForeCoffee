export default function AppBanner() {
  return (
    <section className="px-6 lg:px-10 max-w-[1400px] mx-auto pb-20 md:pb-28 pt-10">
      <div className="bg-transparent flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden">
        <div className="flex-1 max-w-[600px]">
          <p className="text-fore-green text-[14px] tracking-[0.2em] uppercase font-semibold mb-5">
            Download The App
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-fore-dark mb-8 tracking-tight leading-[1.1]">
            Coffee, just<br />a tap away.
          </h2>
          <p className="text-fore-dark/60 text-lg md:text-xl leading-relaxed mb-12">
            Get exclusive deals, earn loyalty points, and order ahead to skip the queue. Welcome to the future of coffee.
          </p>
          <div className="flex items-center gap-5">
            <a href="https://apps.apple.com/id/app/fore-coffee/id1438745141" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src="/downloadapps/App-Store-Badge.png" alt="Download on the App Store" className="h-12 md:h-14 object-contain" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=coffee.fore2.fore&hl=id" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src="/downloadapps/Google-Play-Badge.png" alt="Get it on Google Play" className="h-12 md:h-14 object-contain" />
            </a>
          </div>
        </div>

        <div className="w-[300px] md:w-[400px] shrink-0">
          <img src="/downloadapps/apps2-1.png" alt="Fore Coffee App" className="w-full object-contain" />
        </div>
      </div>
    </section>
  );
}
