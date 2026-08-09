const SLIDES = ["/img1.png", "/img2.2.png", "/img3.3.png", "/img4.4.png"]

export function Hero() {
  return (
    <section className="bg-muted h-screen pt-(--header-height)">
      <div className="flex-between mx-auto h-full max-w-300 max-[1199px]:px-4">
        <div className="space-y-5">
          <h1 className="heading w-max text-center text-7xl font-bold">
            Good Food, <br /> No Detours
          </h1>

          <p className="text-muted-foreground max-w-125 text-lg">
            Local classics and continental favorites, made fresh daily in the
            heart of Benin City.
          </p>

          <div className="flex-start gap-4">
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 py-2.5 font-bold transition-colors">
              Order Now
            </button>

            <button className="bg-background text-primary-foreground hover:bg-background/80 rounded-full px-5 py-2.5 font-semibold shadow-xs transition-colors">
              Reservations
            </button>
          </div>
        </div>

        {/*<h1 className="heading absolute top-1/2 left-1/2 w-max -translate-1/2 text-center text-9xl leading-30 font-bold tracking-wide">
          Good Food, <br /> No Detours
        </h1>*/}

        <div className="relative aspect-square w-full max-w-120 justify-self-center overflow-hidden rounded-full lg:justify-self-end">
          {SLIDES.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-0"
              style={{
                animation: `hero-crossfade ${SLIDES.length * 3}s infinite`,
                animationDelay: `${i * 3}s`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
