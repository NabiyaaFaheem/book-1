'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Book', path: '/book' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center space-x-6 text-sm font-medium">
      {navItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className={`transition-colors hover:text-foreground/80 ${
            pathname === item.path
              ? 'text-foreground'
              : 'text-foreground/60'
          }`}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}