import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductSection from '../components/ProductSection';
import BrandLogos from '../components/BrandLogos';
import AboutMission from '../components/AboutMission';
import InstagramGrid from '../components/InstagramGrid';
import NewsletterSection from '../components/NewsletterSection';
import FeatureBar from '../components/FeatureBar';
import CategoryGrid from '../components/CategoryGrid';
import RecommendedSection from '../components/RecommendedSection';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import DiagnosticCTA from '../components/DiagnosticCTA';
import PromoBanner from '../components/PromoBanner';
import Reveal from '../components/common/Reveal';
import config from '../lib/config';

import SEO from '../components/SEO';

const HomePage = () => {
  const siteUrl = window.location.origin;
  
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Linkswear",
    "alternateName": "Linkswear Premium",
    "url": siteUrl,
    "logo": `${siteUrl}/linkswear.png`,
    "sameAs": [
      config.SOCIAL_FACEBOOK,
      config.SOCIAL_INSTAGRAM
    ],
    "description": config.SITE_DESCRIPTION
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": siteUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${siteUrl}/shop?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <main>
      <SEO 
        title="Pusat Fashion Pria Premium" 
        description="Temukan produk Fashion terbaik dari Linkswear."
        schema={[organizationSchema, websiteSchema]}
      />
      <HeroSlider />

      <section className="bg-white">
        <ProductSection 
          title="Best Sellers" 
          subtitle="Tampil percaya diri dengan koleksi fashion terbaru Linkswear."
          limit={6} 
        />
      </section>

      <BrandLogos />

      <FeatureBar />

      <section className="bg-white border-y border-gray-100">
        <AboutMission />
      </section>

      <StatsSection />

      <InstagramGrid />

      <section className="bg-white border-t border-gray-200">
        <NewsletterSection />
      </section>
    </main>
  );
};

export default HomePage;
