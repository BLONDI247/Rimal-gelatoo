import { useLanguage } from '@/contexts/LanguageContext';
import { useLocation } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const { t, isRTL } = useLanguage();
  const [, navigate] = useLocation();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <footer className="bg-card text-card-foreground border-t border-border mt-auto">
      <div className="container py-10 sm:py-16">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEV8_hqOqt1ru810S0SGvzyMzgqA6CZ8wACWi8AAvQD0VUzCJ4mVY2n1DwE.png"
                alt="Rimal Gelato"
                className="h-12 w-12 rounded"
              />
              <span className="font-display text-lg font-bold text-primary">Rimal Gelato</span>
            </div>
            <p className="text-muted-foreground text-sm">
              نقدم أفضل أنواع الآيس كريم المتوسطي بمكونات طبيعية فاخرة. كل نكهة مصنوعة بعناية واهتمام لتقديم تجربة فريدة وممتعة لعملائنا الكرام.
            </p>
          </div>

          {/* Branches */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t('branches.title')}</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">كورنيش مارتيل</li>
              <li className="text-muted-foreground">وسط تطوان</li>
              <li className="text-muted-foreground">شارع أسوان</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t('contact.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <button
                  onClick={() => copyToClipboard('0698868891')}
                  className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0 text-left"
                  title="Click to copy"
                >
                  0698868891
                </button>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@rimalgelato.com" className="hover:text-primary transition-colors flex items-center gap-2">
                  <span>info@rimalgelato.com</span>
                  <Mail className="h-4 w-4" />
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Martil + Tetouan, Morocco</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {t('footer.copyright')}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://web.facebook.com/p/Rimal-Gelato-100045220904061"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/rimalgelato/?hl=ar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
