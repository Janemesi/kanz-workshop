import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-3">
              Kanz Bakery
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Handcrafted pastries, breads, and cakes made with love and tradition. Every bite tells a story.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-menu">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/find-us" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-find-us">
                  Find Us
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-order">
                  Order Now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Monday - Saturday: 7am - 7pm</li>
              <li>Sunday: 8am - 5pm</li>
              <li className="pt-2">
                <a href="mailto:hello@kanzbakery.com" className="hover:text-foreground transition-colors">
                  hello@kanzbakery.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Kanz Bakery. Baked fresh daily with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
