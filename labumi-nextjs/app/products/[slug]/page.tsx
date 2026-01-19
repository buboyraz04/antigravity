import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const baseUrl = 'https://www.labumi.com.ph';

const products = {
    'blea-mist': {
        name: 'BLEA MIST',
        korean: '비아 미스트',
        tagline: 'Hydrating Essential Mist',
        size: '100ml / 3.38 fl.oz',
        tag: 'Hydrating',
        price: '₱1,250',
        priceValue: 1250,
        description: 'A luxurious hydrating mist infused with Sea Buckthorn extract. Perfect for instant moisture boost anytime, anywhere. Use as a toner, setting spray, or refresher throughout the day.',
        features: [
            { text: 'Dual Functional', icon: 'https://cdn-icons-png.flaticon.com/512/616/616490.png' },
            { text: '70% Sea Buckthorn', icon: 'https://cdn-icons-png.flaticon.com/512/14437/14437039.png' },
            { text: 'Instant Hydration', icon: 'https://cdn-icons-png.flaticon.com/512/10623/10623871.png' }
        ],
        benefits: [
            { title: 'Instant Hydration', desc: 'Delivers moisture directly to skin cells for immediate relief from dryness', icon: 'https://cdn-icons-png.flaticon.com/512/10623/10623871.png' },
            { title: 'Brightening', desc: 'Niacinamide helps improve skin tone and reduce dark spots for a radiant complexion', icon: 'https://cdn-icons-png.flaticon.com/512/3472/3472620.png' },
            { title: 'Anti-Wrinkle', desc: 'Adenosine works to reduce the appearance of fine lines and improve skin elasticity', icon: 'https://cdn-icons-png.flaticon.com/512/4702/4702332.png' },
            { title: 'Soothing Care', desc: 'Centella Asiatica Exosome and Panthenol calm and strengthen skin barrier', icon: 'https://cdn-icons-png.flaticon.com/512/2589/2589175.png' }
        ],
        ingredients: [
            { name: 'Hippophae Rhamnoides Fruit Water 70%', desc: 'Pure Sea Buckthorn extract rich in vitamins C & E, replaces regular water for maximum nourishment', highlight: true },
            { name: 'Niacinamide', desc: 'Vitamin B3 that brightens skin tone and strengthens skin barrier', highlight: false },
            { name: 'Panthenol', desc: 'Pro-Vitamin B5 that deeply moisturizes and soothes irritated skin', highlight: false },
            { name: 'Adenosine', desc: 'Clinically proven anti-wrinkle ingredient that improves skin elasticity', highlight: false },
            { name: 'Centella Asiatica Callus Culture Exosome', desc: 'Advanced ingredient for skin regeneration and anti-aging', highlight: false }
        ],
        howToUse: [
            { step: 1, title: 'Prep', desc: 'After cleansing, close your eyes and hold the bottle 15-20cm from your face' },
            { step: 2, title: 'Spray', desc: 'Spray evenly across your face in a gentle misting motion' },
            { step: 3, title: 'Pat', desc: 'Gently pat with your fingertips to help absorption' },
            { step: 4, title: 'Continue', desc: 'Follow with BLEA Ampoule and cream for best results' }
        ],
        proTip: 'Use throughout the day as a refreshing hydration boost, or after makeup application for a dewy finish!',
        image: '/images/products/blea_mist_product.png',
        relatedProducts: [
            { slug: 'blea-ampoule', name: 'BLEA Ampoule', tagline: 'Deep treatment', image: '/images/products/blea_ampoule_product.png' },
            { slug: 'blea-cream', name: 'BLEA Cream', tagline: 'Perfect hydration', image: '/images/products/blea_cream_product.png' },
            { slug: 'tone-up-cream', name: 'Tone-Up Cream', tagline: 'Effortless radiance', image: '/images/products/tone_up_cream_product.png' }
        ]
    },
    'blea-ampoule': {
        name: 'BLEA AMPOULE',
        korean: '비아 앰플',
        tagline: 'Concentrated Brightening Essence',
        size: '50ml / 1.69 fl.oz',
        tag: 'Glutathione',
        price: '₱1,850',
        priceValue: 1850,
        description: 'A potent concentrated essence featuring Glutathione and Sea Buckthorn for intensive brightening and anti-aging care. This powerhouse formula delivers visible results.',
        features: [
            { text: 'Dual Functional', icon: 'https://cdn-icons-png.flaticon.com/512/616/616490.png' },
            { text: '70% Sea Buckthorn', icon: 'https://cdn-icons-png.flaticon.com/512/14437/14437039.png' },
            { text: 'Powerful Brightening', icon: 'https://cdn-icons-png.flaticon.com/512/3472/3472620.png' }
        ],
        benefits: [
            { title: 'Deep Hydration', desc: 'Glutathione complex inhibits melanin production for even skin tone', icon: 'https://cdn-icons-png.flaticon.com/512/10541/10541202.png' },
            { title: 'Powerful Brightening', desc: 'High concentration of antioxidants combat signs of aging', icon: 'https://cdn-icons-png.flaticon.com/512/3472/3472620.png' },
            { title: 'Anti-Aging', desc: 'Penetrates deep to deliver nutrients where skin needs it most', icon: 'https://cdn-icons-png.flaticon.com/512/595/595591.png' },
            { title: 'Skin Regeneration', desc: 'See brighter, more radiant skin within 2-4 weeks of consistent use', icon: 'https://cdn-icons-png.flaticon.com/512/10623/10623961.png' }
        ],
        ingredients: [
            { name: 'Hippophae Rhamnoides Fruit Water 70%', desc: 'Pure Sea Buckthorn extract packed with vitamins and antioxidants for deep nourishment', highlight: true },
            { name: 'Glutathione', desc: 'Master antioxidant that brightens, protects, and promotes clear, even-toned skin', highlight: false },
            { name: 'Panthenol', desc: 'Pro-Vitamin B5 for intense hydration and soothing care', highlight: false },
            { name: 'Xylitol', desc: 'Natural humectant that locks in moisture and maintains skin hydration', highlight: false },
            { name: 'Peptide Complex', desc: 'Advanced peptides including Acetyl Tetrapeptide-5 and Acetyl Hexapeptide-8 for anti-aging effects', highlight: false }
        ],
        howToUse: [
            { step: 1, title: 'Prep', desc: 'After cleansing and toner' },
            { step: 2, title: 'Apply', desc: 'Use 2-3 drops on face' },
            { step: 3, title: 'Massage', desc: 'Gently press into skin' },
            { step: 4, title: 'Lock', desc: 'Seal with moisturizer' }
        ],
        proTip: 'For best results, use BLEA AMPOULE both morning and night. Consistency is key!',
        image: '/images/products/blea_ampoule_product.png',
        relatedProducts: [
            { slug: 'blea-mist', name: 'BLEA Mist', tagline: 'Perfect hydration', image: '/images/products/blea_mist_product.png' },
            { slug: 'blea-cream', name: 'BLEA Cream', tagline: 'Glow from the core', image: '/images/products/blea_cream_product.png' },
            { slug: 'tone-up-cream', name: 'Tone-Up Cream', tagline: 'Effortless radiance', image: '/images/products/tone_up_cream_product.png' }
        ]
    },
    'blea-cream': {
        name: 'BLEA CREAM',
        korean: '비아 크림',
        tagline: 'Nourishing Daily Moisturizer',
        size: '50g / 1.76 oz',
        tag: 'Nourishing',
        price: '₱1,650',
        priceValue: 1650,
        description: 'A rich yet lightweight moisturizing cream that deeply nourishes while creating a protective barrier. Perfect for day and night use in tropical climates.',
        features: [
            { text: 'Dual Functional', icon: 'https://cdn-icons-png.flaticon.com/512/616/616490.png' },
            { text: '75% Sea Buckthorn', icon: 'https://cdn-icons-png.flaticon.com/512/14437/14437039.png' },
            { text: 'Rich Moisture', icon: 'https://cdn-icons-png.flaticon.com/512/10623/10623871.png' }
        ],
        benefits: [
            { title: 'Intense Brightening', desc: '75% Sea Buckthorn delivers maximum radiance', icon: 'https://cdn-icons-png.flaticon.com/512/3472/3472620.png' },
            { title: 'Rich Moisture', desc: 'Calendula and Sunflower Seed Oil deliver deep, lasting hydration without heaviness', icon: 'https://cdn-icons-png.flaticon.com/512/14285/14285866.png' },
            { title: 'Soothing Care', desc: 'Calendula Officinalis Flower Extract calms and heals sensitive or irritated skin', icon: 'https://cdn-icons-png.flaticon.com/512/2589/2589175.png' },
            { title: 'Anti-Aging', desc: 'Peptide complex and Vitamin E protect against aging signs and environmental stress', icon: 'https://cdn-icons-png.flaticon.com/512/10938/10938225.png' }
        ],
        ingredients: [
            { name: 'Hippophae Rhamnoides Fruit Water 75%', desc: 'Highest concentration of pure Sea Buckthorn for maximum nourishment and vitality', highlight: true },
            { name: 'Calendula Officinalis Flower Extract', desc: 'Gentle botanical that soothes, heals, and supports healthy skin function', highlight: false },
            { name: 'Sunflower Seed Oil', desc: 'Rich in Vitamin E and fatty acids for deep nourishment and barrier repair', highlight: false },
            { name: 'Glutathione', desc: 'Powerful antioxidant for brightening and protecting skin from damage', highlight: false },
            { name: 'Peptide Complex', desc: 'Advanced anti-aging peptides including Feruloy Tetrapeptide-80 and Galleoyl Hexapeptide-82', highlight: false }
        ],
        howToUse: [
            { step: 1, title: 'Prep', desc: 'Apply after serum/ampoule' },
            { step: 2, title: 'Scoop', desc: 'Take a pearl-sized amount' },
            { step: 3, title: 'Warm', desc: 'Warm between palms' },
            { step: 4, title: 'Press', desc: 'Press gently onto face' }
        ],
        proTip: 'Apply BLEA CREAM on slightly damp skin to lock in extra moisture!',
        image: '/images/products/blea_cream_product.png',
        relatedProducts: [
            { slug: 'blea-mist', name: 'BLEA Mist', tagline: 'Perfect hydration', image: '/images/products/blea_mist_product.png' },
            { slug: 'blea-ampoule', name: 'BLEA Ampoule', tagline: 'Deep treatment', image: '/images/products/blea_ampoule_product.png' },
            { slug: 'tone-up-cream', name: 'Tone-Up Cream', tagline: 'Effortless radiance', image: '/images/products/tone_up_cream_product.png' }
        ]
    },
    'tone-up-cream': {
        name: 'TONE UP CREAM',
        korean: '톤업 크림',
        tagline: 'Instant Brightening Base',
        size: '50g / 1.76 oz',
        tag: 'Brightening',
        price: '₱1,450',
        priceValue: 1450,
        description: 'An instant brightening cream that evens out skin tone while providing skincare benefits. Works as a perfect makeup base or wear alone for a natural, radiant finish.',
        features: [
            { text: 'Dual Functional', icon: 'https://cdn-icons-png.flaticon.com/512/616/616490.png' },
            { text: '59% Sea Buckthorn', icon: 'https://cdn-icons-png.flaticon.com/512/14437/14437039.png' },
            { text: 'Instant Radiance', icon: 'https://cdn-icons-png.flaticon.com/512/3472/3472620.png' }
        ],
        benefits: [
            { title: 'Instant Radiance', desc: 'See brighter, more even skin tone immediately upon application', icon: 'https://cdn-icons-png.flaticon.com/512/616/616490.png' },
            { title: 'Multi-Layer Hydration', desc: 'Combines skincare benefits with makeup base functionality', icon: 'https://cdn-icons-png.flaticon.com/512/8960/8960834.png' },
            { title: 'Rich Nourishment', desc: 'No white cast or cakey finish - just natural radiance', icon: 'https://cdn-icons-png.flaticon.com/512/2553/2553642.png' },
            { title: 'Skin Perfecting', desc: 'Keeps skin looking fresh and bright throughout the day', icon: 'https://cdn-icons-png.flaticon.com/512/432/432492.png' }
        ],
        ingredients: [
            { name: 'Hippophae Rhamnoides Fruit Water 59%', desc: 'Sea Buckthorn base rich in vitamins for radiant, healthy skin', highlight: true },
            { name: 'Shea Butter', desc: 'Deeply nourishing butter that softens and protects skin barrier', highlight: false },
            { name: 'Hydrolyzed Hyaluronic Acid', desc: 'Smaller molecules penetrate deeper for superior hydration and plumping', highlight: false },
            { name: 'Glutathione', desc: 'Master antioxidant for brightening and evening skin tone', highlight: false },
            { name: 'Niacinamide', desc: 'Vitamin B3 that improves skin texture, tone, and radiance', highlight: false }
        ],
        howToUse: [
            { step: 1, title: 'Skincare', desc: 'Complete your skincare first' },
            { step: 2, title: 'Apply', desc: 'Dot on forehead, cheeks, chin' },
            { step: 3, title: 'Blend', desc: 'Blend outward evenly' },
            { step: 4, title: 'Done', desc: 'Ready for makeup or wear alone' }
        ],
        proTip: 'Mix a small amount of TONE UP CREAM with your foundation for an extra glowy finish!',
        image: '/images/products/tone_up_cream_product.png',
        relatedProducts: [
            { slug: 'blea-mist', name: 'BLEA Mist', tagline: 'Perfect hydration', image: '/images/products/blea_mist_product.png' },
            { slug: 'blea-ampoule', name: 'BLEA Ampoule', tagline: 'Deep treatment', image: '/images/products/blea_ampoule_product.png' },
            { slug: 'blea-cream', name: 'BLEA Cream', tagline: 'Glow from the core', image: '/images/products/blea_cream_product.png' }
        ]
    }
};

type ProductSlug = keyof typeof products;

// Generate dynamic metadata for each product
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const product = products[slug as ProductSlug];

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: `${product.name} | ${product.tagline}`,
        description: `${product.description} ${product.size}. Buy authentic ${product.name} from LABUMI Philippines official stores.`,
        keywords: [product.name, product.tag, 'Korean skincare', 'BLEA', 'LABUMI', 'Sea Buckthorn', product.tagline],
        openGraph: {
            title: `${product.name} | ${product.tagline} | LABUMI Philippines`,
            description: product.description,
            images: [product.image],
            type: 'website',
        },
        alternates: {
            canonical: `/products/${slug}`,
        },
    };
}

// Generate Product JSON-LD Schema
function generateProductSchema(slug: string, product: typeof products[ProductSlug]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: `${baseUrl}${product.image}`,
        brand: {
            '@type': 'Brand',
            name: 'BLEA',
        },
        manufacturer: {
            '@type': 'Organization',
            name: "L'ABUMI Korea",
        },
        offers: {
            '@type': 'Offer',
            url: `${baseUrl}/products/${slug}`,
            priceCurrency: 'PHP',
            price: product.priceValue,
            availability: 'https://schema.org/InStock',
            seller: {
                '@type': 'Organization',
                name: 'LABUMI Philippines',
            },
        },
        category: 'Skincare',
        keywords: `${product.tag}, Korean skincare, ${product.name}`,
    };
}

export function generateStaticParams() {
    return Object.keys(products).map((slug) => ({
        slug: slug,
    }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = products[slug as keyof typeof products];

    if (!product) {
        notFound();
    }

    const productSchema = generateProductSchema(slug, product);

    return (
        <>
            {/* Product JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            {/* Product Hero */}
            <section className="product-hero">
                <div className="container">
                    <div className="product-hero-grid">
                        <div className="product-hero-image">
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={500}
                                height={500}
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                        </div>
                        <div className="product-hero-content">
                            <span className="product-badge">{product.tag}</span>
                            <h1 className="shiny-text">{product.name}</h1>
                            <p className="product-korean" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{product.korean}</p>
                            <p className="product-tagline">{product.tagline}</p>
                            <p className="product-size">{product.size}</p>

                            <div className="product-features">
                                {product.features.map((feature, index) => (
                                    <span key={index} className="feature-badge">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={feature.icon} alt="" style={{ width: '20px', height: '20px', marginRight: '6px', verticalAlign: 'middle' }} />
                                        {feature.text}
                                    </span>
                                ))}
                            </div>

                            <p className="product-intro">{product.description}</p>

                            {/* Price Removed */}

                            <div className="product-cta-buttons">
                                <Link href="/where-to-buy" className="btn btn-primary btn-large">Shop Now</Link>
                                <Link href="/quiz" className="btn btn-secondary-outline">Take Skin Quiz</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="product-section bg-light">
                <div className="container">
                    <h2>Key Benefits</h2>
                    <p className="section-subtitle">Why you&apos;ll love {product.name}</p>

                    <div className="benefits-grid">
                        {product.benefits.map((benefit, index) => (
                            <div key={index} className="benefit-card">
                                <div className="benefit-icon">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={benefit.icon}
                                        alt={benefit.title}
                                        width={48}
                                        height={48}
                                    />
                                </div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ingredients Section */}
            <section className="product-section">
                <div className="container">
                    <h2>Key Ingredients</h2>
                    <p className="section-subtitle">What makes {product.name} special</p>

                    <div className="ingredients-list">
                        {product.ingredients.map((ingredient, index) => (
                            <div key={index} className={`ingredient-item ${ingredient.highlight ? 'highlight' : ''}`}>
                                <h4>{ingredient.name}</h4>
                                <p>{ingredient.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How to Use Section */}
            <section className="product-section bg-light">
                <div className="container">
                    <h2>How to Use</h2>
                    <p className="section-subtitle">Get the best results from {product.name}</p>

                    <div className="usage-steps">
                        {product.howToUse.map((step) => (
                            <div key={step.step} className="usage-step">
                                <div className="step-number">{step.step}</div>
                                <h4>{step.title}</h4>
                                <p>{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="pro-tip">
                        <span className="pro-tip-label">
                            <span className="pro-tip-icon">💡</span>
                            <strong>Pro Tip:</strong>
                        </span> {product.proTip}
                    </div>
                </div>
            </section>

            {/* Complete Your Routine Section */}
            <section className="product-section bg-light">
                <div className="container">
                    <h2>Complete Your Routine</h2>
                    <p className="section-subtitle">BLEA Mist is Step 1 in both morning and evening routines</p>

                    <div className="routine-images">
                        <div className="routine-card">
                            <h3>Morning & Daily</h3>
                            <p className="routine-steps">4-Step Complete Routine</p>
                        </div>
                        <div className="routine-card">
                            <h3>Night Care</h3>
                            <p className="routine-steps">3-Step Simplified Routine</p>
                        </div>
                    </div>

                    <div className="product-order">
                        <h3>Your Perfect Blea Routine:</h3>
                        <ol className="routine-list">
                            <li><span><strong>BLEA Mist</strong> - Hydration foundation</span></li>
                            <li><span><strong>BLEA Ampoule</strong> - Active treatment</span></li>
                            <li><span><strong>BLEA Cream</strong> - Brightening moisture</span></li>
                            <li><span><strong>Tone-Up Cream</strong> - Radiant finish (AM only or Work hours)</span></li>
                        </ol>
                    </div>
                </div>
            </section>

            {/* Pairs Perfectly With Section */}
            <section className="product-section">
                <div className="container">
                    <h2>Pairs Perfectly With</h2>
                    <div className="related-products-grid">
                        {product.relatedProducts.map((related, index) => (
                            <div key={index} className="product-card">
                                <Image
                                    src={related.image}
                                    alt={related.name}
                                    width={300}
                                    height={300}
                                    style={{ objectFit: 'contain' }}
                                />
                                <h3>{related.name}</h3>
                                <p>{related.tagline}</p>
                                <Link href={`/products/${related.slug}`} className="btn btn-secondary">
                                    Learn More
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="quiz-cta-orange">
                <div className="container">
                    <h2>Ready to Transform Your Skin?</h2>
                    <p>Get {product.name} from our official stores</p>
                    <Link href="/where-to-buy" className="btn btn-quiz-large">Shop Now →</Link>
                </div>
            </section>
        </>
    );
}
