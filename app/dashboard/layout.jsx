'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/feed', label: 'Live Feed' },
  { href: '/dashboard/patterns', label: 'Patterns' },
  { href: '/dashboard/advisor', label: 'Advisor' },
  { href: '/dashboard/settings', label: 'Settings' },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="shell">
      <div className="rail">
        <div className="rail-brand">S</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={isActive ? 'rail-item active' : 'rail-item'}>
              {item.label[0]}
            </Link>
          );
        })}
      </div>
      <div className="main">{children}</div>
    </div>
  );
}