import { useLocation } from 'wouter';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage, type Language } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavItem {
  label: string;
  href: string;
  onClick: () => void;
}

export default function Navigation() {
  const [, navigate] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t, isRTL } = useLanguage();

  const handleMenuClick = () => {
    navigate('/menu');
  };

  const navItems = [
    { label: t('nav.home'), href: '/', onClick: () => navigate('/') },
    { label: t('nav.menu'), href: '/menu', onClick: handleMenuClick },
    { label: t('nav.branches'), href: '/branches', onClick: () => navigate('/branches') },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-14 sm:h-16">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img
            src="https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEV8_hqOqt1ru810S0SGvzyMzgqA6CZ8wACWi8AAvQD0VUzCJ4mVY2n1DwE.png"
            alt="Rimal Gelato"
            className="h-8 w-8 rounded sm:h-10 sm:w-10"
          />
          <span className="font-display text-xl font-bold text-primary hidden sm:inline">
            Rimal Gelato
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center gap-10 flex-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={item.onClick}
              className="text-foreground hover:text-primary transition-colors duration-200 font-medium px-4 py-2"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.history.back()}
            title="Back"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.history.forward()}
            title="Forward"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                title={t('nav.language')}
              >
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRTL ? 'start' : 'end'} className="min-w-[140px]">
              {(['en', 'ar', 'fr'] as Language[]).map((lang) => (
                <DropdownMenuItem
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`cursor-pointer ${
                    language === lang ? 'bg-accent text-accent-foreground' : ''
                  }`}
                >
                  <span className="w-full">
                    {lang === 'en' ? 'English' : lang === 'ar' ? 'العربية' : 'Français'}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Switcher */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>

          {/* Order Button */}
          <Button
            onClick={() => navigate('/order')}
            className="hidden sm:inline-flex btn-primary"
          >
            {t('nav.order')}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border bg-background">
        <div className="container py-2 flex flex-wrap gap-1.5">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={item.onClick}
              className="text-sm text-foreground hover:text-primary transition-colors duration-200 font-medium px-3 py-1"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
