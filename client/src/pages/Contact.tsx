import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useTranslation } from 'react-i18next';
import CustomerMessageForm from "@/components/CustomerMessageForm";
import { SEOHead } from "@/components/SEOHead";
import { WHATSAPP_CHAT_URL, WHATSAPP_QR_CODE_SRC } from "@/lib/whatsapp";
import { useLocation } from "wouter";

export default function Contact() {
  const { t } = useTranslation();
  const [location] = useLocation();
  // A part number carried from the method-selection page pre-fills the inquiry.
  const partNumber = new URLSearchParams(location.split("?")[1] || "").get("part")?.trim() || undefined;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/contact" url="/contact" />
      <div className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">{t('home.contact_title')}</h1>
          <p className="text-lg text-muted-foreground">
            {t('home.contact_subtitle')}
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>{t('home.contact_email_title')}</CardTitle>
                <CardDescription>{t('home.contact_email_desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href="mailto:sofia@rowellhplc.com" className="text-primary font-medium hover:underline">
                  sofia@rowellhplc.com
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>{t('home.contact_phone_title')}</CardTitle>
                <CardDescription>{t('home.contact_phone_desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href="tel:+862157852663" className="text-primary font-medium hover:underline">
                  +86 21 5785 2663
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>{t('home.contact_whatsapp_title')}</CardTitle>
                <CardDescription>{t('home.contact_whatsapp_desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm">{t('contact.whatsapp_instruction')}</p>
                  {/* The QR image is 319x335: pinning it to a square box would
                      stretch the modules. The anchor keeps the code clickable on
                      phones, where scanning a screen is not possible. */}
                  <a
                    href={WHATSAPP_CHAT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('whatsapp.aria')}
                    className="block w-fit rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <img
                      src={WHATSAPP_QR_CODE_SRC}
                      alt={t('whatsapp.qr_alt')}
                      width={319}
                      height={335}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-[176px]"
                    />
                  </a>
                  <Button asChild className="w-full bg-green-500 text-white hover:bg-green-600 sm:w-auto">
                    <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      {t('whatsapp.open')}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>{t('home.contact_address_title')}</CardTitle>
                <CardDescription>{t('home.contact_address_desc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-primary font-medium">{t('home.contact_address')}</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Inquiry Form */}
          <div>
            <CustomerMessageForm 
              type="inquiry"
              productPartNumber={partNumber}
              title={t('contact.quick_inquiry_title')}
              description={t('contact.quick_inquiry_desc')}
            />
          </div>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{t('contact.business_hours')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('contact.weekday')}:</span>
                  <span className="font-medium">{t('contact.weekday_hours')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('contact.weekend')}:</span>
                  <span className="font-medium">{t('contact.weekend_hours')}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
