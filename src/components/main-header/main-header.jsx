import * as React from 'react';
import './main-header.css';
import Container from '../container/container';
import Navigation from '../navigation/navigation';
import MobileNavigation from '../mobile-navigation/mobile-navigation';
import logoColor from '@images/exact_logo_color.svg';
import { Link } from 'gatsby'
import { routes } from '@/router/router';
import useScrollThreshold from '@/hooks/useScrollThreshold';
import { PhoneCall } from 'lucide-react';
import { useLocation } from '@reach/router';

const MainHeader = ({isHomePage}) => {
  const isSticky = useScrollThreshold();
  const { pathname } = useLocation();

  const normalizePath = (path) => path.replace(/\/+$/, '') || '/';
  const currentPath = normalizePath(pathname);

  const getActiveMobileItemId = () => {
    if (currentPath === normalizePath(routes.realizations.path)) return 'realizations';
    if (currentPath === normalizePath(routes.offer.path) || currentPath.startsWith(`${normalizePath(routes.offer.path)}/`)) return 'offer';
    if (currentPath === normalizePath(routes.contact.path)) return 'contact';
    if (currentPath === normalizePath(routes.aboutUs.path)) return 'about';
    return 'home';
  };

  return (
    <header className={`main-header ${(isSticky) ? 'sticky top-0 left-0 right-0 z-50 bg-white shadow-md' : ''} transition-all duration-300`}>
      <Container>
        <Link to={routes.homePage.path}>
          <img src={logoColor} alt="Logo Exact usługi koparką" className="logo" />
        </Link>

        <div className="ml-auto flex items-center gap-4 lg:hidden">
          <Link
            to={routes.contact.path}
            className="flex size-12 items-center justify-center rounded-[var(--button-border-radius)] bg-[var(--color-primary)] text-[var(--color-primary-text)]"
            aria-label="Zadzwoń do nas"
          >
            <PhoneCall size={20} strokeWidth={2} />
          </Link>
        </div>

        <div className="hidden lg:flex lg:flex-1">
          <Navigation />
        </div>
      </Container>

      <div className="fixed inset-x-0 bottom-4 z-50 px-4 lg:hidden">
        <MobileNavigation activeItemId={getActiveMobileItemId()} />
      </div>
    </header>
  );
};

export default MainHeader;
