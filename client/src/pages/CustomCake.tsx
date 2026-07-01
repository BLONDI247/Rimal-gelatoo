import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

export default function CustomCake() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    pickupDate: '',
    size: 'medium',
    flavor: 'chocolate',
    message: '',
    designImage: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData({ ...formData, designImage: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.pickupDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Custom cake order submitted! We will contact you to confirm.');
    
    setFormData({
      fullName: '',
      phone: '',
      pickupDate: '',
      size: 'medium',
      flavor: 'chocolate',
      message: '',
      designImage: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 container py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            {t('cake.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            Create your perfect custom gelato cake
          </p>
        </div>

        <div className="max-w-2xl mx-auto card-product p-8 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('order.fullName')} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('order.phone')} *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="+212 XXX XXX XXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t('cake.pickupDate')} *
              </label>
              <input
                type="date"
                required
                value={formData.pickupDate}
                onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('cake.size')}
                </label>
                <select
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                >
                  <option value="small">Small (4-6 servings)</option>
                  <option value="medium">Medium (8-10 servings)</option>
                  <option value="large">Large (12-15 servings)</option>
                  <option value="xlarge">Extra Large (16+ servings)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('cake.flavor')}
                </label>
                <select
                  value={formData.flavor}
                  onChange={(e) => setFormData({ ...formData, flavor: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                >
                  <option value="chocolate">Chocolate</option>
                  <option value="vanilla">Vanilla</option>
                  <option value="pistachio">Pistachio</option>
                  <option value="hazelnut">Hazelnut</option>
                  <option value="strawberry">Strawberry</option>
                  <option value="mixed">Mixed Flavors</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t('cake.message')}
              </label>
              <input
                type="text"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                placeholder="e.g., Happy Birthday Sarah!"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {t('cake.uploadDesign')}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
              {formData.designImage && (
                <p className="text-sm text-primary mt-2">
                  ✓ {formData.designImage.name} selected
                </p>
              )}
            </div>

            <div className="bg-secondary/30 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> Our team will contact you to discuss your custom cake design and confirm the final price.
              </p>
            </div>

            <Button type="submit" className="btn-primary w-full text-lg py-6">
              {t('order.submit')}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
