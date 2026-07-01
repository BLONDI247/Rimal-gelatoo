import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Copy } from 'lucide-react';

// This page is rendered as a static "How to order via WhatsApp" guide.
// The step images now use the requested remote assets.

export default function Order() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [isClosing, setIsClosing] = React.useState(false);
  const [copiedPhone, setCopiedPhone] = React.useState(false);
  const orderPhone = '0698868891';

  const copyPhoneNumber = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(orderPhone);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = orderPhone;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1200);
    } catch (error) {
      console.error('Failed to copy phone number', error);
    }
  };

  React.useEffect(() => {
    if (!selectedImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedImage]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedImage(null);
      setIsClosing(false);
    }, 200);
  };

  const translations = {
    en: {
      title: 'How to order via WhatsApp',
      intro: 'Fast and simple — follow the steps below to place your order through WhatsApp.',
      contactInfo: (
        <>
          WhatsApp link:{' '}
          <a
            href="https://wa.me/212698868891"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            https://wa.me/212698868891
          </a>
          <br />
          Order phone: <button type="button" onClick={copyPhoneNumber} className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
            {orderPhone}
            <Copy className="h-3.5 w-3.5" />
            {copiedPhone ? <span className="text-green-600">Copied!</span> : null}
          </button>
        </>
      ),
      steps: [
        {
          title: 'Step 1: Save the order phone number or open WhatsApp directly and tap the store icon at the top as shown in the image.',
          desc: 'Use the WhatsApp contact or the store link to access the ordering chat quickly.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629203906.png'
        },
        {
          title: 'Step 2: Browse our products and choose your preferences by pressing the plus button next to each product.',
          desc: 'Explore the menu and add the items you want to your cart.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-20-54-49-07_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
        },
        {
          title: 'Step 3: After selecting the desired products, tap the cart icon or the button below to view the items in the cart and remove or add more.',
          desc: 'Review the selected products and adjust the quantity before sending the order.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629205936.png'
        },
        {
          title: 'Step 4: After confirming the products and quantity, you can send the order by pressing the button below.',
          desc: 'Send the order once everything looks right and the quantity is confirmed.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629210036.png'
        }
      ],
      note: ''
    },
    ar: {
      title: 'كيفية الطلب عبر واتساب',
      intro: 'سريع وبسيط — اتبع الخطوات أدناه لتقديم طلبك عبر واتساب.',
      contactInfo: (
        <>
          رابط الواتساب:{' '}
          <a
            href="https://wa.me/212698868891"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            https://wa.me/212698868891
          </a>
          <br />
          رقم الهاتف للطلب: <button type="button" onClick={copyPhoneNumber} className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
            {orderPhone}
            <Copy className="h-3.5 w-3.5" />
            {copiedPhone ? <span className="text-green-600">تم النسخ!</span> : null}
          </button>
        </>
      ),
      steps: [
        {
          title: 'الخطوة 1: سجل رقم الهاتف الخاص بالطلبات أو ادخل على رابط الواتساب مباشرة واضغط على أيقونة المتجر في الأعلى كما هو موضح في الصورة.',
          desc: 'استخدم رقم الهاتف أو الرابط للوصول إلى محادثة الطلب بسرعة.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629203906.png'
        },
        {
          title: 'الخطوة 2: تصفح منتجاتنا واختر تفضيلاتك بالضغط على زر الزائد بجانب كل منتج.',
          desc: 'استعرض القائمة وأضف العناصر التي تريدها إلى السلة.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-20-54-49-07_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
        },
        {
          title: 'الخطوة 3: بعد اختيار المنتجات المرغوب طلبها، اضغط على أيقونة السلة أو الزر أدناه لعرض المنتجات الموجودة في السلة وإزالة أو إضافة المزيد.',
          desc: 'راجع المنتجات المختارة واضبط الكمية قبل إرسال الطلب.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629205936.png'
        },
        {
          title: 'الخطوة 4: بعد التأكد من المنتجات وعددها، يمكن إرسال الطلب بالضغط على الزر أدناه.',
          desc: 'أرسل الطلب بمجرد أن تكون جميع المنتجات والكمية واضحة.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629210036.png'
        }
      ],
      note: ''
    },
    fr: {
      title: 'Comment commander via WhatsApp',
      intro: 'Rapide et simple — suivez les étapes ci-dessous pour commander via WhatsApp.',
      contactInfo: (
        <>
          Lien WhatsApp:{' '}
          <a
            href="https://wa.me/212698868891"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            https://wa.me/212698868891
          </a>
          <br />
          Téléphone de commande : <button type="button" onClick={copyPhoneNumber} className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
            {orderPhone}
            <Copy className="h-3.5 w-3.5" />
            {copiedPhone ? <span className="text-green-600">Copié !</span> : null}
          </button>
        </>
      ),
      steps: [
        {
          title: 'Étape 1 : Enregistrez le numéro de téléphone de commande ou ouvrez WhatsApp directement et appuyez sur l’icône du magasin en haut comme indiqué sur l’image.',
          desc: 'Utilisez le contact WhatsApp ou le lien du magasin pour accéder rapidement au chat de commande.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629203906.png'
        },
        {
          title: 'Étape 2 : Parcourez nos produits et choisissez vos préférences en appuyant sur le bouton plus à côté de chaque produit.',
          desc: 'Explorez le menu et ajoutez les articles souhaités au panier.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-20-54-49-07_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
        },
        {
          title: 'Étape 3 : Après avoir sélectionné les produits souhaités, appuyez sur l’icône du panier ou sur le bouton ci-dessous pour afficher les articles dans le panier et en retirer ou en ajouter davantage.',
          desc: 'Vérifiez les produits sélectionnés et ajustez la quantité avant d’envoyer la commande.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629205936.png'
        },
        {
          title: 'Étape 4 : Après avoir confirmé les produits et la quantité, vous pouvez envoyer la commande en appuyant sur le bouton ci-dessous.',
          desc: 'Envoyez la commande lorsqu’elle est prête et que la quantité est confirmée.',
          img: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Untitled99_20260629210036.png'
        }
      ],
      note: ''
    }
  };

  const local = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navigation />

      <main className="flex-1 container py-12">
        <h1 className="text-4xl font-bold mb-6 text-center font-display">{local.title}</h1>
        <p className="text-center text-muted-foreground mb-4">{local.intro}</p>
        <div className="text-center text-sm text-muted-foreground mb-8 leading-7">
          {local.contactInfo}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {local.steps.map((step, idx) => (
            <div key={idx} className="p-4 bg-card rounded-lg shadow-sm">
              <button
                type="button"
                className="w-full h-64 md:h-72 mb-4 bg-secondary rounded overflow-hidden flex items-center justify-center p-2 cursor-zoom-in transition-transform duration-200 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={() => {
                  setIsClosing(false);
                  setSelectedImage(step.img);
                }}
                aria-label={`Open image for ${typeof step.title === 'string' ? step.title : `step-${idx + 1}`}`}
              >
                {/* Image placeholder - put files in public/order-images/step{n}.jpg */}
                <img
                  src={step.img}
                  alt={typeof step.title === 'string' ? step.title : `step-${idx + 1}`}
                  className="w-full h-full object-contain"
                  onError={(e: any) => {
                    // show a simple placeholder box if image not found
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class=\"w-full h-full flex items-center justify-center text-muted-foreground\">
                          <div class=\"text-5xl\">BLONDi</div>
                        </div>
                      `;
                    }
                  }}
                />
              </button>

              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{step.desc}</p>
              {local.note ? <div className="text-xs text-muted-foreground">{local.note}</div> : null}
            </div>
          ))}
        </div>

      </main>

      {selectedImage ? (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 transition-opacity duration-200 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
          onClick={handleClose}
        >
          <div
            className={`relative max-h-[90vh] max-w-[95vw] transition-all duration-200 ${isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-xl text-white shadow-lg transition hover:bg-black/90"
              aria-label="Close image"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Expanded order step"
              className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
            />
          </div>
        </div>
      ) : null}

      <Footer />
    </div>
  );
}
