export function Bento() {
  return (
    <section className="flex-between mx-auto max-w-300 py-15 max-[1199px]:px-4">
      <div className="bento w-full">
        <div className="relative min-h-60 rounded-2xl">
          <img
            src="/fried-rice-ingredients.jpg"
            alt="Fried Rice Ingredients"
            className="absolute inset-0 z-1 h-full w-full object-cover"
          />
          {/*<img
            src="/fried-rice-plate.avif"
            alt="Fried Rice Plate"
            className="absolute z-1 h-full w-auto object-cover"
          />*/}
          {/*I need to remove the background*/}
          <div className="flex-center bg-foreground/90 relative z-2 size-full flex-col items-start justify-between p-6 text-white">
            <div>
              <h3 className="heading text-2xl font-bold">Fried Rice</h3>
              <p className="max-w-[30ch]">
                Delicious fried rice packed with flavor and freshness.
              </p>
            </div>
            <div className="z-2 flex w-max flex-col items-center gap-2 text-white">
              <span className="text-lg font-semibold">₦2,200</span>
              <button
                type="button"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-3 py-2 text-sm font-bold transition-colors"
              >
                Order now
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-60 rounded-2xl">
          <img
            src="/pizza-ingredients.jpg"
            alt="Pizza Ingredients"
            className="absolute inset-0 z-1 h-full w-full object-cover"
          />
          <div className="flex-center bg-primary/90 relative z-2 size-full flex-col items-start justify-between p-6">
            <div>
              <h3 className="heading text-2xl font-bold">Pizza</h3>
              <p className="max-w-[30ch]">
                Delicious pizza packed with flavor and freshness.
              </p>
            </div>
            <div className="z-2 flex w-max flex-col items-center gap-2">
              <span className="text-lg font-semibold">₦10,500</span>
              <button
                type="button"
                className="bg-background text-primary-foreground hover:bg-background/80 rounded-full px-3 py-2 text-sm font-bold transition-colors"
              >
                Order now
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-60 rounded-2xl">
          <img
            src="/fried-rice-ingredients.jpg"
            alt="Fried Rice Ingredients"
            className="absolute inset-0 z-1 h-full w-full object-cover"
          />
          <div className="flex-center relative z-2 size-full h-full flex-col items-start bg-green-900/90 p-6 text-yellow-400">
            <h3 className="heading text-2xl font-bold">Burger</h3>
            <p className="max-w-[30ch]">
              Delicious burger packed with flavor and freshness.
            </p>
          </div>
          <div className="absolute bottom-4 left-6 z-3 flex items-center gap-4">
            <span className="text-lg font-semibold text-white">₦1,000</span>
            <button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-3 py-2 text-sm font-bold transition-colors"
            >
              Order now
            </button>
          </div>
        </div>

        <div className="relative min-h-60 rounded-2xl bg-[#cfcfcf]">
          <img
            src="/pizza-ingredients.jpg"
            alt="Pizza Ingredients"
            className="absolute inset-0 z-1 h-full w-full object-cover"
          />
          <div className="flex-center relative z-2 size-full h-full flex-col items-start bg-[#cfcfcf]/90 p-6">
            <h3 className="heading text-2xl font-bold">Pasta</h3>
            <p className="max-w-[30ch]">
              Delicious pasta packed with flavor and freshness.
            </p>
          </div>
          <div className="absolute bottom-4 left-6 z-3 flex items-center gap-4">
            <span className="text-muted-foreground text-lg font-semibold">
              ₦1,500
            </span>
            <button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-3 py-2 text-sm font-bold transition-colors"
            >
              Order now
            </button>
          </div>
        </div>

        <div className="relative min-h-60 rounded-2xl">
          <img
            src="/fried-rice-ingredients.jpg"
            alt="Fried Rice Ingredients"
            className="absolute inset-0 z-1 h-full w-full object-cover"
          />
          <div className="flex-center bg-card/90 relative z-2 size-full h-full flex-col items-start p-6">
            <h3 className="heading text-2xl font-bold">
              Fried <br /> Chicken
            </h3>
            <p className="max-w-[25ch]">
              Delicious fried chicken packed with flavor and freshness.
            </p>
          </div>
          <div className="absolute bottom-4 left-6 z-3 flex items-center gap-4">
            <span className="text-muted-foreground text-lg font-semibold">
              ₦3,000
            </span>
            <button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-3 py-2 text-sm font-bold transition-colors"
            >
              Order now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
