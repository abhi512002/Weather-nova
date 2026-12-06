"use client";
import { usePathname } from 'next/navigation';
import Link from 'next/link';

type NavItemProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavItem({ href, children }: NavItemProps) {
    const Pathname = usePathname();

    const isActive = Pathname === href;
    return (
        <Link href={href}
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-semibold md:px-4 md:text-[16px] ${isActive
                    ? "bg-[#EAF5FF] text-[#1683E8]"
                    : "text-[#334155]"
                }`}
        >
            {children}
        </Link>


    )
}
