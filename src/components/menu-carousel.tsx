import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const MENUITEMS = [
  { label: "swallow", src: "/swallow.png" },
  { label: "soup", src: "/soup.png" },
  { label: "drinks", src: "/drinks.png" },
  { label: "africana", src: "/africana.png" },
  { label: "continental", src: "/continental.png" },
  { label: "proteins", src: "/proteins.png" },
  { label: "pastry", src: "/pastry.webp" },
  { label: "ice cream", src: "/icecream.png" },
  { label: "bread", src: "/bread.png" },
  { label: "shakes", src: "/shakes.png" },
  { label: "yoghurt", src: "/yoghurt.png" },
  { label: "peppersoup", src: "/peppersoup.png" },
]

export function MenuCarousel() {
  // Create a reusable autoplay plugin instance with a 4-second delay
  const autoplayPlugin = React.useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  )

  return (
    <div className="w-full px-12">
      <Carousel
        opts={{
          align: "start",
          loop: true,
          // "active" speeds up the transition timing (default is 25)
          duration: 35,
        }}
        plugins={[autoplayPlugin.current]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {MENUITEMS.map((item, index) => (
            <CarouselItem
              key={index}
              // Tailor the widths below to fit as many as possible per screen size
              className="basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/5"
            >
              <div
                className={cn(
                  "relative overflow-clip rounded-md",
                  "hover:[&>.overlay]:opacity-100",
                )}
              >
                <span className="overlay flex-center bg-primary/80 text-primary/30 absolute top-1/2 left-1/2 z-1 size-full -translate-1/2 opacity-0 transition-opacity" />
                <span className="heading overlay flex-center text-foreground/50 absolute top-1/2 left-1/2 z-3 -translate-1/2 text-7xl font-extrabold tracking-wider opacity-0 transition-opacity">
                  {++index}
                </span>

                <div className="flex-center bg-muted cursor-pointer flex-col gap-5 p-4">
                  <span className="z-2 font-bold uppercase">{item.label}</span>
                  <img
                    src={item.src}
                    alt={item.label}
                    className="z-2 h-auto max-h-42 w-full object-cover"
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
