"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { CheckCircle, Clock, MapPin, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "About", id: "about" },
        { name: "Services", id: "features" },
        { name: "Pricing", id: "pricing" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="RecoverMobile"
      button={{ text: "Book Now", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      title="Professional Sports Massage at Your Doorstep"
      description="Tailored recovery sessions designed for elite athletes and active individuals, brought directly to your home for maximum convenience and performance."
      tag="Mobile Recovery Services"
      tagIcon={Star}
      rating={5}
      ratingText="5-star rated service"
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/young-woman-making-natural-face-mask_23-2148883845.jpg", imageAlt: "Massage therapy in home setting" },
        { imageSrc: "http://img.b2bpic.net/free-photo/young-woman-is-relaxing-spa-complex-using-smartphone_169016-22728.jpg", imageAlt: "Recovery session setup" }
      ]}
      buttons={[{ text: "Book Your Session", href: "#contact" }]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Why Choose RecoverMobile"
      metrics={[
        { icon: CheckCircle, label: "Qualified Therapists", value: "100%" },
        { icon: Clock, label: "Years Experience", value: "10+" },
        { icon: MapPin, label: "Areas Covered", value: "20+" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1", label: "Performance", title: "Athletic Maintenance", items: ["Deep Tissue release", "Trigger point therapy", "Pre-event preparation"],
        },
        {
          id: "f2", label: "Recovery", title: "Injury Rehabilitation", items: ["Post-injury support", "Chronic pain relief", "Joint mobility improvement"],
        },
        {
          id: "f3", label: "General", title: "Wellness & Relaxation", items: ["Stress reduction therapy", "Muscle tension relief", "Custom therapeutic plans"],
        },
      ]}
      title="Our Specialized Recovery Services"
      description="Expertly designed massage techniques to enhance performance, reduce soreness, and accelerate injury recovery from the comfort of your home."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "Quick Recovery", price: "$75", variant: "30 Min", imageSrc: "http://img.b2bpic.net/free-photo/man-having-body-massage-spa-salon_1098-2211.jpg" },
        { id: "p2", name: "Performance Tune-Up", price: "$120", variant: "60 Min", imageSrc: "http://img.b2bpic.net/free-photo/deep-quad-pressure-massage-post-workout-recovery_169016-69196.jpg" },
        { id: "p3", name: "Total Deep Reset", price: "$180", variant: "90 Min", imageSrc: "http://img.b2bpic.net/free-photo/doctor-checks-collarbone-shoulder-female-patient-rehab-pain-assessment_169016-71289.jpg" },
      ]}
      title="Available Recovery Packages"
      description="Select from our structured recovery plans designed to suit different athletic and relaxation needs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        { id: "basic", badge: "Essential", price: "$75", subtitle: "For quick relief", buttons: [{ text: "Book Now", href: "#contact" }], features: ["30 mins session", "Consultation", "Mobile travel fee included"] },
        { id: "pro", badge: "Most Popular", price: "$120", subtitle: "For full recovery", buttons: [{ text: "Book Now", href: "#contact" }], features: ["60 mins session", "Tailored treatment", "Mobile travel fee included"] },
        { id: "expert", badge: "Best Value", price: "$180", subtitle: "For deepest healing", buttons: [{ text: "Book Now", href: "#contact" }], features: ["90 mins session", "Custom plan", "Mobile travel fee included"] },
      ]}
      title="Affordable At-Home Recovery"
      description="Transparent pricing for high-quality recovery services at your doorstep."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah Miller", role: "Elite Marathon Runner", company: "Team Endurance", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/athlete-running-track-high-energy-lifestyle_1150-18456.jpg" },
        { id: "2", name: "David Chen", role: "Pro Cyclist", company: "Velocity Racing", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-athlete-cyclist-training-intense-outdoors_1150-25611.jpg" },
      ]}
      kpiItems={[
        { value: "500+", label: "Home Sessions" },
        { value: "99%", label: "Satisfaction Rate" },
        { value: "150+", label: "Active Athletes" },
      ]}
      title="High-Performance Success Stories"
      description="Trusted by elite athletes and busy entrepreneurs who refuse to compromise on recovery."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        { id: "q1", title: "Is a table provided?", content: "Yes, we bring our own high-quality portable massage table and all necessary linens." },
        { id: "q2", title: "What areas do you cover?", content: "We cover a 20-mile radius around the city center. Please check your zip code during booking." },
      ]}
      sideTitle="Commonly Asked Questions"
      sideDescription="Everything you need to know about our mobile service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      tag="Get in touch"
      title="Book Your Home Recovery"
      description="Ready to get back to peak performance? Fill in your details to book your session today."
      imageSrc="http://img.b2bpic.net/free-photo/cosmetic-products-hair-desk_23-2148547453.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="RecoverMobile"
      leftLink={{ text: "Privacy Policy", href: "#" }}
      rightLink={{ text: "Terms of Service", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}"
    }
  ],
  "rawPlan": "I have upgraded the hero section to the new split dual-media layout to provide a more engaging and modern entry point for visitors. The rest of the page remains intact, preserving your existing service and testimonial content while enhancing the overall visual flow of the site."
}