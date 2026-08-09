import { MenuCarousel } from "./menu-carousel"

export function Menu() {
  return (
    <section id="menu" className="bg-background py-20">
      <h2 className="heading mb-8 text-center text-5xl font-semibold">
        Our Menu
      </h2>
      <MenuCarousel />
    </section>
  )
}
