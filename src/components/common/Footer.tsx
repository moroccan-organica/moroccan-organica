"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Mail,
    MapPin,
    Phone,
    ChevronDown,
    ChevronUp,
    ChevronRight,
    ChevronLeft,
    CreditCard,
    Truck,
    SlidersHorizontal,
    type LucideProps,
} from "lucide-react";
import { getLocalizedHref } from "@/lib/utils";
import { useConsent } from "@/components/privacy/ConsentProvider";

type LinkItem = { href: string; name: string };

type FooterContent = {
    newsletter: { title: string; description: string; placeholder: string; button: string };
    about: { title: string; description: string };
    contact: { phone: string; email: string; emails?: string[]; address: string; factory?: string };
    links: {
        blog: { title: string; items: LinkItem[] };
        policy: { title: string; items: LinkItem[] };
        products: { title: string; items: LinkItem[] };
    };
    partners: { transport: string; payment: string };
    rights: string;
};

const FacebookIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14-2.8 0-4.632 1.6-4.632 4.757V9.5h-3.2v4h3.2v9h4.8v-9z" />
    </svg>
);

const InstagramIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
);

const LinkedinIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

const PinterestIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 2.663 9.603 6.706 11.775-.093-.998-.177-2.525.038-3.61.196-.986 1.267-5.368 1.267-5.368s-.323-.645-.323-1.6c0-1.503.869-2.626 1.951-2.626.92 0 1.365.69 1.365 1.517 0 .925-.589 2.311-.892 3.595-.253 1.075.539 1.95 1.6 1.95 1.921 0 3.397-2.025 3.397-4.945 0-2.583-1.859-4.388-4.512-4.388-3.072 0-4.876 2.305-4.876 4.69 0 .928.357 1.921.803 2.459.088.107.1.2.074.364-.081.336-.262 1.064-.297 1.213-.047.202-.159.245-.366.148-1.366-.636-2.218-2.636-2.218-4.244 0-3.456 2.513-6.629 7.245-6.629 3.804 0 6.762 2.712 6.762 6.336 0 3.781-2.385 6.824-5.694 6.824-1.112 0-2.156-.577-2.513-1.258l-.684 2.6c-.248.948-.918 2.136-1.368 2.862 1.042.31 2.152.479 3.297.479 6.643 0 12.03-5.365 12.03-11.987C24.033 5.367 18.654 0 12.017 0z" />
    </svg>
);

const TikTokIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const XIcon = (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const footerLabels: Record<
    string,
    {
        showMore: (count: number) => string;
        showLess: string;
        viewAll: string;
        subscribed: string;
        newsletterConsent: string;
        privacyPolicy: string;
        legalHeading: string;
        supportHeading: string;
        cookiePolicy: string;
        legalNotice: string;
        returnRefund: string;
        manageCookies: string;
    }
> = {
    en: {
        showMore: (count) => `+ Show more (${count})`,
        showLess: "- Show less",
        viewAll: "View all wholesale products →",
        subscribed: "Thank you for subscribing!",
        newsletterConsent:
            "I agree to receive occasional product updates and wholesale offers from ORGANICA GROUP. I can unsubscribe at any time.",
        privacyPolicy: "Privacy Policy",
        legalHeading: "Legal",
        supportHeading: "Customer Support",
        cookiePolicy: "Cookie Policy",
        legalNotice: "Legal Notice",
        returnRefund: "Returns & Refunds",
        manageCookies: "Manage Cookies",
    },
    fr: {
        showMore: (count) => `+ Afficher plus (${count})`,
        showLess: "- Afficher moins",
        viewAll: "Voir tous les produits en gros →",
        subscribed: "Merci pour votre inscription !",
        newsletterConsent:
            "J'accepte de recevoir occasionnellement les actualités et offres commerciales d'ORGANICA GROUP. Désinscription possible à tout moment.",
        privacyPolicy: "Politique de confidentialité",
        legalHeading: "Informations légales",
        supportHeading: "Support client",
        cookiePolicy: "Politique de cookies",
        legalNotice: "Mentions légales",
        returnRefund: "Retours & Remboursements",
        manageCookies: "Gérer les cookies",
    },
    ar: {
        showMore: (count) => `+ عرض المزيد (${count})`,
        showLess: "- عرض أقل",
        viewAll: "عرض جميع منتجات الجملة ←",
        subscribed: "شكراً لاشتراكك معنا!",
        newsletterConsent:
            "أوافق على تلقي النشرات والعروض التجارية من ORGANICA GROUP، ويمكنني إلغاء الاشتراك في أي وقت.",
        privacyPolicy: "سياسة الخصوصية",
        legalHeading: "قانوني",
        supportHeading: "دعم العملاء",
        cookiePolicy: "سياسة ملفات تعريف الارتباط",
        legalNotice: "الإشعار القانوني",
        returnRefund: "الإرجاع والاسترداد",
        manageCookies: "إدارة ملفات تعريف الارتباط",
    },
};

const Footer = ({
    dict,
    lang,
    topProducts = [],
}: {
    dict: FooterContent | { footer?: FooterContent };
    lang: string;
    topProducts?: { title: string; slug: string }[];
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [newsletterConsent, setNewsletterConsent] = useState(false);
    const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
    const { openPreferences } = useConsent();

    const INITIAL_COUNT = 7;
    const isRTL = lang === "ar";
    const content = (dict as { footer?: FooterContent }).footer ?? (dict as FooterContent);

    const productLinks =
        topProducts.length > 0
            ? topProducts.map((p) => ({ name: p.title, href: `/organica/${p.slug}` }))
            : content.links.products.items;

    const filteredProducts = productLinks.filter((item: LinkItem) => item.href && item.href !== "#");
    const hasMoreProducts = filteredProducts.length > INITIAL_COUNT;
    const remainingCount = filteredProducts.length - INITIAL_COUNT;
    const displayedProducts = isExpanded ? filteredProducts : filteredProducts.slice(0, INITIAL_COUNT);
    const currentLabels = footerLabels[lang] || footerLabels.en;

    const contactEmails = Array.from(
        new Set(
            [
                ...(content.contact.emails || []),
                content.contact.email,
                "orders@moroccanorganica.com",
                "contact@moroccanorganica.com",
            ].filter(Boolean)
        )
    );

    const socialLinks = [
        { icon: FacebookIcon, href: "https://www.facebook.com/moroccanorganica/", label: "Facebook" },
        { icon: XIcon, href: "https://x.com/morocanorganica", label: "X (Twitter)" },
        { icon: PinterestIcon, href: "https://www.pinterest.com/moroccanorganicproducts/", label: "Pinterest" },
        { icon: InstagramIcon, href: "https://www.instagram.com/moroccanorganic/", label: "Instagram" },
        { icon: LinkedinIcon, href: "https://www.linkedin.com/in/organicamoroccanorganica/", label: "LinkedIn" },
        { icon: TikTokIcon, href: "https://www.tiktok.com/@moroccanbeauty_shop", label: "TikTok" },
    ];

    const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!newsletterEmail.trim() || !newsletterConsent) return;
        setNewsletterSubmitted(true);
        setNewsletterEmail("");
        setNewsletterConsent(false);
    };

    const NavArrow = isRTL ? ChevronLeft : ChevronRight;

    return (
        <footer
            dir={isRTL ? "rtl" : "ltr"}
            className="site-footer relative isolate text-[#F7F8EF] rounded-t-[28px] sm:rounded-t-[40px] lg:rounded-t-[48px] pt-10 sm:pt-12 pb-20 md:pb-6 overflow-hidden"
            style={{
                background: `
                    radial-gradient(ellipse at 20% 5%, rgba(100, 135, 68, 0.28), transparent 40%),
                    radial-gradient(ellipse at 50% 85%, rgba(100, 135, 68, 0.30), transparent 45%),
                    radial-gradient(ellipse at 100% 40%, rgba(61, 96, 51, 0.25), transparent 40%),
                    linear-gradient(135deg, #102D1C 0%, #153820 50%, #20492C 100%)
                `,
            }}
        >
            {/* Top-Right Botanical Leaves */}
            <img
                src="/images/catalog-botanical-bottom-right.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{ width: "clamp(90px, 14vw, 210px)" }}
                className="pointer-events-none select-none absolute top-0 -right-2 z-0 h-auto object-contain opacity-80"
            />

            {/* Bottom-Left Argan Nuts & Botanical Leaves */}
            <img
                src="/images/shop-botanical-top-right.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{ width: "clamp(100px, 16vw, 240px)" }}
                className="pointer-events-none select-none absolute bottom-24 sm:bottom-14 -left-2 z-0 h-auto object-contain opacity-85 scale-x-[-1]"
            />

            {/* Subtle Bottom Golden & Green Decorative Waves */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 160"
                preserveAspectRatio="none"
                className="pointer-events-none select-none absolute bottom-12 left-0 w-full h-24 sm:h-32 z-0 opacity-85"
            >
                <defs>
                    <linearGradient id="footerGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(221, 182, 77, 0.08)" />
                        <stop offset="30%" stopColor="rgba(242, 215, 139, 0.55)" />
                        <stop offset="70%" stopColor="rgba(221, 182, 77, 0.5)" />
                        <stop offset="100%" stopColor="rgba(221, 182, 77, 0.08)" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,110 C320,65 620,145 960,95 C1180,62 1340,95 1440,80 L1440,160 L0,160 Z"
                    fill="rgba(61, 96, 51, 0.22)"
                />
                <path
                    d="M0,115 C320,68 620,145 960,98 C1180,65 1340,95 1440,82"
                    fill="none"
                    stroke="url(#footerGoldWave)"
                    strokeWidth="1.5"
                />
            </svg>

            <div className="container-main relative z-10">
                {/* 1. Top Horizontal Newsletter Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-8 mb-8">
                    {/* Original MoroccanOrganica Logo + Vertical Golden Separator */}
                    <div className="flex items-center gap-5 shrink-0">
                        <Link prefetch={false}
                            href={getLocalizedHref("/", lang)}
                            className="inline-flex items-center cursor-pointer"
                            aria-label="Moroccan Organica Home"
                        >
                            <Image
                                src="/images/logo.webp"
                                alt="Moroccan Organica"
                                title="Moroccan Organica - Production & export"
                                width={220}
                                height={52}
                                className="h-10 sm:h-11 w-auto max-w-[215px] object-contain"
                            />
                        </Link>
                        <span
                            aria-hidden="true"
                            className="hidden lg:block w-px h-10 bg-gradient-to-b from-transparent via-[#DDB64D]/65 to-transparent"
                        />
                    </div>

                    {/* Weekly Newsletter Heading & Description */}
                    <div className="text-center lg:text-left rtl:lg:text-right max-w-md">
                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F7F8EF] mb-1">
                            {content.newsletter.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#DCE5D7]/85 italic">
                            {content.newsletter.description}
                        </p>
                    </div>

                    {/* Email Input + Golden Subscribe Button */}
                    <div className="w-full max-w-md lg:w-auto lg:min-w-[380px]">
                        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5">
                            <div className="relative grow">
                                <Mail
                                    aria-hidden="true"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DDB64D]"
                                />
                                <input
                                    type="email"
                                    required
                                    value={newsletterEmail}
                                    onChange={(e) => {
                                        setNewsletterEmail(e.target.value);
                                        if (newsletterSubmitted) setNewsletterSubmitted(false);
                                    }}
                                    placeholder={content.newsletter.placeholder}
                                    aria-label={content.newsletter.placeholder}
                                    className="w-full bg-[#102D1C]/65 border border-[#DDB64D]/45 rounded-full py-2.5 pl-11 pr-4 focus:outline-none focus:border-[#DDB64D] focus:ring-2 focus:ring-[#DDB64D]/25 transition-all text-sm text-[#F7F8EF] placeholder:text-[#DCE5D7]/55"
                                />
                            </div>
                            <button
                                type="submit"
                                className="px-7 py-2.5 rounded-full font-bold text-sm text-[#102D1C] whitespace-nowrap shadow-md hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                style={{
                                    background: "linear-gradient(135deg, #F2D78B 0%, #DDB64D 55%, #C89B2B 100%)",
                                }}
                            >
                                {content.newsletter.button}
                            </button>
                        </form>
                        <label className="mt-2.5 flex items-start gap-2 text-[11px] leading-snug text-[#DCE5D7]/80 cursor-pointer">
                            <input
                                type="checkbox"
                                required
                                checked={newsletterConsent}
                                onChange={(e) => setNewsletterConsent(e.target.checked)}
                                className="mt-0.5 h-3.5 w-3.5 rounded border-[#DDB64D]/60 accent-[#DDB64D] shrink-0 cursor-pointer"
                            />
                            <span>
                                {currentLabels.newsletterConsent}{" "}
                                <Link
                                    prefetch={false}
                                    href={getLocalizedHref("/organica/privacy-policy", lang)}
                                    className="underline text-[#F2D78B] hover:text-white"
                                >
                                    {currentLabels.privacyPolicy}
                                </Link>
                                .
                            </span>
                        </label>
                        {newsletterSubmitted && (
                            <p className="mt-2 text-xs text-[#F2D78B] text-center sm:text-left" role="status">
                                {currentLabels.subscribed}
                            </p>
                        )}
                    </div>
                </div>

                {/* Thin Golden Horizontal Separator */}
                <div
                    aria-hidden="true"
                    className="h-px w-full mb-9 bg-gradient-to-r from-transparent via-[#DDB64D]/55 to-transparent"
                />

                {/* 2. Main 5-Column Layout (About/Contact | [Blog, Policy, Our Products + World Map] | Payment/Partners/Google Play) */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_minmax(0,3.2fr)_1.35fr] gap-8 xl:gap-9 items-start mb-10">
                    {/* Column 1: About Us & Contact Panel */}
                    <div className="text-center sm:text-left rtl:sm:text-right">
                        <h3 className="text-[#F7F8EF] font-serif text-base font-bold mb-4 uppercase tracking-wider relative inline-block">
                            <Link prefetch={false}
                                href={getLocalizedHref("/organica/about-organica-group-sarl", lang)}
                                className="hover:text-[#F2D78B] transition-colors"
                            >
                                {content.about.title}
                            </Link>
                            <span
                                aria-hidden="true"
                                className="block mt-1.5 h-px w-12 bg-[#DDB64D] mx-auto sm:mx-0"
                            />
                        </h3>
                        <p className="text-xs leading-relaxed mb-5 italic text-[#DCE5D7]/90">
                            {content.about.description}
                        </p>

                        {/* Premium Contact Information Panel */}
                        <div className="p-4 rounded-2xl bg-[#102D1C]/55 border border-[#DDB64D]/35 divide-y divide-[#DDB64D]/20 shadow-md text-left rtl:text-right max-w-sm mx-auto sm:mx-0">
                            <a
                                href={`tel:${content.contact.phone.replace(/[^\d+]/g, "")}`}
                                className="flex items-center gap-3 pb-3 hover:text-[#F2D78B] transition-colors group"
                            >
                                <span className="w-7 h-7 rounded-full bg-[#DDB64D]/15 border border-[#DDB64D]/40 flex items-center justify-center shrink-0">
                                    <Phone className="w-3.5 h-3.5 text-[#DDB64D]" />
                                </span>
                                <span className="text-xs font-semibold text-[#F7F8EF] group-hover:text-[#F2D78B]" dir="ltr">
                                    {content.contact.phone}
                                </span>
                            </a>

                            <div className="flex items-start gap-3 py-3">
                                <span className="w-7 h-7 rounded-full bg-[#DDB64D]/15 border border-[#DDB64D]/40 flex items-center justify-center shrink-0 mt-0.5">
                                    <Mail className="w-3.5 h-3.5 text-[#DDB64D]" />
                                </span>
                                <div className="flex flex-col gap-1 min-w-0">
                                    {contactEmails.map((email) => (
                                        <a
                                            key={email}
                                            href={`mailto:${email.trim()}`}
                                            className="text-[11px] xl:text-xs text-[#DCE5D7] hover:text-[#F2D78B] transition-colors hover:underline break-words"
                                        >
                                            {email}
                                        </a>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-3">
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%2C+Rue+El+Bayrouni%2C+Marrakech+40150%2C+Morocco"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 hover:text-[#F2D78B] transition-colors group"
                                >
                                    <span className="w-7 h-7 rounded-full bg-[#DDB64D]/15 border border-[#DDB64D]/40 flex items-center justify-center shrink-0 mt-0.5">
                                        <MapPin className="w-3.5 h-3.5 text-[#DDB64D]" />
                                    </span>
                                    <p className="text-[11px] leading-snug text-[#DCE5D7]/90 group-hover:text-[#F2D78B]">
                                        {content.contact.address}
                                    </p>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Columns 2, 3, 4 + Central Export World Map Below */}
                    <div className="flex flex-col">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 xl:gap-8 items-start text-center sm:text-left rtl:sm:text-right">
                            {/* Column 2: Blog */}
                            <div>
                                <h3 className="text-[#F7F8EF] font-serif text-base font-bold mb-4 uppercase tracking-wider inline-block">
                                    {content.links.blog.title}
                                    <span
                                        aria-hidden="true"
                                        className="block mt-1.5 h-px w-10 bg-[#DDB64D] mx-auto sm:mx-0"
                                    />
                                </h3>
                                <ul className="space-y-2">
                                    {content.links.blog.items
                                        .filter((item: LinkItem) => item.href && item.href !== "#")
                                        .map((item: LinkItem, i: number) => (
                                            <li key={i}>
                                                <Link prefetch={false}
                                                    href={getLocalizedHref(item.href, lang)}
                                                    className="group text-xs text-[#DCE5D7]/85 hover:text-[#F2D78B] transition-colors duration-200 inline-flex items-start justify-center sm:justify-start gap-1.5 italic"
                                                >
                                                    <NavArrow className="w-3.5 h-3.5 text-[#DDB64D] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                                                    <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                </ul>
                            </div>

                            {/* Column 3: Legal & Customer Support */}
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-[#F7F8EF] font-serif text-base font-bold mb-3 uppercase tracking-wider inline-block">
                                        {currentLabels.legalHeading}
                                        <span
                                            aria-hidden="true"
                                            className="block mt-1.5 h-px w-10 bg-[#DDB64D] mx-auto sm:mx-0"
                                        />
                                    </h3>
                                    <ul className="space-y-2">
                                        {[
                                            {
                                                name:
                                                    content.links.policy.items.find((x) =>
                                                        x.href.includes("privacy-policy")
                                                    )?.name || currentLabels.privacyPolicy,
                                                href: "/organica/privacy-policy",
                                            },
                                            { name: currentLabels.cookiePolicy, href: "/organica/cookie-policy" },
                                            {
                                                name:
                                                    content.links.policy.items.find((x) =>
                                                        x.href.includes("terms-conditions")
                                                    )?.name || "Terms & Conditions",
                                                href: "/organica/terms-conditions",
                                            },
                                            { name: currentLabels.legalNotice, href: "/organica/legal-notice" },
                                        ].map((item) => (
                                            <li key={item.href}>
                                                <Link
                                                    prefetch={false}
                                                    href={getLocalizedHref(item.href, lang)}
                                                    className="group text-xs text-[#DCE5D7]/85 hover:text-[#F2D78B] transition-colors duration-200 inline-flex items-start justify-center sm:justify-start gap-1.5 italic"
                                                >
                                                    <NavArrow className="w-3.5 h-3.5 text-[#DDB64D] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                                                    <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-[#F7F8EF] font-serif text-sm font-bold mb-3 uppercase tracking-wider inline-block">
                                        {currentLabels.supportHeading}
                                        <span
                                            aria-hidden="true"
                                            className="block mt-1.5 h-px w-8 bg-[#DDB64D]/80 mx-auto sm:mx-0"
                                        />
                                    </h3>
                                    <ul className="space-y-2">
                                        {content.links.policy.items
                                            .filter(
                                                (item: LinkItem) =>
                                                    item.href &&
                                                    item.href !== "#" &&
                                                    !item.href.includes("privacy-policy") &&
                                                    !item.href.includes("terms-conditions")
                                            )
                                            .map((item: LinkItem, i: number) => (
                                                <li key={i}>
                                                    <Link
                                                        prefetch={false}
                                                        href={getLocalizedHref(item.href, lang)}
                                                        className="group text-xs text-[#DCE5D7]/85 hover:text-[#F2D78B] transition-colors duration-200 inline-flex items-start justify-center sm:justify-start gap-1.5 italic"
                                                    >
                                                        <NavArrow className="w-3.5 h-3.5 text-[#DDB64D] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                                                        <span>{item.name}</span>
                                                    </Link>
                                                </li>
                                            ))}
                                        <li>
                                            <Link
                                                prefetch={false}
                                                href={getLocalizedHref("/organica/return-refund-policy", lang)}
                                                className="group text-xs text-[#DCE5D7]/85 hover:text-[#F2D78B] transition-colors duration-200 inline-flex items-start justify-center sm:justify-start gap-1.5 italic"
                                            >
                                                <NavArrow className="w-3.5 h-3.5 text-[#DDB64D] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                                                <span>{currentLabels.returnRefund}</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <button
                                                type="button"
                                                onClick={openPreferences}
                                                data-testid="footer-manage-cookies"
                                                className="group text-xs font-semibold text-[#F2D78B] hover:text-white transition-colors duration-200 inline-flex items-center justify-center sm:justify-start gap-1.5 cursor-pointer"
                                            >
                                                <SlidersHorizontal className="w-3.5 h-3.5 text-[#DDB64D] shrink-0" aria-hidden="true" />
                                                <span>{currentLabels.manageCookies}</span>
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Column 4: Our Products */}
                            <div>
                                <h3 className="text-[#F7F8EF] font-serif text-base font-bold mb-4 uppercase tracking-wider inline-block">
                                    {content.links.products.title}
                                    <span
                                        aria-hidden="true"
                                        className="block mt-1.5 h-px w-10 bg-[#DDB64D] mx-auto sm:mx-0"
                                    />
                                </h3>
                                <ul className="space-y-2 mb-3">
                                    {displayedProducts.map((item: LinkItem, i: number) => (
                                        <li key={i}>
                                            <Link prefetch={false}
                                                href={getLocalizedHref(item.href, lang)}
                                                className="group text-xs text-[#DCE5D7]/85 hover:text-[#F2D78B] transition-colors duration-200 inline-flex items-start justify-center sm:justify-start gap-1.5 italic"
                                            >
                                                <NavArrow className="w-3.5 h-3.5 text-[#DDB64D] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                                                <span className="line-clamp-1 text-left rtl:text-right">{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                {hasMoreProducts && (
                                    <div className="flex flex-col items-center sm:items-start gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsExpanded((prev) => !prev)}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2D78B] hover:text-[#FFF2C6] py-1.5 px-3.5 rounded-full bg-[#102D1C]/65 hover:bg-[#102D1C]/85 border border-[#DDB64D]/45 transition-all duration-200 cursor-pointer"
                                            aria-expanded={isExpanded}
                                        >
                                            <span>
                                                {isExpanded
                                                    ? currentLabels.showLess
                                                    : currentLabels.showMore(remainingCount)}
                                            </span>
                                            {isExpanded ? (
                                                <ChevronUp className="w-3.5 h-3.5" />
                                            ) : (
                                                <ChevronDown className="w-3.5 h-3.5" />
                                            )}
                                        </button>

                                        <Link prefetch={false}
                                            href={getLocalizedHref("/wholesale-of-moroccan-skincare", lang)}
                                            className="text-[11px] text-[#DCE5D7]/80 hover:text-[#F2D78B] transition-colors underline-offset-2 hover:underline inline-flex items-center gap-1"
                                        >
                                            {currentLabels.viewAll}
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* International Export World Map (Natural Flow Below 3 Center Columns) */}
                        <div className="mt-8 pt-2 text-center lg:-translate-x-10 xl:-translate-x-14 rtl:lg:translate-x-10 rtl:xl:translate-x-14">
                            <img
                                src="/images/footer/footer-global-export-map.webp"
                                alt="MoroccanOrganica Global Export Map"
                                loading="lazy"
                                className="footer-export-map w-full max-w-[760px] h-auto object-contain mx-auto block pointer-events-none select-none"
                            />
                            <div className="mt-3 flex items-center justify-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#DDB64D]/70"
                                />
                                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#F2D78B]">
                                    GLOBAL EXPORTER
                                </p>
                                <span
                                    aria-hidden="true"
                                    className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#DDB64D]/70"
                                />
                            </div>
                            <p className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#DCE5D7]/85">
                                OF MOROCCAN ORGANIC COSMETICS &amp; NATURAL OILS
                            </p>
                        </div>
                    </div>

                    {/* Column 5: Payment Methods, Our Partners & Google Play */}
                    <div className="space-y-4 max-w-sm mx-auto lg:max-w-none w-full">
                        {/* Payment Methods Panel */}
                        <div className="p-4 rounded-2xl bg-[#102D1C]/55 border border-[#DDB64D]/35 shadow-md">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#DDB64D]/20">
                                <CreditCard className="w-4 h-4 text-[#DDB64D] shrink-0" />
                                <h3 className="text-xs font-serif font-bold uppercase tracking-wider text-[#F7F8EF]">
                                    {content.partners.payment}
                                </h3>
                            </div>
                            <div className="space-y-2.5 bg-white/95 rounded-xl p-2.5">
                                <Image
                                    src="/images/footer/payment.webp"
                                    alt="paypal"
                                    title="Secure Payment Methods - PayPal"
                                    width={640}
                                    height={160}
                                    className="w-full h-auto object-contain"
                                />
                                <Image
                                    src="/images/footer/stripe-secure-payment.webp"
                                    alt="stripe"
                                    title="Secure Payment Methods - Stripe"
                                    width={640}
                                    height={160}
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                        </div>

                        {/* Our Partners Panel */}
                        <div className="p-4 rounded-2xl bg-[#102D1C]/55 border border-[#DDB64D]/35 shadow-md">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#DDB64D]/20">
                                <Truck className="w-4 h-4 text-[#DDB64D] shrink-0" />
                                <h3 className="text-xs font-serif font-bold uppercase tracking-wider text-[#F7F8EF]">
                                    {content.partners.transport}
                                </h3>
                            </div>
                            <div className="bg-white/95 rounded-xl p-2.5">
                                <Image
                                    src="/images/footer/transport-partner.webp"
                                    alt="transport-partner"
                                    title="Moroccan Organica Shipping Partners"
                                    width={640}
                                    height={160}
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                        </div>

                        {/* Google Play Section */}
                        <Link prefetch={false}
                            href="https://play.google.com/store/apps/details?id=com.moroccanorganica.argan.oil"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center p-2.5 rounded-2xl bg-[#102D1C]/55 border border-[#DDB64D]/35 hover:border-[#DDB64D]/75 transition-all hover:-translate-y-0.5 shadow-md"
                        >
                            <Image
                                src="/images/footer/google-play.webp"
                                alt="google play"
                                title="Download Moroccan Organica App on Google Play"
                                width={260}
                                height={90}
                                className="h-14 sm:h-16 w-auto object-contain"
                            />
                        </Link>
                    </div>
                </div>

                {/* Thin Golden Divider Above Bottom Bar */}
                <div
                    aria-hidden="true"
                    className="h-px w-full mb-5 bg-gradient-to-r from-transparent via-[#DDB64D]/50 to-transparent"
                />

                {/* 3. Copyright, Manage Cookies and Social Media Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
                        <p className="text-xs text-[#DCE5D7]/80 font-medium text-center md:text-left">
                            © {new Date().getFullYear()} {content.rights}
                        </p>
                        <button
                            type="button"
                            onClick={openPreferences}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102D1C]/70 border border-[#DDB64D]/45 text-[11px] font-semibold text-[#F2D78B] hover:bg-[#DDB64D] hover:text-[#102D1C] transition-colors cursor-pointer"
                        >
                            <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
                            <span>{currentLabels.manageCookies}</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap justify-center">
                        {socialLinks.map((social, i) => (
                            <Link prefetch={false}
                                key={i}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-[#102D1C]/65 border border-[#DDB64D]/45 text-[#DDB64D] flex items-center justify-center hover:bg-[#DDB64D] hover:text-[#102D1C] transition-all duration-200"
                                aria-label={social.label}
                            >
                                <social.icon className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
