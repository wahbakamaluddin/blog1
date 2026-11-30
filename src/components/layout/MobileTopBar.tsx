'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import ThemeToggle from "@/src/components/layout/theme/ThemeToggle";

const links = [
    { name: 'Home', href: '/' },
    { name: 'Writing', href: '/writing' },
];

export default function MobileTopBar() {
    const pathname = usePathname();
    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="md:hidden shrink-0 flex h-14 items-center justify-between gap-4 border-b border-gray-200 px-4 dark:border-gray-700">
            <Link href="/" className="font-bold text-[17px]">
                Wahba
            </Link>
            <nav className="flex items-center gap-1">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={clsx(
                            "rounded-md px-3 py-2 text-sm font-medium hover:text-emerald-500",
                            { 'text-emerald-500': isActive(link.href) },
                        )}
                    >
                        {link.name}
                    </Link>
                ))}
                <div className="ml-2">
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}
