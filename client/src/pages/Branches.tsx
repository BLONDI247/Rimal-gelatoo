import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Clock, Phone, MapPin, ExternalLink } from 'lucide-react';

const branches = [
  {
    name: 'Corniche Martil',
    nameAr: 'كورنيش مرتيل',
    description: 'Ocean breezes & timeless treats',
    descriptionAr: 'نسائم المحيط والمثلجات الخالدة',
    address: 'imm 33, n°98 Av la courniche, Martil 93150',
    phone: '0698868891',
    hours: '1:00 PM - 4:00 AM',
    hoursAr: '1:00 مساءً - 4:00 صباحاً',
    image: 'https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEVzsVqNz4hdUHeoKKd0hsml7cGtxvwcAACZCAAAufTuVW7ISSXEhOPcTwE.png',
    mapsUrl: 'https://www.google.com/maps/place/RIMAL+Gelato/@35.6316914,-5.2371741,14z/data=!4m10!1m2!2m1!1srimal+gelato!3m6!1s0xd0b5b2e9735dda9:0xc4d2239c070bd83a!8m2!3d35.6316914!4d-5.2752829!15sCgxyaW1hbCBnZWxhdG9aDiIMcmltYWwgZ2VsYXRvkgEOaWNlX2NyZWFtX3Nob3CaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjFLYzFac1JqWlRTRWw1VkRKR1MxRnJkRkppTVdoUFdWZEZNMVZWUlJBQuABAPoBBAgAED8!16s%2Fg%2F1263l5fs_?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D'
  },
  {
    name: 'Tetouan Center',
    nameAr: 'وسط تطوان',
    description: 'Heritage, craft & Italian soul',
    descriptionAr: 'التراث والحرفة والروح المغربية الأصيلة',
    address: 'HMH5+85R, Tetouan 93000',
    phone: '0698868891',
    hours: '1:00 PM - 4:00 AM',
    hoursAr: '1:00 مساءً - 4:00 صباحاً',
    image: 'https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEVzs5qNz56oUNQHjmCVb70LQlzserU3QACcCAAAufTuVWtVUptcvOI1DwE.png',
    mapsUrl: 'https://www.google.com/maps/place/Rimal+gelato+plaza+primo/@35.5782009,-5.3042735,14z/data=!4m10!1m2!2m1!1srimal+gelato!3m6!1s0xd0b432b4674a875:0x8a6d821fa266810a!8m2!3d35.5702566!4d-5.3751811!15sCgxyaW1hbCBnZWxhdG9aDiIMcmltYWwgZ2VsYXRvkgEJdGVhX2hvdXNlmgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVVJxTVRaaFNYQkJSUkFC4AEA-gEECAAQFw!16s%2Fg%2F11v10n9cnp?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D'
  },
  {
    name: 'Asseouanne Street',
    nameAr: 'شارع أسوان',
    description: 'Gelato & good times by the sea',
    descriptionAr: 'جيلاتو و ذكريات جميلة ',
    address: 'Avenue Asseouanne، تطوان 93000',
    phone: '0698868891',
    hours: '1:00 PM - 12:00 AM',
    hoursAr: '1:00 مساءً - 12:00 صباحاً',
    image: 'https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEVzqVqNzhbPwbl7s-X9O2X0NCxXu4k6gACIiAAAufTuVVa47yNc3eA_jwE.png',
    mapsUrl: 'https://www.google.com/maps/place/Rimal+Gelato/@35.5782009,-5.3042735,14z/data=!4m10!1m2!2m1!1srimal+gelato!3m6!1s0xd0b43755a313b4f:0xeb37d4629a236b6c!8m2!3d35.5782009!4d-5.3423823!15sCgxyaW1hbCBnZWxhdG9aDiIMcmltYWwgZ2VsYXRvkgEOaWNlX2NyZWFtX3Nob3CaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVTlVNR0Y2Um1KUkVBReABAPoBBAgAEE0!16s%2Fg%2F11qn0zd6kn?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D'
  },
];

export default function Branches() {
  const { language, t } = useLanguage();
  const isArabic = language === 'ar';
  const isRTL = isArabic ? 'rtl' : 'ltr';

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Optional: Show toast notification
  };

  const translations = {
    en: {
      title: 'Our Branches',
      subtitle: 'Visit us at any of our three premium locations',
      address: 'Address',
      phone: 'Phone',
      hours: 'Hours',
      viewOnMaps: 'View on Google Maps',
      call: 'Call Us'
    },
    ar: {
      title: 'فروعنا',
      subtitle: 'زرنا في أحد فروعنا الثلاثة المميزة',
      address: 'العنوان',
      phone: 'الهاتف',
      hours: 'ساعات العمل',
      viewOnMaps: 'عرض على خرائط جوجل',
      call: 'اتصل بنا'
    },
    fr: {
      title: 'Nos Succursales',
      subtitle: 'Visitez l\'une de nos trois emplacements premium',
      address: 'Adresse',
      phone: 'Téléphone',
      hours: 'Heures d\'ouverture',
      viewOnMaps: 'Voir sur Google Maps',
      call: 'Nous Appeler'
    }
  };

  const localT = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={isRTL}>
      <Navigation />

      <main className="flex-1 container py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            {localT.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {localT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {branches.map((branch, idx) => (
            <div
              key={idx}
              className="card-product stagger-item overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={branch.image}
                  alt={isArabic ? branch.nameAr : branch.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  {isArabic ? branch.nameAr : branch.name}
                </h3>
                <p className="text-primary font-semibold mb-6">
                  {isArabic ? branch.descriptionAr : branch.description}
                </p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{localT.address}</p>
                      <p className="text-sm text-muted-foreground">{branch.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{localT.phone}</p>
                      <button
                        onClick={() => copyToClipboard(branch.phone)}
                        className="text-sm text-primary hover:underline cursor-pointer bg-transparent border-none p-0 text-left"
                        title="Click to copy"
                        dir="ltr"
                        style={{ unicodeBidi: 'bidi-override' }}
                      >
                        {branch.phone}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{localT.hours}</p>
                      <p className="text-sm text-muted-foreground">
                        {isArabic ? branch.hoursAr : branch.hours}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg font-semibold transition-all duration-200 bg-primary text-primary-foreground hover:shadow-lg hover:scale-105 active:scale-97"
                >
                  <ExternalLink className="w-4 h-4" />
                  {localT.viewOnMaps}
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
