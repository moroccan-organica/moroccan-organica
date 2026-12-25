"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, PackageCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { TurnstileWidget } from "@/components/common/TurnstileWidget";
import { FormPrivacyNotice } from "@/components/privacy/FormPrivacyNotice";

interface QuoteFormProps {
    lang: string;
    productName: string;
    slug?: string;
}

const copy = {
    en: {
        title: "Get Quick Quote",
        minOrder: "Minimum order: 5L / 5kg",
        name: "Your Name",
        email: "Email",
        phone: "Phone",
        productType: "Product Type",
        quantity: "Quantity",
        liters: "Liters / Kg",
        destination: "Destination (Country/City)",
        message: "Your Message",
        send: "Send Request",
        submitting: "Sending...",
        successTitle: "Quote Request Sent!",
        successMessage: "We'll get back to you with a quote within 24 hours.",
        sendAnother: "Send Another Request"
    },
    ar: {
        title: "طلب عرض سعر سريع",
        minOrder: "الحد الأدنى للطلب: 5 لتر / 5 كيلو",
        name: "الاسم الكريم",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        productType: "نوع المنتج",
        quantity: "الكمية",
        liters: "لتر / كيلو",
        destination: "وجهة الشحن (الدولة/المدينة)",
        message: "رسالتك",
        send: "إرسال الطلب",
        submitting: "جاري الإرسال...",
        successTitle: "تم إرسال الطب!",
        successMessage: "سنتواصل معك بعرض السعر خلال 24 ساعة.",
        sendAnother: "إرسال طلب آخر"
    },
    fr: {
        title: "OBTENIR UN DEVIS",
        minOrder: "Commande minimum : 5L / 5kg",
        name: "Votre Nom",
        email: "Email",
        phone: "Téléphone",
        productType: "Type de Produit",
        quantity: "Quantité",
        liters: "Litres / Kg / Unités",
        destination: "Destination (Pays/Ville)",
        message: "Votre Message",
        send: "ENVOYER",
        submitting: "ENVOI...",
        successTitle: "Demande de devis envoyée !",
        successMessage: "Nous vous répondrons avec un devis sous 24 heures.",
        sendAnother: "Envoyer une autre demande"
    }
} as const;

export function WholesaleQuoteForm({ lang, productName, slug }: QuoteFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileReset, setTurnstileReset] = useState(0);
    const [honeypot, setHoneypot] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        type: productName,
        liters: "",
        destination: "",
        message: "",
    });

    const isKessa =
        Boolean(slug && slug.toLowerCase().includes('kessa')) ||
        productName.toLowerCase().includes('kessa') ||
        productName.toLowerCase().includes('gant') ||
        productName.includes('كيسة');

    const t = (copy as any)[lang] || copy.en;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
            setErrorMsg("Please complete the security verification before submitting.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    product: productName,
                    formType: "quote",
                    turnstileToken,
                    website: honeypot,
                }),
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.error || 'Failed to send message');
            }

            setIsSuccess(true);
            setTurnstileToken("");
            setTurnstileReset(prev => prev + 1);
            setFormData({
                name: "",
                email: "",
                phone: "",
                type: productName,
                liters: "",
                destination: "",
                message: "",
            });
        } catch (error) {
            console.error('Error submitting form:', error);
            setTurnstileToken("");
            setTurnstileReset(prev => prev + 1);
            setErrorMsg(error instanceof Error ? error.message : 'Failed to send message. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (isSuccess) {
        return (
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <PackageCheck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{t.successTitle}</h3>
                <p className="text-sm text-muted-foreground mb-4">{t.successMessage}</p>
                <Button
                    onClick={() => setIsSuccess(false)}
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                >
                    {t.sendAnother}
                </Button>
            </div>
        );
    }

    return (
        <div className="bg-card rounded-2xl p-8 shadow-card border border-emerald-50 sticky top-24">
            <h3 className="text-xl font-semibold text-foreground mb-6">{t.title}</h3>

            <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl mb-6">
                <p className="text-rose-600 text-[10px] uppercase font-bold tracking-[0.2em] text-center">
                    {t.minOrder}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-xs font-semibold text-emerald-900">{t.name}</Label>
                    <Input
                        id="name"
                        name="name"
                        placeholder={t.name}
                        className="bg-background border-emerald-100/50"
                        required
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs font-semibold text-emerald-900">{t.email}</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder={t.email}
                            className="bg-background border-emerald-100/50"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-xs font-semibold text-emerald-900">{t.phone}</Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder={t.phone}
                            className="bg-background border-emerald-100/50"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5 min-w-0">
                        <Label htmlFor="type" className="text-xs font-semibold text-emerald-900">{t.productType}</Label>
                        <select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="block h-10 w-full truncate rounded-md border border-emerald-100/50 bg-background px-3 py-2 text-xs sm:text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <option value={productName}>{productName}</option>
                            {!isKessa && <option value="Organic Virgin">Organic Virgin</option>}
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="liters" className="text-xs font-semibold text-emerald-900">{t.quantity}</Label>
                        <Input
                            id="liters"
                            name="liters"
                            type="text"
                            placeholder={t.liters}
                            required
                            value={formData.liters}
                            onChange={handleChange}
                            className="bg-background border-emerald-100/50"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="destination" className="text-xs font-semibold text-emerald-900">{t.destination}</Label>
                    <Input
                        id="destination"
                        name="destination"
                        placeholder={t.destination}
                        required
                        value={formData.destination}
                        onChange={handleChange}
                        className="bg-background border-emerald-100/50"
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-xs font-semibold text-emerald-900">{t.message}</Label>
                    <Textarea
                        id="message"
                        name="message"
                        placeholder={t.message}
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-background border-emerald-100/50 resize-none"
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

                {errorMsg && (
                    <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                )}

                <FormPrivacyNotice lang={lang} variant="inquiry" />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-accent w-full py-3 rounded-xl font-bold transition-all hover:opacity-90 disabled:opacity-70 flex items-center justify-center gap-2 shadow-sm"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {t.submitting}
                        </>
                    ) : (
                        <>
                            {t.send}
                            <Send className="w-4 h-4" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
