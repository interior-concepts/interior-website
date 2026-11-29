"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "How We Work", href: "/how-we-work" },
  { name: "Contact", href: "/contact" },
]

function NavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const pathname = usePathname() || "/"
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href)
  return (
    <Link
      href={href}
      className={`${className} ${
        isActive
          ? "text-[#e6c660] font-medium"
          : "text-white/90 hover:text-[#e6c660]"
      } transition-colors drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]`}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  )
}

export function DesktopNavigation() {
  return (
    <div className="hidden lg:flex lg:items-center lg:gap-8">
      {navItems.map((item) => (
        <NavLink key={item.name} href={item.href} className="text-sm tracking-wide">
          {item.name}
        </NavLink>
      ))}
    </div>
  )
}

export function MobileNavigation({ onClose }: { onClose?: () => void }) {
  const router = useRouter()
  const pathname = usePathname() || "/"

  return (
    <div className="lg:hidden rounded-2xl border border-white/10 bg-black/90 px-5 py-5 backdrop-blur-lg mb-4">
      <div className="flex flex-col gap-4">
        {navItems.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm transition-colors ${
                isActive ? "text-[#e6c660] font-medium" : "text-white/90 hover:text-[#e6c660]"
              }`}
              onClick={() => onClose?.()}
            >
              {item.name}
            </Link>
          )
        })}

        <Button
          className="mt-2 w-full rounded-full bg-[#c89f2f] text-black font-semibold hover:bg-[#e6c660]"
          onClick={() => {
            router.push("/contact")
            onClose?.()
          }}
        >
          Book Consultation
        </Button>
      </div>
    </div>
  )
}
