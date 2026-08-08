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
      </div>
    </section>
  )
}
