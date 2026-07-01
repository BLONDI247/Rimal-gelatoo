import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function Contact() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const isArabic = language === 'ar';
  const isRTL = isArabic ? 'rtl' : 'ltr';

  const translations = {
    en: {
      title: 'Contact Us',
      subtitle: 'We\'d love to hear from you',
      phone: 'Phone',
      email: 'Email',
      location: 'Location',
      whatsapp: 'WhatsApp',
      chatWithUs: 'Chat with us',
      name: 'Name',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      subject: 'Subject',
      message: 'Message',
      sendMessage: 'Send Message',
      yourName: 'Your name',
      yourEmail: 'your@email.com',
      yourPhone: '+212 XXX XXX XXX',
      yourSubject: 'What is this about?',
      yourMessage: 'Your message...',
      messageSent: 'Message sent successfully! We\'ll get back to you soon.',
      fillAllFields: 'Please fill in all required fields',
      invalidEmail: 'Please enter a valid email address'
    },
    ar: {
      title: 'اتصل بنا',
      subtitle: 'نود أن نسمع منك',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      location: 'الموقع',
      whatsapp: 'واتساب',
      chatWithUs: 'تحدث معنا',
      name: 'الاسم',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      subject: 'الموضوع',
      message: 'الرسالة',
      sendMessage: 'إرسال الرسالة',
      yourName: 'اسمك',
      yourEmail: 'بريدك@البريد.com',
      yourPhone: '+212 XXX XXX XXX',
      yourSubject: 'ما موضوع الرسالة؟',
      yourMessage: 'رسالتك...',
      messageSent: 'تم إرسال الرسالة بنجاح! سنرد عليك قريباً.',
      fillAllFields: 'يرجى ملء جميع الحقول المطلوبة',
      invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح'
    },
    fr: {
      title: 'Nous Contacter',
      subtitle: 'Nous aimerions vous entendre',
      phone: 'Téléphone',
      email: 'Email',
      location: 'Localisation',
      whatsapp: 'WhatsApp',
      chatWithUs: 'Discutez avec nous',
      name: 'Nom',
      emailLabel: 'Email',
      phoneLabel: 'Téléphone',
      subject: 'Sujet',
      message: 'Message',
      sendMessage: 'Envoyer le message',
      yourName: 'Votre nom',
      yourEmail: 'votre@email.com',
      yourPhone: '+212 XXX XXX XXX',
      yourSubject: 'De quoi s\'agit-il?',
      yourMessage: 'Votre message...',
      messageSent: 'Message envoyé avec succès! Nous vous répondrons bientôt.',
      fillAllFields: 'Veuillez remplir tous les champs requis',
      invalidEmail: 'Veuillez entrer une adresse e-mail valide'
    }
  };

  const localT = translations[language as keyof typeof translations] || translations.en;
  const submitMessage = trpc.contact.submitMessage.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error(localT.fillAllFields);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error(localT.invalidEmail);
      return;
    }

    try {
      const result = await submitMessage.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject,
        message: formData.message,
      });

      if (result.success) {
        toast.success(localT.messageSent);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error('Error sending message:', error);
    }
  };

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up">
            <div className="card-product p-6">
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{localT.phone}</h3>
                  <span className="text-primary">
                    0698868891
                  </span>
                </div>
              </div>
            </div>

            <div className="card-product p-6">
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{localT.email}</h3>
                  <p className="text-muted-foreground text-sm">
                    {isArabic ? 'سنرد عليك قريباً' : 'We\'ll get back to you soon'}
                  </p>
                </div>
              </div>
            </div>

            <div className="card-product p-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{localT.location}</h3>
                  <p className="text-muted-foreground">
                    Tetouan, Morocco
                  </p>
                </div>
              </div>
            </div>

            <div className="card-product p-6">
              <div className="flex items-start gap-4">
                <MessageSquare className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{localT.whatsapp}</h3>
                  <a href="https://wa.me/212667801178" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {localT.chatWithUs}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-product p-8 animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {localT.name}
                </label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={localT.yourName}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {localT.emailLabel}
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={localT.yourEmail}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {localT.phoneLabel}
                </label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={localT.yourPhone}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {localT.subject}
                </label>
                <Input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder={localT.yourSubject}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {localT.message}
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={localT.yourMessage}
                  rows={4}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={submitMessage.isPending}
                className="btn-primary w-full"
              >
                {submitMessage.isPending ? 'Sending...' : localT.sendMessage}
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
