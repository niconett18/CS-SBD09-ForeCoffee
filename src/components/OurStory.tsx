export default function OurStory() {
  return (
    <section id="about" className="pt-20 md:pt-28 pb-16 md:pb-24 overflow-hidden relative">
      <div className="w-full relative flex items-center justify-center mb-12 md:mb-20 h-[80px] md:h-[120px]">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
          <div className="whitespace-nowrap flex">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-[80px] md:text-[130px] font-bold lowercase tracking-tighter"
                style={{ WebkitTextStroke: '2px rgba(44, 54, 47, 0.1)', color: 'transparent', marginLeft: '10px' }}
              >
                our story
              </span>
            ))}
          </div>
        </div>
        <h2 className="relative z-10 font-display text-5xl md:text-6xl lg:text-7xl font-bold text-fore-green tracking-tight">
          Our Story
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center w-full max-w-[1600px] mx-auto">
        <div className="w-full md:w-1/2 h-full flex justify-start">
          <div 
            className="w-full h-[400px] md:h-[600px]"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, black 65%, transparent 100%)',
              maskImage: 'linear-gradient(to right, black 65%, transparent 100%)'
            }}
          >
            <img 
              src="/ourstory/ourstory2.png" 
              alt="Fore Coffee Our Story" 
              className="w-full h-full object-cover object-left" 
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 px-6 lg:px-16 xl:px-24 mt-8 md:mt-0">
          <div className="max-w-[550px] space-y-6 text-[#4A4A4A] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.8] text-justify">
            <p>
              Founded in 2018, Fore Coffee is a coffee startup that aspires to brew the best specialty coffee for our customers. Just like our name derived from the word <span className="font-bold text-fore-green">“Forest”</span>, we want to grow fast, strong, tall, and bring life to our surroundings. We want our presence to enhance the quality of coffee within our communities.
            </p>
            <p>
              With our network and expertise, we utilize the latest technology for our tools and coffee beans. Sourced directly from highly selected farmers, our high-quality beans are perfectly processed and roasted by us, then passed on to our skilled baristas, with a passion to serve a cup of happiness just for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
