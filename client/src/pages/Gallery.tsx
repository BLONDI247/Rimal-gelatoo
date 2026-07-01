import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const galleryItems = [
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Premium Gelato Selection',
  },
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Artisanal Preparation',
  },
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Fresh Ingredients',
  },
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Seasonal Flavors',
  },
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Customer Moments',
  },
  {
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028438926/BFDGpAAvUQdcEJCyLpmQ67/hero-gelato-mgSFGcHRbrJCqDD8dwwkKH.webp',
    title: 'Mediterranean Vibes',
  },
];

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 container py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            {t('gallery.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover the beauty of Rimal Gelato
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group cursor-pointer stagger-item"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <h3 className="text-white font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
