import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@workspace/replit-auth-web';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  const displayName = user?.firstName
    ? user.firstName
    : user?.email
      ? user.email.split('@')[0]
      : 'Account';

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" data-testid="link-home">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl md:text-3xl font-serif font-bold text-primary"
            >
              Kanz Bakery
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-home"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-about"
            >
              About
            </Link>
            <Link
              href="/menu"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-menu"
            >
              Menu
            </Link>
            <Link
              href="/find-us"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-find-us"
            >
              Find Us
            </Link>

            {/* Auth area */}
            {!isLoading && (
              isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt={displayName}
                        className="w-7 h-7 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                        <User size={14} className="text-primary" />
                      </div>
                    )}
                    <span className="font-medium">{displayName}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
                    data-testid="button-logout"
                  >
                    <LogOut size={14} />
                    Log out
                  </button>
                </div>
              ) : (
                <button
                  onClick={login}
                  className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  data-testid="button-login"
                >
                  <LogIn size={14} />
                  Log in
                </button>
              )
            )}

            <Link
              href="/order"
              className="px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors shadow-sm"
              data-testid="link-nav-order"
            >
              Order Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 space-y-3 border-t border-border"
          >
            <Link
              href="/"
              className="block px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-home"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-about"
            >
              About
            </Link>
            <Link
              href="/menu"
              className="block px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-menu"
            >
              Menu
            </Link>
            <Link
              href="/find-us"
              className="block px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-find-us"
            >
              Find Us
            </Link>

            {/* Mobile Auth */}
            {!isLoading && (
              isAuthenticated ? (
                <div className="px-4 py-2 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt={displayName}
                        className="w-7 h-7 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                        <User size={14} className="text-primary" />
                      </div>
                    )}
                    <span className="font-medium">{displayName}</span>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-1.5 text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
                    data-testid="button-mobile-logout"
                  >
                    <LogOut size={14} />
                    Log out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { login(); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-md transition-colors"
                  data-testid="button-mobile-login"
                >
                  <span className="flex items-center gap-1.5">
                    <LogIn size={14} />
                    Log in
                  </span>
                </button>
              )
            )}

            <Link
              href="/order"
              className="block mx-4 px-4 py-2.5 bg-primary text-primary-foreground font-medium text-center rounded-md hover:bg-primary/90 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-order"
            >
              Order Now
            </Link>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
