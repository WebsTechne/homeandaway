import {
  ArrowRight02Icon,
  Facebook01Icon,
  InstagramIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

export function Footer() {
  return (
    <footer>
      <section className="relative">
        <img
          src="/fried-rice-ingredients.jpg"
          alt="Fried Rice Ingredients"
          className="absolute inset-0 z-1 h-full w-full object-cover"
        />
        <div className="bg-primary/90 flex-center relative z-3 size-full min-h-60 flex-col gap-4">
          <h1 className="heading text-center text-3xl font-extrabold md:text-6xl">
            Hungry? <br /> We are Ready.
          </h1>
        </div>
      </section>

      <section className="relative">
        <img
          src="/fried-rice-ingredients.jpg"
          alt="Fried Rice Ingredients"
          className="absolute inset-0 z-1 h-full w-full object-cover"
        />
        <div className="bg-foreground/90 relative z-3">
          <div className="flex-between mx-auto max-w-300 py-5 text-white max-[1199px]:px-4">
            <div>
              <span className="font-semibold md:text-lg">
                Get news & offers straight to your inbox
              </span>
              <div className="relative mt-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="text-foreground h-12 w-80 rounded-full bg-white/30 px-3 outline-0 duration-300 focus:bg-white/50"
                />
                <button className="flex-center bg-primary text-foreground absolute top-1/2 right-1 h-10 w-12 -translate-y-1/2 rounded-full md:right-6">
                  <HugeiconsIcon icon={ArrowRight02Icon} strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
          <div className="mx-auto h-px max-w-300 bg-white/30 max-[1199px]:px-4" />
          <div className="flex-between mx-auto max-w-300 flex-col gap-4 py-5 text-white max-[1199px]:px-4 md:flex-row">
            {/*<img src="/logo2.2.png" alt="Home and Away Logo" />*/}
            {/*No contrast...*/}
            <span className="heading">Home and Away</span>

            <span>© 2026 Home & Away. All rights reserved.</span>

            <div className="flex items-center gap-3">
              <button className="flex-center size-8 rounded-full">
                <HugeiconsIcon icon={WhatsappIcon} />
              </button>
              <button className="flex-center size-8 rounded-full">
                <HugeiconsIcon icon={InstagramIcon} />
              </button>
              <button className="flex-center size-8 rounded-full">
                <HugeiconsIcon icon={Facebook01Icon} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </footer>
  )
}
