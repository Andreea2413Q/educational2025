import { useState } from 'react';
import Logo from './logo';
import DesktopNavigation from './desktop-navigation';
import MobileMenuButton from './mobile-menu-button';
import MobileMenu from './mobile-menu';
import './header.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((open) => !open);

  return (
    <header className="relative overflow-hidden border-b bg-[#0f0a1f]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Logo />
          <DesktopNavigation />
          <MobileMenuButton isOpen={isOpen} onToggle={toggleMenu} />
        </div>

        <MobileMenu isOpen={isOpen} closeMenu={closeMenu} />
      </div>
    </header>
  );
}