"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { DesktopNavigation, MobileNavigation } from "@/components/navigation"

export function Header() {
	const pathname = usePathname() || "/"
	const isAboutPage = pathname === "/about" || pathname.startsWith("/about/")
	const useLightHeaderLogo =
		isAboutPage || pathname === "/how-we-work" || pathname.startsWith("/how-we-work/")
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const [isVisible, setIsVisible] = useState(true)
	const [isScrolled, setIsScrolled] = useState(false)
	const lastScrollY = useRef(0)

	useEffect(() => {
		lastScrollY.current = window.scrollY
		setIsScrolled(window.scrollY > 40)

		const handleScroll = () => {
			const currentScrollY = Math.max(0, window.scrollY)
			const delta = currentScrollY - lastScrollY.current

			setIsScrolled(currentScrollY > 40)

			if (currentScrollY <= 10) {
				setIsVisible(true)
			} else if (delta > 4 && currentScrollY > 20) {
				// Scrolling down -> hide header
				setIsVisible(false)
				setMobileMenuOpen(false)
			} else if (delta < -4) {
				// Scrolling up -> show header
				setIsVisible(true)
			}

			lastScrollY.current = currentScrollY
		}

		window.addEventListener("scroll", handleScroll, { passive: true })
		return () => window.removeEventListener("scroll", handleScroll)
	}, [])

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isVisible ? "translate-y-0" : "-translate-y-full"
			} ${
				isScrolled
					? isAboutPage
						? "bg-white/85 backdrop-blur-md border-b border-black/10"
						: "bg-black/75 backdrop-blur-md border-b border-white/10"
					: "bg-transparent border-b border-transparent"
			}`}
		>
			<nav className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="flex h-20 items-center justify-between">
					<Link href="/" className="flex items-center">
						<Image
							src={
								useLightHeaderLogo
									? "/LogoAndIcon/Interior_Concepts_Logo_horizontal_light_transparent.png"
									: "/LogoAndIcon/Interior_Concepts_Logo_horizontal_transparent.png"
							}
							alt="Interior Concepts Studio"
							width={260}
							height={70}
							priority
							className={`w-[200px] sm:w-[250px] h-auto ${
								isAboutPage ? "" : "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
							}`}
						/>
					</Link>

					{/* Desktop Navigation */}
					<DesktopNavigation isAboutPage={isAboutPage} />

					<div className="hidden lg:block">
						<Link href="/contact">
							<Button
								className={
									isAboutPage
										? "rounded-full border border-black/25 bg-black/5 px-6 text-black backdrop-blur-md transition-all hover:border-brand-slate-medium hover:bg-brand-slate-light hover:text-black"
										: "rounded-full border border-white/25 bg-black/35 px-6 text-white backdrop-blur-md transition-all hover:border-brand-slate-medium hover:bg-brand-slate-light hover:text-black"
								}
							>
								Contact Us
							</Button>
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button
						type="button"
						aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
						className={`lg:hidden rounded-full p-2 transition-colors ${
							isAboutPage
								? "text-black hover:bg-black/10"
								: "text-white hover:bg-white/10"
						}`}
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					>
						{mobileMenuOpen ? (
							<X className={`h-6 w-6 ${isAboutPage ? "text-black" : "text-white"}`} />
						) : (
							<Menu className={`h-6 w-6 ${isAboutPage ? "text-black" : "text-white"}`} />
						)}
					</button>
				</div>

				{/* Mobile Navigation */}
				{mobileMenuOpen && <MobileNavigation onClose={() => setMobileMenuOpen(false)} />}
			</nav>
		</header>
	)
}
