import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t border-card-border mt-auto">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-3">Kanz Bakery</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t('footer.tagline')}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {[
                { href: '/', key: 'nav.home' },
                { href: '/about', key: 'footer.aboutUs' },
                { href: '/menu', key: 'nav.menu' },
                { href: '/find-us', key: 'nav.findUs' },
                { href: '/order', key: 'footer.orderNow' },
              ].map(({ href, key }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t('footer.weekdayHours')}</li>
              <li>{t('footer.weekendHours')}</li>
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
            © {new Date().getFullYear()} Kanz Bakery. {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
