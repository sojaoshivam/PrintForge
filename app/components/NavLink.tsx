import Link from "next/link";
import { NavLinkProps } from "../types/types";



export default function NavLink({ href, children,isActive }: NavLinkProps) {
    return (
       
            <Link
                href={href}
                className={`px-4 py-2 transition-colors rounded-md cursor-pointer uppercase hover:text-orange-400
                    ${isActive ? "text-orange-400": "text-gray-700"}`}
            >
                {children}
            </Link>
        
    )
}