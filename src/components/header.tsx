import { Search01Icon, ShoppingBasket01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservation", href: "#reservation" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  return (
    <header className="bg-muted fixed top-0 z-1000 h-(--header-height) w-full">
      <div className="flex-between mx-auto h-full max-w-300 max-[1199px]:px-4">
        <a href="/" className="contents">
          <img src="/logo2.2.png" alt="Home and Away Logo" />
        </a>

        <nav>
          <ul className="flex-between gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="">
                <a
                  href={link.href}
                  className="ext-foreground/80 hover:text-foreground text-sm font-medium tracking-wide uppercase transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-between gap-2">
          <button
            type="button"
            aria-label="Search"
            className="hover:bg-muted flex size-10 items-center justify-center rounded-full transition-colors"
          >
            <HugeiconsIcon
              icon={Search01Icon}
              className="size-5"
              strokeWidth={1.75}
            />
          </button>

          <button
            type="button"
            aria-label="Search"
            className="hover:bg-muted flex size-10 items-center justify-center rounded-full transition-colors"
          >
            <HugeiconsIcon
              icon={ShoppingBasket01Icon}
              className="size-5"
              strokeWidth={1.75}
            />
          </button>

          <button
            type="button"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 py-2.5 text-sm font-bold transition-colors"
          >
            Order now
          </button>
        </div>
      </div>
    </header>
  )
}
