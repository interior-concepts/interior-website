"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { DesktopNavigation, MobileNavigation } from "@/components/navigation"

export function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const [isVisible, setIsVisible] = useState(true)
	const [isScrolled, setIsScrolled] = useState(false)
	const [lastScrollY, setLastScrollY] = useState(0)

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY
			setIsScrolled(currentScrollY > 40)

			if (currentScrollY > lastScrollY && currentScrollY > 100) {
				setIsVisible(false)
			} else {
				setIsVisible(true)
			}
			setLastScrollY(currentScrollY)
		}

		handleScroll()
		window.addEventListener("scroll", handleScroll, { passive: true })
		return () => window.removeEventListener("scroll", handleScroll)
	}, [lastScrollY])

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				isVisible ? "translate-y-0" : "-translate-y-full"
			} ${
				isScrolled
					? "bg-black/75 backdrop-blur-md border-b border-white/10"
					: "bg-transparent border-b border-transparent"
			}`}
		>
			<nav className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="flex h-20 items-center justify-between">
					<Link href="/" className="flex items-center">
						<Image
							src="/Logo/interior-concept-logo-dark-removebg-preview.png"
							alt="Interior Concepts Studio"
							width={220}
							height={72}
							priority
							className="h-12 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
						/>
					</Link>

					{/* Desktop Navigation */}
					<DesktopNavigation />

					<div className="hidden lg:block">
						<Link href="/contact">
							<Button className="rounded-full border border-white/25 bg-black/35 px-6 text-white backdrop-blur-md transition-all hover:border-[#e6c660] hover:bg-[#e6c660] hover:text-black">
								Contact Us
							</Button>
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button
						type="button"
						aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
						className="lg:hidden rounded-full p-2 text-white transition-colors hover:bg-white/10"
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					>
						{mobileMenuOpen ? (
							<X className="h-6 w-6 text-white" />
						) : (
							<Menu className="h-6 w-6 text-white" />
						)}
					</button>
				</div>

				{/* Mobile Navigation */}
				{mobileMenuOpen && <MobileNavigation onClose={() => setMobileMenuOpen(false)} />}
			</nav>
		</header>
	)
}
