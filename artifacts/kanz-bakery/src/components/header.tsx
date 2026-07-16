import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@workspace/replit-auth-web';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();
  const { t, i18n } = useTranslation();

  const displayName = user?.firstName
    ? user.firstName
    : user?.email
      ? user.email.split('@')[0]
      : t('nav.account', 'Account');

  const switchLang = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const LangSwitcher = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex items-center gap-1 ${mobile ? '' : ''}`}>
      <button
        onClick={() => switchLang('en')}
        className={`px-2 py-1 text-xs font-semibold rounded transition-all ${
          i18n.language === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground/60 hover:text-foreground'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className="text-foreground/30 text-xs select-none">|</span>
      <button
        onClick={() => switchLang('sw')}
        className={`px-2 py-1 text-xs font-semibold rounded transition-all ${
          i18n.language === 'sw'
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground/60 hover:text-foreground'
        }`}
        aria-label="Badili kwenda Kiswahili"
      >
        SW
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0" data-testid="link-home">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-primary"
            >
              Kanz Bakery
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-nav-home">
              {t('nav.home')}
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-nav-about">
              {t('nav.about')}
            </Link>
            <Link href="/menu" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-nav-menu">
              {t('nav.menu')}
            </Link>
            <Link href="/find-us" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-nav-find-us">
              {t('nav.findUs')}
            </Link>

            {/* Language Switcher */}
            <LangSwitcher />

            {/* Auth */}
            {!isLoading && (
              isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    {user?.profileImageUrl ? (
                      <img src={user.profileImageUrl} alt={displayName} className="w-7 h-7 rounded-full object-cover border border-border" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                        <User size={14} className="text-primary" />
                      </div>
                    )}
                    <span className="font-medium hidden lg:block">{displayName}</span>
                  </div>
                  <button onClick={logout} className="flex items-center gap-1.5 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors" data-testid="button-logout">
                    <LogOut size={14} />
                    <span className="hidden lg:block">{t('nav.logout')}</span>
                  </button>
                </div>
              ) : (
                <button onClick={login} className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="button-login">
                  <LogIn size={14} />
                  {t('nav.login')}
                </button>
              )
            )}

            <Link href="/order" className="px-4 lg:px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors shadow-sm text-sm whitespace-nowrap" data-testid="link-nav-order">
              {t('nav.orderNow')}
            </Link>
          </nav>

          {/* Mobile right controls */}
          <div className="flex md:hidden items-center gap-2">
            <LangSwitcher mobile />
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center" data-testid="button-mobile-menu" aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-3 space-y-1 border-t border-border"
          >
            {[
              { href: '/', label: t('nav.home'), testid: 'link-mobile-home' },
              { href: '/about', label: t('nav.about'), testid: 'link-mobile-about' },
              { href: '/menu', label: t('nav.menu'), testid: 'link-mobile-menu' },
              { href: '/find-us', label: t('nav.findUs'), testid: 'link-mobile-find-us' },
            ].map(({ href, label, testid }) => (
              <Link
                key={href}
                href={href}
                className="block px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors min-h-[44px] flex items-center"
                onClick={() => setMobileMenuOpen(false)}
                data-testid={testid}
              >
                {label}
              </Link>
            ))}

            {/* Mobile Auth */}
            {!isLoading && (
              isAuthenticated ? (
                <div className="px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    {user?.profileImageUrl ? (
                      <img src={user.profileImageUrl} alt={displayName} className="w-7 h-7 rounded-full object-cover border border-border" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                        <User size={14} className="text-primary" />
                      </div>
                    )}
                    <span className="font-medium">{displayName}</span>
                  </div>
                  <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="flex items-center gap-1.5 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors" data-testid="button-mobile-logout">
                    <LogOut size={14} />
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <button onClick={() => { login(); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors min-h-[44px] flex items-center gap-1.5" data-testid="button-mobile-login">
                  <LogIn size={14} />
                  {t('nav.login')}
                </button>
              )
            )}

            <div className="px-4 pt-1 pb-3">
              <Link href="/order" className="block px-4 py-3 bg-primary text-primary-foreground font-medium text-center rounded-md hover:bg-primary/90 transition-colors min-h-[44px] flex items-center justify-center" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-order">
                {t('nav.orderNow')}
              </Link>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
