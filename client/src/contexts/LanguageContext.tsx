import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ar' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.branches': 'Branches',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.order': 'Order',
    'nav.customCake': 'Custom Cake',
    'hero.slogan': 'Crafted in the Heart of the Mediterranean',
    'hero.subtitle': 'Premium gelato with passion and tradition',
    'hero.orderNow': 'Order',
    'hero.exploreMenu': 'Explore Branches',
    'hero.exploreBranches': 'Explore Branches',
    'home.videos.title': 'Intro videos',
    'home.videos.subtitle': 'Enjoy a visual journey that reflects the quality of what we offer',
    'home.videos.card1.label': 'Video 1',
    'home.videos.card1.title': 'A quick glimpse of our flavor',
    'home.videos.card1.text': 'A rich and smooth experience that highlights the quality of preparation and the distinctive cuts.',
    'home.videos.card2.label': 'Video 2',
    'home.videos.card2.title': 'The story of presentation details',
    'home.videos.card2.text': 'Watch our artisanal stages of presenting desserts in an appealing and distinctive way.',
    'home.videos.card3.label': 'Video 3',
    'home.videos.card3.title': 'Craftsmanship in every frame',
    'home.videos.card3.text': 'A visual showcase that reflects flavor and movement in every product.',
    'featured.title': 'Featured Flavors',
    'featured.subtitle': 'Discover our most beloved selections',
    'products.iceCream': 'Ice Cream',
    'products.cakes': 'Cakes',
    'products.pancakes': 'Pancakes & Waffles',
    'products.frozenDrinks': 'Frozen Drinks',
    'products.coffee': 'Coffee',
    'menu.categories.pastry': 'Pastry',
    'menu.categories.crepes': 'Crepes',
    'menu.categories.gaufres': 'Waffles',
    'menu.categories.iceTarts': 'Ice Tarts',
    'menu.searchPlaceholder': 'Search products...',
    'menu.sortBy': 'Sort by',
    'menu.sortDefault': 'Default',
    'menu.sortPriceAsc': 'Price: Low to High',
    'menu.sortPriceDesc': 'Price: High to Low',
    'menu.exclusive': 'Exclusive to this branch',
    'menu.noProducts': 'No products found.',
    'products.addToOrder': 'Add to Order',
    'branches.title': 'Our Branches',
    'branches.martil': 'Martil Branch',
    'branches.tetouan1': 'Tetouan Center',
    'branches.tetouan2': 'Tetouan Marina',
    'order.title': 'Place Your Order',
    'order.fullName': 'Full Name',
    'order.phone': 'Phone Number',
    'order.branch': 'Preferred Branch',
    'order.notes': 'Special Notes',
    'order.submit': 'Submit Order',
    'order.confirmation': 'Your order has been received!',
    'cake.title': 'Custom Cake Order',
    'cake.size': 'Cake Size',
    'cake.flavor': 'Flavor',
    'cake.message': 'Custom Message',
    'cake.uploadDesign': 'Upload Design Image',
    'cake.pickupDate': 'Pick-up Date',
    'gallery.title': 'Gallery',
    'contact.title': 'Contact Us',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.location': 'Location',
    'footer.copyright': '© 2026 Rimal Gelato. All rights reserved.',
    'footer.followUs': 'Follow Us',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.menu': 'القائمة',
    'nav.branches': 'الفروع',
    'nav.gallery': 'المعرض',
    'nav.contact': 'اتصل بنا',
    'nav.order': 'اطلب',
    'nav.customCake': 'كيك مخصص',
    'hero.slogan': 'صنع بقلب البحر الأبيض المتوسط',
    'hero.subtitle': 'جيلاتو فاخر بشغف وتقليد',
    'hero.orderNow': 'اطلب',
    'hero.exploreMenu': 'استكشف الفروع',
    'hero.exploreBranches': 'استكشف الفروع',
    'home.videos.title': 'فيديوهات تقديمية',
    'home.videos.subtitle': 'استمتع بجولة بصرية تعكس جودة ما نقدمه',
    'home.videos.card1.label': 'الفيديو الأول',
    'home.videos.card1.title': 'لمحة سريعة عن مذاقنا',
    'home.videos.card1.text': 'تجربة غنية وسلسة تظهر جودة التحضير والقطع المميزة.',
    'home.videos.card2.label': 'الفيديو الثاني',
    'home.videos.card2.title': 'قصة تفاصيل التقديم',
    'home.videos.card2.text': 'شاهِد مراحلنا الحرفية في تقديم الحلويات بطريقة جذابة ومختلفة.',
    'home.videos.card3.label': 'الفيديو الثالث',
    'home.videos.card3.title': 'سلاسة الحرفية في كل لقطة',
    'home.videos.card3.text': 'عرض مرئي يعكس النكهة والحركة في صياغة كل منتج.',
    'featured.title': 'النكهات المميزة',
    'featured.subtitle': 'اكتشف اختياراتنا الأكثر حبًا',
    'products.iceCream': 'آيس كريم',
    'products.cakes': 'الكعك',
    'products.pancakes': 'البانكيك والوافل',
    'products.frozenDrinks': 'المشروبات المجمدة',
    'products.coffee': 'القهوة',
    'menu.categories.pastry': 'المعجنات',
    'menu.categories.crepes': 'الكريبس',
    'menu.categories.gaufres': 'الغوفريز',
    'menu.categories.iceTarts': 'تارتات الآيس كريم',
    'menu.searchPlaceholder': 'ابحث عن منتج بالاسم...',
    'menu.sortBy': 'ترتيب حسب',
    'menu.sortDefault': 'الافتراضي',
    'menu.sortPriceAsc': 'السعر: من الأرخص إلى الأغلى',
    'menu.sortPriceDesc': 'السعر: من الأغلى إلى الأرخص',
    'menu.exclusive': 'حصري لهذا الفرع',
    'menu.noProducts': 'لم يتم العثور على أي منتجات.',
    'products.addToOrder': 'أضف إلى الطلب',
    'branches.title': 'فروعنا',
    'branches.martil': 'فرع مارتيل',
    'branches.tetouan1': 'مركز تطوان',
    'branches.tetouan2': 'مارينا تطوان',
    'order.title': 'ضع طلبك',
    'order.fullName': 'الاسم الكامل',
    'order.phone': 'رقم الهاتف',
    'order.branch': 'الفرع المفضل',
    'order.notes': 'ملاحظات خاصة',
    'order.submit': 'إرسال الطلب',
    'order.confirmation': 'تم استقبال طلبك!',
    'cake.title': 'طلب كيك مخصص',
    'cake.size': 'حجم الكيك',
    'cake.flavor': 'النكهة',
    'cake.message': 'رسالة مخصصة',
    'cake.uploadDesign': 'تحميل صورة التصميم',
    'cake.pickupDate': 'تاريخ الاستلام',
    'gallery.title': 'المعرض',
    'contact.title': 'اتصل بنا',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.location': 'الموقع',
    'footer.copyright': '© 2026 ريمال جيلاتو. جميع الحقوق محفوظة.',
    'footer.followUs': 'تابعنا',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.menu': 'Menu',
    'nav.branches': 'Succursales',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    'nav.order': 'Commander',
    'nav.customCake': 'Gâteau Personnalisé',
    'hero.slogan': 'Créé au Cœur de la Méditerranée',
    'hero.subtitle': 'Gelato premium avec passion et tradition',
    'hero.orderNow': 'Commander',
    'hero.exploreMenu': 'Explorer les Succursales',
    'hero.exploreBranches': 'Explorer les Succursales',
    'home.videos.title': 'Vidéos de présentation',
    'home.videos.subtitle': 'Profitez d’un voyage visuel qui reflète la qualité de ce que nous proposons',
    'home.videos.card1.label': 'Vidéo 1',
    'home.videos.card1.title': 'Un rapide aperçu de notre saveur',
    'home.videos.card1.text': 'Une expérience riche et fluide qui met en valeur la qualité de la préparation et les coupes distinctives.',
    'home.videos.card2.label': 'Vidéo 2',
    'home.videos.card2.title': 'L’histoire des détails de présentation',
    'home.videos.card2.text': 'Découvrez nos étapes artisanales de présentation des desserts de manière attrayante et distincte.',
    'home.videos.card3.label': 'Vidéo 3',
    'home.videos.card3.title': 'L’artisanat à chaque image',
    'home.videos.card3.text': 'Une présentation visuelle qui reflète la saveur et le mouvement dans chaque produit.',
    'featured.title': 'Saveurs Vedettes',
    'featured.subtitle': 'Découvrez nos sélections les plus aimées',
    'products.iceCream': 'Crème Glacée',
    'products.cakes': 'Gâteaux',
    'products.pancakes': 'Crêpes & Gaufres',
    'products.frozenDrinks': 'Boissons Glacées',
    'products.coffee': 'Café',
    'menu.categories.pastry': 'Pâtisserie',
    'menu.categories.crepes': 'Les Crêpes',
    'menu.categories.gaufres': 'Gaufres',
    'menu.categories.iceTarts': 'Les Tartes Glace',
    'menu.searchPlaceholder': 'Rechercher un produit...',
    'menu.sortBy': 'Trier par',
    'menu.sortDefault': 'Par défaut',
    'menu.sortPriceAsc': 'Prix : du moins cher au plus cher',
    'menu.sortPriceDesc': 'Prix : du plus cher au moins cher',
    'menu.exclusive': 'Exclusif à cette succursale',
    'menu.noProducts': 'Aucun produit trouvé.',
    'products.addToOrder': 'Ajouter à la Commande',
    'branches.title': 'Nos Succursales',
    'branches.martil': 'Succursale Martil',
    'branches.tetouan1': 'Centre Tétouan',
    'branches.tetouan2': 'Marina Tétouan',
    'order.title': 'Passer Commande',
    'order.fullName': 'Nom Complet',
    'order.phone': 'Numéro de Téléphone',
    'order.branch': 'Succursale Préférée',
    'order.notes': 'Notes Spéciales',
    'order.submit': 'Soumettre la Commande',
    'order.confirmation': 'Votre commande a été reçue!',
    'cake.title': 'Commande de Gâteau Personnalisé',
    'cake.size': 'Taille du Gâteau',
    'cake.flavor': 'Saveur',
    'cake.message': 'Message Personnalisé',
    'cake.uploadDesign': 'Télécharger l\'Image de Conception',
    'cake.pickupDate': 'Date de Retrait',
    'gallery.title': 'Galerie',
    'contact.title': 'Nous Contacter',
    'contact.phone': 'Téléphone',
    'contact.email': 'E-mail',
    'contact.location': 'Localisation',
    'footer.copyright': '© 2026 Rimal Gelato. Tous droits réservés.',
    'footer.followUs': 'Suivez-nous',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('rimal-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('rimal-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
