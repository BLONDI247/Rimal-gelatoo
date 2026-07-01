import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEV8_5qOqvCzGFJFj-R1OZS2XbujBE5TAACXy8AAvQD0VUZ1anO_slFPzwE.png')`,
            backgroundAttachment: 'fixed',
            backgroundSize: 'cover',
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 container px-4 text-center text-white animate-fade-in">
          <div className="flex flex-col items-center justify-center gap-4">
            <h1 className="font-display text-5xl md:text-7xl font-bold drop-shadow-lg">
              {t('hero.slogan')}
            </h1>
            <p className="text-lg md:text-2xl drop-shadow-md">
              {t('hero.subtitle')}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 sm:mt-12 w-full">
            <Button
              onClick={() => navigate('/order')}
              className="btn-primary text-base sm:text-lg px-6 py-5 sm:px-8 sm:py-6 w-full sm:w-auto"
            >
              {t('hero.orderNow')}
            </Button>
            <Button
              onClick={() => navigate('/branches')}
              variant="outline"
              className="text-base sm:text-lg px-6 py-5 sm:px-8 sm:py-6 bg-white/20 text-white border-white hover:bg-white/30 w-full sm:w-auto"
            >
              {t('hero.exploreBranches')}
            </Button>
          </div>
          <div className="flex justify-center mt-4">
            <Button
              onClick={() => navigate('/menu')}
              variant="outline"
              className="text-base sm:text-lg px-6 py-5 sm:px-8 sm:py-6 bg-white/20 text-white border-white hover:bg-white/30 w-full sm:w-auto"
            >
              {t('nav.menu')}
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <p className="text-sm uppercase tracking-[0.35em] text-primary mb-4">{t('home.videos.title')}</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            {t('home.videos.subtitle')}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_90px_-40px_rgba(0,0,0,0.75)]">
            <div className="relative overflow-hidden rounded-[2rem] bg-black">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
              >
                <source src="https://res.cloudinary.com/zrr0pyl3/video/upload/v1782832066/video_swruat.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-[0.35em] text-primary">{t('home.videos.card1.label')}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{t('home.videos.card1.title')}</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {t('home.videos.card1.text')}
              </p>
            </div>
          </article>

          <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_90px_-40px_rgba(0,0,0,0.75)]">
            <div className="relative overflow-hidden rounded-[2rem] bg-black">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
              >
                <source src="https://res.cloudinary.com/zrr0pyl3/video/upload/v1782832201/%D9%85%D8%A7_%D8%AA%D8%B1%D8%A7%D9%87_%D8%A8%D8%B9%D9%8A%D9%86%D9%8A%D9%83_%D9%85%D8%AC%D8%B1%D8%AF_%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9_%D8%A7%D9%94%D9%85%D8%A7_%D8%A7%D9%84%D8%AD%D9%82%D9%8A%D9%82%D8%A9_%D9%81%D8%AA%D9%8F%D9%83%D8%AA%D8%B4%D9%81_%D8%A8%D8%A7%D9%84%D8%AA%D8%B0%D9%88%D9%82_artisanglacier_dessertsgourmands_bucheg_cahroh.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-[0.35em] text-primary">{t('home.videos.card2.label')}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{t('home.videos.card2.title')}</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {t('home.videos.card2.text')}
              </p>
            </div>
          </article>

          <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_90px_-40px_rgba(0,0,0,0.75)]">
            <div className="relative overflow-hidden rounded-[2rem] bg-black">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
              >
                <source src="https://res.cloudinary.com/zrr0pyl3/video/upload/v1782832226/%D9%84%D9%83%D9%84_%D9%85%D9%86%D8%A7_%D8%B7%D8%B1%D9%8A%D9%82%D8%AA%D9%87_%D9%85%D8%B9_%D8%A7%D9%94%D9%83%D9%84_%D9%84%D8%A8%D8%B1%D9%8A%D9%86%D9%83%D9%84%D8%B3%D9%88%D8%A7%D9%83%D9%8A%D8%AF_%D8%B7%D8%B1%D9%8A%D9%82%D8%A9_%D8%B1%D9%85%D8%A7%D9%84_%D8%AC%D9%8A%D9%84%D8%A7%D8%B7%D9%88_%D8%BA%D9%8A%D8%B1%D8%A8%D8%B1%D9%8A%D9%86%D9%83%D9%84%D8%B3_%D9%81%D8%A7%D9%86%D9%8A%D9%84%D8%A7_%D8%A8%D9%8A%D8%B3%D8%B7%D8%A7%D8%AC%D9%85%D8%B2%D9%8A%D8%AC_%D8%A8%D9%8A%D9%86_%D8%A7%D9%84%D9%82%D8%B1%D9%85%D8%B4%D8%A9_%D9%88_eccgqm.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-[0.35em] text-primary">{t('home.videos.card3.label')}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{t('home.videos.card3.title')}</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {t('home.videos.card3.text')}
              </p>
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </div>
  );
}
