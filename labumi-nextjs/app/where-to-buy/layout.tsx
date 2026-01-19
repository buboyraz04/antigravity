import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Where to Buy | Official Stores',
    description: 'Buy authentic L\'ABUMI Korean skincare from official Philippine stores. Shop on Shopee, Lazada, and TikTok Shop. Beware of counterfeit products - only buy from authorized sellers.',
    keywords: ['buy LABUMI Philippines', 'buy labumi ph', 'Shopee LABUMI', 'Lazada Korean skincare', 'TikTok Shop skincare', 'authentic Korean products', 'korean beauty products Philippines', 'glass skin product', 'skincare for pinoy skin', 'official store', 'korean makeup Philippines'],
    openGraph: {
        title: 'Where to Buy | Official Stores | LABUMI Philippines',
        description: 'Buy authentic L\'ABUMI Korean skincare from official Philippine stores on Shopee, Lazada, and TikTok Shop.',
        images: ['/images/labumi-hero-packaging.png'],
    },
    alternates: {
        canonical: '/where-to-buy',
    },
};

// BreadcrumbList JSON-LD Schema
const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.labumi.com.ph',
        },
        {
            '@type': 'ListItem',
            position: 2,
            name: 'Where to Buy',
            item: 'https://www.labumi.com.ph/where-to-buy',
        },
    ],
};

export default function WhereToBuyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* BreadcrumbList JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            {children}
        </>
    );
}
