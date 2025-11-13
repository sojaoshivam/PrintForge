"use client"
import Link from "next/link"
import NavLink from "./NavLink"
import { usePathname } from "next/navigation"


export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed top-0 left-0  bg-white/80  w-full z-50">
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 ">
        {/* Desktop logo */}
        <Link href="/">
          <img
            src="/printforge-logo 1.svg"
            alt="PrintForge Logo"
            className="w-[150px] h-auto hidden md:block"
          />
        </Link>

        {/* Mobile logo */}
        <Link href="/">
          <img
            src="/printforge-logo 1.svg "
            alt="PrintForge Logo"
            className="w-10 h-auto block md:hidden"
          />
        </Link>

        <ul className="flex gap-8 text-sm font-medium">
          <li>
            <NavLink
              href="/3Dmodels"
              isActive={pathname.startsWith("/3Dmodels")}

            >
              3D models
            </NavLink>
          </li>
          <li>
            <NavLink
              href="/about"
              isActive={pathname === "/about"}
            >
              about
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
