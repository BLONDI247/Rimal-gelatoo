import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMenu } from '@/contexts/MenuContext';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BranchSelectorModal from '@/components/BranchSelectorModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { trpc } from '@/lib/trpc';
import { Loader2, Cake, Star, Search, ChevronDown } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Menu() {
  const { t, language, isRTL } = useLanguage();
  const { isModalOpen, openModal, closeModal } = useMenu();
  const [selectedBranchId, setSelectedBranchId] = useState<number | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'default' | 'priceAsc' | 'priceDesc'>('default');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [, navigate] = useLocation();

  // Fetch branches
  const { data: branches, isLoading: branchesLoading } = trpc.menu.getBranches.useQuery();

  // Fetch products for selected branch
  const { data: products, isLoading: productsLoading } = trpc.menu.getProductsByBranch.useQuery(
    { branchId: selectedBranchId || 1 },
    { enabled: selectedBranchId !== null }
  );

  // Set default branch on load and open modal if needed
  useEffect(() => {
    if (branches && branches.length > 0 && selectedBranchId === null) {
      setSelectedBranchId(branches[0].id);
      if (isModalOpen) {
        // Modal is already open from Navigation click
      } else {
        // Open modal if coming from direct URL
        openModal();
      }
    }
  }, [branches, selectedBranchId, isModalOpen, openModal]);

  const handleSelectBranch = (branchId: number) => {
    setSelectedBranchId(branchId);
    closeModal();
  };

  const addToOrder = (productName: string, category: string) => {
    if (category === 'cakes') {
      navigate('/order');
    } else {
      setSelectedProducts([...selectedProducts, productName]);
    }
  };

  const openImageZoom = (image: string) => {
    setSelectedImage(image);
    setIsClosing(false);
  };

  const getLocalizedProductName = (product: any) => {
    if (language === 'ar') return product.nameAr || product.name || product.nameFr || '';
    if (language === 'fr') return product.nameFr || product.name || product.nameAr || '';
    return product.name || product.nameFr || product.nameAr || '';
  };

  const getSearchText = (product: any) => {
    return getLocalizedProductName(product).toLowerCase();
  };

  const getPriceValue = (price: string) => {
    const value = Number(price?.toString().replace(/[^0-9.]/g, ''));
    return Number.isNaN(value) ? 0 : value;
  };

  const handleSortOrderChange = (value: 'default' | 'priceAsc' | 'priceDesc') => {
    setSortOrder(value);
  };

  const handleCloseImageZoom = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedImage(null);
      setIsClosing(false);
    }, 200);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseImageZoom();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedImage, isClosing]);

  const getBranchName = (branch: any) => {
    if (language === 'ar') return branch.nameAr;
    if (language === 'fr') return branch.nameFr;
    return branch.name;
  };

  const getCurrentBranchName = () => {
    if (!selectedBranchId || !branches) return '';
    const branch = branches.find((b) => b.id === selectedBranchId);
    return branch ? getBranchName(branch) : '';
  };

  const getProductName = (product: any) => {
    if (language === 'ar') return product.nameAr;
    if (language === 'fr') return product.nameFr;
    return product.name;
  };

  const getProductDescription = (product: any) => {
    if (language === 'ar') return product.descriptionAr;
    if (language === 'fr') return product.descriptionFr;
    return product.description;
  };

  // Group products by category
  const groupedProducts = products?.reduce((acc: any, product: any) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {}) || {};

  const visibleMenuCategories = [
    { id: 'cakes', dataKey: 'cakes', label: t('menu.categories.pastry') },
    { id: 'crepes', dataKey: 'pancakes', label: t('menu.categories.crepes') },
    { id: 'gaufres', dataKey: 'pancakes', label: t('menu.categories.gaufres') },
    { id: 'tartesGlace', dataKey: 'iceCream', label: t('menu.categories.iceTarts') },
  ];

  const staticPastryProducts = [
    {
      name: 'Financier Pistache',
      price: '18DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-22-44-07-70_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Cheesecake Pistache',
      price: '30DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-22-48-47-79_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Cheesecake Citron',
      price: '24DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-22-51-51-92_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Cheesecake Lotus',
      price: '24DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-22-54-03-66_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'San Sebastian',
      price: '35DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-22-57-02-37_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Chocolat Dubai',
      price: '35DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-23-00-10-15_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Brownies',
      price: '18DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-23-03-29-93_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Fondant au chocolat',
      price: '18DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-29-23-57-03-47_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    }
  ];

  const staticCrepeProducts = [
    {
      name: 'Crêpe Brownies',
      price: '45DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-00-19-45-42_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Fruits Sec',
      price: '40DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-25-05-00_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe 3 Chocolat',
      price: '30DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-29-10-88_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Tagliatelle',
      price: '40DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-32-12-89_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Pistachio',
      price: '55DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-35-45-89_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Rolle',
      price: '40DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-38-44-37_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Nutella',
      price: '25DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-44-37-96_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe 4 Fromage',
      price: '30DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-46-59-75_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Crêpe Charcuterie',
      price: '40DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-01-51-58-15_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    }
  ];

  const staticWaffleProducts = [
    {
      name: 'Gaufre 4 saisons',
      price: '50DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-12-52-58-90_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaufre Fruits Sec',
      price: '40DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-12-56-17-66_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaufre Pestachio',
      price: '55DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-13-00-05-86_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaffer brownie',
      price: '45DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-13-02-03-01_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaufre 3 Chocolat',
      price: '35DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-13-04-29-47_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaufre Nutella Banane',
      price: '35DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-13-08-31-53_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Gaufre Nutella',
      price: '25DH',
      image: 'https://cdn.jsdelivr.net/gh/BLONDI247/step1@main/Screenshot_2026-06-30-13-10-42-10_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    }
  ];

  const staticIceTartProducts = [
    {
      name: 'Tarte Ferrero Rocher Kinder Bueno biscuit',
      price: '360DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/justtest.jpg'
    },
    {
      name: 'Tarte Pistache Noisette Biscuit',
      price: '500DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-33-08-55_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Tarte Pistache Noisette',
      price: '500DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-34-49-88_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Tarte Caramel Snickers',
      price: '290DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-36-38-31_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Tarte Caramel',
      price: '240DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-37-53-54_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Tarte Amarina Citron',
      price: '240DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-39-22-95_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    },
    {
      name: 'Tarte Vanille Chocolat',
      price: '240DH',
      image: 'https://raw.githubusercontent.com/BLONDI247/step1/main/Screenshot_2026-06-30-13-40-38-31_6012fa4d4ddec268fc5c7112cbb265e7.jpg'
    }
  ];

  const getCategoryProducts = (dataKey: string) => groupedProducts[dataKey] || [];

  if (branchesLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navigation />
        <main className="flex-1 container py-16 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 container py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            {t('nav.menu')}
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            {getCurrentBranchName()}
          </p>
        </div>

        {/* Branch Selector Modal */}
        <BranchSelectorModal
          isOpen={isModalOpen}
          onClose={closeModal}
          branches={branches || []}
          onSelectBranch={handleSelectBranch}
        />

        <div className="mb-8 rounded-[32px] border border-[#f1d79d] bg-gradient-to-br from-[#fff8ec] via-[#ffffff] to-[#ffecc2] p-4 shadow-[0_16px_45px_rgba(92,57,11,0.12)] dark:border-[#5c3a1d] dark:from-[#1f1610] dark:via-[#2a211b] dark:to-[#3f2b15] dark:shadow-[0_16px_45px_rgba(0,0,0,0.35)] sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative w-full lg:flex-1">
              <div className={`pointer-events-none absolute inset-y-0 ${isRTL ? 'right-4' : 'left-4'} flex items-center`}>
                <Search className="h-5 w-5 text-[#a35f13] dark:text-[#f2c66f]" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={t('menu.searchPlaceholder')}
                className={`h-14 w-full rounded-2xl border border-[#e8c985] bg-white/90 ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} text-sm font-medium text-[#4b2a13] shadow-[0_8px_24px_rgba(129,80,19,0.08)] transition-all duration-200 placeholder:text-[#9b7750] focus:border-[#c97a2b] focus:outline-none focus:ring-4 focus:ring-[#f8d58a]/60 dark:border-[#6b4a24] dark:bg-[#241a11] dark:text-[#f9e7c2] dark:placeholder:text-[#b79a6f]`}
              />
            </div>

            <div className="relative lg:w-[240px]">
              <select
                value={sortOrder}
                onChange={(event) => handleSortOrderChange(event.target.value as 'default' | 'priceAsc' | 'priceDesc')}
                className="h-14 w-full appearance-none rounded-2xl border border-[#e8c985] bg-[#fffaf2] px-4 pr-10 text-sm font-medium text-[#4b2a13] shadow-[0_8px_24px_rgba(129,80,19,0.08)] transition focus:border-[#c97a2b] focus:outline-none focus:ring-4 focus:ring-[#f8d58a]/60 dark:border-[#6b4a24] dark:bg-[#241a11] dark:text-[#f9e7c2]"
              >
                <option value="default">{t('menu.sortDefault')}</option>
                <option value="priceAsc">{t('menu.sortPriceAsc')}</option>
                <option value="priceDesc">{t('menu.sortPriceDesc')}</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a35f13] dark:text-[#f2c66f]" />
            </div>
          </div>
        </div>

        {/* Products Display */}
        {productsLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <Tabs defaultValue={visibleMenuCategories[0].id} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              {visibleMenuCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {visibleMenuCategories.map((category) => {
              const categoryProducts = getCategoryProducts(category.dataKey);
              const displayProducts = category.id === 'cakes'
                ? [...staticPastryProducts, ...categoryProducts]
                : category.id === 'crepes'
                  ? [...staticCrepeProducts, ...categoryProducts]
                  : category.id === 'gaufres'
                    ? [...staticWaffleProducts, ...categoryProducts]
                    : category.id === 'tartesGlace'
                      ? [...staticIceTartProducts, ...categoryProducts]
                      : categoryProducts;

              const filteredProducts = displayProducts.filter((product: any) => {
                if (!searchTerm.trim()) return true;
                return getSearchText(product).includes(searchTerm.trim().toLowerCase());
              });

              const sortedProducts =
                sortOrder === 'default'
                  ? filteredProducts
                  : [...filteredProducts].sort((a: any, b: any) => {
                      const priceA = getPriceValue(a.price || '');
                      const priceB = getPriceValue(b.price || '');
                      return sortOrder === 'priceAsc' ? priceA - priceB : priceB - priceA;
                    });

              return (
                <TabsContent key={category.id} value={category.id}>
                  {sortedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sortedProducts.map((product: any, idx: number) => {
                        const productName = product.name || getProductName(product);
                        const productDescription = product.description || getProductDescription(product);
                        const productImage = product.image;
                        const productPrice = product.price;

                        return (
                          <div
                            key={idx}
                            className="card-product stagger-item p-6"
                          >
                            {productImage ? (
                              <div className="mb-4 overflow-hidden rounded-md bg-muted/40">
                                <button
                                  type="button"
                                  onClick={() => openImageZoom(productImage)}
                                  className="group block w-full overflow-hidden rounded-md"
                                >
                                  <img
                                    src={productImage}
                                    alt={productName}
                                    className="h-48 w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                  />
                                </button>
                              </div>
                            ) : null}
                            <h3 className="font-display text-xl font-bold text-foreground mb-2">
                              {productName}
                            </h3>
                            {productDescription ? (
                              <p className="text-muted-foreground mb-2 text-sm">
                                {productDescription}
                              </p>
                            ) : null}
                            {productPrice ? (
                              <p className="font-semibold text-primary mb-4">
                                {productPrice}
                              </p>
                            ) : null}
                            {product.isExclusive === 1 && (
                              <p className="text-primary font-semibold mb-4 text-xs flex items-center gap-1">
                                <Star className="h-4 w-4" />
                                {t('menu.exclusive')}
                              </p>
                            )}
                            {(category.id === 'cakes' || category.id === 'crepes' || category.id === 'gaufres' || category.id === 'tartesGlace') && (
                              <Button
                                onClick={() => navigate('/order')}
                                className="btn-primary w-full"
                              >
                                <Cake className="h-4 w-4 mr-2" />
                                {t('nav.order')}
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">
                        {t('menu.noProducts')}
                      </p>
                    </div>
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        )}

        {selectedImage ? (
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 transition-opacity duration-200 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
            onClick={handleCloseImageZoom}
          >
            <div
              className={`relative max-h-[90vh] max-w-[95vw] transition-all duration-200 ${isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseImageZoom}
                className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-xl text-white shadow-lg transition hover:bg-black/90"
                aria-label="Close image"
              >
                ×
              </button>
              <img
                src={selectedImage}
                alt="Expanded product"
                className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
