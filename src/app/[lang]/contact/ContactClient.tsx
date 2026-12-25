"use client";

import { motion, MotionProps } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Check } from "lucide-react";
import { useState, ComponentType } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TurnstileWidget } from "@/components/common/TurnstileWidget";
import { FormPrivacyNotice } from "@/components/privacy/FormPrivacyNotice";
import { ConsentGatedMap } from "@/components/privacy/ConsentGatedMap";

interface ContactInfoItem {
    type: string;
    title: string;
    details: string;
    emails?: string[];
    subtext: string;
}

interface ContactPageData {
    hero: {
        label: string;
        title: string;
        description: string;
        bgImage: string;
    };
    info: {
        title: string;
        items: ContactInfoItem[];
    };
    form: {
        label: string;
        title: string;
        description: string;
    };
    benefits: {
        title: string;
        items: string[];
    };
}

interface ContactFormFields {
    fullName?: string;
    fullNamePlaceholder?: string;
    email?: string;
    emailPlaceholder?: string;
    phone?: string;
    phonePlaceholder?: string;
    productType?: string;
    productTypes?: Record<string, string>;
    quantity?: string;
    quantityPlaceholder?: string;
    destination?: string;
    destinationPlaceholder?: string;
    message?: string;
    messagePlaceholder?: string;
    submit?: string;
    sending?: string;
}

interface ContactDictionary {
    hero?: Partial<ContactPageData['hero']>;
    info?: Partial<ContactPageData['info']>;
    form?: Partial<ContactPageData['form']>;
    benefits?: Partial<ContactPageData['benefits']>;
    formFields?: ContactFormFields;
    success?: Partial<{ title: string; message: string; button: string }>;
    map?: Partial<{ city: string; address: string }>;
}

interface ContactClientProps {
    data: ContactPageData;
    dict: ContactDictionary;
}

type IconComponent = ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
    email: Mail,
    phone: Phone,
    address: MapPin,
    hours: Clock,
};

export default function ContactClient({ data, dict }: ContactClientProps) {
    const pathname = usePathname();
    const lang = pathname?.startsWith("/fr") ? "fr" : pathname?.startsWith("/ar") ? "ar" : "en";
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
        type: "Organic Virgin",
        liters: "",
        destination: "",
        message: ""
    });

    const fadeInUp: MotionProps = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6, ease: "easeOut" }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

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
                    product: "General Inquiry",
                    formType: "general",
                    turnstileToken,
                    website: honeypot,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to send message');
            }

            setIsSuccess(true);
            setTurnstileToken("");
            setTurnstileReset(prev => prev + 1);
            setFormData({
                name: "",
                email: "",
                phone: "",
                type: "Organic Virgin",
                liters: "",
                destination: "",
                message: ""
            });

            // Reset success message after 5 seconds
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (error) {
            console.error('Error submitting form:', error);
            setTurnstileToken("");
            setTurnstileReset(prev => prev + 1);
            setErrorMsg(error instanceof Error ? error.message : 'Failed to send message. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Merge data with translations if available
    const formFields: ContactFormFields = dict.formFields ?? {};

    const content = {
        hero: { ...data.hero, ...dict.hero },
        info: { ...data.info, ...dict.info },
        form: { ...data.form, ...dict.form },
        benefits: { ...data.benefits, ...dict.benefits },
        formFields,
        success: dict.success || {},
        map: dict.map || {}
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={content.hero.bgImage || "/images/contact/bulk-ingredients.webp"}
                        alt="Contact Hero"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    <div className="absolute inset-0 bg-linear-to-r from-secondary/70 via-secondary/60 to-secondary/40" />
                </div>

                <div className="container-main relative z-10 py-16 md:py-22">
                    <motion.div
                        className="text-center max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block text-bronze font-semibold text-sm uppercase tracking-wider mb-4">
                            {content.hero.label}
                        </span>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            {content.hero.title}
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                            {content.hero.description}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 md:py-14 bg-muted/50">
                <div className="container-main">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {content.info.items.map((info: ContactInfoItem, index: number) => {
                            const Icon = iconMap[info.type] || Mail;
                            return (
                                <motion.div
                                    key={info.title}
                                    className="bg-card rounded-xl p-6 text-center shadow-sm border border-border hover:shadow-md transition-all duration-300"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <Icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                                        {info.title}
                                    </h3>
                                    {info.type === "email" ? (
                                        <div className="flex flex-col gap-1 items-center">
                                            {Array.from(
                                                new Set([
                                                    ...(info.emails || []),
                                                    info.details,
                                                    "orders@moroccanorganica.com",
                                                    "contact@moroccanorganica.com",
                                                ].filter(Boolean))
                                            ).map((email) => (
                                                <a
                                                    key={email}
                                                    href={`mailto:${email.trim()}`}
                                                    className="text-sm text-foreground font-medium hover:text-primary hover:underline break-all"
                                                >
                                                    {email}
                                                </a>
                                            ))}
                                        </div>
                                    ) : info.type === "phone" ? (
                                        <a
                                            href={`tel:${info.details.replace(/[^\d+]/g, "")}`}
                                            className="text-foreground font-medium hover:text-primary hover:underline inline-block"
                                            dir="ltr"
                                        >
                                            {info.details}
                                        </a>
                                    ) : (
                                        <p className="text-foreground font-medium">{info.details}</p>
                                    )}
                                    <p className="text-sm text-muted-foreground mt-1">{info.subtext}</p>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-12 md:py-14 bg-background">
                <div className="container-main">
                    <div className="text-center mb-6 md:mb-8">
                        <h2 className="text-3xl md:text-4xl font-black text-primary tracking-wide">
                            GET IN TOUCH
                        </h2>
                        <p className="mt-3 text-base md:text-lg text-muted-foreground">
                            wholesale suppliers of organic cosmetic products | Organica Group
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                        {/* Form */}
                        <motion.div {...fadeInUp}>
                            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                                {content.form.label}
                            </span>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                                {content.form.title}
                            </h2>
                            <p className="text-muted-foreground mb-8">
                                {content.form.description}
                            </p>

                            {isSuccess ? (
                                <motion.div
                                    className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{content.success.title || "Message Sent!"}</h3>
                                    <p className="text-muted-foreground">{content.success.message || "Thank you for your inquiry. We'll get back to you within 24 hours."}</p>
                                    <Button
                                        onClick={() => setIsSuccess(false)}
                                        variant="outline"
                                        className="mt-6 rounded-full"
                                    >
                                        {content.success.button || "Send Another Message"}
                                    </Button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">{content.formFields.fullName || "Full Name *"}</Label>
                                            <Input
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                placeholder={content.formFields.fullNamePlaceholder || "John Doe"}
                                                required
                                                className="bg-muted border-border focus:border-primary rounded-xl h-12"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">{content.formFields.email || "Email Address *"}</Label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder={content.formFields.emailPlaceholder || "john@company.com"}
                                                required
                                                className="bg-muted border-border focus:border-primary rounded-xl h-12"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">{content.formFields.phone || "Phone Number"}</Label>
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                placeholder={content.formFields.phonePlaceholder || "+1 (555) 000-0000"}
                                                className="bg-muted border-border focus:border-primary rounded-xl h-12"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="type">{content.formFields.productType || "Product Type"}</Label>
                                            <select
                                                id="type"
                                                name="type"
                                                value={formData.type}
                                                onChange={handleInputChange}
                                                className="flex h-12 w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm ring-offset-background focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <option value="Organic Virgin">{content.formFields.productTypes?.["Organic Virgin"] || "Organic Virgin"}</option>
                                                <option value="Deodorized">{content.formFields.productTypes?.["Deodorized"] || "Deodorized"}</option>
                                                <option value="Culinary">{content.formFields.productTypes?.["Culinary"] || "Culinary"}</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="liters">{content.formFields.quantity || "Quantity (Liters)"}</Label>
                                            <Input
                                                id="liters"
                                                name="liters"
                                                type="number"
                                                value={formData.liters}
                                                onChange={handleInputChange}
                                                placeholder={content.formFields.quantityPlaceholder || "Liters"}
                                                required
                                                className="bg-muted border-border focus:border-primary rounded-xl h-12"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="destination">{content.formFields.destination || "Destination"}</Label>
                                            <Input
                                                id="destination"
                                                name="destination"
                                                value={formData.destination}
                                                onChange={handleInputChange}
                                                placeholder={content.formFields.destinationPlaceholder || "Country / City"}
                                                required
                                                className="bg-muted border-border focus:border-primary rounded-xl h-12"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message">{content.formFields.message || "Your Message *"}</Label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder={content.formFields.messagePlaceholder || "Tell us about your requirements..."}
                                            rows={6}
                                            required
                                            className="bg-muted border-border focus:border-primary resize-none rounded-2xl p-4"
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
                                    />

                                    {errorMsg && (
                                        <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                                    )}

                                    <FormPrivacyNotice lang={lang} variant="inquiry" />

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full sm:w-auto px-10 py-7 bg-bronze hover:bg-bronze-dark text-white font-semibold text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        {isSubmitting ? (
                                            content.formFields.sending || "Sending..."
                                        ) : (
                                            <>
                                                {content.formFields.submit || "Send Message"}
                                                <Send className="ml-2 w-5 h-5" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        {/* Map / Info Side */}
                        <motion.div
                            className="lg:sticky lg:top-32"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="bg-muted/50 rounded-2xl p-8 border border-border mb-8">
                                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                                    {content.benefits.title}
                                </h3>
                                <ul className="space-y-4">
                                    {content.benefits.items.map((item: string, index: number) => (
                                        <li key={index} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-bronze" />
                                            <span className="text-muted-foreground">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Quick Location Card */}
                            <div className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm p-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-serif text-lg font-semibold text-foreground">
                                            {content.map.city || "Marrakech 40150, Morocco"}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {content.map.address || "JW8W+XC8, Rue El Bayrouni, Marrakech 40150, Morocco"}
                                        </p>
                                    </div>
                                </div>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%2C+Rue+El+Bayrouni%2C+Marrakech+40150%2C+Morocco"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                                >
                                    Open in Google Maps
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Interactive Google Maps Section */}
            <section className="py-12 md:py-16 bg-muted/40 border-t border-border">
                <div className="container-main">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                        <div>
                            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-bronze mb-2">
                                <MapPin className="w-4 h-4" />
                                {content.map.city || "Marrakech 40150, Morocco"}
                            </span>
                            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                                {content.map.address || "JW8W+XC8, Rue El Bayrouni, Marrakech 40150, Morocco"}
                            </h2>
                        </div>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%2C+Rue+El+Bayrouni%2C+Marrakech+40150%2C+Morocco"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/25 bg-white text-primary text-sm font-semibold hover:border-primary transition-colors self-start sm:self-auto"
                        >
                            <MapPin className="w-4 h-4" />
                            Google Maps
                        </a>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden border border-border shadow-md bg-white h-[380px] md:h-[450px]">
                        <ConsentGatedMap
                            lang={lang}
                            title="Moroccan Organica — JW8W+XC8, Rue El Bayrouni, Marrakech 40150"
                            embedSrc="https://www.google.com/maps?q=JW8W%2BXC8%2C+Rue+El+Bayrouni%2C+Marrakech+40150%2C+Morocco&output=embed"
                            externalHref="https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%2C+Rue+El+Bayrouni%2C+Marrakech+40150%2C+Morocco"
                            addressLabel={content.map.address || "JW8W+XC8, Rue El Bayrouni, Marrakech 40150, Morocco"}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
