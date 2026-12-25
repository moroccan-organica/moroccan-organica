"use client";

import React, { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { VerifiedBadgeIcon } from "@/components/common/VerifiedBadgeIcon";
import { TurnstileWidget } from "@/components/common/TurnstileWidget";
import { FormPrivacyNotice } from "@/components/privacy/FormPrivacyNotice";

interface FreeSampleFormProps {
  lang: string;
}

const FORM_COPY = {
  en: {
    title: "Request Your Wholesale Sample Kit",
    subtitle: "Tell us which organic Moroccan ingredients your brand wants to test. Our Marrakech export team responds within 24 hours.",
    name: "Full Name *",
    company: "Company / Brand Name *",
    email: "Business Email *",
    phone: "Phone / WhatsApp",
    country: "Destination Country *",
    volume: "Estimated Order Volume",
    volumeOptions: ["Sample Kit Evaluation", "50 – 500 Pieces (Private Label)", "5 L – 50 L Bulk", "50 L – 200 L+ Bulk Export"],
    productsLabel: "Select Products to Sample",
    samplePolicyHint: "Note: Up to 4 samples are free (shipping paid by client). More than 4 samples are billed to the client.",
    sampleOverLimitWarning: "You selected more than 4 samples — additional samples beyond 4 will be billed to the client.",
    products: ["Organic Argan Oil", "Prickly Pear Seed Oil", "Moroccan Black Soap (Beldi)", "Rhassoul Clay Powder", "Damask Rose Water", "Blue Nila Powder"],
    notes: "Additional Notes (packaging, certifications needed, target market)",
    submit: "Submit Sample Request",
    sending: "Sending Request...",
    successTitle: "Sample Request Received!",
    successBody: "Thank you. Our Marrakech export team has received your sample request and will send shipping & kit options within 24 hours.",
    whatsappCta: "Fast-Track on WhatsApp",
    error: "Something went wrong. Please try again or contact us on WhatsApp.",
  },
  fr: {
    title: "Demandez Votre Kit d'Échantillons Grossiste",
    subtitle: "Indiquez les ingrédients marocains bio que votre marque souhaite tester. Notre équipe export à Marrakech répond sous 24h.",
    name: "Nom complet *",
    company: "Société / Marque *",
    email: "E-mail professionnel *",
    phone: "Téléphone / WhatsApp",
    country: "Pays de destination *",
    volume: "Volume estimé",
    volumeOptions: ["Évaluation Kit Échantillons", "50 – 500 pièces (Marque Blanche)", "5 L – 50 L Vrac", "50 L – 200 L+ Export Vrac"],
    productsLabel: "Sélectionnez les produits à tester",
    samplePolicyHint: "Note : Jusqu'à 4 échantillons sont gratuits (port à la charge du client). Au-delà de 4 échantillons, les échantillons supplémentaires sont facturés au client.",
    sampleOverLimitWarning: "Vous avez sélectionné plus de 4 échantillons — les échantillons au-delà de 4 seront facturés au client.",
    products: ["Huile d'Argan Bio", "Huile de Figue de Barbarie", "Savon Noir Marocain", "Argile Ghassoul", "Eau de Rose de Damas", "Poudre de Nila Bleu"],
    notes: "Notes complémentaires (conditionnement, certificats COA/MSDS, marché cible)",
    submit: "Envoyer la demande d'échantillon",
    sending: "Envoi en cours...",
    successTitle: "Demande d'échantillon reçue !",
    successBody: "Merci. Notre équipe export à Marrakech vous répondra sous 24h avec les options d'expédition de votre kit.",
    whatsappCta: "Accélérer via WhatsApp",
    error: "Une erreur est survenue. Veuillez réessayer ou nous contacter sur WhatsApp.",
  },
  ar: {
    title: "اطلب حزمة عينات الجملة والعلامة الخاصة",
    subtitle: "اختر المنتجات المغربية العضوية التي ترغب علامتك التجارية في اختبارها. يرد فريق التصدير لدينا في مراكش خلال 24 ساعة.",
    name: "الاسم الكامل *",
    company: "اسم الشركة / العلامة التجارية *",
    email: "البريد الإلكتروني المهني *",
    phone: "رقم الهاتف / واتساب",
    country: "بلد الوجهة *",
    volume: "حجم الطلب المتوقع",
    volumeOptions: ["حزمة عينات للتقييم", "50 – 500 قطعة (علامة خاصة)", "5 – 50 لتر بالجملة", "50 – 200+ لتر تصدير جملة"],
    productsLabel: "اختر المنتجات المطلوبة في العينة",
    samplePolicyHint: "ملاحظة: حتى 4 عينات مجانية (مع تحمل العميل لتكلفة الشحن). إذا تجاوز العدد 4 عينات يتم احتساب العينات الإضافية على العميل.",
    sampleOverLimitWarning: "لقد اخترت أكثر من 4 عينات — سيتم احتساب تكلفة العينات الإضافية (ما فوق 4) على العميل.",
    products: ["زيت الأركان العضوي", "زيت بذور التين الشوكي", "الصابون البلدي المغربي", "طين الغاسول المغربي", "ماء الورد الدمشقي", "بودرة النيلة الزرقاء"],
    notes: "ملاحظات إضافية (التعبئة، شهادات COA/MSDS المطلوبة، السوق المستهدف)",
    submit: "إرسال طلب العينة",
    sending: "جاري الإرسال...",
    successTitle: "تم استلام طلب العينة بنجاح!",
    successBody: "شكراً لتواصلك معنا. سيتواصل معك فريق التصدير لدينا في مراكش خلال 24 ساعة بتفاصيل الشحن وحزمة العينات.",
    whatsappCta: "تواصل سريع عبر واتساب",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى أو مراسلتنا عبر واتساب.",
  },
} as const;

export function FreeSampleForm({ lang }: FreeSampleFormProps) {
  const t = FORM_COPY[(lang as keyof typeof FORM_COPY)] || FORM_COPY.en;
  const isRTL = lang === "ar";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [volume, setVolume] = useState<string>(t.volumeOptions[0]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([t.products[0]]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [honeypot, setHoneypot] = useState("");

  const toggleProduct = (prod: string) => {
    setSelectedProducts((prev) =>
      prev.includes(prod) ? prev.filter((p) => p !== prod) : [...prev, prod]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMsg("Please complete the security verification before submitting.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${name} (${company})`,
          email,
          phone,
          formType: "quote",
          product: selectedProducts.join(", ") || "Sample Kit",
          quantity: volume,
          destination: country,
          message: `FREE SAMPLE REQUEST\nCompany: ${company}\nCountry: ${country}\nEstimated Volume: ${volume}\nProducts: ${selectedProducts.join(", ")}\nNotes: ${notes || "None"}`,
          turnstileToken,
          website: honeypot,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed");
      setTurnstileToken("");
      setTurnstileReset((prev) => prev + 1);
      setSubmitted(true);
    } catch (err) {
      setTurnstileToken("");
      setTurnstileReset((prev) => prev + 1);
      setErrorMsg(err instanceof Error && err.message !== "Failed" ? err.message : t.error);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/212648273228?text=${encodeURIComponent(
    `Hello Moroccan Organica, I would like to request a B2B sample kit (${selectedProducts.join(", ")}).`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
        <VerifiedBadgeIcon className="w-12 h-12 mx-auto" />
        <h3 className="font-serif text-2xl font-bold text-[#14332a]">{t.successTitle}</h3>
        <p className="text-slate-700 max-w-lg mx-auto">{t.successBody}</p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#20BA5A] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          {t.whatsappCta}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      dir={isRTL ? "rtl" : "ltr"}
      className="rounded-2xl bg-white border border-slate-200 p-6 md:p-10 shadow-sm space-y-6"
    >
      <div>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#14332a] mb-2">
          {t.title}
        </h2>
        <p className="text-slate-600 text-sm md:text-base">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.name}</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.company}</label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.email}</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.phone}</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.country}</label>
          <input
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.volume}</label>
          <select
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#14332a]"
          >
            {t.volumeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-slate-700 mb-1.5">{t.productsLabel}</span>
        <p className={`text-xs mb-3 font-medium ${selectedProducts.length > 4 ? "text-amber-800 bg-amber-50 border border-amber-300 rounded-lg px-3 py-2" : "text-slate-500"}`}>
          {selectedProducts.length > 4 ? t.sampleOverLimitWarning : t.samplePolicyHint}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {t.products.map((prod) => {
            const active = selectedProducts.includes(prod);
            return (
              <button
                key={prod}
                type="button"
                onClick={() => toggleProduct(prod)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? "bg-[#14332a] text-white border-[#14332a]"
                    : "bg-slate-50 text-slate-700 border-slate-300 hover:border-[#14332a]"
                }`}
              >
                {prod}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.notes}</label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14332a]"
        />
      </div>

      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <TurnstileWidget
        onVerify={setTurnstileToken}
        onExpire={() => setTurnstileToken("")}
        onError={() => setTurnstileToken("")}
        resetSignal={turnstileReset}
        lang={lang}
      />

      {errorMsg && <p className="text-sm text-red-600 font-medium">{errorMsg}</p>}

      <FormPrivacyNotice lang={lang} variant="inquiry" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#b87717] hover:bg-[#9f6512] text-white font-bold text-sm md:text-base transition-colors disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {submitting ? t.sending : t.submit}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#14332a]/25 text-[#14332a] font-semibold text-sm hover:border-[#14332a] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          {t.whatsappCta}
        </a>
      </div>
    </form>
  );
}
