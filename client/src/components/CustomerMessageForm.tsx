import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useTranslation } from 'react-i18next';
import { buildInquiryContext } from "@shared/seoInquiry";

interface CustomerMessageFormProps {
  type?: 'inquiry' | 'message' | 'quote_request';
  productId?: string;
  productName?: string;
  productPartNumber?: string;
  casNumber?: string;
  specification?: string;
  title?: string;
  description?: string;
}

export default function CustomerMessageForm({ 
  type = 'message',
  productId, 
  productName,
  productPartNumber,
  casNumber,
  specification,
  title = "Method-based inquiry",
  description = "Tell us what you're separating — analyte, matrix, instrument. We return the part number."
}: CustomerMessageFormProps) {
  const { t } = useTranslation();
  const formId = useId();
  const inquiryContext = buildInquiryContext({
    partNumber: productPartNumber || productId,
    name: productName,
    casNumber,
    specification,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    destinationCountry: "",
    analyte: "",
    matrix: "",
    instrument: "",
    currentColumn: "",
    message: inquiryContext,
  });

  useEffect(() => {
    setFormData((current) => ({ ...current, message: inquiryContext }));
  }, [inquiryContext]);

  /** Method four elements (Quimaapii-style intake) merged into the message body. */
  const buildMethodBlock = () => {
    const parts: string[] = [];
    const add = (label: string, value: string) => {
      const v = value.trim();
      if (v) parts.push(`${label}: ${v}`);
    };
    add("Analyte / separation target", formData.analyte);
    add("Sample matrix", formData.matrix);
    add("Instrument + detector", formData.instrument);
    add("Current column or method no.", formData.currentColumn);
    return parts.length ? `Method details:\n${parts.join("\n")}\n\n` : "";
  };

  const createMessageMutation = trpc.messages.create.useMutation({
    onSuccess: () => {
      toast.success(t(type === 'message' ? 'contact.message_success' : 'contact.inquiry_success'));
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        destinationCountry: "",
        analyte: "",
        matrix: "",
        instrument: "",
        currentColumn: "",
        message: inquiryContext,
      });
    },
    onError: (error) => {
      toast.error(error.message || t(type === 'message' ? 'contact.message_error' : 'contact.inquiry_error'));
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.destinationCountry.trim() || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    const normalizedDestination = formData.destinationCountry.trim().toLowerCase().replace(/\s+/g, " ");
    const mainlandChinaDestinations = new Set(["china", "mainland china", "people's republic of china", "prc", "中国", "中国大陆"]);
    if (mainlandChinaDestinations.has(normalizedDestination)) {
      toast.error("ROWELL does not serve mainland China.");
      return;
    }

    createMessageMutation.mutate({
      type,
      name: formData.name,
      email: formData.email,
      company: formData.company,
      phone: formData.phone,
      productId: productId,
      productName: productName,
      productPartNumber,
      message: `${buildMethodBlock()}${formData.message}\n\nDestination country/region: ${formData.destinationCountry.trim()}`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" aria-busy={createMessageMutation.isPending}>
          {(productId || productPartNumber || productName || casNumber || specification) && (
            <div className="p-3 bg-blue-50 rounded-md text-sm">
              <span className="font-medium">Product: </span>
              <span className="text-muted-foreground">
                {productPartNumber || productId}{productName && ` - ${productName}`}
                {casNumber && <span className="block">CAS: {casNumber}</span>}
                {specification && <span className="block">Specification: {specification}</span>}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`${formId}-name`}>{t('contact.name_label')}</Label>
                <Input
                  id={`${formId}-name`}
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                placeholder={t('contact.name_placeholder')}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor={`${formId}-email`}>{t('contact.email_label')}</Label>
              <Input
                id={`${formId}-email`}
                type="email"
                autoComplete="email"
                placeholder={t('contact.email_placeholder')}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`${formId}-company`}>{t('contact.company_label')}</Label>
                <Input
                  id={`${formId}-company`}
                  type="text"
                  autoComplete="organization"
                  maxLength={255}
                placeholder={t('contact.company_placeholder')}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor={`${formId}-phone`}>{t('contact.phone_label')}</Label>
                <Input
                  id={`${formId}-phone`}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={50}
                placeholder={t('contact.phone_placeholder')}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label htmlFor={`${formId}-destination`}>Destination country/region *</Label>
            <Input
              id={`${formId}-destination`}
              type="text"
              autoComplete="country-name"
              maxLength={100}
              placeholder="Country or region where the products will be used"
              value={formData.destinationCountry}
              onChange={(e) => setFormData({ ...formData, destinationCountry: e.target.value })}
              required
            />
          </div>

          {/* Method four elements — tell us what you're separating, we return the P/N. */}
          <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-4 space-y-3">
            <p className="text-sm font-medium text-blue-900">
              Method details (optional) — tell us what you're separating, we return the P/N.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor={`${formId}-analyte`} className="text-xs">Analyte / separation target</Label>
                <Input
                  id={`${formId}-analyte`}
                  type="text"
                  maxLength={200}
                  placeholder="e.g. PFAS, caffeine, parabens"
                  value={formData.analyte}
                  onChange={(e) => setFormData({ ...formData, analyte: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-matrix`} className="text-xs">Sample matrix</Label>
                <Input
                  id={`${formId}-matrix`}
                  type="text"
                  maxLength={200}
                  placeholder="e.g. serum, drinking water, food extract"
                  value={formData.matrix}
                  onChange={(e) => setFormData({ ...formData, matrix: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-instrument`} className="text-xs">Instrument + detector</Label>
                <Input
                  id={`${formId}-instrument`}
                  type="text"
                  maxLength={200}
                  placeholder="e.g. HPLC-DAD, UHPLC-MS/MS, GC-FID"
                  value={formData.instrument}
                  onChange={(e) => setFormData({ ...formData, instrument: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-current-column`} className="text-xs">Current column or method no.</Label>
                <Input
                  id={`${formId}-current-column`}
                  type="text"
                  maxLength={200}
                  placeholder="e.g. C18 2.1×100 mm 1.7 µm, or USP <621>"
                  value={formData.currentColumn}
                  onChange={(e) => setFormData({ ...formData, currentColumn: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor={`${formId}-message`}>{t('contact.message_label')}</Label>
            <Textarea
              id={`${formId}-message`}
              placeholder={t('contact.message_placeholder')}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              minLength={10}
              maxLength={1000}
              required
            />
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <span className="font-medium">{t('contact.reminder_title')}:</span> {t('contact.reminder_message')}
            </p>
            <p className="mt-1 text-xs text-blue-800">Do not include sensitive personal, payment, or instrument-login information.</p>
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={createMessageMutation.isPending}
            data-conversion-action="general_inquiry_submit"
          >
            <Send className="w-4 h-4 mr-2" />
            {createMessageMutation.isPending ? t('contact.sending') : t('contact.send_button')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
