import * as React from 'react';
import { Link } from 'gatsby';
import { BriefcaseBusiness, FolderKanban, Home, Search, Users } from 'lucide-react';
import { routes } from '@/router/router';

const DEFAULT_ITEMS = [
  {
    id: 'home',
    label: 'Strona glowna',
    to: routes.homePage.path,
    icon: Home,
  },
  {
    id: 'about',
    label: 'O nas',
    to: routes.aboutUs.path,
    icon: Users,
  },
  {
    id: 'offer',
    label: 'Oferta',
    to: routes.offer.path,
    icon: BriefcaseBusiness,
  },
  {
    id: 'realizations',
    label: 'Realizacje',
    to: routes.realizations.path,
    icon: FolderKanban,
  },
  {
    id: 'contact',
    label: 'Kontakt',
    to: routes.contact.path,
    icon: Search,
  },
];

const MobileNavigation = ({
  items = DEFAULT_ITEMS,
  activeItemId = 'home',
  className = '',
}) => {
  return (
    <nav
      className={`inline-flex min-h-[76px] w-full items-end justify-between gap-1 rounded-[20px] bg-[var(--color-primary)] px-4 py-2 shadow-[0_20px_60px_var(--color-shadow)] ${className}`.trim()}
      aria-label="Mobile navigation"
    >
      {items.map(({ id, icon: Icon, label, to = '/' }) => {
        const isActive = id === activeItemId;
        const itemContent = (
          <>
            <span
              className={`flex size-12 items-center justify-center rounded-full transition-colors ${
                isActive
                  ? 'bg-[var(--color-primary-text)] text-[var(--color-primary)]'
                  : 'text-[var(--color-primary-text)]'
              }`}
            >
              <Icon size={21} strokeWidth={1.9} />
            </span>
            <span
              className={`text-[12px] leading-none ${
                isActive
                  ? 'text-[var(--color-primary-text)]'
                  : 'text-[var(--color-primary-text)]'
              }`}
            >
              {label}
            </span>
          </>
        );

        return (
          <Link
            key={id}
            to={to}
            className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center no-underline"
            aria-current={isActive ? 'page' : undefined}
          >
            {itemContent}
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileNavigation;
